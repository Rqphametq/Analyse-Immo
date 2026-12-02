---
title: Zoom département & communes
---

```sql departements
select distinct code_departement from dvf.departements order by 1
```

<Dropdown data={departements} name=dep value=code_departement title="Département" defaultValue="75"/>

<ButtonGroup name=type_bien title="Type de bien">
    <ButtonGroupItem valueLabel="Appartements" value="Appartement" default/>
    <ButtonGroupItem valueLabel="Maisons" value="Maison"/>
</ButtonGroup>

```sql dep_kpis
select
    prix_m2_median,
    evol_prix_m2_pct / 100 as evol,
    nb_ventes,
    evol_nb_ventes_pct / 100 as evol_ventes,
    surface_mediane,
    nb_communes
from dvf.departements
where code_departement = '${inputs.dep.value}'
  and type_bien = '${inputs.type_bien}'
  and annee = (select max(annee) from dvf.departements)
```

## Département {inputs.dep.value} — dernière année

<BigValue data={dep_kpis} value=prix_m2_median title="Prix médian" fmt='#,##0 "€/m²"'
  comparison=evol comparisonFmt=pct1 comparisonTitle="sur un an"/>
<BigValue data={dep_kpis} value=nb_ventes title="Ventes (dernière année)" fmt="#,##0"
  comparison=evol_ventes comparisonFmt=pct1 comparisonTitle="sur un an"/>
<BigValue data={dep_kpis} value=surface_mediane title="Surface médiane" fmt='0 "m²"'/>
<BigValue data={dep_kpis} value=nb_communes title="Communes avec ventes" fmt="#,##0"/>

```sql dep_evol
select annee::int::varchar as annee, type_bien, prix_m2_median, prix_m2_q1, prix_m2_q3
from dvf.departements
where code_departement = '${inputs.dep.value}'
  and type_bien = '${inputs.type_bien}'
order by annee
```

<LineChart data={dep_evol} x=annee sort=false y=prix_m2_median series=type_bien markers=true
  title="Prix médian au m²" yFmt='#,##0 "€/m²"'
  seriesColors={{"Appartement": "#3b7fc4", "Maison": "#d97706"}}/>

## Communes

```sql communes
select
    code_commune,
    nom_commune,
    prix_m2_median,
    evol_prix_m2_pct / 100 as evol,
    nb_ventes,
    surface_mediane,
    valeur_mediane,
    longitude,
    latitude
from dvf.communes
where code_departement = '${inputs.dep.value}'
  and type_bien = '${inputs.type_bien}'
  and annee = (select max(annee) from dvf.communes)
order by nb_ventes desc
```

```sql carte
select nom_commune, latitude, longitude, nb_ventes as "Ventes", prix_m2_median as "Prix médian (€/m²)"
from ${communes}
```

<BubbleMap data={carte} lat=latitude long=longitude size="Ventes" value="Prix médian (€/m²)"
  valueFmt='#,##0 "€/m²"' pointName=nom_commune height=420
  basemap={`https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png`}
  attribution="© OpenStreetMap contributors"/>

<DataTable data={communes} search=true rows=15>
    <Column id=nom_commune title="Commune"/>
    <Column id=prix_m2_median title="Prix médian" fmt='#,##0 "€/m²"'/>
    <Column id=evol title="Évolution sur un an" contentType=delta fmt=pct1/>
    <Column id=nb_ventes title="Ventes" fmt="#,##0"/>
    <Column id=surface_mediane title="Surface médiane" fmt='0 "m²"'/>
    <Column id=valeur_mediane title="Prix de vente médian" fmt='#,##0 "€"'/>
</DataTable>

## Ventes atypiques

Ventes dont le prix au m² est inférieur à la moitié ou supérieur au double de la médiane de leur commune
(même type de bien, même année, au moins 5 ventes). À vérifier : erreur de saisie, vente entre proches,
bien atypique…

```sql anomalies
select
    date_mutation,
    nom_commune,
    valeur_fonciere,
    prix_m2,
    prix_m2_median_commune,
    ratio_mediane,
    type_anomalie
from dvf.anomalies
where code_departement = '${inputs.dep.value}'
  and type_bien = '${inputs.type_bien}'
order by abs(ln(ratio_mediane)) desc
```

<DataTable data={anomalies} search=true rows=10>
    <Column id=date_mutation title="Date"/>
    <Column id=nom_commune title="Commune"/>
    <Column id=type_anomalie title="Écart"/>
    <Column id=prix_m2 title="Prix au m²" fmt='#,##0 "€/m²"'/>
    <Column id=prix_m2_median_commune title="Médiane commune" fmt='#,##0 "€/m²"'/>
    <Column id=ratio_mediane title="Ratio" fmt='0.00"×"'/>
    <Column id=valeur_fonciere title="Prix de vente" fmt='#,##0 "€"'/>
</DataTable>
