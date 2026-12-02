"""Teste la vraie requête Silver dbt (stg_dvf_mutations.sql) sur le fixture, sans lancer dbt (< 1 s)."""
import re
import sys
from pathlib import Path

import duckdb
import pytest
import yaml

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
from ingest_dvf import csv_to_parquet  # noqa: E402

FIXTURE = ROOT / "tests" / "fixtures" / "dvf_fixture.csv"
MODEL = ROOT / "transform" / "models" / "silver" / "stg_dvf_mutations.sql"


@pytest.fixture(scope="module")
def silver(tmp_path_factory):
    bronze = tmp_path_factory.mktemp("bronze")
    csv_to_parquet(FIXTURE, bronze / "annee=2024")  # même conversion que la vraie ingestion
    variables = yaml.safe_load((ROOT / "transform" / "dbt_project.yml").read_text(encoding="utf-8"))["vars"]
    variables["bronze_glob"] = f"{bronze.as_posix()}/**/*.parquet"
    sql = re.sub(r"\{\{\s*var\(['\"](\w+)['\"]\)\s*\}\}", lambda m: str(variables[m.group(1)]),
                 MODEL.read_text(encoding="utf-8"))
    assert "{{" not in sql, "le modèle Silver contient du Jinja non géré par ce test"
    con = duckdb.connect()
    con.execute(f"CREATE TABLE stg AS {sql}")
    return con


def row(con, id_mutation):
    # littéral (constantes du test) : la 1re requête paramétrée coûte ~1 s en DuckDB 1.4
    return con.execute(f"SELECT type_bien, nb_locaux, surface_bati, prix_m2 FROM stg WHERE id_mutation = '{id_mutation}'"
                       ).fetchone()


def test_multilots_compte_une_seule_fois(silver):
    assert row(silver, "TEST-MULTILOT") == ("Appartement", 1, 50, 10000)   # la cave ne compte pas
    assert row(silver, "TEST-2APPTS") == ("Appartement", 2, 50, 12000)     # 30 + 20 m², prix non doublé
    assert row(silver, "TEST-MAISON-CULTURES") == ("Maison", 1, 100, 8000)  # pas 200 m²


@pytest.mark.parametrize("id_mutation", ["TEST-TROP-BAS", "TEST-TROP-HAUT", "TEST-SANS-SURFACE", "TEST-ECHANGE",
                                         "TEST-MIXTE", "TEST-LOCAL-PRO", "TEST-TERRAIN-SEUL"])
def test_exclusions(silver, id_mutation):
    assert row(silver, id_mutation) is None


def test_invariants_sur_donnees_reelles(silver):
    n, n_ids, pmin, pmax, types = silver.execute(
        "SELECT count(*), count(DISTINCT id_mutation), min(prix_m2), max(prix_m2), list(DISTINCT type_bien) FROM stg"
    ).fetchone()
    assert n == n_ids > 3  # 1 ligne par mutation
    assert 500 <= pmin and pmax <= 30000
    assert set(types) <= {"Maison", "Appartement"}
