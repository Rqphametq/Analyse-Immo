-- Ventes dont le prix/m² s'écarte fortement de la médiane de leur commune (même type, même année).
-- Seuils : < 0,5× ou > 2× la médiane, sur des groupes d'au moins 5 ventes (médiane fiable).
select
    s.id_mutation,
    s.date_mutation,
    s.annee,
    s.code_departement,
    s.code_commune,
    s.nom_commune,
    s.type_bien,
    s.surface_bati,
    s.valeur_fonciere,
    s.prix_m2,
    c.prix_m2_median                         as prix_m2_median_commune,
    round(s.prix_m2 / c.prix_m2_median, 2)   as ratio_mediane,
    case when s.prix_m2 < c.prix_m2_median then 'sous-évaluée' else 'sur-évaluée' end as type_anomalie,
    s.longitude,
    s.latitude
from {{ ref('stg_dvf_mutations') }} s
join {{ ref('mart_communes_stats') }} c
  on c.code_commune = s.code_commune and c.type_bien = s.type_bien and c.annee = s.annee
where c.nb_ventes >= 5
  and (s.prix_m2 < 0.5 * c.prix_m2_median or s.prix_m2 > 2 * c.prix_m2_median)
