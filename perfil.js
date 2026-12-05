/* WARHOLA · "Charlie te cuenta tu perfil". Recomendador local: no usa internet, cuentas ni servicios pagos.
   Con lo que la persona marcó (diagrama de la huella, aromas, acordes) arma un texto personal y
   recomienda qué edición probar después, comparando los ejes de sabor de cada edición. */
(function(){
var CAN={"Resina y raíz":"Resina","Dulce":"Dulzor","Vegetal":"Herbal"};
function canon(n){return CAN[n]||n}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function noteOf(E,x){var N=E.notas||[];for(var i=0;i<N.length;i++)if(N[i].id===x)return N[i];return null}
function lista(a){if(a.length<2)return a.join("");return a.slice(0,-1).join(", ")+" y "+a[a.length-1]}
function data(ED,E,st){
 if(!E||!(E.ejes||[]).length)return null;st=st||{};
 var vals=st.rd||[],ax=E.ejes.map(function(e,i){return{n:e[0],c:canon(e[0]),v:+vals[i]||0}}).filter(function(a){return a.v>0}).sort(function(a,b){return b.v-a.v});
 var ids=[],seen={};[].concat(st.n||[],st.b||[],st.rn||[]).forEach(function(i){if(!seen[i]){seen[i]=1;ids.push(i)}});
 var nombres=ids.map(function(i){var n=noteOf(E,i);return n?n.l:null}).filter(Boolean);
 var coll=st.coll||[];
 // preferencias: ejes puntuados; si no puntuó ninguno, familias de aromas elegidos
 var pref={},usa="ejes";ax.forEach(function(a){if(a.v>=3)pref[a.c]=a.v});
 if(!Object.keys(pref).length&&ax.length)ax.forEach(function(a){pref[a.c]=a.v});
 var best=null;
 if(Object.keys(pref).length){Object.keys(ED).forEach(function(k){var X=ED[k];if(k===E.id||k[0]==="_"||!(X.ejes||[]).length)return;
  var sh=[],sc=0;X.ejes.forEach(function(e){var c=canon(e[0]);if(pref[c]){sc+=pref[c];sh.push(e[0])}});
  if(sc>0&&(!best||sc>best.sc))best={id:k,X:X,sc:sc,sh:sh}})}
 var q=(E.cocteleria||[])[st.ck||0]||(E.cocteleria||[])[0]||null;
 var top=ax.slice(0,2),low=ax.length>2?ax[ax.length-1]:null,t=[];
 t.push("Esto es lo que encontraste en "+(E.sub||E.marca||"esta edición")+".");
 if(top.length)t.push("Tu paladar puntuó más alto en "+lista(top.map(function(a){return a.n+" "+a.v+"/5"}))+(low&&low.v<top[0].v?"; lo que menos te llamó fue "+low.n+" ("+low.v+"/5)":"")+".");
 if(nombres.length)t.push("Reconociste "+nombres.length+(nombres.length>1?" aromas":" aroma")+(nombres.length>=2?", como "+lista(nombres.slice(0,3)):": "+nombres[0])+".");
 if(coll.length)t.push("Descubriste "+(coll.length>1?coll.length+" acordes: ":"un acorde: ")+lista(coll)+".");
 if(q&&q.nombre)t.push("Para tomarlo, te recomiendo "+q.nombre+(q.cristaleria?" ("+q.cristaleria.charAt(0).toLowerCase()+q.cristaleria.slice(1)+")":"")+".");
 var rec=best?{id:best.id,sub:best.X.sub||best.id,tagline:best.X.tagline||"",comparte:best.sh,razon:"comparte "+lista(best.sh)+" con lo que más te gustó"}:null;
 if(rec)t.push("Si querés seguir explorando, la próxima probá "+rec.sub+": "+rec.razon+".");
 t.push("Disfrutalo con calma.");
 return{texto:t,rec:rec,coctel:q,ejes:ax,aromas:nombres,acordes:coll}}
function html(ED,E,st){var d=data(ED,E,st);if(!d)return"";
 return'<div class="card" style="margin:14px 0;border:1px solid var(--gold,#caa055)"><h3 class="serif" style="margin:0 0 8px">Charlie te cuenta tu perfil</h3>'+d.texto.map(function(p){return'<p style="margin:0 0 8px;line-height:1.5">'+esc(p)+'</p>'}).join("")+
 (d.rec?'<p style="margin:10px 0 0"><b>Tu próxima Warhola:</b> '+esc(d.rec.sub)+'</p>':"")+'</div>'}
window.WARHOLA_PERFIL={data:data,html:html};
})();
