/* WARHOLA · Rosco Warhola (celular del anfitrión). Duelo por equipos con turnos: el anfitrión juzga con botones.
   Al fallar sale una Carta Charlie (robo, reto o brindis). Al terminar los dos roscos hay un Rosco de oro.
   La respuesta solo la ve el anfitrión; a la pantalla (tele, compu u otro celular) se le manda el estado público. */
(function(){
var D=window.WARHOLA_ROSCO_DATA||{letras:[],preg:{},oro:[],retos:[],brindis:[],lineas:{}},L=D.letras,CO=["#e05500","#2a9df4","#34c759","#ff2d9b","#ffcc00","#9b5de5"];
var ctx=null,S=null,ov=null,tm=null,last=0,salir=0,cfg=null,ver=false;
function rnd(n){return Math.floor(Math.random()*n)}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=rnd(i+1),t=a[i];a[i]=a[j];a[j]=t}return a}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function fmt(ms){var s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/60)+":"+("0"+s%60).slice(-2)}
function pickL(k){var a=D.lineas&&D.lineas[k]||[""];return a[rnd(a.length)]}
function pool(l,m){var a=D.preg[l]||[],f=a.filter(function(p){var d=p.d||2,k=p.c||"g";return m==="clasico"?(k!=="h"&&d<=2):(m==="dificil"?(k!=="h"&&d>=2):d<=2)});if(f.length<2)f=a.filter(function(p){return m==="humor"?true:(p.c||"g")!=="h"});if(f.length<2)f=a;return f}
function nuevo(c){var eq=[0,1].map(function(i){return{n:c.n[i],c:c.c[i],p:0,t:c.t,r:L.map(function(){return 0}),i:0,fin:false}}),q=[[],[]];
 L.forEach(function(l){var v=shuf(pool(l,c.m||"humor"));q[0].push(v[0]);q[1].push(v[1]||v[0])});
 S={eq:eq,q:q,turno:rnd(2),fase:"juego",run:true,carta:null,rev:null,revId:0,revUntil:0,oro:shuf(D.oro).slice(0,5),oi:0,ot:0,fin:null,cfg:c,lastPush:0};
 eq.forEach(function(e,t){var j=nextIdx(t,-1);if(j<0)e.fin=true;else e.i=j});last=Date.now()}
function nextIdx(t,i){var r=S.eq[t].r;for(var k=1;k<=L.length;k++){var j=(((i+k)%L.length)+L.length)%L.length;if(r[j]===0||r[j]===3)return j}return -1}
function cur(){var e=S.eq[S.turno];return{e:e,i:e.i,q:S.q[S.turno][e.i]}}
function avanzar(t){var e=S.eq[t],j=nextIdx(t,e.i);if(j<0)e.fin=true;else e.i=j}
function pasarTurno(){var o=1-S.turno;if(!S.eq[o].fin)S.turno=o}
function chequeo(){if(S.eq[0].fin&&S.eq[1].fin&&S.fase==="juego"){S.fase="oro";S.oi=0;S.ot=S.eq[0].p<=S.eq[1].p?0:1;S.run=false}}
function pub(){var t=S.turno,e=S.eq[t],q=S.q[t][e.i],jug=S.fase==="juego"||S.fase==="carta";
 return{fase:S.fase,turno:t,eq:S.eq.map(function(x){return{n:x.n,c:x.c,p:x.p,t:Math.round(x.t),r:x.r.join(""),fin:x.fin,i:x.i}}),L:L.join(""),l:L[e.i],k:jug&&q?q.k:"",q:jug&&q?q.q:"",run:!!(S.run&&S.fase==="juego"&&Date.now()>=S.revUntil),
  carta:S.carta?{tipo:S.carta.tipo,txt:S.carta.txt,por:S.carta.por}:null,rev:S.rev?{id:S.revId,ok:S.rev.ok,a:S.rev.a,l:S.rev.l}:null,
  oro:S.fase==="oro"?{i:S.oi,n:S.oro.length,q:S.oro[Math.min(S.oi,S.oro.length-1)].q,eq:S.ot,v:3}:null,fin:S.fin}}
function push(){S.lastPush=Date.now();try{ctx.send(pub())}catch(e){}}
function rev(ok,a,l){S.rev={ok:ok,a:a,l:l};S.revId++}
function acierto(){var c=cur();c.e.r[c.i]=1;c.e.p+=2;rev(1,c.q.a,L[c.i]);S.revUntil=Date.now()+2300;avanzar(S.turno);if(c.e.fin)pasarTurno();chequeo();push();ui()}
function fallo(){var c=cur(),r=Math.random(),tipo=r<.35?"robo":(r<.8?"reto":"brindis"),txt=tipo==="reto"?D.retos[rnd(D.retos.length)]:(tipo==="brindis"?D.brindis[rnd(D.brindis.length)]:"El otro equipo puede robar la letra: si la responde bien, suma los puntos.");
 c.e.r[c.i]=2;rev(0,c.q.a,L[c.i]);S.revUntil=Date.now()+2300;S.carta={tipo:tipo,txt:txt,por:S.turno,i:c.i};S.fase="carta";S.run=false;avanzar(S.turno);push();ui()}
function pasa(){var c=cur();c.e.r[c.i]=3;rev(2,"",L[c.i]);S.revUntil=Date.now()+1500;avanzar(S.turno);pasarTurno();chequeo();push();ui()}
function cierraCarta(ok){var c=S.carta,p=S.eq[c.por],o=S.eq[1-c.por];
 if(c.tipo==="robo"&&ok){o.p+=2}
 if(c.tipo==="reto"&&ok){p.p+=1;p.r[c.i]=4}
 S.carta=null;S.fase="juego";S.run=true;S.turno=c.por;pasarTurno();if(S.eq[S.turno].fin){var oo=1-S.turno;if(!S.eq[oo].fin)S.turno=oo}chequeo();push();ui()}
function oroR(ok){var g=S.oro[S.oi];if(ok)S.eq[S.ot].p+=3;rev(ok?1:0,g.a,"★");S.revUntil=Date.now()+2300;S.oi++;S.ot=1-S.ot;
 if(S.oi>=S.oro.length){S.fase="fin";var a=S.eq[0].p,b=S.eq[1].p;S.fin={gan:a===b?-1:(a>b?0:1)}}push();ui()}
function tick(){var now=Date.now(),dt=now-last;last=now;if(!S||!S.run||S.fase!=="juego")return;if(now<S.revUntil)return;var e=S.eq[S.turno];e.t-=dt;
 if(e.t<=0){e.t=0;e.fin=true;rev(2,"","⏱");S.revUntil=now+1800;var o=1-S.turno;if(!S.eq[o].fin)S.turno=o;chequeo();push();ui();return}
 var el=ov&&ov.querySelector("#rtm");if(el)el.textContent=fmt(e.t);if(now-S.lastPush>8000)push()}
/* ---------- pantalla del anfitrión ---------- */
var CSS='#ros{position:fixed;top:0;right:0;bottom:0;left:0;z-index:100004;background:#0d0b0a;color:#f5eedf;font:16px/1.4 system-ui,sans-serif;overflow:auto;padding:16px;-webkit-tap-highlight-color:transparent}#ros h2{font:400 26px Georgia,serif;margin:0 0 4px}'+
'#ros .roc{max-width:520px;margin:0 auto}#ros .rotag{font:600 12px system-ui;letter-spacing:.2em;text-transform:uppercase;color:#caa055}#ros input[type=text]{width:100%;padding:11px;background:#15110f;color:#f5eedf;border:1px solid #3a2f27;border-radius:8px;font:600 17px system-ui;margin:6px 0}'+
'#ros button{font:600 16px system-ui;border:0;border-radius:12px;padding:12px;width:100%;margin-top:8px;position:static;display:block;height:auto;min-height:0}#ros .rook{background:#34c759;color:#06210d}#ros .rono{background:#ff3b30;color:#fff}#ros .rops{background:#ffcc00;color:#2b2200}#ros .ropr{background:#caa055;color:#0d0b0a}#ros .rosc{background:none;border:1px solid #3a2f27;color:#b9ad9d;font-weight:400;font-size:14px;padding:10px}'+
'#ros .rorow{display:flex;gap:8px}#ros .rorow button{margin-top:10px}#ros .rohd{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-radius:12px}#ros .rohd b{font:400 22px Georgia,serif}#ros .rotm{font:700 30px system-ui}'+
'#ros .rolet{width:68px;height:68px;border-radius:50%;background:#caa055;color:#0d0b0a;font:700 38px Georgia,serif;display:flex;align-items:center;justify-content:center;margin:8px auto 4px}#ros .roqk{text-align:center;color:#caa055;font:600 13px system-ui;letter-spacing:.15em;text-transform:uppercase}#ros .roq{font:20px/1.35 Georgia,serif;text-align:center;margin:8px 0;width:auto;height:auto;border:0;border-radius:0;background:none;display:block;color:#f5eedf;padding:0;position:static}'+
'#ros .roans{border:1px dashed #caa055;border-radius:10px;padding:12px;text-align:center;color:#caa055;font:600 18px system-ui;min-height:50px}#ros .rosw{display:flex;gap:8px;margin:6px 0 10px}#ros .rosw i{width:30px;height:30px;border-radius:50%;border:3px solid transparent}#ros .rosw i.roon{border-color:#fff}'+
'#ros .rocarta{border:2px solid #caa055;border-radius:16px;padding:18px;margin-top:14px;text-align:center}#ros .rocarta b{display:block;font:400 30px Georgia,serif;color:#caa055;margin-bottom:6px}#ros .ropt{font:600 13px system-ui;opacity:.8}';
function css(){if(document.getElementById("roscss"))return;var s=document.createElement("style");s.id="roscss";s.textContent=CSS;document.head.appendChild(s)}
function ui(){if(!ov)return;var h="",t,e;
 if(!S){h='<div class="roc"><div class="rotag">Juego</div><h2>Rosco Warhola</h2><div style="color:#b9ad9d;margin-bottom:10px">Dos equipos, un rosco cada uno. Vos sos el anfitrión: ves la respuesta y juzgás con un botón.</div>'+
  [0,1].map(function(i){return'<div class="rotag" style="margin-top:8px">Equipo '+(i+1)+'</div><input type="text" id="rn'+i+'" maxlength="16" placeholder="Nombre del equipo '+(i+1)+'" value="'+esc(cfg.n[i])+'"><div class="rosw" data-i="'+i+'">'+CO.map(function(c){return'<i data-a="col" data-i="'+i+'" data-c="'+c+'" style="background:'+c+'" class="'+(cfg.c[i]===c?"roon":"")+'"></i>'}).join("")+'</div>'}).join("")+
  '<div class="rotag" style="margin-top:6px">Tiempo por equipo</div><div class="rorow">'+[90,150,210].map(function(s){return'<button class="'+(cfg.t===s*1000?"ropr":"rosc")+'" data-a="t" data-t="'+s+'">'+fmt(s*1000)+'</button>'}).join("")+'</div>'+
  '<div class="rotag" style="margin-top:8px">Estilo de preguntas</div><div class="rorow">'+[["clasico","Clásico"],["humor","Con humor"],["dificil","Difícil"]].map(function(x){return'<button class="'+(cfg.m===x[0]?"ropr":"rosc")+'" data-a="modo" data-m="'+x[0]+'">'+x[1]+'</button>'}).join("")+'</div><div style="font-size:12px;color:#8a7f72;margin-top:4px">'+({clasico:"Gin y tragos, nivel fácil y medio.",humor:"Gin, tragos y cosas de la vida, para reírse.",dificil:"Solo gin y tragos, para expertos."})[cfg.m]+'</div><button class="ropr" data-a="go" style="margin-top:16px">Armar el rosco</button><div style="margin-top:10px;font-size:12px;color:#8a7f72">+18 · Jueguen con calma: en este juego equivocarse nunca se castiga con tomar.</div><button class="rosc" data-a="exit">Volver</button></div>';}
 else if(S.fase==="juego"){var c=cur();e=c.e;h='<div class="roc"><div class="rohd" style="background:'+e.c+'33;border:1px solid '+e.c+'"><div><b style="color:'+e.c+'">'+esc(e.n)+'</b><div class="ropt">'+e.p+' pts · rival '+S.eq[1-S.turno].p+'</div></div><div class="rotm" id="rtm">'+fmt(e.t)+'</div></div>'+
  '<div class="rolet">'+L[c.i]+'</div><div class="roqk">'+(c.q.k==="e"?"Empieza con la "+L[c.i]:"Contiene la "+L[c.i])+'</div><div class="roq">'+esc(c.q.q)+'</div><div class="roans" data-a="ver">'+(ver?esc(c.q.a):"Tocá para ver la respuesta")+'</div>'+
  '<button class="rook" data-a="ok">✓ Acertó</button><button class="rono" data-a="no">✗ Falló</button><button class="rops" data-a="ps">⏭ Pasapalabra</button><div class="rorow"><button class="rosc" data-a="pausa">'+(S.run?"⏸ Pausa":"▶ Seguir")+'</button><button class="rosc" data-a="fin">'+(salir?"¿Seguro? Tocá de nuevo":"Terminar el juego")+'</button></div></div>';}
 else if(S.fase==="carta"){var k=S.carta,por=S.eq[k.por],oth=S.eq[1-k.por],q=S.q[k.por][k.i];h='<div class="roc"><div class="rotag">Carta Charlie</div><div class="rocarta"><b>'+({robo:"¡ROBO!",reto:"¡RETO!",brindis:"¡BRINDIS!"})[k.tipo]+'</b>'+esc(k.txt)+'</div>'+
  (k.tipo==="robo"?'<div class="roq" style="margin-top:12px">Responde '+esc(oth.n)+': <br>'+esc(q.q)+'</div><div class="roans" data-a="ver">'+(ver?esc(q.a):"Tocá para ver la respuesta")+'</div><button class="rook" data-a="cok">✓ Lo robó (+2 para '+esc(oth.n)+')</button><button class="rono" data-a="cno">✗ No acertó</button>':
   k.tipo==="reto"?'<div class="roq" style="margin-top:12px">Le toca a '+esc(por.n)+'</div><button class="rook" data-a="cok">✓ Lo cumplió (+1)</button><button class="rono" data-a="cno">✗ No lo cumplió</button>':'<button class="ropr" data-a="cno">Seguir jugando</button>')+'</div>';}
 else if(S.fase==="oro"){var g=S.oro[S.oi],eo=S.eq[S.ot];h='<div class="roc"><div class="rotag">Rosco de oro · '+(S.oi+1)+' de '+S.oro.length+' · vale 3</div><div class="rohd" style="margin-top:8px;background:'+eo.c+'33;border:1px solid '+eo.c+'"><b style="color:'+eo.c+'">Responde '+esc(eo.n)+'</b><div class="ropt">'+S.eq[0].p+' - '+S.eq[1].p+'</div></div><div class="roq" style="margin-top:14px">'+esc(g.q)+'</div><div class="roans" data-a="ver">'+(ver?esc(g.a):"Tocá para ver la respuesta")+'</div><button class="rook" data-a="oro1">✓ Acertó (+3)</button><button class="rono" data-a="oro0">✗ Falló</button></div>';}
 else{var a=S.eq[0],b=S.eq[1],gan=S.fin.gan;h='<div class="roc"><div class="rotag">Fin del juego</div><h2>'+(gan<0?"¡Empate!":"Ganó "+esc(S.eq[gan].n))+'</h2>'+[a,b].map(function(x){return'<div class="rohd" style="margin-top:8px;background:'+x.c+'33;border:1px solid '+x.c+'"><b style="color:'+x.c+'">'+esc(x.n)+'</b><div class="rotm">'+x.p+'</div></div>'}).join("")+'<div style="margin:12px 0;color:#b9ad9d">Un brindis para los dos equipos, con calma.</div><button class="ropr" data-a="again">Jugar de nuevo</button><button class="rosc" data-a="exit">Cerrar el juego</button></div>';}
 ov.innerHTML=h}
function onclick(ev){var b=ev.target.closest&&ev.target.closest("[data-a]");if(!b)return;var a=b.getAttribute("data-a");
 if(a==="col"){var i=+b.getAttribute("data-i");cfg.c[i]=b.getAttribute("data-c");ui();return}
 if(a==="modo"){[0,1].forEach(function(i){var n=ov.querySelector("#rn"+i);if(n)cfg.n[i]=n.value});cfg.m=b.getAttribute("data-m");ui();return}
 if(a==="t"){cfg.t=(+b.getAttribute("data-t"))*1000;[0,1].forEach(function(i){var n=ov.querySelector("#rn"+i);if(n)cfg.n[i]=n.value});ui();return}
 if(a==="go"){[0,1].forEach(function(i){var n=ov.querySelector("#rn"+i);cfg.n[i]=(n&&n.value.trim())||("Equipo "+(i+1))});if(cfg.c[0]===cfg.c[1])cfg.c[1]=CO.filter(function(c){return c!==cfg.c[0]})[0];empezar();return}
 if(a==="ver"){ver=!ver;ui();return}
 if(a==="exit"){cerrar();return}
 if(a==="again"){S=null;ver=false;ui();return}
 if(a==="fin"){if(salir){cerrar()}else{salir=1;ui();setTimeout(function(){salir=0;ui()},3000)}return}
 if(a==="pausa"){S.run=!S.run;last=Date.now();push();ui();return}
 ver=false;salir=0;
 if(a==="ok")acierto();else if(a==="no")fallo();else if(a==="ps")pasa();else if(a==="cok")cierraCarta(true);else if(a==="cno")cierraCarta(false);else if(a==="oro1")oroR(true);else if(a==="oro0")oroR(false)}
function empezar(){nuevo(cfg);ver=false;push();ui()}
function cerrar(){clearInterval(tm);if(ov&&ov.parentNode)ov.parentNode.removeChild(ov);ov=null;S=null;try{ctx.exit()}catch(e){}}
window.WARHOLA_ROSCO={
 open:function(c){ctx=c;css();cfg=c.cfg||{n:["Equipo 1","Equipo 2"],c:[CO[0],CO[1]],t:150000,m:"humor"};if(!cfg.m)cfg.m="humor";S=null;ver=false;
  if(ov&&ov.parentNode)ov.parentNode.removeChild(ov);ov=document.createElement("div");ov.id="ros";ov.onclick=onclick;document.body.appendChild(ov);
  clearInterval(tm);last=Date.now();tm=setInterval(tick,250);if(c.cfg)empezar();else ui()},
 _S:function(){return S}
};
})();
