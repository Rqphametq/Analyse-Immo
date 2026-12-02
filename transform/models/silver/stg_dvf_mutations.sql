-- Silver : 1 ligne = 1 vente résidentielle (id_mutation) avec un prix/m² exploitable.
-- Pas de config()/ref() ici : tests/test_silver.py exécute ce SQL hors dbt (seuls les var() sont substitués).
with ventes as (
    select * from read_parquet('{{ var("bronze_glob") }}')
    where nature_mutation = 'Vente'
),

-- Un même local est répété sur une ligne par nature de culture : on dédoublonne les locaux.
locaux as (
    select distinct id_mutation, id_parcelle, lot1_numero, type_local, surface_reelle_bati, nombre_pieces_principales
    from ventes
    where type_local is not null
),

-- valeur_fonciere est répétée sur chaque ligne d'une vente multi-lots : 1 seule valeur par mutation.
mutations as (
    select
        id_mutation,
        any_value(date_mutation)              as date_mutation,
        any_value(valeur_fonciere)            as valeur_fonciere,
        count(distinct valeur_fonciere)       as nb_valeurs,
        count(distinct code_commune)          as nb_communes,
        any_value(code_departement)           as code_departement,
        any_value(code_commune)               as code_commune,
        any_value(nom_commune)                as nom_commune,
        avg(longitude)                        as longitude,
        avg(latitude)                         as latitude
    from ventes
    group by id_mutation
),

residentiel as (
    select
        id_mutation,
        count(*) filter (where type_local in ('Maison', 'Appartement'))                       as nb_locaux,
        count(distinct type_local) filter (where type_local in ('Maison', 'Appartement'))     as nb_types,
        count(*) filter (where type_local like 'Local%')                                      as nb_locaux_pro,
        count(*) filter (where type_local in ('Maison', 'Appartement')
                         and coalesce(surface_reelle_bati, 0) <= 0)                           as nb_sans_surface,
        any_value(type_local) filter (where type_local in ('Maison', 'Appartement'))          as type_bien,
        sum(surface_reelle_bati) filter (where type_local in ('Maison', 'Appartement'))       as surface_bati,
        sum(nombre_pieces_principales) filter (where type_local in ('Maison', 'Appartement')) as nb_pieces
    from locaux
    group by id_mutation
)

select
    m.id_mutation,
    m.date_mutation,
    year(m.date_mutation)::int          as annee,
    m.code_departement,
    m.code_commune,
    m.nom_commune,
    r.type_bien,
    r.nb_locaux,
    r.surface_bati,
    r.nb_pieces,
    m.valeur_fonciere,
    round(m.valeur_fonciere / r.surface_bati, 2) as prix_m2,
    m.longitude,
    m.latitude
from mutations m
join residentiel r using (id_mutation)
where r.nb_types = 1              -- pas de vente mixte Maison + Appartement (prix non ventilable)
  and r.nb_locaux_pro = 0         -- pas de local commercial/industriel dans le prix
  and r.nb_sans_surface = 0
  and m.nb_valeurs = 1            -- plusieurs dispositions à prix différents : non attribuable
  and m.nb_communes = 1
  and m.valeur_fonciere > 0
  and m.valeur_fonciere / r.surface_bati between {{ var("prix_m2_min") }} and {{ var("prix_m2_max") }}
