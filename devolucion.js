/* WARHOLA · "Tu devolución": secuencia animada que cuenta la cata (puntaje, nariz, acordes, huella, qué te faltó y tu próxima edición).
   Solo usa datos y fotos que ya tiene la app. Pensada para la tele: pasa sola, un toque/OK avanza. */
(function(){
var CSS='#dv{position:fixed;inset:0;z-index:6;background:#0d0b0a;color:#f5eedf;font-family:Georgia,serif;opacity:0;pointer-events:none;transition:opacity .8s;overflow:hidden}#dv.on{opacity:1}'+
'#dv .bg{position:absolute;inset:-5%;background-size:cover;background-position:center;filter:blur(3vmin) brightness(.28)}'+
'#dv .sl{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:5vmin;animation:dvin .7s both}'+
'@keyframes dvin{from{opacity:0;transform:translateY(3vmin)}to{opacity:1;transform:none}}'+
'#dv .k{font:3vmin system-ui,sans-serif;letter-spacing:.35em;text-transform:uppercase;color:var(--ac,#caa055);margin-bottom:2.5vmin}'+
'#dv h1{font-weight:400;font-size:7.4vmin;line-height:1.1;max-width:90vw}#dv h2{font-weight:400;font-style:italic;font-size:4vmin;color:var(--ac,#caa055);margin-top:2vmin;max-width:88vw}'+
'#dv .big{font-size:24vmin;line-height:1;color:var(--ac,#caa055);margin:1vmin 0}#dv .chip{display:inline-block;margin-top:2vmin;font:3.4vmin system-ui,sans-serif;border:1px solid var(--ac,#caa055);border-radius:99px;padding:1vmin 3vmin}'+
'#dv .grid{display:flex;flex-wrap:wrap;justify-content:center;gap:2.4vmin;margin-top:4vmin;max-width:92vw}'+
'#dv .c{width:15vmin;text-align:center;opacity:0;animation:dvpop .6s cubic-bezier(.2,1.4,.4,1) forwards}#dv .c img{width:14vmin;height:14vmin;border-radius:50%;object-fit:cover;border:.5vmin solid var(--ac,#caa055);box-shadow:0 0 3vmin rgba(0,0,0,.7)}#dv .c span{display:block;font:2.3vmin Georgia,serif;margin-top:.6vmin}'+
'@keyframes dvpop{from{opacity:0;transform:scale(.3) rotate(-12deg)}to{opacity:1;transform:none}}'+
'#dv .row{display:flex;align-items:center;justify-content:center;gap:2.4vmin;margin-top:3vmin;opacity:0;animation:dvrise .8s forwards}#dv .row img{width:11vmin;height:11vmin;border-radius:50%;object-fit:cover;border:.4vmin solid var(--ac,#caa055)}#dv .row b{font:400 5.4vmin Georgia,serif;color:var(--ac,#caa055)}#dv .row em{font:italic 3.8vmin Georgia,serif;margin-left:1vmin}'+
'#dv .row .q{width:11vmin;height:11vmin;border-radius:50%;border:.4vmin dashed var(--ac,#caa055);display:flex;align-items:center;justify-content:center;font:6vmin Georgia,serif;color:var(--ac,#caa055)}'+
'@keyframes dvrise{from{opacity:0;transform:translateY(4vmin)}to{opacity:1;transform:none}}'+
'#dv svg{width:min(78vw,86vmin);display:block}#dv .rg{fill:none;stroke:rgba(255,255,255,.2);stroke-width:1}#dv .rp{fill:var(--ac,#caa055);fill-opacity:.35;stroke:var(--ac,#caa055);stroke-width:3;transform-origin:260px 205px;animation:dvgrow 1.8s .5s cubic-bezier(.2,1,.3,1) both}#dv .rt{fill:#f5eedf;font:17px Georgia,serif}'+
'@keyframes dvgrow{from{transform:scale(0)}to{transform:scale(1)}}'+
'#dv .rec{width:min(80vw,110vmin);height:36vmin;border-radius:2vmin;object-fit:cover;margin-top:3vmin;box-shadow:0 0 6vmin rgba(0,0,0,.8);animation:dvpop .9s both}'+
'#dv .hint{position:absolute;right:3vmin;bottom:2.5vmin;font:2.4vmin system-ui,sans-serif;opacity:.55}#dv .bar{position:absolute;left:0;bottom:0;height:.8vmin;background:var(--ac,#caa055);transition:width .6s}';
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function minus(s){return s?s.charAt(0).toLowerCase()+s.slice(1):s}
function note(E,id){var N=E.notas||[];for(var i=0;i<N.length;i++)if(N[i].id===id)return N[i];return null}
function ff(n){var f=n&&n.foto;return Array.isArray(f)?f[0]:f}
function img(n){return'<img src="img/botanicos/'+esc(ff(n))+'.webp" alt="" onerror="this.style.display=\'none\'">'}
function circ(n,i,lbl){return'<div class="c" style="animation-delay:'+(0.25+i*0.22).toFixed(2)+'s">'+img(n)+(lbl?'<span>'+esc(n.l)+'</span>':"")+'</div>'}
function radar(E,vals){var ej=E.ejes||[],N=ej.length,i,r,p,h='<svg viewBox="0 0 520 420">';
 function pt(i,v,R){var ag=i*6.2832/N-1.5708;return[260+Math.cos(ag)*R*v/5,205+Math.sin(ag)*R*v/5]}
 for(r=1;r<=5;r++){var s=[];for(i=0;i<N;i++){p=pt(i,r,125);s.push(p[0].toFixed(1)+","+p[1].toFixed(1))}h+='<polygon class="rg" points="'+s.join(" ")+'"/>'}
 for(i=0;i<N;i++){var e=pt(i,5,125),l=pt(i,5,152),c=Math.cos(i*6.2832/N-1.5708);h+='<line class="rg" x1="260" y1="205" x2="'+e[0].toFixed(1)+'" y2="'+e[1].toFixed(1)+'"/><text class="rt" x="'+l[0].toFixed(1)+'" y="'+(l[1]+5).toFixed(1)+'" text-anchor="'+(Math.abs(c)<.2?"middle":c>0?"start":"end")+'">'+esc(ej[i][0])+'</text>'}
 var s2=[];for(i=0;i<N;i++){p=pt(i,+vals[i]||0,125);s2.push(p[0].toFixed(1)+","+p[1].toFixed(1))}
 return h+'<polygon class="rp" points="'+s2.join(" ")+'"/></svg>'}
function prep(ED,E,d){
 var P=window.WARHOLA_PERFIL,pd=P&&P.data?P.data(ED,E,{rd:d.rd,n:d.n,b:d.b,rn:d.rn,coll:d.co,ck:d.ck}):null;
 var seen={},ids=[];[].concat(d.n||[],d.b||[],d.rn||[]).forEach(function(i){if(!seen[i]){seen[i]=1;ids.push(i)}});
 var found=ids.map(function(i){return note(E,i)}).filter(Boolean),T=(E.notas||[]).length||1,ratio=found.length/T;
 var co=d.co||[],all=E.acordes||[],got=all.filter(function(a){return co.indexOf(a[2])>=0}),miss=all.filter(function(a){return co.indexOf(a[2])<0});
 var libres=(E.familias||[]).filter(function(f){return f.m==="n"&&!found.some(function(n){return n.f===f.id})});
 return{pd:pd,found:found,T:T,ratio:ratio,got:got,miss:miss,all:all,libres:libres,xp:+d.xp||0,lv:d.lv||"",rd:d.rd||[]}}
function build(ED,E,d,cfg){var m=prep(ED,E,d),S=[],h;
 // 1. puntaje
 S.push({t:5200,html:'<div class="k">Tu cata</div><h1>'+esc(E.sub||E.marca)+'</h1><div class="big" id="dvn">0</div><h2>puntos</h2>'+(m.lv?'<div class="chip">Nivel · '+esc(m.lv)+'</div>':""),on:function(root){var el=root.querySelector("#dvn"),n=0,tgt=m.xp,step=Math.max(1,Math.ceil(tgt/40)),iv=setInterval(function(){n=Math.min(tgt,n+step);el.textContent=n;if(n>=tgt){clearInterval(iv);cfg.sfx.ya()}},45);S.iv=iv}});
 // 2. nariz
 var rk=m.ratio>=.7?"Tu nariz fue de perfumista":(m.ratio>=.45?"Tenés nariz de sommelier":"Tu nariz está despertando");
 S.push({t:6800,html:'<div class="k">Tu nariz</div><h1>'+rk+'</h1><h2>Reconociste '+m.found.length+' de '+m.T+' aromas</h2><div class="grid">'+m.found.slice(0,12).map(function(n,i){return circ(n,i,i<8)}).join("")+'</div>',on:function(){cfg.sfx.nota()}});
 // 3. acordes
 h='<div class="k">Tus acordes</div><h1>'+(m.got.length?'Descubriste '+m.got.length+' de '+m.all.length:'Todavía no descubriste acordes')+'</h1>';
 m.got.slice(0,4).forEach(function(a,i){var A=note(E,a[0]),B=note(E,a[1]);h+='<div class="row" style="animation-delay:'+(0.6+i*0.9).toFixed(1)+'s">'+(A?img(A):"")+'<b>+</b>'+(B?img(B):"")+'<em>'+esc(a[2])+'</em></div>'});
 if(!m.got.length)h+='<h2>Hay parejas de aromas que se llevan bien: la próxima, buscalas.</h2>';
 S.push({t:Math.max(5500,2200+Math.min(4,m.got.length)*1000),html:h,on:function(){if(m.got.length)cfg.sfx.acorde()}});
 // 4. huella
 if(m.pd&&m.pd.ejes.length){var top=m.pd.ejes[0];S.push({t:7000,html:'<div class="k">Tu huella sensorial</div>'+radar(E,m.rd)+'<h1 style="font-size:5.6vmin">'+(m.pd.arquetipo?esc(m.pd.arquetipo.nombre)+'<br><span style="font-size:3.6vmin;font-style:italic;color:var(--ac,#caa055)">'+esc(m.pd.arquetipo.rasgos)+'</span>':'')+'</h1>'+(top?'<div class="chip">Tu eje más alto: '+esc(top.n)+' '+top.v+'/5</div>':""),on:function(){cfg.sfx.acto()}})}
 // 5. para la próxima
 h='<div class="k">Para la próxima</div>';
 if(m.miss.length){h+='<h1>Te faltó descubrir '+m.miss.length+(m.miss.length>1?' acordes':' acorde')+'</h1>';
  m.miss.slice(0,3).forEach(function(a,i){var A=note(E,a[0])||note(E,a[1]);h+='<div class="row" style="animation-delay:'+(0.6+i*0.9).toFixed(1)+'s">'+(A?img(A):"")+'<b>+</b><div class="q">?</div><em>Un acorde con '+esc(A?minus(A.l):"un aroma")+'</em></div>'});
  if(m.libres.length)h+='<h2>Y todavía no pasaste por '+esc(minus(m.libres[0].nm))+'</h2>'}
 else h+='<h1>¡Completaste todos los acordes!</h1><h2>No te quedó nada por descubrir en esta edición.</h2>';
 h+='<h2 style="margin-top:3vmin;font-size:3.2vmin;color:#f5eedf;opacity:.8">Podés volver a probarla o elegir otra edición.</h2>';
 S.push({t:7200,html:h,on:function(){}});
 // 6. próxima edición
 if(m.pd&&m.pd.rec){var r=m.pd.rec,X=ED[r.id];S.push({t:6500,html:'<div class="k">Tu próxima Warhola</div><h1>'+esc(r.sub)+'</h1><img class="rec" src="'+esc(cfg.hero(X))+'" alt=""><h2>'+esc(r.tagline)+'</h2><div class="chip">'+esc(r.razon.charAt(0).toUpperCase()+r.razon.slice(1))+'</div>',on:function(){cfg.sfx.acorde()}})}
 return S}
function play(cfg){var ED=cfg.ED,E=cfg.E,d=cfg.d,root=document.getElementById("dv");
 if(!root){var st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);root=document.createElement("div");root.id="dv";document.body.appendChild(root)}
 var S=build(ED,E,d,cfg),i=-1,T=0,H={on:true,t0:Date.now(),rec:null},fin=false,total=S.length;
 var pd=window.WARHOLA_PERFIL&&WARHOLA_PERFIL.data?WARHOLA_PERFIL.data(ED,E,{rd:d.rd,n:d.n,b:d.b,rn:d.rn,coll:d.co,ck:d.ck}):null;H.rec=pd&&pd.rec?pd.rec.id:"";
 root.innerHTML='<div class="bg" style="background-image:url(\''+esc(cfg.hero(E))+'\')"></div><div id="dvs"></div><div class="hint">Tocá o apretá OK para avanzar</div><div class="bar" id="dvb" style="width:0"></div>';root.className="on";
 function clear(){clearTimeout(T);if(S.iv)clearInterval(S.iv)}
 function finish(){if(fin)return;fin=true;clear();H.on=false;if(cfg.onEnd)cfg.onEnd(H.rec)}
 function next(){clear();i++;if(i>=total){finish();return}var s=S[i];document.getElementById("dvs").innerHTML='<div class="sl">'+s.html+'</div>';document.getElementById("dvb").style.width=Math.round((i+1)*100/total)+"%";if(s.on)s.on(document.getElementById("dvs"));T=setTimeout(next,s.t)}
 H.next=function(){if(!fin)next()};
 H.stop=function(){fin=true;clear();H.on=false;root.className=""};
 next();return H}
window.WARHOLA_DEVOLUCION={play:play,prep:prep};
})();
