/* WARHOLA · "Charlie lee tus elecciones". Motor local de lectura y recomendación.
   No usa internet, cuentas ni servicios pagos: cruza lo que la persona marcó (aromas, boca, pirámide,
   diagrama de la huella, acordes) con los datos de cada edición y arma comentarios y un perfil personal. */
(function(){
var CAN={"Resina y raíz":"Resina","Dulce":"Dulzor","Vegetal":"Herbal"};
function canon(n){return CAN[n]||n}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function noteOf(E,x){var N=E.notas||[];for(var i=0;i<N.length;i++)if(N[i].id===x)return N[i];return null}
function famOf(E,id){var F=E.familias||[];for(var i=0;i<F.length;i++)if(F[i].id===id)return F[i];return null}
function lista(a){if(a.length<2)return a.join("");return a.slice(0,-1).join(", ")+" y "+a[a.length-1]}
function minus(s){return s?s.charAt(0).toLowerCase()+s.slice(1):s}
function arquetipo(ax){if(ax.length<3)return null;var s=0,mx=0,mn=9;ax.forEach(function(a){s+=a.v;if(a.v>mx)mx=a.v;if(a.v<mn)mn=a.v});var av=s/ax.length,sp=mx-mn;
 var ras=sp>=3?"de gustos marcados":(av>=3.8?"intenso":(av<=2.4?"suave":"parejo"));
 return{nombre:"Paladar "+ax[0].n+(ax[1]&&ax[1].v>=3?" y "+ax[1].n:""),rasgos:ras}}
function data(ED,E,st){
 if(!E||!(E.ejes||[]).length)return null;st=st||{};
 var vals=st.rd||[],ax=E.ejes.map(function(e,i){return{n:e[0],c:canon(e[0]),v:+vals[i]||0}}).filter(function(a){return a.v>0}).sort(function(a,b){return b.v-a.v});
 var ids=[],seen={};[].concat(st.n||[],st.b||[],st.rn||[]).forEach(function(i){if(!seen[i]){seen[i]=1;ids.push(i)}});
 var nombres=ids.map(function(i){var n=noteOf(E,i);return n?n.l:null}).filter(Boolean);
 var coll=st.coll||[],pref={};ax.forEach(function(a){if(a.v>=3)pref[a.c]=a.v});
 if(!Object.keys(pref).length&&ax.length)ax.forEach(function(a){pref[a.c]=a.v});
 var best=null;
 if(Object.keys(pref).length){Object.keys(ED).forEach(function(k){var X=ED[k];if(k===E.id||k[0]==="_"||!(X.ejes||[]).length)return;
  var sh=[],sc=0;X.ejes.forEach(function(e){var c=canon(e[0]);if(pref[c]){sc+=pref[c];sh.push(e[0])}});
  if(sc>0&&(!best||sc>best.sc))best={id:k,X:X,sc:sc,sh:sh}})}
 var q=(E.cocteleria||[])[st.ck||0]||(E.cocteleria||[])[0]||null,arq=arquetipo(ax),top=ax.slice(0,2),low=ax.length>2?ax[ax.length-1]:null,t=[];
 t.push("Esto es lo que encontraste en "+(E.sub||E.marca||"esta edición")+".");
 if(arq)t.push("Tu perfil: "+arq.nombre+", "+arq.rasgos+".");
 if(top.length)t.push("Tu paladar puntuó más alto en "+lista(top.map(function(a){return a.n+" "+a.v+"/5"}))+(low&&low.v<top[0].v?"; lo que menos te llamó fue "+low.n+" ("+low.v+"/5)":"")+".");
 if(nombres.length)t.push("Reconociste "+nombres.length+(nombres.length>1?" aromas":" aroma")+(nombres.length>=2?", como "+lista(nombres.slice(0,3)):": "+nombres[0])+".");
 if(coll.length)t.push("Descubriste "+(coll.length>1?coll.length+" acordes: ":"un acorde: ")+lista(coll)+".");
 if(q&&q.nombre)t.push("Para tomarlo, te recomiendo "+q.nombre+(q.cristaleria?" ("+minus(q.cristaleria)+")":"")+".");
 var rec=best?{id:best.id,sub:best.X.sub||best.id,tagline:best.X.tagline||"",comparte:best.sh,razon:"comparte "+lista(best.sh)+" con lo que más te gustó"}:null;
 if(rec)t.push("Si querés seguir explorando, la próxima probá "+rec.sub+": "+rec.razon+".");
 t.push("Disfrutalo con calma.");
 return{texto:t,rec:rec,coctel:q,ejes:ax,aromas:nombres,acordes:coll,arquetipo:arq}}
/* Lecturas por etapa: devuelve un comentario (una sola vez por etapa y edición) o null. mem guarda lo ya dicho. */
function leer(ED,E,st,a,mem){if(!E||!st)return null;mem=mem||{};var K=E.id+"|"+a+"|",n=st.n||[],b=st.b||[],rn=st.rn||[],P=st.P||[],m;
 function once(k){if(mem[K+k])return false;mem[K+k]=1;return true}
 if(a===1&&n.length>=3&&!mem[K+"fam"]){var c={},tot=0;n.forEach(function(i){var o=noteOf(E,i);if(o){c[o.f]=(c[o.f]||0)+1;tot++}});
  var ks=Object.keys(c).sort(function(x,y){return c[y]-c[x]}),f=famOf(E,ks[0]),usadas=ks.length;
  var libres=(E.familias||[]).filter(function(x){return x.m==="n"&&!c[x.id]});
  if(f&&tot>=3){once("fam");m=c[ks[0]]/tot>=.6?"Vas derecho por "+minus(f.nm)+": "+c[ks[0]]+" de tus "+tot+" aromas son de esa familia.":"Tu nariz va por varios lados: "+lista(ks.map(function(x){var q=famOf(E,x);return q?minus(q.nm):x}))+".";
   if(libres.length)m+=" Todavía no pasaste por "+minus(libres[0].nm)+".";return m}}
 if(a===2&&b.length>=1&&!mem[K+"boca"]){var fb={};b.forEach(function(i){var o=noteOf(E,i);if(o)fb[o.f]=1});var fn={};n.forEach(function(i){var o=noteOf(E,i);if(o)fn[o.f]=1});
  var nb=Object.keys(fb).map(function(x){var q=famOf(E,x);return q?minus(q.nm):null}).filter(Boolean);
  if(rn.length>=1&&once("boca")){var rr=rn.map(function(i){var o=noteOf(E,i);return o?o.l:null}).filter(Boolean);return rr.length?"Lo que olías, lo sentiste también en la boca: "+lista(rr.slice(0,3))+". Eso es un aroma que se sostiene.":null}
  if(nb.length&&once("boca")){var nf=Object.keys(fn).map(function(x){var q=famOf(E,x);return q?minus(q.nm):null}).filter(Boolean);return "Tu boca fue hacia "+lista(nb)+(nf.length?", después de que tu nariz se fue por "+lista(nf):"")+". Así se arma el perfil de esta copa."}}
 if(a===3&&!mem[K+"pir"]){var T=E.piramide||[],placed=0,hits=0;P.forEach(function(arr,i){(arr||[]).forEach(function(id){placed++;if(T[i]&&(T[i].n||[]).indexOf(id)>=0)hits++})});
  if(placed>=4&&once("pir"))return "Ubicaste "+placed+" aromas en la pirámide y "+hits+" coinciden con cómo sube y baja esta copa. "+(hits/placed>=.7?"¡Tenés muy buena nariz!":"Cada nariz ordena distinto: eso es lo lindo.")}
 if(a===5&&!mem[K+"huella"]){var vals=st.rd||[],ax=(E.ejes||[]).map(function(e,i){return{n:e[0],v:+vals[i]||0}}).filter(function(x){return x.v>0}).sort(function(x,y){return y.v-x.v});
  if(vals.length&&ax.length>=(E.ejes||[]).length&&once("huella")){var ar=arquetipo(ax);return ar?"Con tu huella, tu perfil es "+ar.nombre+", "+ar.rasgos+".":null}}
 if(a===6&&!mem[K+"coc"]){var vv=st.rd||[],x2=(E.ejes||[]).map(function(e,i){return{n:e[0],v:+vv[i]||0}}).filter(function(x){return x.v>0}).sort(function(x,y){return y.v-x.v}),q=(E.cocteleria||[])[st.ck||0];
  if(q&&x2.length&&once("coc"))return "Este cóctel resalta tu "+minus(x2[0].n)+", lo que más puntuaste."}
 return null}
function html(ED,E,st){var d=data(ED,E,st);if(!d)return"";
 return'<style>@keyframes pfi{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}.pfl{opacity:0;animation:pfi .6s forwards}</style><div class="card" style="margin:14px 0;border:1px solid var(--gold,#caa055)"><h3 class="serif" style="margin:0 0 8px">Charlie te cuenta tu perfil</h3>'+
 d.texto.map(function(p,i){return'<p class="pfl" style="margin:0 0 8px;line-height:1.5;animation-delay:'+(0.5+i*0.7).toFixed(1)+'s">'+esc(p)+'</p>'}).join("")+
 (d.rec?'<p class="pfl" style="margin:10px 0 0;animation-delay:'+(0.5+d.texto.length*0.7).toFixed(1)+'s"><b>Tu próxima Warhola:</b> '+esc(d.rec.sub)+'</p>':"")+'</div>'}
window.WARHOLA_PERFIL={data:data,html:html,leer:leer,arquetipo:arquetipo};
})();
