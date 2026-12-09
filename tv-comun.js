/* WARHOLA · TV: código compartido por tv.html (pantalla) y control.html (celular).
   Lee los datos de Supabase desde tienda.js (window.WARHOLA_TIENDA.supabase). Si no hay,
   funciona igual entre pestañas del mismo navegador (BroadcastChannel) para probar. */
(function(){
var T=window.WARHOLA_TIENDA||{},C=T.supabase||{},W=window.WARHOLA_TV={};
W.on=!!(C.url&&C.anonKey);
function H(){var h={apikey:C.anonKey,"Content-Type":"application/json"};if(C.anonKey.indexOf("sb_")!==0)h.Authorization="Bearer "+C.anonKey;return h}
function U(){return C.url.replace(/\/$/,"")+"/rest/v1/tv_estado"}
var bc=window.BroadcastChannel?new BroadcastChannel("warhola-tv"):null;
W.sala=function(fresh){var q=new URLSearchParams(location.search).get("sala");if(q)return q.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8);var s="";if(!fresh){try{s=localStorage.getItem("warhola.sala")||""}catch(e){}}if(!s){s=Math.random().toString(36).slice(2,6).toUpperCase();try{localStorage.setItem("warhola.sala",s)}catch(e){}}return s};
W.send=function(sala,est){est.sala=sala;est.actualizado=new Date().toISOString();if(bc)bc.postMessage(est);if(!W.on)return Promise.resolve();return fetch(U()+"?on_conflict=sala",{method:"POST",headers:Object.assign(H(),{Prefer:"resolution=merge-duplicates,return=minimal"}),body:JSON.stringify(est)})};
W.listen=function(sala,cb,cbRows){var last="",rows={},lastR="";
 function main(e){var k=[e.modo,e.edicion,e.botanico,e.actualizado,JSON.stringify(e.datos||0)].join("|");if(k===last)return;last=k;cb(e)}
 function flush(){if(!cbRows)return;var a=Object.keys(rows).map(function(k){return rows[k]}),k=a.map(function(r){return r.sala+"@"+r.actualizado}).sort().join(",");if(k===lastR)return;lastR=k;cbRows(a)}
 function got(e){if(!e||!e.sala)return;if(e.sala===sala)main(e);else if(cbRows&&String(e.sala).indexOf(sala+":p-")===0){rows[e.sala]=e;flush()}}
 if(bc)bc.onmessage=function(m){got(m.data)};
 function poll(){var q=cbRows?"sala=like."+encodeURIComponent(sala)+"*":"sala=eq."+encodeURIComponent(sala);fetch(U()+"?select=*&"+q,{headers:H(),cache:"no-store"}).then(function(r){return r.ok?r.json():[]}).then(function(a){(a||[]).forEach(got)}).catch(function(){})}
 if(W.on){poll();setInterval(poll,1500)}};
W.eds=function(cb){var ids=(window.WARHOLA_INDICE||[]).map(function(e){return e.id}),n=ids.length;if(!n)return cb({});ids.forEach(function(id){var s=document.createElement("script");s.src="ediciones/"+id+".js";s.onload=s.onerror=function(){if(!--n){var D=window.WARHOLA_EDICIONES||{};Object.keys(D).forEach(function(k){if(!D[k].id)D[k].id=k});cb(D)}};document.head.appendChild(s)})};
W.bots=function(cb){fetch("laboratorio.js").then(function(r){return r.text()}).then(function(t){var a=[],re=/\bb\("([\w-]+)","([^"]+)"/g,m;while(m=re.exec(t))if(m[1]!=="id")a.push({id:m[1],n:m[2]});cb(a)}).catch(function(){cb([])})};
W.hero=function(E){var im=E.imagenes||{},f=im.hero||im.bottle;return f?(E.imgBase||"img/"+E.id+"/")+f:""};
})();
