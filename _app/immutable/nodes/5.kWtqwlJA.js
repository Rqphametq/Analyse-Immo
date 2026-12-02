import{s as ue,d as f,i as c,a as Y,b as x,c as w,h as de,e as N,f as Z,g as se,l as g,m as Q,n as oe,o as be,p as $e,q as ve,r as ye,u as P,j as he,k as we,t as ge}from"../chunks/scheduler.8O_Z-Nj6.js";import{S as xe,i as ke,d as T,t as z,a as h,c as W,m as E,b as A,e as q,g as ee}from"../chunks/index.DNMS-ut8.js";import{D as ze,e as Fe,s as Me,Q as te,p as Te,C as K,a as me,r as le,b as Ee}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.-pnLMfey.js";import{w as Ae}from"../chunks/entry.DdvRrmqy.js";import{h as X,p as qe}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{D as Ce}from"../chunks/Dropdown.HM5E5k6d.js";import{p as Re}from"../chunks/stores.Df3HajSQ.js";import{G as De}from"../chunks/Grid.acKet6UM.js";import{Q as ne}from"../chunks/getCompletedData.cSVTgq2V.js";import{B as pe}from"../chunks/BarChart.CO7U3ExP.js";import{L as Se}from"../chunks/LineChart.DEwCTl9K.js";function Ie(p){let t,i=u.title+"",e;return{c(){t=Q("h1"),e=ge(i),this.h()},l(s){t=N(s,"H1",{class:!0});var r=he(t);e=we(r,i),r.forEach(f),this.h()},h(){x(t,"class","title")},m(s,r){c(s,t,r),Y(t,e)},p:P,d(s){s&&f(t)}}}function He(p){return{c(){this.h()},l(t){this.h()},h(){document.title="Evidence"},m:P,p:P,d:P}}function Ne(p){let t,i,e,s,r;return document.title=t=u.title,{c(){i=g(),e=Q("meta"),s=g(),r=Q("meta"),this.h()},l(a){i=w(a),e=N(a,"META",{property:!0,content:!0}),s=w(a),r=N(a,"META",{name:!0,content:!0}),this.h()},h(){var a,m;x(e,"property","og:title"),x(e,"content",((a=u.og)==null?void 0:a.title)??u.title),x(r,"name","twitter:title"),x(r,"content",((m=u.og)==null?void 0:m.title)??u.title)},m(a,m){c(a,i,m),c(a,e,m),c(a,s,m),c(a,r,m)},p(a,m){m&0&&t!==(t=u.title)&&(document.title=t)},d(a){a&&(f(i),f(e),f(s),f(r))}}}function Qe(p){var r,a;let t,i,e=(u.description||((r=u.og)==null?void 0:r.description))&&Ue(),s=((a=u.og)==null?void 0:a.image)&&Ve();return{c(){e&&e.c(),t=g(),s&&s.c(),i=Z()},l(m){e&&e.l(m),t=w(m),s&&s.l(m),i=Z()},m(m,$){e&&e.m(m,$),c(m,t,$),s&&s.m(m,$),c(m,i,$)},p(m,$){var d,F;(u.description||(d=u.og)!=null&&d.description)&&e.p(m,$),(F=u.og)!=null&&F.image&&s.p(m,$)},d(m){m&&(f(t),f(i)),e&&e.d(m),s&&s.d(m)}}}function Ue(p){let t,i,e,s,r;return{c(){t=Q("meta"),i=g(),e=Q("meta"),s=g(),r=Q("meta"),this.h()},l(a){t=N(a,"META",{name:!0,content:!0}),i=w(a),e=N(a,"META",{property:!0,content:!0}),s=w(a),r=N(a,"META",{name:!0,content:!0}),this.h()},h(){var a,m,$;x(t,"name","description"),x(t,"content",u.description??((a=u.og)==null?void 0:a.description)),x(e,"property","og:description"),x(e,"content",((m=u.og)==null?void 0:m.description)??u.description),x(r,"name","twitter:description"),x(r,"content",(($=u.og)==null?void 0:$.description)??u.description)},m(a,m){c(a,t,m),c(a,i,m),c(a,e,m),c(a,s,m),c(a,r,m)},p:P,d(a){a&&(f(t),f(i),f(e),f(s),f(r))}}}function Ve(p){let t,i,e;return{c(){t=Q("meta"),i=g(),e=Q("meta"),this.h()},l(s){t=N(s,"META",{property:!0,content:!0}),i=w(s),e=N(s,"META",{name:!0,content:!0}),this.h()},h(){var s,r;x(t,"property","og:image"),x(t,"content",me((s=u.og)==null?void 0:s.image)),x(e,"name","twitter:image"),x(e,"content",me((r=u.og)==null?void 0:r.image))},m(s,r){c(s,t,r),c(s,i,r),c(s,e,r)},p:P,d(s){s&&(f(t),f(i),f(e))}}}function fe(p){let t,i;return t=new ne({props:{queryID:"zones",queryResult:p[0]}}),{c(){q(t.$$.fragment)},l(e){A(t.$$.fragment,e)},m(e,s){E(t,e,s),i=!0},p(e,s){const r={};s&1&&(r.queryResult=e[0]),t.$set(r)},i(e){i||(h(t.$$.fragment,e),i=!0)},o(e){z(t.$$.fragment,e),i=!1},d(e){T(t,e)}}}function _e(p){let t,i;return t=new ne({props:{queryID:"evol",queryResult:p[1]}}),{c(){q(t.$$.fragment)},l(e){A(t.$$.fragment,e)},m(e,s){E(t,e,s),i=!0},p(e,s){const r={};s&2&&(r.queryResult=e[1]),t.$set(r)},i(e){i||(h(t.$$.fragment,e),i=!0)},o(e){z(t.$$.fragment,e),i=!1},d(e){T(t,e)}}}function je(p){let t,i,e,s;return t=new pe({props:{data:p[1],x:"annee",sort:"false",y:"surface_mediane",series:"type_bien",type:"grouped",title:"Surface médiane",yFmt:'0 "m²"',seriesColors:{Appartement:"#3b7fc4",Maison:"#d97706"}}}),e=new pe({props:{data:p[1],x:"annee",sort:"false",y:"nb_ventes",series:"type_bien",type:"grouped",title:"Nombre de ventes",yFmt:"#,##0",seriesColors:{Appartement:"#3b7fc4",Maison:"#d97706"}}}),{c(){q(t.$$.fragment),i=g(),q(e.$$.fragment)},l(r){A(t.$$.fragment,r),i=w(r),A(e.$$.fragment,r)},m(r,a){E(t,r,a),c(r,i,a),E(e,r,a),s=!0},p(r,a){const m={};a&2&&(m.data=r[1]),t.$set(m);const $={};a&2&&($.data=r[1]),e.$set($)},i(r){s||(h(t.$$.fragment,r),h(e.$$.fragment,r),s=!0)},o(r){z(t.$$.fragment,r),z(e.$$.fragment,r),s=!1},d(r){r&&f(i),T(t,r),T(e,r)}}}function ce(p){let t,i;return t=new ne({props:{queryID:"ecarts",queryResult:p[2]}}),{c(){q(t.$$.fragment)},l(e){A(t.$$.fragment,e)},m(e,s){E(t,e,s),i=!0},p(e,s){const r={};s&4&&(r.queryResult=e[2]),t.$set(r)},i(e){i||(h(t.$$.fragment,e),i=!0)},o(e){z(t.$$.fragment,e),i=!1},d(e){T(t,e)}}}function Ge(p){let t,i,e,s,r,a,m,$,d,F,M,k;return t=new K({props:{id:"code_departement",title:"Département"}}),e=new K({props:{id:"prix_appart",title:"Appartement",fmt:'#,##0 "€/m²"'}}),r=new K({props:{id:"prix_maison",title:"Maison",fmt:'#,##0 "€/m²"'}}),m=new K({props:{id:"ecart",title:"Écart maison / appart.",contentType:"delta",fmt:"pct1"}}),d=new K({props:{id:"ventes_appart",title:"Ventes appart.",fmt:"#,##0"}}),M=new K({props:{id:"ventes_maison",title:"Ventes maison",fmt:"#,##0"}}),{c(){q(t.$$.fragment),i=g(),q(e.$$.fragment),s=g(),q(r.$$.fragment),a=g(),q(m.$$.fragment),$=g(),q(d.$$.fragment),F=g(),q(M.$$.fragment)},l(o){A(t.$$.fragment,o),i=w(o),A(e.$$.fragment,o),s=w(o),A(r.$$.fragment,o),a=w(o),A(m.$$.fragment,o),$=w(o),A(d.$$.fragment,o),F=w(o),A(M.$$.fragment,o)},m(o,b){E(t,o,b),c(o,i,b),E(e,o,b),c(o,s,b),E(r,o,b),c(o,a,b),E(m,o,b),c(o,$,b),E(d,o,b),c(o,F,b),E(M,o,b),k=!0},p:P,i(o){k||(h(t.$$.fragment,o),h(e.$$.fragment,o),h(r.$$.fragment,o),h(m.$$.fragment,o),h(d.$$.fragment,o),h(M.$$.fragment,o),k=!0)},o(o){z(t.$$.fragment,o),z(e.$$.fragment,o),z(r.$$.fragment,o),z(m.$$.fragment,o),z(d.$$.fragment,o),z(M.$$.fragment,o),k=!1},d(o){o&&(f(i),f(s),f(a),f($),f(F)),T(t,o),T(e,o),T(r,o),T(m,o),T(d,o),T(M,o)}}}function Le(p){let t,i,e,s,r,a,m,$,d,F,M,k,o,b,B='<a href="#écart-par-département-dernière-année">Écart par département (dernière année)</a>',G,D,V="Un écart positif signifie que le m² des maisons est plus cher que celui des appartements.",S,I,H,L,C=typeof u<"u"&&u.title&&u.hide_title!==!0&&Ie();function j(n,l){return typeof u<"u"&&u.title?Ne:He}let U=j()(p),R=typeof u=="object"&&Qe(),v=p[0]&&fe(p);m=new Ce({props:{data:p[0],name:"zone",value:"zone",title:"Zone",defaultValue:"France"}});let y=p[1]&&_e(p);F=new Se({props:{data:p[1],x:"annee",sort:"false",y:"prix_m2_median",series:"type_bien",markers:"true",title:"Prix médian au m²",yFmt:'#,##0 "€/m²"',seriesColors:{Appartement:"#3b7fc4",Maison:"#d97706"}}}),k=new De({props:{cols:"2",$$slots:{default:[je]},$$scope:{ctx:p}}});let _=p[2]&&ce(p);return H=new ze({props:{data:p[2],rows:"20",$$slots:{default:[Ge]},$$scope:{ctx:p}}}),{c(){C&&C.c(),t=g(),U.c(),i=Q("meta"),e=Q("meta"),R&&R.c(),s=Z(),r=g(),v&&v.c(),a=g(),q(m.$$.fragment),$=g(),y&&y.c(),d=g(),q(F.$$.fragment),M=g(),q(k.$$.fragment),o=g(),b=Q("h2"),b.innerHTML=B,G=g(),D=Q("p"),D.textContent=V,S=g(),_&&_.c(),I=g(),q(H.$$.fragment),this.h()},l(n){C&&C.l(n),t=w(n);const l=de("svelte-2igo1p",document.head);U.l(l),i=N(l,"META",{name:!0,content:!0}),e=N(l,"META",{name:!0,content:!0}),R&&R.l(l),s=Z(),l.forEach(f),r=w(n),v&&v.l(n),a=w(n),A(m.$$.fragment,n),$=w(n),y&&y.l(n),d=w(n),A(F.$$.fragment,n),M=w(n),A(k.$$.fragment,n),o=w(n),b=N(n,"H2",{class:!0,id:!0,"data-svelte-h":!0}),se(b)!=="svelte-bwxfqg"&&(b.innerHTML=B),G=w(n),D=N(n,"P",{class:!0,"data-svelte-h":!0}),se(D)!=="svelte-1i9l8fg"&&(D.textContent=V),S=w(n),_&&_.l(n),I=w(n),A(H.$$.fragment,n),this.h()},h(){x(i,"name","twitter:card"),x(i,"content","summary_large_image"),x(e,"name","twitter:site"),x(e,"content","@evidence_dev"),x(b,"class","markdown"),x(b,"id","écart-par-département-dernière-année"),x(D,"class","markdown")},m(n,l){C&&C.m(n,l),c(n,t,l),U.m(document.head,null),Y(document.head,i),Y(document.head,e),R&&R.m(document.head,null),Y(document.head,s),c(n,r,l),v&&v.m(n,l),c(n,a,l),E(m,n,l),c(n,$,l),y&&y.m(n,l),c(n,d,l),E(F,n,l),c(n,M,l),E(k,n,l),c(n,o,l),c(n,b,l),c(n,G,l),c(n,D,l),c(n,S,l),_&&_.m(n,l),c(n,I,l),E(H,n,l),L=!0},p(n,[l]){typeof u<"u"&&u.title&&u.hide_title!==!0&&C.p(n,l),U.p(n,l),typeof u=="object"&&R.p(n,l),n[0]?v?(v.p(n,l),l&1&&h(v,1)):(v=fe(n),v.c(),h(v,1),v.m(a.parentNode,a)):v&&(ee(),z(v,1,1,()=>{v=null}),W());const ae={};l&1&&(ae.data=n[0]),m.$set(ae),n[1]?y?(y.p(n,l),l&2&&h(y,1)):(y=_e(n),y.c(),h(y,1),y.m(d.parentNode,d)):y&&(ee(),z(y,1,1,()=>{y=null}),W());const re={};l&2&&(re.data=n[1]),F.$set(re);const ie={};l&1073741826&&(ie.$$scope={dirty:l,ctx:n}),k.$set(ie),n[2]?_?(_.p(n,l),l&4&&h(_,1)):(_=ce(n),_.c(),h(_,1),_.m(I.parentNode,I)):_&&(ee(),z(_,1,1,()=>{_=null}),W());const J={};l&4&&(J.data=n[2]),l&1073741824&&(J.$$scope={dirty:l,ctx:n}),H.$set(J)},i(n){L||(h(v),h(m.$$.fragment,n),h(y),h(F.$$.fragment,n),h(k.$$.fragment,n),h(_),h(H.$$.fragment,n),L=!0)},o(n){z(v),z(m.$$.fragment,n),z(y),z(F.$$.fragment,n),z(k.$$.fragment,n),z(_),z(H.$$.fragment,n),L=!1},d(n){n&&(f(t),f(r),f(a),f($),f(d),f(M),f(o),f(b),f(G),f(D),f(S),f(I)),C&&C.d(n),U.d(n),f(i),f(e),R&&R.d(n),f(s),v&&v.d(n),T(m,n),y&&y.d(n),T(F,n),T(k,n),_&&_.d(n),T(H,n)}}}const u={title:"Maisons vs Appartements"};function Oe(p,t,i){let e,s;oe(p,Re,_=>i(18,e=_)),oe(p,le,_=>i(23,s=_));let{data:r}=t,{data:a={},customFormattingSettings:m,__db:$,inputs:d}=r;be(le,s="aaed5215fb995b2dbcc92bf328cbd282",s);let F=Fe(Ae(d));$e(F.subscribe(_=>i(5,d=_))),ve(Ee,{getCustomFormats:()=>m.customFormats||[]});const M=(_,n)=>qe($.query,_,{query_name:n});Me(M),e.params,ye(()=>!0);let k={initialData:void 0,initialError:void 0},o=X`select 'France' as zone, 0 as ordre
union all
select distinct code_departement, 1 from dvf.departements
order by ordre, zone`,b=`select 'France' as zone, 0 as ordre
union all
select distinct code_departement, 1 from dvf.departements
order by ordre, zone`;a.zones_data&&(a.zones_data instanceof Error?k.initialError=a.zones_data:k.initialData=a.zones_data,a.zones_columns&&(k.knownColumns=a.zones_columns));let B,G=!1;const D=te.createReactive({callback:_=>{i(0,B=_)},execFn:M},{id:"zones",...k});D(b,{noResolve:o,...k}),globalThis[Symbol.for("zones")]={get value(){return B}};let V={initialData:void 0,initialError:void 0},S=X`select annee::int::varchar as annee, type_bien, prix_m2_median, surface_mediane, nb_ventes
from dvf.departements
where code_departement = '${d.zone.value}'
union all
select annee::int::varchar, type_bien, prix_m2_median, surface_mediane, nb_ventes
from dvf.national
where '${d.zone.value}' = 'France'
order by annee, type_bien`,I=`select annee::int::varchar as annee, type_bien, prix_m2_median, surface_mediane, nb_ventes
from dvf.departements
where code_departement = '${d.zone.value}'
union all
select annee::int::varchar, type_bien, prix_m2_median, surface_mediane, nb_ventes
from dvf.national
where '${d.zone.value}' = 'France'
order by annee, type_bien`;a.evol_data&&(a.evol_data instanceof Error?V.initialError=a.evol_data:V.initialData=a.evol_data,a.evol_columns&&(V.knownColumns=a.evol_columns));let H,L=!1;const C=te.createReactive({callback:_=>{i(1,H=_)},execFn:M},{id:"evol",...V});C(I,{noResolve:S,...V}),globalThis[Symbol.for("evol")]={get value(){return H}};let j={initialData:void 0,initialError:void 0},O=X`select
    code_departement,
    max(case when type_bien = 'Appartement' then prix_m2_median end) as prix_appart,
    max(case when type_bien = 'Maison' then prix_m2_median end)      as prix_maison,
    prix_maison / prix_appart - 1                                     as ecart,
    max(case when type_bien = 'Appartement' then nb_ventes end)       as ventes_appart,
    max(case when type_bien = 'Maison' then nb_ventes end)            as ventes_maison
from dvf.departements
where annee = (select max(annee) from dvf.departements)
group by code_departement
order by ecart desc`,U=`select
    code_departement,
    max(case when type_bien = 'Appartement' then prix_m2_median end) as prix_appart,
    max(case when type_bien = 'Maison' then prix_m2_median end)      as prix_maison,
    prix_maison / prix_appart - 1                                     as ecart,
    max(case when type_bien = 'Appartement' then nb_ventes end)       as ventes_appart,
    max(case when type_bien = 'Maison' then nb_ventes end)            as ventes_maison
from dvf.departements
where annee = (select max(annee) from dvf.departements)
group by code_departement
order by ecart desc`;a.ecarts_data&&(a.ecarts_data instanceof Error?j.initialError=a.ecarts_data:j.initialData=a.ecarts_data,a.ecarts_columns&&(j.knownColumns=a.ecarts_columns));let R,v=!1;const y=te.createReactive({callback:_=>{i(2,R=_)},execFn:M},{id:"ecarts",...j});return y(U,{noResolve:O,...j}),globalThis[Symbol.for("ecarts")]={get value(){return R}},p.$$set=_=>{"data"in _&&i(3,r=_.data)},p.$$.update=()=>{p.$$.dirty&8&&i(4,{data:a={},customFormattingSettings:m,__db:$}=r,a),p.$$.dirty&16&&Te.set(Object.keys(a).length>0),p.$$.dirty&262144&&e.params,p.$$.dirty&960&&(o||!G?o||(D(b,{noResolve:o,...k}),i(9,G=!0)):D(b,{noResolve:o})),p.$$.dirty&32&&i(11,S=X`select annee::int::varchar as annee, type_bien, prix_m2_median, surface_mediane, nb_ventes
from dvf.departements
where code_departement = '${d.zone.value}'
union all
select annee::int::varchar, type_bien, prix_m2_median, surface_mediane, nb_ventes
from dvf.national
where '${d.zone.value}' = 'France'
order by annee, type_bien`),p.$$.dirty&32&&i(12,I=`select annee::int::varchar as annee, type_bien, prix_m2_median, surface_mediane, nb_ventes
from dvf.departements
where code_departement = '${d.zone.value}'
union all
select annee::int::varchar, type_bien, prix_m2_median, surface_mediane, nb_ventes
from dvf.national
where '${d.zone.value}' = 'France'
order by annee, type_bien`),p.$$.dirty&15360&&(S||!L?S||(C(I,{noResolve:S,...V}),i(13,L=!0)):C(I,{noResolve:S})),p.$$.dirty&245760&&(O||!v?O||(y(U,{noResolve:O,...j}),i(17,v=!0)):y(U,{noResolve:O}))},i(7,o=X`select 'France' as zone, 0 as ordre
union all
select distinct code_departement, 1 from dvf.departements
order by ordre, zone`),i(8,b=`select 'France' as zone, 0 as ordre
union all
select distinct code_departement, 1 from dvf.departements
order by ordre, zone`),i(15,O=X`select
    code_departement,
    max(case when type_bien = 'Appartement' then prix_m2_median end) as prix_appart,
    max(case when type_bien = 'Maison' then prix_m2_median end)      as prix_maison,
    prix_maison / prix_appart - 1                                     as ecart,
    max(case when type_bien = 'Appartement' then nb_ventes end)       as ventes_appart,
    max(case when type_bien = 'Maison' then nb_ventes end)            as ventes_maison
from dvf.departements
where annee = (select max(annee) from dvf.departements)
group by code_departement
order by ecart desc`),i(16,U=`select
    code_departement,
    max(case when type_bien = 'Appartement' then prix_m2_median end) as prix_appart,
    max(case when type_bien = 'Maison' then prix_m2_median end)      as prix_maison,
    prix_maison / prix_appart - 1                                     as ecart,
    max(case when type_bien = 'Appartement' then nb_ventes end)       as ventes_appart,
    max(case when type_bien = 'Maison' then nb_ventes end)            as ventes_maison
from dvf.departements
where annee = (select max(annee) from dvf.departements)
group by code_departement
order by ecart desc`),[B,H,R,r,a,d,k,o,b,G,V,S,I,L,j,O,U,v,e]}class at extends xe{constructor(t){super(),ke(this,t,Oe,Le,ue,{data:3})}}export{at as component};
