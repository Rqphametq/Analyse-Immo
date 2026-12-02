"""Pipeline complet en 1 commande : ingestion -> pytest -> dbt build -> benchmark -> site Evidence.

    python scripts/pipeline.py                              # sample : Paris (75), 2024-2025
    python scripts/pipeline.py --departements 75 69 13      # sample sur plusieurs départements
    python scripts/pipeline.py --mode full                  # France entière, 2021-2025
    python scripts/pipeline.py --skip-ingest                # rejoue tout sauf l'ingestion

Les options --mode / --departements / --years sont transmises telles quelles à ingest_dvf.py.
S'arrête à la première étape en échec. Résultat : site statique dans reports/build/.
"""
import argparse
import os
import shutil
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PY = sys.executable  # lancer ce script avec le Python du venv


def find(cmd: str, extra_dir: Path | None = None) -> str:
    found = shutil.which(cmd, path=f"{extra_dir}{os.pathsep}{os.environ['PATH']}" if extra_dir else None)
    if not found:
        sys.exit(f"Commande introuvable : {cmd} (voir README, section Prérequis)")
    return found


def main() -> None:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--skip-ingest", action="store_true", help="réutilise data/bronze/ tel quel")
    args, ingest_args = p.parse_known_args()

    # Node portable (installation sans admin sous Windows) : ajouté au PATH s'il existe
    node_dir = Path(os.environ.get("LOCALAPPDATA", "")) / "Programs" / "nodejs"
    env = {**os.environ, "PYTHONUTF8": "1", "PYTHONIOENCODING": "utf-8"}
    if node_dir.is_dir():
        env["PATH"] = f"{node_dir}{os.pathsep}{env['PATH']}"
    dbt = find("dbt", Path(PY).parent)
    npm = find("npm", node_dir if node_dir.is_dir() else None)

    steps = [
        ("Ingestion Bronze", [PY, "scripts/ingest_dvf.py", *ingest_args], ROOT),
        ("Tests pytest", [PY, "-m", "pytest", "-q"], ROOT),
        ("dbt build (Silver + Gold + tests)", [dbt, "build", "--profiles-dir", "."], ROOT / "transform"),
        ("Benchmark Pandas vs DuckDB", [PY, "scripts/benchmark.py"], ROOT),
        ("Evidence : extraction des tables Gold", [npm, "run", "sources"], ROOT / "reports"),
        ("Evidence : build du site statique", [npm, "run", "build"], ROOT / "reports"),
    ]
    if args.skip_ingest:
        steps = steps[1:]
    if not (ROOT / "reports" / "node_modules").is_dir():
        steps.insert(-2, ("Evidence : npm install", [npm, "install", "--no-audit", "--no-fund"], ROOT / "reports"))

    timings = []
    for name, cmd, cwd in steps:
        print(f"\n=== {name}", flush=True)
        t0 = time.perf_counter()
        if subprocess.run(cmd, cwd=cwd, env=env).returncode != 0:
            sys.exit(f"\nÉchec à l'étape « {name} ». Étapes suivantes non lancées.")
        timings.append((name, time.perf_counter() - t0))

    print("\n=== Pipeline terminé")
    for name, s in timings:
        print(f"  {s:7.1f} s  {name}")
    print(f"  {sum(s for _, s in timings):7.1f} s  TOTAL\nSite statique : {ROOT / 'reports' / 'build'}")


if __name__ == "__main__":
    main()
