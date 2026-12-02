"""Ingestion DVF -> couche Bronze (Parquet partitionné annee=/departement=).

    python scripts/ingest_dvf.py --mode sample                 # 75, 2024-2025
    python scripts/ingest_dvf.py --mode sample --departements 69 13 --years 2023 2024
    python scripts/ingest_dvf.py --mode full                   # France entière, 2021-2025
"""
import argparse
import shutil
import time
from pathlib import Path

import duckdb
import httpx

BASE_URL = "https://files.data.gouv.fr/geo-dvf/latest/csv"
ROOT = Path(__file__).resolve().parent.parent
RAW_DIR = ROOT / "data" / "raw"
BRONZE_DIR = ROOT / "data" / "bronze"
ALL_YEARS = [2021, 2022, 2023, 2024, 2025]

# Tout est lu en VARCHAR (codes "01", "2A" préservés), seules ces colonnes sont typées.
NUMERIC_COLS = [
    "valeur_fonciere", "surface_reelle_bati", "nombre_pieces_principales", "surface_terrain",
    "nombre_lots", "longitude", "latitude",
    *[f"lot{i}_surface_carrez" for i in range(1, 6)],
]


def download(url: str, dest: Path) -> Path:
    """Télécharge url -> dest (cache : ne retélécharge pas si le fichier existe)."""
    if dest.exists():
        return dest
    dest.parent.mkdir(parents=True, exist_ok=True)
    tmp = dest.with_suffix(dest.suffix + ".part")  # évite un cache corrompu si interrompu
    with httpx.stream("GET", url, follow_redirects=True, timeout=120) as r:
        r.raise_for_status()
        with open(tmp, "wb") as f:
            for chunk in r.iter_bytes(1 << 20):
                f.write(chunk)
    tmp.replace(dest)
    return dest


def csv_to_parquet(csv_gz: Path, out_dir: Path) -> int:
    """Convertit un CSV DVF (gz) en Parquet partitionné par departement. Retourne le nb de lignes."""
    casts = ", ".join(f"TRY_CAST({c} AS DOUBLE) AS {c}" for c in NUMERIC_COLS)
    src = f"read_csv('{csv_gz.as_posix()}', all_varchar=true, header=true)"
    select = f"""
        SELECT * REPLACE (TRY_CAST(date_mutation AS DATE) AS date_mutation, {casts}),
               code_departement AS departement
        FROM {src}
    """
    out_dir.parent.mkdir(parents=True, exist_ok=True)  # DuckDB ne crée pas les dossiers parents
    con = duckdb.connect()
    con.execute(f"COPY ({select}) TO '{out_dir.as_posix()}' "
                "(FORMAT parquet, COMPRESSION zstd, PARTITION_BY (departement), OVERWRITE_OR_IGNORE)")
    return con.execute(f"SELECT count(*) FROM {src}").fetchone()[0]


def main() -> None:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--mode", choices=["sample", "full"], default="sample")
    p.add_argument("--departements", nargs="+", default=["75"], help="mode sample uniquement")
    p.add_argument("--years", nargs="+", type=int, help="défaut : 2024 2025 (sample), 2021-2025 (full)")
    a = p.parse_args()
    years = a.years or (ALL_YEARS[-2:] if a.mode == "sample" else ALL_YEARS)

    for y in years:
        if a.mode == "full":
            jobs = [(f"{BASE_URL}/{y}/full.csv.gz", RAW_DIR / str(y) / "full.csv.gz", BRONZE_DIR / f"annee={y}")]
        else:
            jobs = [(f"{BASE_URL}/{y}/departements/{d}.csv.gz", RAW_DIR / str(y) / f"{d}.csv.gz",
                     BRONZE_DIR / f"annee={y}" / f"departement={d}") for d in a.departements]
        for url, raw, target in jobs:
            t0 = time.perf_counter()
            download(url, raw)
            # Repart d'un dossier vide : un ancien run (sample/full) ne doit pas laisser de doublons.
            shutil.rmtree(target, ignore_errors=True)
            out = target if a.mode == "full" else target.parent
            n = csv_to_parquet(raw, out)
            print(f"[{y}] {raw.name}: {n:,} lignes -> {target.relative_to(ROOT)} ({time.perf_counter() - t0:.1f}s)")


if __name__ == "__main__":
    main()
