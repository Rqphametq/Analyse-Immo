-- Échoue si les marts Gold (communes, départements, national) ne totalisent pas le même nombre de ventes que la Silver.
with totaux as (
    select
        (select count(*)       from {{ ref('stg_dvf_mutations') }})        as silver,
        (select sum(nb_ventes) from {{ ref('mart_communes_stats') }})      as communes,
        (select sum(nb_ventes) from {{ ref('mart_departements_trends') }}) as departements,
        (select sum(nb_ventes) from {{ ref('mart_national_trends') }})     as national
)
select * from totaux
where silver != communes or silver != departements or silver != national
