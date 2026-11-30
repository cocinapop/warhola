/* WARHOLA · TV: código compartido por tv.html (pantalla) y control.html (celular).
   Lee los datos de Supabase desde tienda.js (window.WARHOLA_TIENDA.supabase). Si no hay,
   funciona igual entre pestañas del mismo navegador (BroadcastChannel) para probar. */
(function(){
var T=window.WARHOLA_TIENDA||{},C=T.supabase||{},W=window.WARHOLA_TV={};
W.on=!!(C.url&&C.anonKey);
function H(){var h={apikey:C.anonKey,"Content-Type":"application/json"};if(C.anonKey.indexOf("sb_")!==0)h.Authorization="Bearer "+C.anonKey;return h}
function U(){return C.url.replace(/\/$/,"")+"/rest/v1/tv_estado"}
var bc=window.BroadcastChannel?new BroadcastChannel("warhola-tv"):null;
W.sala=function(){var q=new URLSearchParams(location.search).get("sala");if(q)return q.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8);var s="";try{s=localStorage.getItem("warhola.sala")||""}catch(e){}if(!s){s=Math.random().toString(36).slice(2,6).toUpperCase();try{localStorage.setItem("warhola.sala",s)}catch(e){}}return s};
W.send=function(sala,est){est.sala=sala;est.actualizado=new Date().toISOString();if(bc)bc.postMessage(est);if(!W.on)return Promise.resolve();return fetch(U()+"?on_conflict=sala",{method:"POST",headers:Object.assign(H(),{Prefer:"resolution=merge-duplicates,return=minimal"}),body:JSON.stringify(est)})};
W.listen=function(sala,cb){var last="";function got(e){if(!e||e.sala!==sala)return;var k=[e.modo,e.edicion,e.botanico,e.actualizado,JSON.stringify(e.datos||0)].join("|");if(k===last)return;last=k;cb(e)}
if(bc)bc.onmessage=function(m){got(m.data)};
function poll(){fetch(U()+"?select=*&sala=eq."+encodeURIComponent(sala),{headers:H(),cache:"no-store"}).then(function(r){return r.ok?r.json():[]}).then(function(a){got(a[0])}).catch(function(){})}
if(W.on){poll();setInterval(poll,1500)}};
W.eds=function(cb){var ids=(window.WARHOLA_INDICE||[]).map(function(e){return e.id}),n=ids.length;if(!n)return cb({});ids.forEach(function(id){var s=document.createElement("script");s.src="ediciones/"+id+".js";s.onload=s.onerror=function(){if(!--n){var D=window.WARHOLA_EDICIONES||{};Object.keys(D).forEach(function(k){if(!D[k].id)D[k].id=k});cb(D)}};document.head.appendChild(s)})};
W.bots=function(cb){fetch("laboratorio.js").then(function(r){return r.text()}).then(function(t){var a=[],re=/\bb\("([\w-]+)","([^"]+)"/g,m;while(m=re.exec(t))if(m[1]!=="id")a.push({id:m[1],n:m[2]});cb(a)}).catch(function(){cb([])})};
W.peek=function(sala,cb){if(!W.on)return cb(undefined);fetch(U()+"?select=actualizado&sala=eq."+encodeURIComponent(sala+":tv"),{headers:H(),cache:"no-store"}).then(function(r){return r.ok?r.json():[]}).then(function(a){cb(a[0]?Date.now()-new Date(a[0].actualizado).getTime():null)}).catch(function(){cb(null)})};
W.hero=function(E){var im=E.imagenes||{},f=im.hero||im.bottle;return f?(E.imgBase||"img/"+E.id+"/")+f:""};
})();
