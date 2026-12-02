---
title: Vue nationale
---

Prix au m² des ventes de **maisons et d'appartements** issues des données publiques
[DVF](https://www.data.gouv.fr/fr/datasets/demandes-de-valeurs-foncieres-geolocalisees/),
après nettoyage (voir [Méthodologie](/methodologie)).

```sql perimetre
select
    min(annee)            as annee_min,
    max(annee)            as annee_max,
    max(nb_departements)  as nb_departements,
    sum(nb_ventes)        as nb_ventes
from dvf.national
```

```sql kpis
select
    sum(nb_ventes)                                                          as nb_ventes,
    max(case when type_bien = 'Appartement' then prix_m2_median end)        as prix_appart,
    max(case when type_bien = 'Appartement' then evol_prix_m2_pct end) / 100 as evol_appart,
    max(case when type_bien = 'Maison' then prix_m2_median end)             as prix_maison,
    max(case when type_bien = 'Maison' then evol_prix_m2_pct end) / 100      as evol_maison
from dvf.national
where annee = (select max(annee) from dvf.national)
```

<Alert status="info">
Périmètre chargé : <Value data={perimetre} column=nb_departements/> département(s),
de <Value data={perimetre} column=annee_min fmt="0"/> à <Value data={perimetre} column=annee_max fmt="0"/>,
<Value data={perimetre} column=nb_ventes fmt="#,##0"/> ventes retenues.
</Alert>

## Dernière année (<Value data={perimetre} column=annee_max fmt="0"/>)

<BigValue data={kpis} value=prix_appart title="Prix médian appartement" fmt='#,##0 "€/m²"'
  comparison=evol_appart comparisonFmt=pct1 comparisonTitle="sur un an"/>
<BigValue data={kpis} value=prix_maison title="Prix médian maison" fmt='#,##0 "€/m²"'
  comparison=evol_maison comparisonFmt=pct1 comparisonTitle="sur un an"/>
<BigValue data={kpis} value=nb_ventes title="Ventes retenues" fmt="#,##0"/>

## Évolution du prix médian

```sql national
select annee::int::varchar as annee, type_bien, prix_m2_median, prix_m2_q1, prix_m2_q3, nb_ventes
from dvf.national
order by annee, type_bien
```

<LineChart data={national} x=annee sort=false y=prix_m2_median series=type_bien
  yFmt='#,##0 "€/m²"' yAxisTitle="Prix médian" markers=true
  seriesColors={{"Appartement": "#3b7fc4", "Maison": "#d97706"}}/>

<BarChart data={national} x=annee sort=false y=nb_ventes series=type_bien type=grouped
  title="Nombre de ventes par an" yFmt="#,##0"
  seriesColors={{"Appartement": "#3b7fc4", "Maison": "#d97706"}}/>

## Classement des départements

<ButtonGroup name=type_bien title="Type de bien">
    <ButtonGroupItem valueLabel="Appartements" value="Appartement" default/>
    <ButtonGroupItem valueLabel="Maisons" value="Maison"/>
</ButtonGroup>

```sql classement
select
    code_departement,
    type_bien,
    prix_m2_median,
    nb_ventes,
    evol_prix_m2_pct / 100 as evol
from dvf.departements
where annee = (select max(annee) from dvf.departements)
  and type_bien = '${inputs.type_bien}'
order by prix_m2_median desc
```

<BarChart data={classement} x=code_departement y=prix_m2_median series=type_bien swapXY=true
  title="Prix médian au m² (dernière année)" xAxisTitle="Département" yFmt='#,##0 "€/m²"'
  sort=false seriesColors={{"Appartement": "#3b7fc4", "Maison": "#d97706"}}/>

<DataTable data={classement} rows=20>
    <Column id=code_departement title="Département"/>
    <Column id=prix_m2_median title="Prix médian" fmt='#,##0 "€/m²"'/>
    <Column id=evol title="Évolution sur un an" contentType=delta fmt=pct1/>
    <Column id=nb_ventes title="Ventes" fmt="#,##0"/>
</DataTable>
