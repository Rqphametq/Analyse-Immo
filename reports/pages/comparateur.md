---
title: Maisons vs Appartements
---

```sql zones
select 'France' as zone, 0 as ordre
union all
select distinct code_departement, 1 from dvf.departements
order by ordre, zone
```

<Dropdown data={zones} name=zone value=zone title="Zone" defaultValue="France"/>

```sql evol
select annee::int::varchar as annee, type_bien, prix_m2_median, surface_mediane, nb_ventes
from dvf.departements
where code_departement = '${inputs.zone.value}'
union all
select annee::int::varchar, type_bien, prix_m2_median, surface_mediane, nb_ventes
from dvf.national
where '${inputs.zone.value}' = 'France'
order by annee, type_bien
```

<LineChart data={evol} x=annee sort=false y=prix_m2_median series=type_bien markers=true
  title="Prix médian au m²" yFmt='#,##0 "€/m²"'
  seriesColors={{"Appartement": "#3b7fc4", "Maison": "#d97706"}}/>

<Grid cols=2>
<BarChart data={evol} x=annee sort=false y=surface_mediane series=type_bien type=grouped
  title="Surface médiane" yFmt='0 "m²"'
  seriesColors={{"Appartement": "#3b7fc4", "Maison": "#d97706"}}/>
<BarChart data={evol} x=annee sort=false y=nb_ventes series=type_bien type=grouped
  title="Nombre de ventes" yFmt="#,##0"
  seriesColors={{"Appartement": "#3b7fc4", "Maison": "#d97706"}}/>
</Grid>

## Écart par département (dernière année)

Un écart positif signifie que le m² des maisons est plus cher que celui des appartements.

```sql ecarts
select
    code_departement,
    max(case when type_bien = 'Appartement' then prix_m2_median end) as prix_appart,
    max(case when type_bien = 'Maison' then prix_m2_median end)      as prix_maison,
    prix_maison / prix_appart - 1                                     as ecart,
    max(case when type_bien = 'Appartement' then nb_ventes end)       as ventes_appart,
    max(case when type_bien = 'Maison' then nb_ventes end)            as ventes_maison
from dvf.departements
where annee = (select max(annee) from dvf.departements)
group by code_departement
order by ecart desc
```

<DataTable data={ecarts} rows=20>
    <Column id=code_departement title="Département"/>
    <Column id=prix_appart title="Appartement" fmt='#,##0 "€/m²"'/>
    <Column id=prix_maison title="Maison" fmt='#,##0 "€/m²"'/>
    <Column id=ecart title="Écart maison / appart." contentType=delta fmt=pct1/>
    <Column id=ventes_appart title="Ventes appart." fmt="#,##0"/>
    <Column id=ventes_maison title="Ventes maison" fmt="#,##0"/>
</DataTable>
