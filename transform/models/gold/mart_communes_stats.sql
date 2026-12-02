with agg as (
    select
        annee,
        code_departement,
        code_commune,
        any_value(nom_commune)       as nom_commune,
        type_bien,
        count(*)                     as nb_ventes,
        median(prix_m2)              as prix_m2_median,
        round(avg(prix_m2), 2)       as prix_m2_moyen,
        median(surface_bati)         as surface_mediane,
        median(valeur_fonciere)      as valeur_mediane,
        sum(valeur_fonciere)         as volume_eur,
        round(avg(longitude), 5)     as longitude,   -- centroïde des ventes, pour la carte
        round(avg(latitude), 5)      as latitude
    from {{ ref('stg_dvf_mutations') }}
    group by annee, code_departement, code_commune, type_bien
)

select
    code_commune || '_' || type_bien || '_' || annee as id_stat,
    *,
    -- évolution vs l'année N-1 uniquement si elle existe (pas de saut d'années)
    case when lag(annee) over w = annee - 1
         then round(100 * (prix_m2_median / lag(prix_m2_median) over w - 1), 2) end as evol_prix_m2_pct
from agg
window w as (partition by code_commune, type_bien order by annee)
