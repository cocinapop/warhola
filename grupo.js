/* WARHOLA · Cata en grupo (pantalla de la tele o de un celular). Sala de espera con selfies, cuenta regresiva, panel en vivo
   (ranking animado, aromas que coinciden, trampas de Charlie, mensajes) y final con podio, premios y perfil del grupo.
   Cada celular escribe su propia fila (sala:p-<id>) y la pantalla las lee todas. */
(function(){
var CSS='#gp{position:fixed;top:0;right:0;bottom:0;left:0;z-index:6;display:none;color:#f5eedf;font-family:Georgia,serif;background:radial-gradient(ellipse at 50% 20%,#2b1a10 0%,#0d0b0a 70%);overflow:hidden}#gp.on{display:block}'+
'#gp .gpl,#gp .gpsl{position:absolute;top:0;right:0;bottom:0;left:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:4vmin}'+
'#gp .gpsl{animation:gpin .7s both}@keyframes gpin{from{opacity:0;transform:translateY(3vmin)}to{opacity:1;transform:none}}'+
'#gp .gpk{font:600 3vmin system-ui,sans-serif;letter-spacing:.35em;text-transform:uppercase;color:#fff;padding-bottom:1vmin;border-bottom:.35vmin solid var(--ac,#caa055);margin-bottom:2.5vmin}'+
'#gp h1{font-weight:400;font-size:7vmin;line-height:1.1;max-width:92vw;text-shadow:0 .4vmin 2vmin rgba(0,0,0,.7)}#gp h2{font-weight:400;font-style:italic;font-size:3.8vmin;margin-top:1.6vmin;opacity:.92;max-width:90vw}'+
'#gp .gpq{background:#fff;padding:2vmin;margin:3vmin 0 2vmin;width:max-content;min-width:12vmin;min-height:12vmin;color:#000;font:2.4vmin system-ui,sans-serif;max-width:60vw;word-break:break-all}'+
'#gp .gpcode{font:600 3.2vmin system-ui,sans-serif;letter-spacing:.3em;color:var(--ac,#caa055)}'+
'#gp .gpj{display:flex;flex-wrap:wrap;justify-content:center;gap:1.6vmin;margin-top:3vmin;max-width:90vw}#gp .gpch{display:flex;align-items:center;gap:1.2vmin;font:3.2vmin Georgia,serif;background:rgba(255,255,255,.1);border-radius:99px;padding:.8vmin 2.4vmin .8vmin .8vmin;animation:gppop .6s cubic-bezier(.2,1.4,.4,1) both}'+
'#gp .gpav{display:inline-flex;align-items:center;justify-content:center;border-radius:50%;background-size:cover;background-position:center;color:#fff;font:700 3vmin system-ui,sans-serif;flex:none;border:.4vmin solid #fff;text-shadow:0 .2vmin .6vmin rgba(0,0,0,.6)}'+
'@keyframes gppop{from{opacity:0;transform:scale(.3)}to{opacity:1;transform:none}}#gp p{font:2.8vmin/1.4 system-ui,sans-serif;opacity:.8;margin-top:2.4vmin;max-width:80vw}'+
'#gp .gpcd{font:400 36vmin Georgia,serif;line-height:1;color:#fff;text-shadow:0 0 8vmin var(--ac,#caa055);animation:gpcd .9s both}@keyframes gpcd{from{transform:scale(1.8);opacity:0}30%{opacity:1}to{transform:scale(.9);opacity:.9}}'+
'#gp .gpd{position:absolute;top:0;right:0;bottom:0;left:0;padding:3vmin;display:grid;grid-gap:2.4vmin;grid-template-columns:44% 1fr;grid-template-rows:auto 1fr auto;grid-template-areas:"h h" "r a" "t t"}'+
'@media (orientation:portrait){#gp .gpd{grid-template-columns:1fr;grid-template-rows:auto auto 1fr auto;grid-template-areas:"h" "r" "a" "t"}}'+
'#gp .gph{grid-area:h;display:flex;justify-content:space-between;align-items:baseline;border-bottom:.3vmin solid var(--ac,#caa055);padding-bottom:1.2vmin}#gp .gph b{font:400 5vmin Georgia,serif}#gp .gph span{font:2.6vmin system-ui,sans-serif;opacity:.8}'+
'#gp .gpr{grid-area:r;position:relative}#gp .gpt1{font:600 2.4vmin system-ui,sans-serif;letter-spacing:.25em;text-transform:uppercase;opacity:.75;margin-bottom:1.2vmin}'+
'#gp .gprl{position:relative}#gp .gpw{position:absolute;left:0;right:0;display:flex;align-items:center;gap:1.6vmin;background:rgba(255,255,255,.08);border-radius:1.6vmin;padding:0 2vmin 0 1.4vmin;transition:top .9s cubic-bezier(.2,1,.3,1);animation:gppop .6s both}'+
'#gp .gpw1{background:rgba(255,204,0,.14);box-shadow:0 0 3vmin rgba(255,204,0,.35)}#gp .gpw1 .gpp{color:#ffd54a}#gp .gpshake{animation:gpsh .5s 2;background:rgba(255,59,48,.3)}@keyframes gpsh{0%,100%{transform:translateX(0)}25%{transform:translateX(-1.4vmin)}75%{transform:translateX(1.4vmin)}}'+
'#gp .gpp{font:700 3.6vmin system-ui,sans-serif;width:4vmin;text-align:center;opacity:.8}#gp .gpn{flex:1;min-width:0}#gp .gpn b{font:400 3.8vmin Georgia,serif;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#gp .gpn small{font:2.1vmin system-ui,sans-serif;opacity:.75;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
'#gp .gpbar{height:.9vmin;background:rgba(255,255,255,.18);border-radius:9px;margin-top:.6vmin;overflow:hidden}#gp .gpbar u{display:block;height:100%;border-radius:9px;transition:width .9s}#gp .gpw em{font:700 4.6vmin Georgia,serif;font-style:normal}'+
'#gp .gpfx{position:absolute;right:11vmin;top:-1vmin;font:700 4.4vmin system-ui,sans-serif;animation:gpfloat 1.7s forwards;pointer-events:none;text-shadow:0 .3vmin 1vmin rgba(0,0,0,.8)}@keyframes gpfloat{from{opacity:0;transform:translateY(1vmin) scale(.6)}20%{opacity:1;transform:scale(1.15)}to{opacity:0;transform:translateY(-6vmin)}}'+
'#gp .gpcf{position:absolute;width:1.5vmin;height:2.2vmin;animation:gpcfa 1.9s cubic-bezier(.2,.7,.4,1) forwards;pointer-events:none}@keyframes gpcfa{from{opacity:1;transform:translate(0,0) rotate(0)}to{opacity:0;transform:translate(var(--x),var(--y)) rotate(var(--r))}}'+
'#gp .gpa{grid-area:a;min-height:0;display:flex;flex-direction:column}#gp .gpab{flex:1;display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:1.8vmin}'+
'#gp .gpb{text-align:center;position:relative;animation:gppop .6s cubic-bezier(.2,1.4,.4,1) both}#gp .gpb.bump{animation:gpbump .7s}@keyframes gpbump{0%{transform:scale(.8)}60%{transform:scale(1.12)}100%{transform:none}}'+
'#gp .gpb img{border-radius:50%;object-fit:cover;border:.5vmin solid var(--ac,#caa055);background:#fff;display:block;margin:0 auto;box-shadow:0 0 3vmin rgba(0,0,0,.6)}#gp .gpb span{display:block;font:2.2vmin Georgia,serif;margin-top:.5vmin;max-width:18vmin}'+
'#gp .gpb i{position:absolute;top:-.6vmin;right:-.6vmin;background:var(--ac,#caa055);color:#fff;font:700 2.6vmin system-ui,sans-serif;font-style:normal;border-radius:99px;padding:.2vmin 1.1vmin}#gp .gpwho{display:flex;justify-content:center;gap:.5vmin;margin-top:.4vmin}#gp .gpwho u{width:1.5vmin;height:1.5vmin;border-radius:50%;display:block}'+
'#gp .gpt{grid-area:t;background:rgba(0,0,0,.45);border-radius:2vmin;padding:1.6vmin 3vmin;display:flex;gap:2vmin;align-items:baseline}#gp .gpt i{font:600 2.2vmin system-ui,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:var(--ac,#caa055);font-style:normal;white-space:nowrap}#gp .gpt span{font:3.4vmin Georgia,serif;transition:opacity .4s}#gp .gpt.bad span{color:#ff8a7a}'+
'#gp .gppod{display:flex;align-items:flex-end;justify-content:center;gap:2.4vmin;margin-top:3vmin;position:relative}#gp .gppc{width:24vmin;text-align:center;position:relative}#gp .gppc b{display:block;font:400 3.8vmin Georgia,serif;margin-top:.6vmin}#gp .gppc em{display:block;font:700 4.4vmin Georgia,serif;font-style:normal}#gp .gppb{margin-top:1vmin;border-radius:1.4vmin 1.4vmin 0 0;display:flex;align-items:flex-start;justify-content:center;font:700 7vmin Georgia,serif;padding-top:1vmin;animation:gpgrow 1.2s .3s cubic-bezier(.2,1,.3,1) both;transform-origin:bottom}@keyframes gpgrow{from{transform:scaleY(0)}to{transform:none}}'+
'#gp .gpothers{font:2.8vmin system-ui,sans-serif;opacity:.85;margin-top:2.4vmin}'+
'#gp .gpawg{display:flex;flex-wrap:wrap;justify-content:center;gap:2.2vmin;margin-top:3vmin;max-width:94vw}#gp .gpaw{width:40vmin;background:rgba(255,255,255,.1);border-radius:2vmin;padding:2.2vmin;opacity:0;animation:gpin .7s forwards;display:flex;gap:1.6vmin;align-items:center;text-align:left}#gp .gpaw div{min-width:0}#gp .gpaw small{display:block;font:600 2.2vmin system-ui,sans-serif;letter-spacing:.2em;text-transform:uppercase;opacity:.8}#gp .gpaw b{display:block;font:400 4.2vmin Georgia,serif;margin-top:.6vmin}#gp .gpaw em{display:block;font:italic 2.4vmin Georgia,serif;opacity:.85;margin-top:.4vmin}'+
'#gp svg{width:min(70vw,78vmin);display:block}#gp .gpg{fill:none;stroke:rgba(255,255,255,.2);stroke-width:1}#gp .gpt2{fill:#f5eedf;font:17px Georgia,serif}#gp .gpavg{fill:var(--ac,#caa055);fill-opacity:.3;stroke:var(--ac,#caa055);stroke-width:3.5;transform-origin:260px 205px;animation:gpsc 1.6s .4s both}#gp .gpone{fill:none;stroke-width:2;opacity:.9;transform-origin:260px 205px;animation:gpsc 1.6s .6s both}@keyframes gpsc{from{transform:scale(0)}to{transform:none}}'+
'#gp .gprec{height:38vmin;max-width:80vw;object-fit:contain;margin:2vmin 0;filter:drop-shadow(0 1vmin 3vmin rgba(0,0,0,.8));animation:gppop .9s both}#gp .gptr{display:flex;flex-wrap:wrap;justify-content:center;gap:2vmin;margin-top:3vmin;max-width:92vw}#gp .gptc{background:rgba(255,59,48,.16);border:.3vmin solid rgba(255,59,48,.5);border-radius:2vmin;padding:2vmin 3vmin;font:3.4vmin Georgia,serif;opacity:0;animation:gpin .7s forwards}#gp .gptc small{display:block;font:2.4vmin system-ui,sans-serif;opacity:.85;margin-top:.6vmin}'+
'#gp .gpmo{position:absolute;top:0;right:0;bottom:0;left:0;z-index:5;background:rgba(0,0,0,.8);display:flex;align-items:center;justify-content:center;animation:gpin .5s both}#gp .gpmc{width:min(88vw,100vmin);border:.5vmin solid var(--ac,#caa055);border-radius:3vmin;padding:4vmin;text-align:center;background:#1a1109;animation:gppop .7s both;position:relative}#gp .gpmc small{display:block;font:600 2.4vmin system-ui,sans-serif;letter-spacing:.35em;text-transform:uppercase;color:var(--ac,#caa055)}#gp .gpmc b{display:block;font:400 7vmin Georgia,serif;margin:1.2vmin 0;color:#fff}#gp .gpmc p{font:400 max(4vmin,15px)/1.35 Georgia,serif;margin:0 auto;max-width:92%;opacity:1}#gp .gpmt{font:700 14vmin Georgia,serif;margin-top:1.6vmin;color:var(--ac,#caa055)}#gp .gpmc em{display:block;font:italic 4vmin Georgia,serif;margin-top:1vmin;color:#7be08a;min-height:5vmin}#gp .gphint{position:absolute;right:3vmin;bottom:2vmin;font:2.2vmin system-ui,sans-serif;opacity:.5}#gp .gpbp{position:absolute;left:0;bottom:0;height:.8vmin;background:var(--ac,#caa055);transition:width .6s}';
var ACT=["Atelier","Nariz","Boca","Pirámide","Acordes","Huella","Revelación","Sello"],COL=["#e05500","#2a9df4","#34c759","#ff2d9b","#ffcc00","#9b5de5","#00c2a8","#ff6b6b"];
var CFG=null,root=null,st=null;
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function minus(s){return s?s.charAt(0).toLowerCase()+s.slice(1):s}
function reset(){st={cm:{},since:"",on:false,estado:"",sala:"",E:null,id:"",P:{},order:[],view:"",msgs:[],bub:{},fin:[],T:0,tk:0,slides:null,si:-1,sT:0,ended:false,autoT:0,t0:0,ta:0,fx:[],shake:{},pos:{},cdT:0,mo:0,mi:0,nextMo:0}}
reset();
function ED(){return CFG.ED()}
function note(E,id){var N=(E&&E.notas)||[];for(var i=0;i<N.length;i++)if(N[i].id===id)return N[i];return null}
function ff(n){var f=n&&n.foto;return Array.isArray(f)?f[0]:f}
function ids(p){var s={},a=[];[].concat(p.n||[],p.b||[],p.rn||[]).forEach(function(i){if(!s[i]){s[i]=1;a.push(i)}});return a}
function rids(p){return ids(p).filter(function(i){return note(st.E,i)})}
function plist(){return st.order.map(function(k){return st.P[k]}).filter(Boolean)}
function ranked(){return plist().slice().sort(function(a,b){return b.xp-a.xp||a.ord-b.ord})}
function av(p,s){var f=p.foto;return'<span class="gpav" style="width:'+s+'vmin;height:'+s+'vmin;background-color:'+esc(p.color)+(f?';background-image:url('+esc(f)+')':"")+'">'+(f?"":esc((p.nombre||"?").charAt(0).toUpperCase()))+'</span>'}
function pickColor(pid,want){var used={};Object.keys(st.cm).forEach(function(k){if(k!==pid)used[st.cm[k]]=1});var c=st.cm[pid]||want;if(!c||used[c])c=COL.filter(function(x){return !used[x]})[0]||c||COL[0];st.cm[pid]=c;return c}
function parse(r){var d=r.datos||{},pid=String(r.sala).split(":p-")[1],dz=d.dz||[];return{pid:pid,salio:!!d.salio,nombre:d.nombre||"Invitado",color:pickColor(pid,d.color||""),foto:d.foto||"",a:+d.a||0,n:d.n||[],b:d.b||[],rn:d.rn||[],rd:d.rd||[],dz:dz,xp:Math.max(0,(+d.xp||0)-30*dz.length),lv:d.lv||"",co:d.co||[],sl:!!d.sl,ed:r.edicion||"",t:r.actualizado}}
function say(t,bad){if(st.msgs.length<6)st.msgs.push({t:t,bad:!!bad})}
function root0(){if(!root){var s=document.createElement("style");s.textContent=CSS;document.head.appendChild(s);root=document.getElementById("gp");if(!root){root=document.createElement("div");root.id="gp";document.body.appendChild(root)}}return root}
function confetti(par,n){if(!par)return;var cols=["#ffd54a","#ff2d9b","#2a9df4","#34c759","#ff6b6b","#fff"];for(var i=0;i<(n||26);i++){var s=document.createElement("i");s.className="gpcf";var a=Math.random()*6.283,r=14+Math.random()*26;s.style.cssText="left:50%;top:50%;background:"+cols[i%cols.length]+";--x:"+Math.round(Math.cos(a)*r)+"vmin;--y:"+Math.round(Math.sin(a)*r-6)+"vmin;--r:"+Math.round(Math.random()*720-360)+"deg";par.appendChild(s);(function(x){setTimeout(function(){if(x.parentNode)x.parentNode.removeChild(x)},2000)})(s)}}
function fx(pid,txt,color,conf){st.fx.push({pid:pid,txt:txt,color:color,conf:!!conf})}
function counts(){var c={};plist().forEach(function(p){if(st.id&&p.ed&&p.ed!==st.id)return;rids(p).forEach(function(i){(c[i]=c[i]||{n:0,who:[]});c[i].n++;c[i].who.push(p)})});return c}
function avgRd(E){var ej=(E&&E.ejes)||[],out=[],rated=plist().filter(function(p){return (p.rd||[]).some(function(v){return +v>0})});
 for(var i=0;i<ej.length;i++){var s=0,k=0;rated.forEach(function(p){if(+p.rd[i]>0){s+=+p.rd[i];k++}});out.push(k?Math.round(s/k*10)/10:0)}return{v:out,n:rated.length,rated:rated}}
function lobby(){var E=st.E;root.innerHTML='<div class="gpl"><div class="gpk">Cata en grupo</div><h1>'+esc(E?(E.sub||E.marca):"Warhola")+'</h1><div class="gpq" id="gpqr"></div><div class="gpcode">Escaneá para sumarte</div><div class="gpj" id="gpj"></div><p>Cada uno cata en su celular, a su ritmo. Ojo: en la rueda de aromas hay trampas de Charlie. Cuando estén todos, el anfitrión toca “Empezar”.</p></div>';
 var q=document.getElementById("gpqr"),link=CFG.link(st.id);if(window.QRCode){try{new QRCode(q,{text:link,width:240,height:240})}catch(e){q.textContent=link}}else q.textContent=link;chips()}
function chips(){var j=document.getElementById("gpj");if(!j)return;j.innerHTML=plist().map(function(p){return'<div class="gpch">'+av(p,6)+esc(p.nombre)+'</div>'}).join("")||'<p style="margin:0">Todavía no se sumó nadie…</p>'}
function countdown(){st.view="count";root.innerHTML='<div class="gpl"><div class="gpk">Cata en grupo</div><div class="gpcd" id="gpcd">3</div><h2>Preparen sus narices…</h2></div>';var n=3;CFG.sfx.tic();clearInterval(st.cdT);
 st.cdT=setInterval(function(){n--;var el=document.getElementById("gpcd");if(!el||st.view!=="count"){clearInterval(st.cdT);return}
  if(n>0){el.textContent=n;el.style.animation="none";void el.offsetWidth;el.style.animation="";CFG.sfx.tic()}else{clearInterval(st.cdT);el.textContent="¡YA!";CFG.sfx.ya();setTimeout(function(){if(st.view==="count"){st.view="dash";dash();tickLoop()}},800)}},900)}
function dash(){var E=st.E;root.innerHTML='<div class="gpd"><div class="gph"><b>'+esc(E?(E.sub||E.marca):"Cata en grupo")+'</b><span id="gphs"></span></div><div class="gpr"><div class="gpt1">Ranking</div><div class="gprl" id="gprl"></div></div><div class="gpa"><div class="gpt1">Aromas que coinciden</div><div class="gpab" id="gpab"></div></div><div class="gpt" id="gptb"><i>Charlie lee al grupo</i><span id="gptt">Armando la cata…</span></div></div>';st.bub={};st.nextMo=Date.now()+70000;st.mo=0;upd()}
function upd(){if(st.view!=="dash")return;var R=ranked(),N=R.length,rh=N<=5?10.6:(N<=6?9.2:7.6),box=document.getElementById("gprl");if(!box)return;box.style.height=(N*rh)+"vmin";var asz=Math.min(7,rh-2.4);
 var tot=0,now=Date.now();R.forEach(function(p,i){tot+=Math.min(7,p.a)/7;var el=document.getElementById("gpw-"+p.pid);if(!el){el=document.createElement("div");el.id="gpw-"+p.pid;el.innerHTML='<span class="gpp"></span><span class="gpavw"></span><div class="gpn"><b></b><small></small><div class="gpbar"><u></u></div></div><em></em>';box.appendChild(el)}
  var cls="gpw"+(i===0&&p.xp>0?" gpw1":"")+(st.shake[p.pid]>now?" gpshake":"");if(el.getAttribute("data-c")!==cls){el.className=cls;el.setAttribute("data-c",cls)}
  el.style.top=(i*rh)+"vmin";el.style.height=(rh-1.2)+"vmin";el.querySelector(".gpp").textContent=i+1;
  var avw=el.querySelector(".gpavw"),sig=p.color+"|"+(p.foto?p.foto.length:0)+"|"+asz;if(avw.getAttribute("data-s")!==sig){avw.innerHTML=av(p,asz);avw.setAttribute("data-s",sig)}
  el.querySelector("b").textContent=p.nombre;var ni=rids(p).length;el.querySelector("small").textContent=(p.sl?"Terminó":ACT[Math.min(7,p.a)])+" · "+ni+(ni===1?" aroma":" aromas")+(p.co.length?" · "+p.co.length+(p.co.length===1?" acorde":" acordes"):"")+(p.dz.length?" · "+p.dz.length+(p.dz.length===1?" trampa":" trampas"):"");
  var u=el.querySelector("u");u.style.background=p.color;u.style.width=Math.round((p.sl?7:Math.min(7,p.a))*100/7)+"%";var em=el.querySelector("em");if(em.textContent!==String(p.xp))em.textContent=p.xp;
  var old=st.pos[p.pid];if(old!==undefined&&i<old){fx(p.pid,"▲ sube","#7be08a");CFG.sfx.acto()}st.pos[p.pid]=i});
 [].slice.call(box.children).forEach(function(c){if(!st.P[c.id.replace("gpw-","")])box.removeChild(c)});
 var hs=document.getElementById("gphs");if(hs)hs.textContent=N+(N===1?" persona":" personas")+" · avance "+Math.round(N?tot*100/N:0)+"%";
 bubbles();var q=st.fx;st.fx=[];q.forEach(function(f){var el=document.getElementById("gpw-"+f.pid);if(!el)return;var s=document.createElement("span");s.className="gpfx";s.style.color=f.color||"#fff";s.textContent=f.txt;el.appendChild(s);setTimeout(function(){if(s.parentNode)s.parentNode.removeChild(s)},1800);if(f.conf)confetti(el,22)})}
function bubbles(){var c=counts(),E=st.E,b=document.getElementById("gpab");if(!b)return;var arr=Object.keys(c).map(function(i){return{id:i,n:c[i].n,who:c[i].who,o:note(E,i)}}).filter(function(x){return x.o}).sort(function(x,y){return y.n-x.n}).slice(0,Math.min(8,6+Math.floor(plist().length/2)));
 if(!arr.length){b.innerHTML='<p style="margin:0">Todavía no hay aromas: marcá los tuyos en el celular</p>';return}
 b.innerHTML=arr.map(function(x){var sz=Math.min(21,9+x.n*3.2),old=st.bub[x.id],cls=old===undefined?"":(x.n>old?" bump":"");return'<div class="gpb'+cls+'"><div style="position:relative;display:inline-block"><img style="width:'+sz+'vmin;height:'+sz+'vmin" src="img/botanicos/'+esc(ff(x.o))+'.webp" alt="" onerror="this.style.display=\'none\'">'+(x.n>1?'<i>×'+x.n+'</i>':'')+'</div><span>'+esc(x.o.l)+'</span><div class="gpwho">'+x.who.slice(0,6).map(function(p){return'<u style="background:'+esc(p.color)+'"></u>'}).join("")+'</div></div>'}).join("");
 arr.forEach(function(x){st.bub[x.id]=x.n})}
function tickLoop(){clearInterval(st.T);var k=0;st.T=setInterval(function(){k++;var el=document.getElementById("gptt");if(st.view==="dash"&&el){var now=Date.now(),bx=document.getElementById("gptb");
 if(st.msgs.length&&now-st.tk>5200){var m=st.msgs.shift();el.style.opacity=0;setTimeout(function(){el.textContent=m.t;el.style.opacity=1;if(bx)bx.className="gpt"+(m.bad?" bad":"")},300);st.tk=now}
 else if(!st.msgs.length&&now-st.tk>13000){var R=ranked();if(R.length&&R[0].xp>0){el.textContent=R[0].nombre+" va al frente con "+R[0].xp+" puntos";if(bx)bx.className="gpt";st.tk=now}}}
 if(k%7===0)autoFinal();momCheck()},700)}
function diff(old,nw){var E=st.E;
 Object.keys(nw).forEach(function(k){var p=nw[k],o=old.P[k];if(!o){say("Se sumó "+p.nombre);CFG.sfx.tic();return}
  if(p.xp>o.xp&&p.dz.length===o.dz.length)fx(p.pid,"+"+(p.xp-o.xp),p.color);
  if(p.dz.length>o.dz.length){var lb=p.dz[p.dz.length-1];say(p.nombre+" cayó en la trampa: «"+lb+"» no estaba en la copa (−20)",true);CFG.sfx.buz();fx(p.pid,"−20 ¡trampa!","#ff6b5b");if(CFG.clip)CFG.clip("g_trampa");st.shake[p.pid]=Date.now()+1100}
  if(p.co.length>o.co.length){var nm=p.co.filter(function(x){return o.co.indexOf(x)<0})[0];say(p.nombre+" descubrió "+nm);CFG.sfx.acorde();fx(p.pid,"¡acorde!","#ffd54a",true);if(CFG.clip)CFG.clip("g_acorde")}
  if(p.sl&&!o.sl){say(p.nombre+" terminó su cata");CFG.sfx.ya();st.fin.push(p.pid);fx(p.pid,"¡terminó!","#7be08a",true)}
  else if(p.a>o.a&&p.a>=3&&!p.sl)say(p.nombre+" llegó a "+ACT[Math.min(7,p.a)]);
  rids(p).forEach(function(i){if(rids(o).indexOf(i)<0){var n=0;Object.keys(nw).forEach(function(q){if(rids(nw[q]).indexOf(i)>=0)n++});var nt=note(E,i);if(n>=2&&nt){say(n+" de "+Object.keys(nw).length+" eligieron "+minus(nt.l));CFG.sfx.nota()}}})});
 var L=ranked()[0];if(L&&L.xp>0&&old.lead&&L.pid!==old.lead){say(L.nombre+" pasa al frente con "+L.xp+" puntos");CFG.sfx.acorde();if(CFG.clip)CFG.clip("g_lider")}}
function autoFinal(){if(st.estado!=="jugando"||st.autoT)return;var L=plist(),now=Date.now();if(!L.length)return;var fin=L.filter(function(p){return p.sl}),idle=L.filter(function(p){return !p.sl&&now-(p.seen||now)>120000});
 var go=(L.length>=2&&fin.length===L.length&&7000)||(fin.length>=1&&fin.length+idle.length===L.length&&3000)||(fin.length===0&&L.length>=2&&L.every(function(p){return now-(p.seen||now)>240000})&&3000);
 if(go){st.autoT=setTimeout(function(){st.autoT=0;if(st.estado==="jugando"){st.estado="final";show()}},go)}}
function momCheck(){if(st.view!=="dash"||st.mo||st.autoT)return;var D=window.WARHOLA_ROSCO_DATA;if(!D||plist().length<2)return;if(Date.now()>st.nextMo)momento(D)}
function momento(D){st.mo=1;var kinds=["reto","trivia","brindis","reto","trivia"],k=kinds[st.mi++%kinds.length],box=document.createElement("div"),cap,text,rev=null,secs=12;box.className="gpmo";
 if(k==="reto"){cap="Reto de Charlie";text=D.retos[Math.floor(Math.random()*D.retos.length)]}
 else if(k==="trivia"){cap="Pregunta relámpago";var gq=D.oro[Math.floor(Math.random()*D.oro.length)];text=gq.q;rev=gq.a}
 else{cap="¡Brindis del grupo!";text=D.brindis[Math.floor(Math.random()*D.brindis.length)]}
 function fin(){if(box.parentNode)box.parentNode.removeChild(box);st.mo=0;st.nextMo=Date.now()+(80+Math.random()*40)*1000}
 box.innerHTML='<div class="gpmc"><small>Momento Charlie</small><b>'+esc(cap)+'</b><p>'+esc(text)+'</p>'+(k==="brindis"?'':'<div class="gpmt" id="gpmt">'+secs+'</div><em id="gpme"></em>')+'</div>';root.appendChild(box);CFG.sfx.acto();
 if(k==="brindis"){CFG.sfx.ya();confetti(box,50);if(CFG.clip)CFG.clip("g_brindis");setTimeout(fin,7000);return}
 var n=secs,iv=setInterval(function(){n--;var t=document.getElementById("gpmt");if(!t||st.view!=="dash"){clearInterval(iv);fin();return}
  if(n>0){t.textContent=n;if(n<=3)CFG.sfx.tic()}else{clearInterval(iv);t.textContent=k==="trivia"?"¡Tiempo!":"¡YA!";CFG.sfx.ya();var me=document.getElementById("gpme");if(me)me.textContent=rev?"Respuesta: "+rev:"";setTimeout(fin,rev?3800:2600)}},1000)}
function radar(E,avg,players){var ej=E.ejes||[],N=ej.length,i,r,p,h='<svg viewBox="0 0 520 420">';
 function pt(i,v,R){var ag=i*6.2832/N-1.5708;return[260+Math.cos(ag)*R*v/5,205+Math.sin(ag)*R*v/5]}
 for(r=1;r<=5;r++){var s=[];for(i=0;i<N;i++){p=pt(i,r,125);s.push(p[0].toFixed(1)+","+p[1].toFixed(1))}h+='<polygon class="gpg" points="'+s.join(" ")+'"/>'}
 for(i=0;i<N;i++){var e=pt(i,5,125),l=pt(i,5,152),c=Math.cos(i*6.2832/N-1.5708);h+='<line class="gpg" x1="260" y1="205" x2="'+e[0].toFixed(1)+'" y2="'+e[1].toFixed(1)+'"/><text class="gpt2" x="'+l[0].toFixed(1)+'" y="'+(l[1]+5).toFixed(1)+'" text-anchor="'+(Math.abs(c)<.2?"middle":c>0?"start":"end")+'">'+esc(ej[i][0])+'</text>'}
 players.forEach(function(q){var s2=[];for(i=0;i<N;i++){p=pt(i,+q.rd[i]||0,125);s2.push(p[0].toFixed(1)+","+p[1].toFixed(1))}h+='<polygon class="gpone" style="stroke:'+esc(q.color)+'" points="'+s2.join(" ")+'"/>'});
 var s3=[];for(i=0;i<N;i++){p=pt(i,avg[i]||0,125);s3.push(p[0].toFixed(1)+","+p[1].toFixed(1))}return h+'<polygon class="gpavg" points="'+s3.join(" ")+'"/></svg>'}
function premios(R,E){var out=[],used={};
 function fams(p){var f={};rids(p).forEach(function(i){var n=note(E,i);if(n)f[n.f]=1});return Object.keys(f).length}
 function spread(p){var v=(p.rd||[]).filter(function(x){return +x>0}).map(Number);return v.length>=3?Math.max.apply(null,v)-Math.min.apply(null,v):-1}
 var defs=[{t:"Mejor nariz",f:function(p){return rids(p).length-3*p.dz.length},min:1,d:function(p){var v=rids(p).length;return v+(v===1?" aroma real reconocido":" aromas reales reconocidos")}},
  {t:"Cazador de acordes",f:function(p){return p.co.length},min:1,d:function(p,v){return v+(v===1?" acorde descubierto":" acordes descubiertos")}},
  {t:"El más curioso",f:fams,min:2,d:function(p,v){return v+" familias de aromas exploradas"}},
  {t:"Gustos más marcados",f:spread,min:2,d:function(p,v){return"Diferencia de "+v+" puntos entre sus ejes"}},
  {t:"El más equilibrado",f:function(p){var s=spread(p);return s<0?-1:10-s},min:7,d:function(){return"Sus ejes quedaron muy parejos"}},
  {t:"Cayó en todas las trampas",f:function(p){return p.dz.length},min:2,d:function(p,v){return v+" trampas de Charlie"}}];
 defs.forEach(function(df){var best=null,bv=-99;R.forEach(function(p){var v=df.f(p);if(v>bv||(v===bv&&best&&used[best.pid]&&!used[p.pid])){bv=v;best=p}});if(best&&bv>=df.min){used[best.pid]=1;out.push({t:df.t,p:best,d:df.d(best,bv)})}});
 if(st.fin.length){var fp=st.P[st.fin[0]];if(fp&&R.length>1)out.push({t:"Primero en llegar al sello",p:fp,d:"Terminó antes que nadie"})}
 return out.slice(0,4)}
function slides(){var R=ranked(),E=st.E,S=[],P=window.WARHOLA_PERFIL;
 var top=R.slice(0,3),ord=top.length===3?[1,0,2]:(top.length===2?[1,0]:[0]),hts=[30,22,16],pc=["#d8b04a","#b9bec6","#b27a4a"];
 S.push({t:7800,html:'<div class="gpk">Cata en grupo</div><h1>El podio</h1><div class="gppod" id="gppod">'+ord.map(function(i){var p=top[i];return'<div class="gppc"><em>'+p.xp+' pts</em>'+av(p,i===0?14:10)+'<b style="color:'+esc(p.color)+'">'+esc(p.nombre)+'</b><div class="gppb" style="height:'+hts[i]+'vmin;background:'+pc[i]+'">'+(i+1)+'</div></div>'}).join("")+'</div>'+(R.length>3?'<div class="gpothers">'+R.slice(3).map(function(p,k){return(k+4)+'. '+esc(p.nombre)+' ('+p.xp+')'}).join('  ·  ')+'</div>':''),on:function(){CFG.sfx.ya();setTimeout(function(){confetti(document.getElementById("gppod"),40)},900)}});
 var aw=premios(R,E);if(aw.length)S.push({t:8000,html:'<div class="gpk">Premios del grupo</div><h1>Y los premios son…</h1><div class="gpawg">'+aw.map(function(a,i){return'<div class="gpaw" style="animation-delay:'+(0.5+i*0.8).toFixed(1)+'s;border-left:1vmin solid '+esc(a.p.color)+'">'+av(a.p,9)+'<div><small>'+esc(a.t)+'</small><b>'+esc(a.p.nombre)+'</b><em>'+esc(a.d)+'</em></div></div>'}).join("")+'</div>',on:function(){CFG.sfx.acorde()}});
 var c=counts(),arr=Object.keys(c).map(function(i){return{id:i,n:c[i].n,o:note(E,i)}}).filter(function(x){return x.o}).sort(function(a,b){return b.n-a.n}).slice(0,6),N=R.length;
 if(arr.length){var shared=arr.filter(function(x){return x.n>=2});S.push({t:7000,html:'<div class="gpk">Aromas que coinciden</div><h1>'+(shared.length?'Coincidieron en '+shared.length+(shared.length===1?' aroma':' aromas'):'Cada nariz fue distinta')+'</h1><div class="gpab" style="flex:none;margin-top:3vmin;max-width:92vw">'+arr.map(function(x,i){var sz=Math.min(21,10+x.n*3);return'<div class="gpb" style="animation-delay:'+(0.3+i*0.25).toFixed(2)+'s"><img style="width:'+sz+'vmin;height:'+sz+'vmin" src="img/botanicos/'+esc(ff(x.o))+'.webp" alt="" onerror="this.style.display=\'none\'"><span>'+esc(x.o.l)+'</span><div style="font:2.6vmin system-ui,sans-serif;opacity:.9">'+x.n+' de '+N+'</div></div>'}).join("")+'</div>',on:function(){CFG.sfx.nota()}})}
 var tr={};R.forEach(function(p){p.dz.forEach(function(l){(tr[l]=tr[l]||[]).push(p)})});var tk=Object.keys(tr);
 S.push({t:7000,html:'<div class="gpk">Las trampas de Charlie</div><h1>'+(tk.length?'Había aromas falsos en la rueda':'Nadie cayó en las trampas')+'</h1>'+(tk.length?'<div class="gptr">'+tk.map(function(l,i){return'<div class="gptc" style="animation-delay:'+(0.4+i*0.7).toFixed(1)+'s">«'+esc(l)+'»<small>No estaba en la copa. Cayeron: '+tr[l].map(function(p){return esc(p.nombre)}).join(", ")+'</small></div>'}).join("")+'</div>':'<h2>Narices de oro: ningún aroma falso engañó al grupo.</h2>'),on:function(){if(tk.length)CFG.sfx.buz();else CFG.sfx.ya()}});
 var av2=avgRd(E);if(av2.n&&(E.ejes||[]).length){var ax=E.ejes.map(function(e,i){return{n:e[0],v:av2.v[i]}}).filter(function(x){return x.v>0}).sort(function(a,b){return b.v-a.v}),ar=P&&P.arquetipo?P.arquetipo(ax):null;
  S.push({t:8000,html:'<div class="gpk">Perfil del grupo</div>'+radar(E,av2.v,av2.rated)+'<h1 style="font-size:5.2vmin">'+(ar?'Grupo '+esc(ar.nombre.replace(/^Paladar /,'')):'El perfil del grupo')+'</h1>'+(ax.length?'<h2>Lo más alto: '+esc(ax[0].n)+' ('+ax[0].v+'/5)</h2>':''),on:function(){CFG.sfx.acto()}});
  var rd=P&&P.data?P.data(ED(),E,{rd:av2.v,n:[],b:[],rn:[],coll:[],ck:0}):null;
  if(rd&&rd.rec){var X=ED()[rd.rec.id],im=X.imagenes||{},bt=im.bottle?((X.imgBase||"img/"+X.id+"/")+im.bottle):CFG.hero(X);S.push({t:7000,html:'<div class="gpk">La próxima del grupo</div><h1>'+esc(rd.rec.sub)+'</h1><img class="gprec" src="'+esc(bt)+'" alt=""><h2>'+esc(rd.rec.tagline)+'</h2>',on:function(){CFG.sfx.acorde()}})}}
 S.push({t:6500,html:'<div class="gpk">Gracias</div><h1>¡Qué buena cata en grupo!</h1><div class="gpj">'+R.map(function(p){return'<div class="gpch">'+av(p,6)+esc(p.nombre)+' · '+p.xp+' pts</div>'}).join("")+'</div><h2>Hasta la próxima Warhola</h2>',on:function(){}});
 return S}
function runFinal(){clearInterval(st.T);clearInterval(st.cdT);st.view="final";st.slides=slides();st.si=-1;st.ended=false;
 root.innerHTML='<div id="gps"></div><div class="gphint">Tocá o apretá OK para avanzar</div><div class="gpbp" id="gpbp" style="width:0"></div>';st.t0=Date.now();st.ta=0;nextSlide()}
function nextSlide(){clearTimeout(st.sT);st.si++;if(st.si>=st.slides.length){st.si=st.slides.length-1;if(!st.ended){st.ended=true;if(CFG.onFinal)CFG.onFinal()}return}
 var s=st.slides[st.si];document.getElementById("gps").innerHTML='<div class="gpsl">'+s.html+'</div>';document.getElementById("gpbp").style.width=Math.round((st.si+1)*100/st.slides.length)+"%";if(s.on)s.on();st.sT=setTimeout(nextSlide,s.t)}
function show(){if(!st.on)return;var r=root0();r.className="on";
 if(st.estado==="sala"){if(st.view!=="sala"){st.view="sala";lobby()}else chips()}
 else if(st.estado==="jugando"){if(st.view==="sala")clipStart();else if(st.view==="dash")upd();else if(st.view==="count"||st.view==="clip"){}else{st.view="dash";dash();tickLoop()}}
 else if(st.estado==="final"){if(st.view!=="final"&&st.view!=="fclip"){st.view="fclip";clearInterval(st.T);(CFG.clipFull||function(k,d){d()})("g_final",function(){if(st.view==="fclip")runFinal()})}}}
function clipStart(){st.view="clip";(CFG.clipFull||function(k,d){d()})("g_inicio",function(){if(st.view==="clip")countdown()})}
window.WARHOLA_GRUPO={
 init:function(cfg){CFG=cfg},
 active:function(){return st.on},
 host:function(e,sala){var d=e.datos||{},E=ED()[e.edicion]||st.E;if(!st.on){reset();st.on=true}st.sala=sala;st.E=E;st.id=E?E.id:e.edicion;var ne=d.estado||"sala";if(ne==="sala"&&!st.since&&e.actualizado){st.since=new Date(Date.parse(e.actualizado)-60000).toISOString()}if(ne!==st.estado){if(ne==="jugando"&&st.estado==="sala")CFG.sfx.acto();st.estado=ne}show()},
 rows:function(arr){if(!st.on&&!arr.length)return;if(!st.on)reset();var old={P:st.P,lead:(ranked()[0]||{}).pid},nw={};
  arr.forEach(function(r){if(st.since&&String(r.actualizado||"")<st.since)return;var p=parse(r);if(!p.pid)return;if(p.salio){delete st.P[p.pid];st.order=st.order.filter(function(k){return k!==p.pid});return}var prev=st.P[p.pid];p.ord=prev?prev.ord:st.order.length;p.seen=(prev&&prev.t===p.t)?prev.seen:Date.now();if(!prev)st.order.push(p.pid);nw[p.pid]=p});
  Object.keys(nw).forEach(function(k){st.P[k]=nw[k]});if(st.view==="dash")diff(old,st.P);if(st.on)show();autoFinal()},
 next:function(){if(st.view==="final"&&Date.now()-st.t0>1200&&Date.now()-st.ta>700){st.ta=Date.now();nextSlide();return true}return false},
 finalOn:function(){return st.view==="final"},
 _st:function(){return st},
 stop:function(){clearInterval(st.T);clearInterval(st.cdT);clearTimeout(st.sT);clearTimeout(st.autoT);if(root)root.className="";reset()}
};
})();
