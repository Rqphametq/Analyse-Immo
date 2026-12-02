# Graph Report - Analyse Immo  (2026-12-02)

## Corpus Check
- 33 files · ~0 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 213 nodes · 309 edges · 11 communities (10 shown, 1 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 24 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Tests pytest Silver & fixture
- Scripts Python (ingestion, benchmark, pipeline)
- Site Evidence, pages & déploiement
- Lignage dbt Silver → Gold
- Dépendances Evidence (npm)
- Thème Evidence (couleurs)
- Config Evidence
- Config dbt (dbt_project)
- Tests de schéma dbt
- Profil DuckDB dbt
- Dépendances Python épinglées

## God Nodes (most connected - your core abstractions)
1. `CLAUDE.md (conventions assistant)` - 18 edges
2. `Zoom departement & communes page` - 10 edges
3. `scripts` - 8 edges
4. `colors` - 8 edges
5. `README.md (user documentation + deployment)` - 8 edges
6. `Bronze / Silver / Gold Medallion Pipeline` - 8 edges
7. `main()` - 7 edges
8. `csv_to_parquet()` - 7 edges
9. `main()` - 7 edges
10. `Vue nationale (index page)` - 7 edges

## Surprising Connections (you probably didn't know these)
- `Benchmark Pandas (CSV) vs DuckDB (Parquet)` --references--> `main()`  [INFERRED]
  reports/pages/methodologie.md → scripts/benchmark.py
- `Communes BubbleMap (price/m2, sales volume)` --shares_data_with--> `Commune sales centroid (avg longitude/latitude) for map`  [INFERRED]
  reports/pages/departement.md → transform/models/gold/mart_communes_stats.sql
- `Evidence Open-Source (template#legacy, 40.x) — not Evidence Studio` --semantically_similar_to--> `Evidence Legacy Template (open-source edition)`  [INFERRED] [semantically similar]
  CLAUDE.md → reports/README.md
- `One-Command Pipeline Orchestration` --rationale_for--> `main()`  [EXTRACTED]
  README.md → scripts/pipeline.py
- `OpenStreetMap Basemap` --conceptually_related_to--> `Zoom departement & communes page`  [INFERRED]
  README.md → reports/pages/departement.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Silver/Gold sales-count consistency check** — transform_tests_assert_agregations_coherentes, transform_models_silver_stg_dvf_mutations, transform_models_gold_mart_communes_stats, transform_models_gold_mart_departements_trends, transform_models_gold_mart_national_trends [EXTRACTED 1.00]
- **One-command pipeline: ingest -> pytest -> dbt build -> benchmark -> Evidence build** — scripts_pipeline_main, scripts_ingest_dvf, tests_test_silver, transform_models_silver_stg_dvf_mutations, scripts_benchmark, reports_sources_dvf_connection [EXTRACTED 1.00]
- **Silver cleaning rules for stg_dvf_mutations** — transform_models_silver_stg_dvf_mutations_multi_lot_dedup, transform_models_silver_stg_dvf_mutations_locaux_dedup, transform_models_silver_stg_dvf_mutations_mixed_type_exclusion, transform_models_silver_stg_dvf_mutations_outlier_bounds [EXTRACTED 1.00]
- **Evidence/DuckDB compatibility constraints** — readme_duckdb_version_pin, readme_duckdb_single_writer, claude_evidence_open_source_not_studio, reports_readme_evidence_legacy_template [INFERRED 0.75]
- **dbt singular data-quality tests** — transform_tests_assert_prix_m2_bornes, transform_tests_assert_agregations_coherentes, transform_models_silver_stg_dvf_mutations [INFERRED 0.85]
- **Free static deployment of locally built site** — readme_data_never_versioned_local_build, readme_deploy_vercel, readme_deploy_github_pages, claude_no_raw_data_commit [INFERRED 0.85]

## Communities (11 total, 1 thin omitted)

### Community 6 - "Tests pytest Silver & fixture"
Cohesion: 0.19
Nodes (5): silver(), row(), test_exclusions(), test_multilots_compte_une_seule_fois(), DVF Fixture with TEST-* Trap Cases

### Community 1 - "Scripts Python (ingestion, benchmark, pipeline)"
Cohesion: 0.12
Nodes (13): download(), child(), main(), peak_rss_mb(), raw_files(), run_duckdb(), run_pandas(), csv_to_parquet() (+5 more)

### Community 0 - "Site Evidence, pages & déploiement"
Cohesion: 0.07
Nodes (25): name, options, filename, type, Evidence v40 Pitfalls, DVF Data Limitations, Deployment to GitHub Pages (basePath + gh-pages --nojekyll), Deployment to Vercel (prebuilt static upload) (+17 more)

### Community 2 - "Lignage dbt Silver → Gold"
Cohesion: 0.11
Nodes (8): var bronze_glob (read_parquet Bronze), Aggregate Coherence Check (Gold totals = Silver count), Atypical Sales Detection (<0.5x or >2x commune median), DVF Dataset (data.gouv.fr, Licence Ouverte 2.0), Bronze / Silver / Gold Medallion Pipeline, Outlier Exclusion (price/m2 outside 500-30000 EUR), Departement YoY evolution (prix_m2 and nb_ventes), Silver/Gold sale count reconciliation

### Community 3 - "Dépendances Evidence (npm)"
Cohesion: 0.10
Nodes (21): dependencies, @evidence-dev/core-components@^5.4.2, @evidence-dev/duckdb@^2.0.1, @evidence-dev/evidence@^40.1.8, engines, node, npm, name (+13 more)

### Community 4 - "Thème Evidence (couleurs)"
Cohesion: 0.09
Nodes (22): dark, light, dark, light, accent, base, info, negative (+14 more)

### Community 5 - "Config Evidence"
Cohesion: 0.14
Nodes (15): appearance, default, switcher, default, default, @evidence-dev/core-components, @evidence-dev/duckdb, dark (+7 more)

### Community 7 - "Config dbt (dbt_project)"
Cohesion: 0.15
Nodes (12): +materialized, model-paths, models, dvf, name, profile, test-paths, vars (+4 more)

### Community 8 - "Tests de schéma dbt"
Cohesion: 0.20
Nodes (9): name, tests, models, columns, description, name, accepted_values, relationships (+1 more)

### Community 9 - "Profil DuckDB dbt"
Cohesion: 0.25
Nodes (7): path, threads, type, dvf, outputs, target, dev

## Knowledge Gaps
- **14 isolated node(s):** `DVF Data Limitations`, `House vs apartment price gap per department`, `Department ranking by median price/m2`, `DVF limits (no Alsace-Moselle/Mayotte, incomplete latest year, fragile small medians)`, `Evidence Studio (SaaS, not used)` (+9 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 88 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `CLAUDE.md (conventions assistant)` connect `Site Evidence, pages & déploiement` to `Scripts Python (ingestion, benchmark, pipeline)`, `Lignage dbt Silver → Gold`?**
  _High betweenness centrality (0.127) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Zoom departement & communes page` (e.g. with `OpenStreetMap Basemap` and `Property-type ButtonGroup (type_bien)`) actually correct?**
  _`Zoom departement & communes page` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `DVF Data Limitations`, `House vs apartment price gap per department`, `Department ranking by median price/m2` to the rest of the system?**
  _14 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Scripts Python (ingestion, benchmark, pipeline)` be split into smaller, more focused modules?**
  _Cohesion score 0.12063492063492064 - nodes in this community are weakly interconnected._
- **Why does `Bronze / Silver / Gold Medallion Pipeline` connect `Lignage dbt Silver → Gold` to `Site Evidence, pages & déploiement`, `Scripts Python (ingestion, benchmark, pipeline)`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `Site Evidence, pages & déploiement` be split into smaller, more focused modules?**
  _Cohesion score 0.07073170731707316 - nodes in this community are weakly interconnected._
- **Why does `Zoom departement & communes page` connect `Site Evidence, pages & déploiement` to `Lignage dbt Silver → Gold`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._