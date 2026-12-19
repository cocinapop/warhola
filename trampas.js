/* WARHOLA · Trampas de Charlie (solo en la cata en grupo). Agrega 3 aromas señuelo a la rueda de la nariz:
   no existen en esa edición. Quien los elige pierde puntos en la tele. Se eligen igual para todos del grupo (según sala + edición).
   Va en index.html después de las ediciones y antes de la app. */
(function(){
var qs=new URLSearchParams(location.search),g=null;try{g=JSON.parse(sessionStorage.getItem("warhola.grp")||"null")}catch(e){}
if(!(qs.get("g")==="1"||g))return;
var ED=window.WARHOLA_EDICIONES||{},id=qs.get("edition")||qs.get("e")||window.WARHOLA_DEFAULT||"bloody",E=ED[id];
if(!E||!E.notas||E.tipo==="licor"||E.tipo==="vodka"||E.__trampas)return;E.__trampas=1;
var sala=(g&&g.sala)||qs.get("tv")||"",h=2166136261,s=sala+"|"+id;
for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}
function rnd(){h^=h<<13;h^=h>>>17;h^=h<<5;return((h>>>0)%100000)/100000}
var mias={},famN=(E.familias||[]).filter(function(f){return f.m==="n"}).map(function(f){return f.id});
E.notas.forEach(function(n){mias[String(n.l).toLowerCase()]=1;[].concat(n.foto).forEach(function(f){mias["f:"+f]=1})});
var pool=[],vistos={};
Object.keys(ED).sort().forEach(function(k){var X=ED[k];if(k===id||!X||!X.notas)return;X.notas.forEach(function(n){if(n.m!=="n")return;var lb=String(n.l).toLowerCase(),f0=[].concat(n.foto)[0];if(mias[lb]||mias["f:"+f0]||vistos[lb]||vistos["f:"+f0])return;vistos[lb]=1;vistos["f:"+f0]=1;pool.push(n)})});
if(pool.length<3||!famN.length)return;
for(var j=pool.length-1;j>0;j--){var r=Math.floor(rnd()*(j+1)),t=pool[j];pool[j]=pool[r];pool[r]=t}
var extra=pool.slice(0,3).map(function(n,k){var c={};for(var p in n)c[p]=n[p];c.id="x"+(k+1);c.m="n";c.f=famN.indexOf(n.f)>=0?n.f:famN[k%famN.length];c.trampa=1;return c});
E.notas=E.notas.concat(extra);
})();
