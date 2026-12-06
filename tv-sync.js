/* WARHOLA · la app avisa a la tele. Va en index.html justo después de tienda.js:
   <script src="tv-comun.js"></script><script src="tv-sync.js"></script>
   Muestra un botón 📺 (se puede arrastrar) para conectar la tele con la dirección y el código de sala.
   Lee window.S (acto, notas, pirámide, coctel), window.EID y xp()/lvl()/coll(); no modifica la app. */
(function(){var W=window.WARHOLA_TV;if(!W)return;
var K="warhola.tvsala",P="warhola.tvpos",sala="",last="",tmo=null,tmAt=0,t=null;
function cl(s){return String(s||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8)}
var q=new URLSearchParams(location.search).get("tv");
try{if(q)localStorage.setItem(K,cl(q));sala=localStorage.getItem(K)||""}catch(e){}
var TVURL="tv.html";try{var u=new URL("tv.html",location.href);u.search="";u.hash="";TVURL=u.href}catch(e){}
function slug(s){try{return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}catch(e){return""}}
function snap(){var S=window.S||{},id=window.EID||(window.E||{}).id;if(!id||S.lib||S.shop||S.admin||S.rev||S.labv)return null;
var tm=null,x=0,lv="",co=[];if(S.tm&&S.tm.l>0){if(S.tm!==tmo){tmo=S.tm;tmAt=Date.now()}tm={s:S.tm.t,at:tmAt}}
try{x=window.xp?window.xp():0;lv=window.lvl?window.lvl():"";co=window.coll?window.coll():[]}catch(e){}
var E0=window.E||{};
if(E0.tipo==="licor"||E0.tipo==="vodka"){try{var M=E0.tipo==="licor"?window.WARHOLA_LICOR:window.WARHOLA_VODKA,m=M&&M.state&&M.state();
 if(m){var n=[],pn={};["vista","nariz","boca","final"].forEach(function(k){(m.pick[k]||[]).forEach(function(j){var l=m.opc[k][j],i2=k+":"+j;n.push(i2);pn[i2]={l:l,f:slug(l)}})});
 var p=m.pasos[m.st]||{};return{modo:"cata",edicion:id,datos:{tipo:E0.tipo,a:m.st,k:p.k,t:p.t,c:p.d||"",ns:m.pasos.length,n:n,pn:pn,b:[],rn:[],P:[],ck:0,xp:0,lv:"",co:[],tm:null,rd:[]}}}}catch(e){}}
return{modo:"cata",edicion:id,datos:{a:S.a||0,n:S.n||[],b:S.b||[],rn:S.rn||[],P:S.P||[],ck:S.ck||0,xp:x,lv:lv,co:co,tm:tm,rd:(S.rd||[]).slice(),sv:(S.gar!=null&&S.rat!=null&&S.dsh!=null)?1:0,sl:S.sealOn?1:0,tn:S.ton?1:0}}}
function qrCode(t){var m=String(t||"").match(/[?&]tv=([A-Za-z0-9]{3,8})/);return m?cl(m[1]):""}
function scan(done,fail){
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){fail("Este navegador no deja usar la cámara. Escribí el código a mano.");return}
 var ov=document.createElement("div");ov.style.cssText="position:fixed;inset:0;z-index:100000;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center";
 var v=document.createElement("video");v.setAttribute("playsinline","");v.muted=true;v.style.cssText="width:100%;max-height:72%;object-fit:cover";
 var tx=document.createElement("div");tx.textContent="Apuntá la cámara al QR de la tele";tx.style.cssText="color:#fff;font:15px system-ui;padding:14px";
 var cb=document.createElement("button");cb.textContent="Cancelar";cb.style.cssText="padding:10px 24px;border-radius:8px;border:0;background:#caa055;font:600 14px system-ui";
 ov.appendChild(v);ov.appendChild(tx);ov.appendChild(cb);document.body.appendChild(ov);
 var stream=null,on=1,det=null,cv=document.createElement("canvas"),cx=cv.getContext("2d");
 function end(){on=0;try{if(stream)stream.getTracks().forEach(function(x){x.stop()})}catch(e){}if(ov.parentNode)ov.parentNode.removeChild(ov)}
 cb.onclick=function(){end();fail("")};
 navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}}).then(function(st){stream=st;v.srcObject=st;v.play();
  if(window.BarcodeDetector){try{det=new BarcodeDetector({formats:["qr_code"]})}catch(e){}}
  if(!det&&!window.jsQR){var sc=document.createElement("script");sc.src="https://cdnjs.cloudflare.com/ajax/libs/jsQR/1.4.0/jsQR.min.js";document.head.appendChild(sc)}
  (function tick(){if(!on)return;
   function got(t){var c=qrCode(t);if(c){end();done(c)}else setTimeout(tick,250)}
   if(v.readyState<2||!v.videoWidth){setTimeout(tick,200);return}
   if(det){det.detect(v).then(function(r){got(r[0]&&r[0].rawValue)},function(){setTimeout(tick,300)})}
   else if(window.jsQR){var w=Math.min(480,v.videoWidth),h=Math.round(v.videoHeight*w/v.videoWidth);cv.width=w;cv.height=h;cx.drawImage(v,0,0,w,h);var im=cx.getImageData(0,0,w,h),r=window.jsQR(im.data,w,h);got(r&&r.data)}
   else setTimeout(tick,300)})()
 },function(){end();fail("No pude abrir la cámara. Revisá el permiso del navegador.")})}
function connect(c){try{localStorage.setItem(K,c)}catch(e){}sala=c;paint();loop()}
function loop(){clearInterval(t);if(!sala)return;last="";t=setInterval(function(){var s=snap();if(!s)return;var k=JSON.stringify(s);if(k===last)return;last=k;W.send(sala,s)},600)}
var btn=document.createElement("div"),box=document.createElement("div"),pos=null;
try{pos=JSON.parse(localStorage.getItem(P)||"null")}catch(e){}
btn.textContent="📺";btn.setAttribute("aria-label","Conectar con la tele");
btn.style.cssText="position:fixed;z-index:99999;width:34px;height:34px;border-radius:50%;background:rgba(0,0,0,.7);border:1px solid #caa055;color:#f5eedf;font:16px/32px system-ui;text-align:center;opacity:.65;cursor:pointer;touch-action:none;user-select:none";
box.style.cssText="position:fixed;z-index:99999;width:min(310px,90vw);background:#15110f;color:#f5eedf;border:1px solid #caa055;border-radius:12px;padding:14px;font:14px/1.45 system-ui;display:none";
function place(){var x=pos?pos.x:innerWidth-44,y=pos?pos.y:10;btn.style.left=Math.max(0,Math.min(innerWidth-34,x))+"px";btn.style.top=Math.max(0,Math.min(innerHeight-34,y))+"px"}
function paint(){btn.style.borderColor=sala?"#4caf50":"#caa055";btn.style.opacity=sala?".85":".65"}
function render(){box.innerHTML='<div style="font-weight:600;margin-bottom:6px">Conectar con la tele</div>'
 +(sala?'<div style="margin-bottom:8px;color:#8fd19e">Conectada a la sala '+sala+' ✓</div>':'')
 +'<button id="tvq" style="width:100%;padding:11px;margin-bottom:10px;background:#caa055;color:#0d0b0a;border:0;border-radius:8px;font:600 15px system-ui">📷 Escanear el QR de la tele</button><div style="color:#b9ad9d;margin-bottom:6px">O hacelo a mano:</div><div style="color:#b9ad9d">1. En la tele (o la compu) abrí esta dirección:</div><input id="tvu" readonly value="'+TVURL+'" style="width:100%;margin:6px 0;padding:8px;background:#0d0b0a;color:#f5eedf;border:1px solid #3a2f27;border-radius:8px;font:12px system-ui"><button id="tvc" style="width:100%;padding:9px;margin-bottom:10px;background:#caa055;color:#0d0b0a;border:0;border-radius:8px;font:600 14px system-ui">Copiar dirección</button>'
 +'<div style="color:#b9ad9d">2. Escribí el código que aparece en la pantalla:</div><input id="tvk" maxlength="8" autocapitalize="characters" placeholder="CÓDIGO" style="width:100%;margin:6px 0;padding:10px;background:#0d0b0a;color:#f5eedf;border:1px solid #3a2f27;border-radius:8px;font:600 18px system-ui;letter-spacing:.25em;text-transform:uppercase"><button id="tvg" style="width:100%;padding:9px;background:#caa055;color:#0d0b0a;border:0;border-radius:8px;font:600 14px system-ui">Conectar</button>'
 +(sala?'<button id="tvd" style="width:100%;padding:8px;margin-top:8px;background:none;color:#b9ad9d;border:1px solid #3a2f27;border-radius:8px;font:13px system-ui">Desconectar</button>':'')
 +'<div id="tvm" style="margin-top:8px;font-size:12px;color:#b9ad9d"></div><div style="margin-top:6px;font-size:11px;color:#6f6558">conexión tele v17</div>';
 function msg(m){box.querySelector("#tvm").textContent=m}
 box.querySelector("#tvc").onclick=function(){var i=box.querySelector("#tvu");function ok(){msg("Dirección copiada ✓")}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(TVURL).then(ok,function(){i.select();try{document.execCommand("copy");ok()}catch(e){msg("Mantené apretada la dirección y copiala")}});
  else{i.select();try{document.execCommand("copy");ok()}catch(e){msg("Mantené apretada la dirección y copiala")}}};
 box.querySelector("#tvg").onclick=function(){var c=cl(box.querySelector("#tvk").value);if(c.length<3){msg("Escribí el código que ves en la tele");return}
  connect(c);render();box.querySelector("#tvm").textContent="Conectado ✓ Ya podés empezar tu cata"};
 box.querySelector("#tvq").onclick=function(){box.style.display="none";scan(function(c){connect(c);box.style.display="block";render();box.querySelector("#tvm").textContent="Conectado ✓ Ya podés empezar tu cata"},function(m){box.style.display="block";if(m)msg(m)})};
 var d=box.querySelector("#tvd");if(d)d.onclick=function(){var o=sala;try{localStorage.removeItem(K)}catch(e){}sala="";clearInterval(t);W.send(o,{modo:"portada"});paint();render()}}
function toggle(){if(box.style.display=="block"){box.style.display="none";return}render();box.style.display="block";
 var l=Math.max(8,Math.min(innerWidth-box.offsetWidth-8,btn.offsetLeft+34-box.offsetWidth));box.style.left=l+"px";
 box.style.top=(btn.offsetTop>innerHeight/2?Math.max(8,btn.offsetTop-box.offsetHeight-8):btn.offsetTop+42)+"px"}
var dx=0,dy=0,mv=0,dr=0;
btn.addEventListener("pointerdown",function(e){dr=1;mv=0;dx=e.clientX-btn.offsetLeft;dy=e.clientY-btn.offsetTop;try{btn.setPointerCapture(e.pointerId)}catch(x){}});
btn.addEventListener("pointermove",function(e){if(!dr)return;var x=e.clientX-dx,y=e.clientY-dy;if(Math.abs(x-btn.offsetLeft)+Math.abs(y-btn.offsetTop)>4)mv=1;if(!mv)return;box.style.display="none";btn.style.left=Math.max(0,Math.min(innerWidth-34,x))+"px";btn.style.top=Math.max(0,Math.min(innerHeight-34,y))+"px"});
btn.addEventListener("pointerup",function(){dr=0;if(mv){pos={x:btn.offsetLeft,y:btn.offsetTop};try{localStorage.setItem(P,JSON.stringify(pos))}catch(e){}}else toggle()});
var CINE="avatar/cine.mp4";
function cineClose(el){if(el&&el.parentNode)el.parentNode.removeChild(el)}
function cinePhone(){var ov=document.createElement("div");ov.style.cssText="position:fixed;inset:0;z-index:100002;background:#000;display:flex;align-items:center;justify-content:center";
 var v=document.createElement("video");v.src=CINE;v.controls=true;v.autoplay=true;v.setAttribute("playsinline","");v.style.cssText="width:100%;max-height:100%;background:#000";
 var x=document.createElement("button");x.textContent="✕ Cerrar";x.style.cssText="position:absolute;top:12px;right:12px;z-index:2;padding:10px 16px;border-radius:99px;border:0;background:rgba(0,0,0,.65);color:#fff;font:600 14px system-ui";
 x.onclick=function(){try{v.pause()}catch(e){}cineClose(ov)};v.onended=x.onclick;v.onerror=function(){x.textContent="No se pudo cargar el video · Cerrar"};ov.appendChild(v);ov.appendChild(x);document.body.appendChild(ov);var p=v.play();if(p&&p.catch)p.catch(function(){})}
W.cine=function(){if(!sala){cinePhone();return}
 var m=document.createElement("div");m.style.cssText="position:fixed;inset:0;z-index:100002;background:rgba(0,0,0,.75);display:flex;align-items:center;justify-content:center;padding:20px";
 var b=document.createElement("div");b.style.cssText="background:#15110f;color:#f5eedf;border:1px solid #caa055;border-radius:14px;padding:18px;width:min(330px,100%);font:15px/1.4 system-ui";
 function btn(t,fn,sec){var e=document.createElement("button");e.textContent=t;e.style.cssText="display:block;width:100%;margin-top:10px;padding:12px;border-radius:10px;font:600 15px system-ui;border:"+(sec?"1px solid #3a2f27":"0")+";background:"+(sec?"none":"#caa055")+";color:"+(sec?"#b9ad9d":"#0d0b0a");e.onclick=fn;return e}
 function mostrar(){b.innerHTML='<div style="font-weight:600;margin-bottom:4px">Video de Warhola</div><div style="color:#b9ad9d">¿Dónde lo querés ver?</div>';
  b.appendChild(btn("▶ Acá, en el celular",function(){cineClose(m);cinePhone()}));
  b.appendChild(btn("📺 En la tele",function(){W.send(sala,{modo:"video",datos:{accion:"play"}});b.innerHTML='<div style="font-weight:600">▶ Reproduciéndose en la tele</div><div style="color:#b9ad9d;margin-top:4px">En la tele, un toque o OK lo saltea.</div>';b.appendChild(btn("Detenerlo en la tele",function(){W.send(sala,{modo:"video",datos:{accion:"stop"}});cineClose(m)}));b.appendChild(btn("Cerrar",function(){cineClose(m)},1))}));
  b.appendChild(btn("Cancelar",function(){cineClose(m)},1))}
 mostrar();m.appendChild(b);document.body.appendChild(m)};
document.addEventListener("click",function(e){var t=e.target&&e.target.closest&&e.target.closest('[data-a="cine"]');if(t){e.preventDefault();W.cine()}});
var put=setInterval(function(){if(document.body){document.body.appendChild(btn);document.body.appendChild(box);place();paint();clearInterval(put)}},200);
loop();
})();
