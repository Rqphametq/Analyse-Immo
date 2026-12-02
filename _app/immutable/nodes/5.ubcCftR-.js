import{s as de,d as f,i as c,a as Y,b as g,c as w,h as ue,e as N,f as Z,g as se,l as x,m as Q,n as me,o as be,p as $e,q as ye,r as ve,u as P,j as he,k as we,t as xe}from"../chunks/scheduler.8O_Z-Nj6.js";import{S as ge,i as ke,d as T,t as z,a as h,c as W,m as E,b as A,e as q,g as ee}from"../chunks/index.DNMS-ut8.js";import{D as ze,e as Fe,s as Me,Q as te,p as Te,C as K,a as oe,r as le,b as Ee}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.uvly4aNM.js";import{w as Ae}from"../chunks/entry.Ckhzav-Z.js";import{h as X,p as qe}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{D as Ce}from"../chunks/Dropdown.Bg7V68XC.js";import{p as Re}from"../chunks/stores.CSc8nk_7.js";import{G as De}from"../chunks/Grid.acKet6UM.js";import{Q as ne}from"../chunks/getCompletedData.kVsdAtcg.js";import{B as pe}from"../chunks/BarChart.BTX0l4Zs.js";import{L as Se}from"../chunks/LineChart.BLyeln_-.js";function Ie(p){let t,i=d.title+"",e;return{c(){t=Q("h1"),e=xe(i),this.h()},l(s){t=N(s,"H1",{class:!0});var r=he(t);e=we(r,i),r.forEach(f),this.h()},h(){g(t,"class","title")},m(s,r){c(s,t,r),Y(t,e)},p:P,d(s){s&&f(t)}}}function He(p){return{c(){this.h()},l(t){this.h()},h(){document.title="Evidence"},m:P,p:P,d:P}}function Ne(p){let t,i,e,s,r;return document.title=t=d.title,{c(){i=x(),e=Q("meta"),s=x(),r=Q("meta"),this.h()},l(a){i=w(a),e=N(a,"META",{property:!0,content:!0}),s=w(a),r=N(a,"META",{name:!0,content:!0}),this.h()},h(){var a,o;g(e,"property","og:title"),g(e,"content",((a=d.og)==null?void 0:a.title)??d.title),g(r,"name","twitter:title"),g(r,"content",((o=d.og)==null?void 0:o.title)??d.title)},m(a,o){c(a,i,o),c(a,e,o),c(a,s,o),c(a,r,o)},p(a,o){o&0&&t!==(t=d.title)&&(document.title=t)},d(a){a&&(f(i),f(e),f(s),f(r))}}}function Qe(p){var r,a;let t,i,e=(d.description||((r=d.og)==null?void 0:r.description))&&Ue(),s=((a=d.og)==null?void 0:a.image)&&Ve();return{c(){e&&e.c(),t=x(),s&&s.c(),i=Z()},l(o){e&&e.l(o),t=w(o),s&&s.l(o),i=Z()},m(o,$){e&&e.m(o,$),c(o,t,$),s&&s.m(o,$),c(o,i,$)},p(o,$){var u,F;(d.description||(u=d.og)!=null&&u.description)&&e.p(o,$),(F=d.og)!=null&&F.image&&s.p(o,$)},d(o){o&&(f(t),f(i)),e&&e.d(o),s&&s.d(o)}}}function Ue(p){let t,i,e,s,r;return{c(){t=Q("meta"),i=x(),e=Q("meta"),s=x(),r=Q("meta"),this.h()},l(a){t=N(a,"META",{name:!0,content:!0}),i=w(a),e=N(a,"META",{property:!0,content:!0}),s=w(a),r=N(a,"META",{name:!0,content:!0}),this.h()},h(){var a,o,$;g(t,"name","description"),g(t,"content",d.description??((a=d.og)==null?void 0:a.description)),g(e,"property","og:description"),g(e,"content",((o=d.og)==null?void 0:o.description)??d.description),g(r,"name","twitter:description"),g(r,"content",(($=d.og)==null?void 0:$.description)??d.description)},m(a,o){c(a,t,o),c(a,i,o),c(a,e,o),c(a,s,o),c(a,r,o)},p:P,d(a){a&&(f(t),f(i),f(e),f(s),f(r))}}}function Ve(p){let t,i,e;return{c(){t=Q("meta"),i=x(),e=Q("meta"),this.h()},l(s){t=N(s,"META",{property:!0,content:!0}),i=w(s),e=N(s,"META",{name:!0,content:!0}),this.h()},h(){var s,r;g(t,"property","og:image"),g(t,"content",oe((s=d.og)==null?void 0:s.image)),g(e,"name","twitter:image"),g(e,"content",oe((r=d.og)==null?void 0:r.image))},m(s,r){c(s,t,r),c(s,i,r),c(s,e,r)},p:P,d(s){s&&(f(t),f(i),f(e))}}}function fe(p){let t,i;return t=new ne({props:{queryID:"zones",queryResult:p[0]}}),{c(){q(t.$$.fragment)},l(e){A(t.$$.fragment,e)},m(e,s){E(t,e,s),i=!0},p(e,s){const r={};s&1&&(r.queryResult=e[0]),t.$set(r)},i(e){i||(h(t.$$.fragment,e),i=!0)},o(e){z(t.$$.fragment,e),i=!1},d(e){T(t,e)}}}function _e(p){let t,i;return t=new ne({props:{queryID:"evol",queryResult:p[1]}}),{c(){q(t.$$.fragment)},l(e){A(t.$$.fragment,e)},m(e,s){E(t,e,s),i=!0},p(e,s){const r={};s&2&&(r.queryResult=e[1]),t.$set(r)},i(e){i||(h(t.$$.fragment,e),i=!0)},o(e){z(t.$$.fragment,e),i=!1},d(e){T(t,e)}}}function je(p){let t,i,e,s;return t=new pe({props:{data:p[1],x:"annee",xFmt:"yyyy",sort:"false",y:"surface_mediane",series:"type_bien",type:"grouped",title:"Surface médiane",yFmt:'0 "m²"',seriesColors:{Appartement:"#3b7fc4",Maison:"#d97706"}}}),e=new pe({props:{data:p[1],x:"annee",xFmt:"yyyy",sort:"false",y:"nb_ventes",series:"type_bien",type:"grouped",title:"Nombre de ventes",yFmt:"#,##0",seriesColors:{Appartement:"#3b7fc4",Maison:"#d97706"}}}),{c(){q(t.$$.fragment),i=x(),q(e.$$.fragment)},l(r){A(t.$$.fragment,r),i=w(r),A(e.$$.fragment,r)},m(r,a){E(t,r,a),c(r,i,a),E(e,r,a),s=!0},p(r,a){const o={};a&2&&(o.data=r[1]),t.$set(o);const $={};a&2&&($.data=r[1]),e.$set($)},i(r){s||(h(t.$$.fragment,r),h(e.$$.fragment,r),s=!0)},o(r){z(t.$$.fragment,r),z(e.$$.fragment,r),s=!1},d(r){r&&f(i),T(t,r),T(e,r)}}}function ce(p){let t,i;return t=new ne({props:{queryID:"ecarts",queryResult:p[2]}}),{c(){q(t.$$.fragment)},l(e){A(t.$$.fragment,e)},m(e,s){E(t,e,s),i=!0},p(e,s){const r={};s&4&&(r.queryResult=e[2]),t.$set(r)},i(e){i||(h(t.$$.fragment,e),i=!0)},o(e){z(t.$$.fragment,e),i=!1},d(e){T(t,e)}}}function Ge(p){let t,i,e,s,r,a,o,$,u,F,M,k;return t=new K({props:{id:"code_departement",title:"Département"}}),e=new K({props:{id:"prix_appart",title:"Appartement",fmt:'#,##0 "€/m²"'}}),r=new K({props:{id:"prix_maison",title:"Maison",fmt:'#,##0 "€/m²"'}}),o=new K({props:{id:"ecart",title:"Écart maison / appart.",contentType:"delta",fmt:"pct1"}}),u=new K({props:{id:"ventes_appart",title:"Ventes appart.",fmt:"#,##0"}}),M=new K({props:{id:"ventes_maison",title:"Ventes maison",fmt:"#,##0"}}),{c(){q(t.$$.fragment),i=x(),q(e.$$.fragment),s=x(),q(r.$$.fragment),a=x(),q(o.$$.fragment),$=x(),q(u.$$.fragment),F=x(),q(M.$$.fragment)},l(m){A(t.$$.fragment,m),i=w(m),A(e.$$.fragment,m),s=w(m),A(r.$$.fragment,m),a=w(m),A(o.$$.fragment,m),$=w(m),A(u.$$.fragment,m),F=w(m),A(M.$$.fragment,m)},m(m,b){E(t,m,b),c(m,i,b),E(e,m,b),c(m,s,b),E(r,m,b),c(m,a,b),E(o,m,b),c(m,$,b),E(u,m,b),c(m,F,b),E(M,m,b),k=!0},p:P,i(m){k||(h(t.$$.fragment,m),h(e.$$.fragment,m),h(r.$$.fragment,m),h(o.$$.fragment,m),h(u.$$.fragment,m),h(M.$$.fragment,m),k=!0)},o(m){z(t.$$.fragment,m),z(e.$$.fragment,m),z(r.$$.fragment,m),z(o.$$.fragment,m),z(u.$$.fragment,m),z(M.$$.fragment,m),k=!1},d(m){m&&(f(i),f(s),f(a),f($),f(F)),T(t,m),T(e,m),T(r,m),T(o,m),T(u,m),T(M,m)}}}function Le(p){let t,i,e,s,r,a,o,$,u,F,M,k,m,b,B='<a href="#écart-par-département-dernière-année">Écart par département (dernière année)</a>',G,D,V="Un écart positif signifie que le m² des maisons est plus cher que celui des appartements.",S,I,H,L,C=typeof d<"u"&&d.title&&d.hide_title!==!0&&Ie();function j(n,l){return typeof d<"u"&&d.title?Ne:He}let U=j()(p),R=typeof d=="object"&&Qe(),y=p[0]&&fe(p);o=new Ce({props:{data:p[0],name:"zone",value:"zone",title:"Zone",defaultValue:"France"}});let v=p[1]&&_e(p);F=new Se({props:{data:p[1],x:"annee",xFmt:"yyyy",sort:"false",y:"prix_m2_median",series:"type_bien",markers:"true",title:"Prix médian au m²",yFmt:'#,##0 "€/m²"',seriesColors:{Appartement:"#3b7fc4",Maison:"#d97706"}}}),k=new De({props:{cols:"2",$$slots:{default:[je]},$$scope:{ctx:p}}});let _=p[2]&&ce(p);return H=new ze({props:{data:p[2],rows:"20",$$slots:{default:[Ge]},$$scope:{ctx:p}}}),{c(){C&&C.c(),t=x(),U.c(),i=Q("meta"),e=Q("meta"),R&&R.c(),s=Z(),r=x(),y&&y.c(),a=x(),q(o.$$.fragment),$=x(),v&&v.c(),u=x(),q(F.$$.fragment),M=x(),q(k.$$.fragment),m=x(),b=Q("h2"),b.innerHTML=B,G=x(),D=Q("p"),D.textContent=V,S=x(),_&&_.c(),I=x(),q(H.$$.fragment),this.h()},l(n){C&&C.l(n),t=w(n);const l=ue("svelte-2igo1p",document.head);U.l(l),i=N(l,"META",{name:!0,content:!0}),e=N(l,"META",{name:!0,content:!0}),R&&R.l(l),s=Z(),l.forEach(f),r=w(n),y&&y.l(n),a=w(n),A(o.$$.fragment,n),$=w(n),v&&v.l(n),u=w(n),A(F.$$.fragment,n),M=w(n),A(k.$$.fragment,n),m=w(n),b=N(n,"H2",{class:!0,id:!0,"data-svelte-h":!0}),se(b)!=="svelte-bwxfqg"&&(b.innerHTML=B),G=w(n),D=N(n,"P",{class:!0,"data-svelte-h":!0}),se(D)!=="svelte-1i9l8fg"&&(D.textContent=V),S=w(n),_&&_.l(n),I=w(n),A(H.$$.fragment,n),this.h()},h(){g(i,"name","twitter:card"),g(i,"content","summary_large_image"),g(e,"name","twitter:site"),g(e,"content","@evidence_dev"),g(b,"class","markdown"),g(b,"id","écart-par-département-dernière-année"),g(D,"class","markdown")},m(n,l){C&&C.m(n,l),c(n,t,l),U.m(document.head,null),Y(document.head,i),Y(document.head,e),R&&R.m(document.head,null),Y(document.head,s),c(n,r,l),y&&y.m(n,l),c(n,a,l),E(o,n,l),c(n,$,l),v&&v.m(n,l),c(n,u,l),E(F,n,l),c(n,M,l),E(k,n,l),c(n,m,l),c(n,b,l),c(n,G,l),c(n,D,l),c(n,S,l),_&&_.m(n,l),c(n,I,l),E(H,n,l),L=!0},p(n,[l]){typeof d<"u"&&d.title&&d.hide_title!==!0&&C.p(n,l),U.p(n,l),typeof d=="object"&&R.p(n,l),n[0]?y?(y.p(n,l),l&1&&h(y,1)):(y=fe(n),y.c(),h(y,1),y.m(a.parentNode,a)):y&&(ee(),z(y,1,1,()=>{y=null}),W());const ae={};l&1&&(ae.data=n[0]),o.$set(ae),n[1]?v?(v.p(n,l),l&2&&h(v,1)):(v=_e(n),v.c(),h(v,1),v.m(u.parentNode,u)):v&&(ee(),z(v,1,1,()=>{v=null}),W());const re={};l&2&&(re.data=n[1]),F.$set(re);const ie={};l&1073741826&&(ie.$$scope={dirty:l,ctx:n}),k.$set(ie),n[2]?_?(_.p(n,l),l&4&&h(_,1)):(_=ce(n),_.c(),h(_,1),_.m(I.parentNode,I)):_&&(ee(),z(_,1,1,()=>{_=null}),W());const J={};l&4&&(J.data=n[2]),l&1073741824&&(J.$$scope={dirty:l,ctx:n}),H.$set(J)},i(n){L||(h(y),h(o.$$.fragment,n),h(v),h(F.$$.fragment,n),h(k.$$.fragment,n),h(_),h(H.$$.fragment,n),L=!0)},o(n){z(y),z(o.$$.fragment,n),z(v),z(F.$$.fragment,n),z(k.$$.fragment,n),z(_),z(H.$$.fragment,n),L=!1},d(n){n&&(f(t),f(r),f(a),f($),f(u),f(M),f(m),f(b),f(G),f(D),f(S),f(I)),C&&C.d(n),U.d(n),f(i),f(e),R&&R.d(n),f(s),y&&y.d(n),T(o,n),v&&v.d(n),T(F,n),T(k,n),_&&_.d(n),T(H,n)}}}const d={title:"Maisons vs Appartements"};function Oe(p,t,i){let e,s;me(p,Re,_=>i(18,e=_)),me(p,le,_=>i(23,s=_));let{data:r}=t,{data:a={},customFormattingSettings:o,__db:$,inputs:u}=r;be(le,s="aaed5215fb995b2dbcc92bf328cbd282",s);let F=Fe(Ae(u));$e(F.subscribe(_=>i(5,u=_))),ye(Ee,{getCustomFormats:()=>o.customFormats||[]});const M=(_,n)=>qe($.query,_,{query_name:n});Me(M),e.params,ve(()=>!0);let k={initialData:void 0,initialError:void 0},m=X`select 'France' as zone, 0 as ordre
union all
select distinct code_departement, 1 from dvf.departements
order by ordre, zone`,b=`select 'France' as zone, 0 as ordre
union all
select distinct code_departement, 1 from dvf.departements
order by ordre, zone`;a.zones_data&&(a.zones_data instanceof Error?k.initialError=a.zones_data:k.initialData=a.zones_data,a.zones_columns&&(k.knownColumns=a.zones_columns));let B,G=!1;const D=te.createReactive({callback:_=>{i(0,B=_)},execFn:M},{id:"zones",...k});D(b,{noResolve:m,...k}),globalThis[Symbol.for("zones")]={get value(){return B}};let V={initialData:void 0,initialError:void 0},S=X`select make_date(annee::int, 1, 1) as annee, type_bien, prix_m2_median, surface_mediane, nb_ventes
from dvf.departements
where code_departement = '${u.zone.value}'
union all
select make_date(annee::int, 1, 1), type_bien, prix_m2_median, surface_mediane, nb_ventes
from dvf.national
where '${u.zone.value}' = 'France'
order by annee, type_bien`,I=`select make_date(annee::int, 1, 1) as annee, type_bien, prix_m2_median, surface_mediane, nb_ventes
from dvf.departements
where code_departement = '${u.zone.value}'
union all
select make_date(annee::int, 1, 1), type_bien, prix_m2_median, surface_mediane, nb_ventes
from dvf.national
where '${u.zone.value}' = 'France'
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
order by ecart desc`;a.ecarts_data&&(a.ecarts_data instanceof Error?j.initialError=a.ecarts_data:j.initialData=a.ecarts_data,a.ecarts_columns&&(j.knownColumns=a.ecarts_columns));let R,y=!1;const v=te.createReactive({callback:_=>{i(2,R=_)},execFn:M},{id:"ecarts",...j});return v(U,{noResolve:O,...j}),globalThis[Symbol.for("ecarts")]={get value(){return R}},p.$$set=_=>{"data"in _&&i(3,r=_.data)},p.$$.update=()=>{p.$$.dirty&8&&i(4,{data:a={},customFormattingSettings:o,__db:$}=r,a),p.$$.dirty&16&&Te.set(Object.keys(a).length>0),p.$$.dirty&262144&&e.params,p.$$.dirty&960&&(m||!G?m||(D(b,{noResolve:m,...k}),i(9,G=!0)):D(b,{noResolve:m})),p.$$.dirty&32&&i(11,S=X`select make_date(annee::int, 1, 1) as annee, type_bien, prix_m2_median, surface_mediane, nb_ventes
from dvf.departements
where code_departement = '${u.zone.value}'
union all
select make_date(annee::int, 1, 1), type_bien, prix_m2_median, surface_mediane, nb_ventes
from dvf.national
where '${u.zone.value}' = 'France'
order by annee, type_bien`),p.$$.dirty&32&&i(12,I=`select make_date(annee::int, 1, 1) as annee, type_bien, prix_m2_median, surface_mediane, nb_ventes
from dvf.departements
where code_departement = '${u.zone.value}'
union all
select make_date(annee::int, 1, 1), type_bien, prix_m2_median, surface_mediane, nb_ventes
from dvf.national
where '${u.zone.value}' = 'France'
order by annee, type_bien`),p.$$.dirty&15360&&(S||!L?S||(C(I,{noResolve:S,...V}),i(13,L=!0)):C(I,{noResolve:S})),p.$$.dirty&245760&&(O||!y?O||(v(U,{noResolve:O,...j}),i(17,y=!0)):v(U,{noResolve:O}))},i(7,m=X`select 'France' as zone, 0 as ordre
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
order by ecart desc`),[B,H,R,r,a,u,k,m,b,G,V,S,I,L,j,O,U,y,e]}class at extends ge{constructor(t){super(),ke(this,t,Oe,Le,de,{data:3})}}export{at as component};
