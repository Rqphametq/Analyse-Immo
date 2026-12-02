-- Échoue si une vente Silver sort des bornes de prix/m² ou a une surface nulle.
select *
from {{ ref('stg_dvf_mutations') }}
where prix_m2 < {{ var('prix_m2_min') }}
   or prix_m2 > {{ var('prix_m2_max') }}
   or surface_bati <= 0
