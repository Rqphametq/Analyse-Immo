"""Benchmark : Pandas sur CSV brut vs DuckDB sur Parquet Bronze, même agrégation lourde.

    python scripts/benchmark.py            # lance les 2 moteurs dans des sous-process isolés
Agrégation : ventes résidentielles -> prix/m² médian + volume par (année, commune, type de bien).
Résultats affichés et écrits dans data/benchmark.json.
"""
import json
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RAW_DIR = ROOT / "data" / "raw"
BRONZE_GLOB = (ROOT / "data" / "bronze" / "**" / "*.parquet").as_posix()


def raw_files() -> list[Path]:
    # shortcut: on suppose que raw/ et bronze/ couvrent le même périmètre ; relancer l'ingestion avant sinon.
    full = sorted(RAW_DIR.glob("*/full.csv.gz"))
    return full or sorted(RAW_DIR.glob("*/*.csv.gz"))


def peak_rss_mb() -> float:
    if sys.platform == "win32":
        import ctypes
        from ctypes import wintypes

        class PMC(ctypes.Structure):
            _fields_ = [("cb", wintypes.DWORD), ("PageFaultCount", wintypes.DWORD),
                        ("PeakWorkingSetSize", ctypes.c_size_t), ("WorkingSetSize", ctypes.c_size_t),
                        *[(n, ctypes.c_size_t) for n in ("QPPPU", "QPPU", "QPNPPU", "QNPPU", "PFU", "PPFU")]]
        pmc = PMC(cb=ctypes.sizeof(PMC))
        # c_void_p(-1) = pseudo-handle du process courant (passer un int le tronque en 32 bits)
        ctypes.windll.psapi.GetProcessMemoryInfo(ctypes.c_void_p(-1), ctypes.byref(pmc), pmc.cb)
        return pmc.PeakWorkingSetSize / 2**20
    import resource
    return resource.getrusage(resource.RUSAGE_SELF).ru_maxrss / (2**20 if sys.platform == "darwin" else 2**10)


def run_pandas() -> int:
    import pandas as pd
    cols = ["date_mutation", "nature_mutation", "valeur_fonciere", "code_commune", "type_local", "surface_reelle_bati"]
    df = pd.concat([pd.read_csv(f, usecols=cols, dtype={"code_commune": str}) for f in raw_files()])
    df = df[(df.nature_mutation == "Vente") & df.type_local.isin(["Maison", "Appartement"]) & (df.surface_reelle_bati > 0)]
    df = df.assign(annee=df.date_mutation.str[:4], prix_m2=df.valeur_fonciere / df.surface_reelle_bati)
    out = df.groupby(["annee", "code_commune", "type_local"]).agg(
        prix_m2_median=("prix_m2", "median"), nb=("prix_m2", "size"), volume=("valeur_fonciere", "sum"))
    return len(out)


def run_duckdb() -> int:
    import duckdb
    return duckdb.sql(f"""
        SELECT year(date_mutation) annee, code_commune, type_local,
               median(valeur_fonciere / surface_reelle_bati) prix_m2_median, count(*) nb, sum(valeur_fonciere) volume
        FROM read_parquet('{BRONZE_GLOB}')
        WHERE nature_mutation = 'Vente' AND type_local IN ('Maison', 'Appartement') AND surface_reelle_bati > 0
        GROUP BY ALL
    """).fetchall().__len__()


def child(engine: str) -> None:
    t0 = time.perf_counter()
    groups = {"pandas": run_pandas, "duckdb": run_duckdb}[engine]()
    print(json.dumps({"engine": engine, "seconds": round(time.perf_counter() - t0, 3),
                      "peak_rss_mb": round(peak_rss_mb(), 1), "groups": groups}))


def main() -> None:
    if not raw_files():
        sys.exit("Aucune donnée : lancer d'abord scripts/ingest_dvf.py")
    results = []
    for engine in ("pandas", "duckdb"):  # sous-process séparés : RAM de pointe mesurée isolément
        out = subprocess.run([sys.executable, __file__, "--child", engine], capture_output=True, text=True, check=True)
        results.append(json.loads(out.stdout.strip().splitlines()[-1]))
    p, d = results
    assert p["groups"] == d["groups"], f"résultats différents : {p['groups']} vs {d['groups']} groupes"
    csv_mb = sum(f.stat().st_size for f in raw_files()) / 2**20
    pq_mb = sum(f.stat().st_size for f in (ROOT / "data" / "bronze").rglob("*.parquet")) / 2**20
    summary = {"results": results, "csv_gz_mb": round(csv_mb, 1), "parquet_mb": round(pq_mb, 1),
               "speedup": round(p["seconds"] / d["seconds"], 1), "ram_ratio": round(p["peak_rss_mb"] / d["peak_rss_mb"], 1)}
    (ROOT / "data" / "benchmark.json").write_text(json.dumps(summary, indent=2), encoding="utf-8")
    import duckdb  # table lue par Evidence (page Méthodologie)
    with duckdb.connect(str(ROOT / "data" / "dvf.duckdb")) as con:
        con.execute("CREATE OR REPLACE TABLE benchmark (moteur VARCHAR, format VARCHAR, taille_mo DOUBLE, "
                    "secondes DOUBLE, ram_pic_mo DOUBLE, groupes INT, mesure_le TIMESTAMP)")
        con.executemany("INSERT INTO benchmark VALUES (?, ?, ?, ?, ?, ?, now())", [
            ["Pandas", "CSV.gz", summary["csv_gz_mb"], p["seconds"], p["peak_rss_mb"], p["groups"]],
            ["DuckDB", "Parquet", summary["parquet_mb"], d["seconds"], d["peak_rss_mb"], d["groups"]]])
    print(f"{'moteur':<8} {'temps (s)':>10} {'RAM pic (Mo)':>13} {'groupes':>8}")
    for r in results:
        print(f"{r['engine']:<8} {r['seconds']:>10} {r['peak_rss_mb']:>13} {r['groups']:>8}")
    print(f"DuckDB/Parquet : x{summary['speedup']} plus rapide, x{summary['ram_ratio']} moins de RAM "
          f"(CSV.gz {summary['csv_gz_mb']} Mo vs Parquet {summary['parquet_mb']} Mo)")


if __name__ == "__main__":
    child(sys.argv[2]) if sys.argv[1:2] == ["--child"] else main()
