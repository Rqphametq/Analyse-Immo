# reports/ — site Evidence (open-source, v40)

Couche de restitution du projet : voir le [README principal](../README.md).

```bash
npm install
npm run sources   # copie les tables Gold de ../data/dvf.duckdb
npm run dev       # http://localhost:3000/Analyse-Immo/
npm run build     # site statique -> build/
npm run deploy:gh # publie build/ sur GitHub Pages (voir README principal)
```

- `sources/dvf/` : connexion DuckDB + une requête par table Gold.
- `pages/` : `index` (vue nationale), `departement`, `comparateur`, `methodologie`.
- Basé sur la branche `legacy` du template Evidence (édition open-source). Le template par défaut
  (`npx degit evidence-dev/template`) installe désormais **Evidence Studio** (SaaS), à ne pas utiliser ici.
- Documentation des composants : <https://docs.evidence.dev/components/all-components/>
