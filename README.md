# Analyse Immo — Moteur d'analyse immobilière DVF

Pipeline de **Data Engineering moderne, 100 % local et gratuit**, qui transforme les données publiques
de ventes immobilières françaises ([DVF](https://www.data.gouv.fr/fr/datasets/demandes-de-valeurs-foncieres-geolocalisees/))
en un **site analytique statique** : prix au m² médian, volumes, tendances par commune et département,
comparaison maisons / appartements et détection de ventes atypiques.

```mermaid
flowchart LR
    A[data.gouv.fr<br/>DVF .csv.gz] -->|Python + DuckDB| B[(Bronze<br/>Parquet partitionné<br/>année / département)]
    B -->|dbt-duckdb| C[(Silver<br/>stg_dvf_mutations<br/>1 ligne = 1 vente)]
    C -->|dbt-duckdb| D[(Gold<br/>mart_* agrégés)]
    D -->|Evidence| E[Site statique<br/>Vercel / GitHub Pages]
    T{{pytest + dbt test}} -.contrôle.-> C
    T -.contrôle.-> D
```

| Couche | Outil | Contenu |
|---|---|---|
| **Bronze** | Python, DuckDB | CSV DVF téléchargés puis convertis en Parquet (`data/bronze/annee=YYYY/departement=XX/`), codes conservés en texte (`01`, `2A`) |
| **Silver** | dbt Core + dbt-duckdb | `stg_dvf_mutations` : ventes résidentielles nettoyées, une ligne par vente, prix au m² calculé |
| **Gold** | dbt Core + dbt-duckdb | `mart_communes_stats`, `mart_departements_trends`, `mart_national_trends`, `mart_anomalies` |
| **Restitution** | Evidence (open-source) | 4 pages interactives, compilées en HTML/JS statique |

---

## Démarrage rapide

### Prérequis

- **Python 3.11+**
- **Node.js 18+** (LTS recommandée) pour Evidence
- Une connexion internet (téléchargement DVF ; fonds de carte OpenStreetMap à la consultation)

### Installation

```bash
python -m venv .venv
source .venv/bin/activate          # Windows : .venv\Scripts\activate
pip install -r requirements.txt
cd reports && npm install && cd ..
```

### Tout le pipeline en une commande

```bash
python scripts/pipeline.py                              # échantillon : Paris (75), 2024-2025
python scripts/pipeline.py --departements 75 69 13      # plusieurs départements
python scripts/pipeline.py --mode full                  # France entière, 2021-2025
python scripts/pipeline.py --skip-ingest                # rejoue tout sans réingérer
```

Le script enchaîne **ingestion → pytest → dbt build → benchmark → extraction Evidence → build du site**,
s'arrête à la première étape en échec et affiche la durée de chaque étape. Le site final est dans `reports/build/`.

Sur l'échantillon de 3 départements (75, 69, 13), le pipeline complet prend environ **3 minutes**,
dont 2 pour la compilation du site.

### Voir le site en local

```bash
cd reports
npm run dev        # mode développement, rechargement à chaud : http://localhost:3000/Analyse-Immo/
npm run preview    # aperçu du build statique
```

---

## Commandes étape par étape

```bash
# 1. Bronze : télécharge (avec cache dans data/raw/) et convertit en Parquet
python scripts/ingest_dvf.py --mode sample --departements 75 --years 2024 2025
python scripts/ingest_dvf.py --mode full

# 2. Tests unitaires (< 2 s)
pytest -q

# 3. Silver + Gold + tests de qualité -> data/dvf.duckdb
cd transform && dbt build --profiles-dir . && cd ..

# 4. Benchmark Pandas (CSV) vs DuckDB (Parquet) -> table `benchmark`
python scripts/benchmark.py

# 5. Site
cd reports && npm run sources && npm run build
```

Relancer l'ingestion ne crée pas de doublons : chaque partition est réécrite entièrement.

---

## Modèle de données

### Silver — `stg_dvf_mutations`

DVF contient une ligne par couple (vente, local). Une vente de plusieurs lots apparaît donc sur
plusieurs lignes qui **répètent le même prix total**. Le modèle Silver :

1. garde uniquement les **ventes** (`nature_mutation = 'Vente'`) ;
2. **regroupe par `id_mutation`** : un seul prix par vente, surface = somme des maisons / appartements
   (caves et parkings inclus dans le prix, pas dans la surface) ;
3. **dédoublonne les locaux** répétés sur plusieurs natures de culture ;
4. exclut les ventes **mixtes** (maison + appartement, ou avec un local commercial), dont le prix ne peut pas être réparti ;
5. exclut les **valeurs aberrantes** : surface nulle, prix au m² hors de [500 € ; 30 000 €]
   (seuils réglables dans `transform/dbt_project.yml`).

### Gold

| Table | Grain | Indicateurs |
|---|---|---|
| `mart_communes_stats` | commune × type de bien × année | prix/m² médian et moyen, surface et prix médians, volume en €, évolution sur un an, centroïde (carte) |
| `mart_departements_trends` | département × type × année | médiane, quartiles, nombre de ventes et de communes, évolutions sur un an |
| `mart_national_trends` | type × année | idem, calculé sur toutes les ventes (une médiane ne se moyenne pas) |
| `mart_anomalies` | vente | ventes à moins de 0,5× ou plus de 2× la médiane de leur commune (groupes ≥ 5 ventes) |

Les évolutions sur un an ne sont calculées que si l'année précédente existe (pas de comparaison 2022 → 2024).

---

## Qualité

- **pytest** (`tests/`) : la requête SQL du modèle Silver est exécutée hors dbt sur un jeu de test de
  ~500 lignes (`tests/fixtures/dvf_fixture.csv` : lignes réelles + 15 cas pièges `TEST-*` — multi-lots,
  locaux répétés, ventes mixtes, prix aberrants, surfaces nulles, échanges). Moins d'une seconde.
- **dbt test** : unicité et non-nullité des clés, valeurs autorisées, intégrité des anomalies vers la Silver,
  bornes de prix au m², et **cohérence des agrégats** (le total des ventes Gold — communes, départements,
  national — doit égaler le nombre de ventes Silver).

## Benchmark

`scripts/benchmark.py` exécute la même agrégation (prix médian et volume par année × commune × type)
avec **Pandas sur les CSV** et **DuckDB sur le Parquet**, chacun dans un processus séparé pour mesurer
sa mémoire de pointe. Les deux moteurs doivent produire le même nombre de groupes.

Résultat indicatif sur l'échantillon 75 + 69 + 13 (≈ 490 000 lignes, 2 ans) :

| Moteur | Temps | RAM de pointe |
|---|---|---|
| Pandas · CSV.gz | ~2,5 – 3,5 s | ~135 Mo |
| DuckDB · Parquet | ~0,25 s | ~55 Mo |

Les mesures varient d'une exécution à l'autre ; l'écart grandit avec le volume.
⚠️ En `--mode full`, Pandas charge toutes les années en mémoire : prévoir plusieurs Go de RAM.

---

## Déploiement gratuit

Les données (`data/`, `*.parquet`, `*.duckdb`) ne sont **jamais versionnées**. Le site se construit donc
**en local**, puis on publie le dossier statique `reports/build/`. Il ne contient que les tables Gold agrégées
(extraites en Parquet), aucune donnée brute.

### GitHub Pages (déploiement en place)

Site publié : **<https://rqphametq.github.io/Analyse-Immo/>**

`reports/evidence.config.yaml` contient déjà `deployment.basePath: /Analyse-Immo` (GitHub Pages sert le site
sous `/<nom-du-repo>/`). Pour republier après une mise à jour des données :

```bash
python scripts/pipeline.py --skip-ingest   # ou le pipeline complet
cd reports && npm run deploy:gh            # publie build/ sur la branche gh-pages
```

GitHub met environ une minute à servir la nouvelle version. Lors d'un tout premier déploiement sur un autre dépôt,
vérifier dans *Settings → Pages* : source **Deploy from a branch**, branche `gh-pages`, dossier `/ (root)`.

`deploy:gh` appelle `gh-pages` avec deux protections indispensables :
- `--nojekyll` : sans lui, GitHub ignore le dossier `_app/` qui contient le JavaScript du site ;
- `--dotfiles` + un `.gitignore` vide dans `build/` : sinon la branche `gh-pages` garde le `.gitignore` hérité de
  `main` (`data/`, `*.parquet`) et le site est publié **sans ses données**.

Dans un fork, remplacer `/Analyse-Immo` par `/<nom-du-fork>`.

### Alternative — Vercel

Vercel sert le site à la racine du domaine : **retirer d'abord le bloc `deployment` / `basePath`** de
`reports/evidence.config.yaml`, puis :

```bash
cd reports
npm run build
npx vercel deploy build --prod
```

À la première exécution, la CLI demande de se connecter (compte Vercel gratuit) et de nommer le projet.

---

## Structure du projet

```
├── scripts/
│   ├── ingest_dvf.py        # Bronze : téléchargement + conversion Parquet (--mode sample | full)
│   ├── benchmark.py         # Pandas/CSV vs DuckDB/Parquet
│   └── pipeline.py          # orchestration de bout en bout
├── transform/               # projet dbt (profiles.yml local -> data/dvf.duckdb)
│   ├── models/silver/       # stg_dvf_mutations
│   ├── models/gold/         # mart_*
│   └── tests/               # tests SQL singuliers (bornes, cohérence)
├── tests/                   # pytest + fixtures/dvf_fixture.csv
├── reports/                 # Evidence : sources/dvf/ (requêtes), pages/ (Markdown)
├── data/                    # NON versionné : raw/ (cache CSV), bronze/ (Parquet), dvf.duckdb
├── requirements.txt
└── CLAUDE.md                # conventions et commandes pour l'assistant de code
```

## Notes techniques

- **DuckDB Python est épinglé en 1.4.x** : Evidence embarque DuckDB 1.4 et ne sait pas lire un fichier
  écrit par DuckDB 2.x. Monter les deux versions ensemble.
- **dbt-core est épinglé sous 1.12** : la 1.12 dépend d'un paquet sans wheel Windows, dont la compilation échoue.
- Ne pas lancer `dbt build` pendant `npm run sources` : DuckDB n'autorise qu'un seul processus en écriture sur le fichier.
- Les fonds de carte viennent d'OpenStreetMap (le fond par défaut d'Evidence exige une clé API).

## Limites des données

- DVF ne couvre pas l'Alsace-Moselle (54, 57, 67, 68) ni Mayotte (976).
- Le millésime le plus récent peut être incomplet (publication semestrielle).
- Les médianes calculées sur peu de ventes (petites communes, maisons à Paris) sont fragiles.
- Les « ventes atypiques » sont des signaux à vérifier, pas des erreurs avérées.

## Source et licence des données

Demandes de valeurs foncières géolocalisées — Direction générale des Finances publiques, retraitées par Etalab,
publiées sur [data.gouv.fr](https://www.data.gouv.fr/fr/datasets/demandes-de-valeurs-foncieres-geolocalisees/)
sous [Licence Ouverte 2.0](https://www.etalab.gouv.fr/licence-ouverte-open-licence/).
