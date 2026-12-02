---
title: Méthodologie & Benchmark
---

## Pipeline

**DVF (data.gouv.fr)** → **Bronze** (Parquet partitionné par année et département, Python + DuckDB)
→ **Silver** (`stg_dvf_mutations`, dbt) → **Gold** (`mart_*`, dbt) → **ce site** (Evidence, statique).

Tout tourne en local et gratuitement ; le site publié ne contient que les tables Gold agrégées.

## Règles de nettoyage (couche Silver)

Une ligne DVF correspond à un couple (vente, local) : une vente multi-lots apparaît sur plusieurs lignes
qui répètent **le même prix total**. Sans regroupement, on compterait ce prix plusieurs fois.

1. **Ventes uniquement** : `nature_mutation = 'Vente'` (exclut échanges, adjudications, VEFA…).
2. **Regroupement par vente** (`id_mutation`) : un seul prix, surface = somme des maisons/appartements
   (les dépendances comme les caves ou parkings sont incluses dans le prix mais pas dans la surface).
3. **Locaux dédoublonnés** : un même local répété sur plusieurs natures de culture n'est compté qu'une fois.
4. **Biens résidentiels homogènes** : on garde les ventes d'appartements *ou* de maisons, pas les ventes mixtes
   (maison + appartement, ou avec un local commercial), dont le prix ne peut pas être réparti.
5. **Valeurs aberrantes exclues** : surface nulle, prix au m² inférieur à 500 € ou supérieur à 30 000 €.

Ces règles sont vérifiées par des tests `pytest` sur un jeu de données de test (ventes multi-lots,
valeurs aberrantes construites exprès) et par les tests `dbt test` (unicité, non-nullité, bornes,
cohérence des totaux entre Silver et Gold).

## Benchmark : Pandas (CSV) vs DuckDB (Parquet)

Même agrégation (prix au m² médian et volume par année × commune × type de bien), chaque moteur
dans un processus séparé pour mesurer sa mémoire de pointe.

```sql bench
select moteur || ' · ' || format as moteur, secondes, ram_pic_mo, taille_mo, groupes, mesure_le
from dvf.benchmark
order by moteur desc
```

<Grid cols=2>
<BarChart data={bench} x=moteur y=secondes title="Temps d'exécution (s)" yFmt='0.00 "s"' labels=true/>
<BarChart data={bench} x=moteur y=ram_pic_mo title="Mémoire de pointe (Mo)" yFmt='0 "Mo"' labels=true/>
</Grid>

<DataTable data={bench}>
    <Column id=moteur title="Moteur · format"/>
    <Column id=secondes title="Temps" fmt='0.00 "s"'/>
    <Column id=ram_pic_mo title="RAM de pointe" fmt='0 "Mo"'/>
    <Column id=taille_mo title="Taille des fichiers" fmt='0.0 "Mo"'/>
    <Column id=groupes title="Groupes calculés" fmt="#,##0"/>
    <Column id=mesure_le title="Mesuré le"/>
</DataTable>

<Alert status="warning">
Sur un petit échantillon, les écarts restent modestes et varient d'une exécution à l'autre ;
ils se creusent en mode France entière, où le CSV doit être entièrement chargé en mémoire par Pandas
alors que DuckDB ne lit que les colonnes utiles du Parquet.
</Alert>

## Limites

- DVF ne couvre pas l'Alsace-Moselle (54, 57, 67, 68) ni Mayotte (976).
- Le millésime le plus récent peut être incomplet (publication semestrielle).
- Les médianes calculées sur peu de ventes (petites communes, maisons à Paris) sont fragiles :
  regarder la colonne « Ventes » avant de conclure.
