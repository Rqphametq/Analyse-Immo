import gzip
import sys
from pathlib import Path

import duckdb

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "scripts"))
from ingest_dvf import csv_to_parquet  # noqa: E402

HEADER = ("id_mutation,date_mutation,nature_mutation,valeur_fonciere,code_commune,code_departement,"
          "surface_reelle_bati,nombre_pieces_principales,surface_terrain,nombre_lots,longitude,latitude,"
          + ",".join(f"lot{i}_surface_carrez" for i in range(1, 6)))


def test_csv_to_parquet_keeps_codes_and_types(tmp_path):
    csv = tmp_path / "x.csv.gz"
    with gzip.open(csv, "wt", encoding="utf-8") as f:
        f.write(HEADER + "\n")
        f.write("2024-1,2024-01-04,Vente,1042000,01053,01,86,4,,2,5.2,46.2,,,,,\n")
        f.write("2024-2,2024-02-01,Vente,250000.5,2A004,2A,40,2,,1,8.7,41.9,39.5,,,,\n")
    out = tmp_path / "annee=2024"

    assert csv_to_parquet(csv, out) == 2
    assert {p.name for p in out.iterdir()} == {"departement=01", "departement=2A"}

    rows = duckdb.sql(
        f"SELECT code_commune, valeur_fonciere, date_mutation, annee, departement "
        f"FROM read_parquet('{tmp_path.as_posix()}/**/*.parquet', hive_partitioning=true) ORDER BY 1"
    ).fetchall()
    assert rows[0][0] == "01053"  # zéro initial préservé
    assert rows[1][:2] == ("2A004", 250000.5)
    assert str(rows[0][2]) == "2024-01-04"
    assert {r[4] for r in rows} == {"01", "2A"}
