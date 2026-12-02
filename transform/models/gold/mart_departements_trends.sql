with agg as (
    select
        annee,
        code_departement,
        type_bien,
        count(*)                     as nb_ventes,
        count(distinct code_commune) as nb_communes,
        median(prix_m2)              as prix_m2_median,
        round(avg(prix_m2), 2)       as prix_m2_moyen,
        quantile_cont(prix_m2, 0.25) as prix_m2_q1,
        quantile_cont(prix_m2, 0.75) as prix_m2_q3,
        median(surface_bati)         as surface_mediane,
        sum(valeur_fonciere)         as volume_eur
    from {{ ref('stg_dvf_mutations') }}
    group by annee, code_departement, type_bien
)

select
    code_departement || '_' || type_bien || '_' || annee as id_stat,
    *,
    case when lag(annee) over w = annee - 1
         then round(100 * (prix_m2_median / lag(prix_m2_median) over w - 1), 2) end as evol_prix_m2_pct,
    case when lag(annee) over w = annee - 1
         then round(100 * (nb_ventes / lag(nb_ventes) over w - 1), 2) end          as evol_nb_ventes_pct
from agg
window w as (partition by code_departement, type_bien order by annee)
