# Analyse Immo — Moteur d'analyse immobilière DVF

Pipeline Data Engineering local et gratuit : DVF (data.gouv.fr) → Bronze (Parquet) → Silver/Gold (dbt-duckdb) → Evidence.dev (site statique).

## Règles Graphify (OBLIGATOIRE)
- **Lire le graphe d'abord** : pour l'architecture, les dépendances ou pour localiser un modèle/script, consulter `graphify-out/` (skill `/graphify`) avant d'ouvrir les fichiers. Ne lire un fichier source complet que pour le modifier.
- **Mettre à jour le graphe** à la fin de chaque phase et après tout ajout/refactoring majeur.

## Qualité / Git
- **Ne jamais commiter de données brutes** : `.csv`, `.csv.gz`, `.parquet`, `.duckdb`, `data/` (voir `.gitignore`).
- Avancer phase par phase, attendre la validation de l'utilisateur entre chaque phase.

## Arborescence
```
scripts/ingest_dvf.py   ingestion DVF -> data/bronze/annee=YYYY/departement=XX/*.parquet
scripts/benchmark.py    Pandas/CSV vs DuckDB/Parquet (sous-process isolés, RAM de pointe)
scripts/pipeline.py     orchestration : ingest -> pytest -> dbt build -> benchmark -> npm sources -> npm build
README.md               doc utilisateur + déploiement. Site en ligne : https://rqphametq.github.io/Analyse-Immo/
                        republier : `cd reports && npm run build && npm run deploy:gh` (basePath /Analyse-Immo déjà configuré ;
                        le retirer pour Vercel). Ne JAMAIS publier avec un simple `gh-pages -d build` : le .gitignore
                        hérité de main exclut data/ et le site part sans données.
tests/                  pytest ; fixtures/dvf_fixture.csv = 481 lignes réelles + cas TEST-* (multi-lots, aberrants)
data/raw/               cache des .csv.gz téléchargés (gitignored)
data/bronze/            Parquet Bronze (gitignored)
data/dvf.duckdb         base Silver/Gold produite par dbt (gitignored)
transform/              dbt-duckdb (profiles.yml local) : silver/stg_dvf_mutations, gold/mart_communes_stats,
                        mart_departements_trends, mart_national_trends, mart_anomalies ; tests/ = tests singuliers
reports/                Evidence.dev OPEN-SOURCE (template#legacy, @evidence-dev/evidence 40.x) — PAS Evidence Studio
  sources/dvf/          connection.yaml -> ../../../data/dvf.duckdb ; 1 .sql par table Gold (+ benchmark)
  pages/                index (national), departement (zoom + carte + anomalies), comparateur, methodologie
```

## Commandes
Activer le venv (Windows, Git Bash) : `source .venv/Scripts/activate` — PowerShell : `.venv\Scripts\Activate.ps1`

```bash
python scripts/pipeline.py [--mode full] [--departements 75 69 13] [--skip-ingest]   # TOUT le pipeline -> reports/build/
pip install -r requirements.txt
python scripts/ingest_dvf.py --mode sample                       # Paris (75), 2024-2025
python scripts/ingest_dvf.py --mode sample --departements 69 --years 2023 2024
python scripts/ingest_dvf.py --mode full                         # France entière 2021-2025
pytest -q                                                        # < 2 s, teste aussi le SQL Silver sur tests/fixtures/
cd transform && dbt build --profiles-dir . && cd ..              # Silver + Gold + tests -> data/dvf.duckdb
python scripts/benchmark.py                                      # Pandas/CSV vs DuckDB/Parquet -> table benchmark
cd reports && npm install                                        # 1re fois
cd reports && npm run sources && npm run dev                     # site local (http://localhost:3000/Analyse-Immo/)
cd reports && npm run sources && npm run build                   # site statique -> reports/build/
```

## Pièges Evidence
- Node portable dans `%LOCALAPPDATA%\Programs\nodejs` (PATH utilisateur ; Git Bash : `export PATH="$LOCALAPPDATA/Programs/nodejs:$PATH"`).
- **DuckDB Python épinglé en 1.4.x** : Evidence embarque DuckDB 1.4 et ne lit pas un fichier écrit par DuckDB 2.x.
- Ne pas lancer `dbt build` et `npm run sources` en même temps (un seul accès en écriture au fichier DuckDB).
- Syntaxe v40 : `<ButtonGroupItem>` (valeur : `${inputs.nom}`), `<Dropdown>` (valeur : `${inputs.nom.value}`) ; pas de `<` nu dans le Markdown.
- Années en abscisse : `annee::int::varchar` + `sort=false` (sinon « 2024.0 » ou ordre inversé).
- Couleurs fixes par type de bien (validées daltonisme, clair + sombre) : Appartement `#3b7fc4`, Maison `#d97706`.
- Carte : fond OpenStreetMap (`basemap=`), celui par défaut (Carto) exige une clé API.

## Notes DVF
- Source : `https://files.data.gouv.fr/geo-dvf/latest/csv/{annee}/departements/{dep}.csv.gz` (ou `full.csv.gz`), années 2021-2025 ; l'URL fait une redirection 302.
- Une ligne = un couple (mutation, local). Une vente multi-lots répète `valeur_fonciere` sur chaque ligne → regrouper par `id_mutation` en Silver.
- Lire le Bronze avec `read_parquet('data/bronze/**/*.parquet', hive_partitioning=true, hive_types_autocast=false)` sinon `departement=01` devient l'entier `1` (ou utiliser la colonne `code_departement`).
- `stg_dvf_mutations.sql` ne doit contenir que des `var()` (pas de `config()`/`ref()`) : `tests/test_silver.py` l'exécute hors dbt.
- Bronze : tout en VARCHAR (codes `01`, `2A` préservés) sauf dates et colonnes numériques.
