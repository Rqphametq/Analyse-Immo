-- Calculé depuis la Silver : une médiane nationale ne se déduit pas des médianes départementales.
with agg as (
    select
        annee,
        type_bien,
        count(*)                          as nb_ventes,
        count(distinct code_departement)  as nb_departements,
        median(prix_m2)                   as prix_m2_median,
        quantile_cont(prix_m2, 0.25)      as prix_m2_q1,
        quantile_cont(prix_m2, 0.75)      as prix_m2_q3,
        median(surface_bati)              as surface_mediane,
        sum(valeur_fonciere)              as volume_eur
    from {{ ref('stg_dvf_mutations') }}
    group by annee, type_bien
)

select
    type_bien || '_' || annee as id_stat,
    *,
    case when lag(annee) over w = annee - 1
         then round(100 * (prix_m2_median / lag(prix_m2_median) over w - 1), 2) end as evol_prix_m2_pct
from agg
window w as (partition by type_bien order by annee)
