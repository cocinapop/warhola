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
function snap(){var S=window.S||{},id=window.EID||(window.E||{}).id;if(!id||S.lib||S.shop||S.admin||S.rev||S.labv)return null;
var tm=null,x=0,lv="",co=[];if(S.tm&&S.tm.l>0){if(S.tm!==tmo){tmo=S.tm;tmAt=Date.now()}tm={s:S.tm.t,at:tmAt}}
try{x=window.xp?window.xp():0;lv=window.lvl?window.lvl():"";co=window.coll?window.coll():[]}catch(e){}
return{modo:"cata",edicion:id,datos:{a:S.a||0,n:S.n||[],b:S.b||[],rn:S.rn||[],P:S.P||[],ck:S.ck||0,xp:x,lv:lv,co:co,tm:tm}}}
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
function connect(c){try{localStorage.setItem(K,c)}catch(e){}sala=c;alive=null;paint();loop();check()}
function loop(){clearInterval(t);if(!sala)return;last="";t=setInterval(function(){var s=snap();if(!s)return;var k=JSON.stringify(s);if(k===last)return;last=k;W.send(sala,s)},600)}
var btn=document.createElement("div"),box=document.createElement("div"),pos=null;
try{pos=JSON.parse(localStorage.getItem(P)||"null")}catch(e){}
btn.textContent="📺";btn.setAttribute("aria-label","Conectar con la tele");
btn.style.cssText="position:fixed;z-index:99999;width:34px;height:34px;border-radius:50%;background:rgba(0,0,0,.7);border:1px solid #caa055;color:#f5eedf;font:16px/32px system-ui;text-align:center;opacity:.65;cursor:pointer;touch-action:none;user-select:none";
box.style.cssText="position:fixed;z-index:99999;width:min(310px,90vw);background:#15110f;color:#f5eedf;border:1px solid #caa055;border-radius:12px;padding:14px;font:14px/1.45 system-ui;display:none";
function place(){var x=pos?pos.x:innerWidth-44,y=pos?pos.y:10;btn.style.left=Math.max(0,Math.min(innerWidth-34,x))+"px";btn.style.top=Math.max(0,Math.min(innerHeight-34,y))+"px"}
var alive=null;
function stText(){if(!sala)return"";if(alive===undefined)return"⚠ Sin conexión a Supabase: la tele no puede enlazarse.";if(alive===null)return"Buscando la tele…";return alive?"🟢 Tele encontrada (sala "+sala+")":"🔴 No encuentro ninguna tele con el código "+sala+". Revisá que la tele tenga abierta la pantalla y que el código sea el mismo."}
function paint(){btn.style.borderColor=!sala?"#caa055":(alive===true?"#4caf50":(alive===false||alive===undefined?"#e0a030":"#caa055"));btn.style.opacity=sala?".85":".65";var e=box.querySelector("#tvs");if(e)e.textContent=stText()}
function check(){if(!sala){alive=null;paint();return}W.peek(sala,function(age){alive=age===undefined?undefined:(age===null?false:Math.abs(age)<60000);paint()})}
setInterval(check,8000);
function render(){box.innerHTML='<div style="font-weight:600;margin-bottom:6px">Conectar con la tele</div>'
 +(sala?'<div id="tvs" style="margin-bottom:8px"></div>':'')
 +'<button id="tvq" style="width:100%;padding:11px;margin-bottom:10px;background:#caa055;color:#0d0b0a;border:0;border-radius:8px;font:600 15px system-ui">📷 Escanear el QR de la tele</button><div style="color:#b9ad9d;margin-bottom:6px">O hacelo a mano:</div><div style="color:#b9ad9d">1. En la tele (o la compu) abrí esta dirección:</div><input id="tvu" readonly value="'+TVURL+'" style="width:100%;margin:6px 0;padding:8px;background:#0d0b0a;color:#f5eedf;border:1px solid #3a2f27;border-radius:8px;font:12px system-ui"><button id="tvc" style="width:100%;padding:9px;margin-bottom:10px;background:#caa055;color:#0d0b0a;border:0;border-radius:8px;font:600 14px system-ui">Copiar dirección</button>'
 +'<div style="color:#b9ad9d">2. Escribí el código que aparece en la pantalla:</div><input id="tvk" maxlength="8" autocapitalize="characters" placeholder="CÓDIGO" style="width:100%;margin:6px 0;padding:10px;background:#0d0b0a;color:#f5eedf;border:1px solid #3a2f27;border-radius:8px;font:600 18px system-ui;letter-spacing:.25em;text-transform:uppercase"><button id="tvg" style="width:100%;padding:9px;background:#caa055;color:#0d0b0a;border:0;border-radius:8px;font:600 14px system-ui">Conectar</button>'
 +(sala?'<button id="tvd" style="width:100%;padding:8px;margin-top:8px;background:none;color:#b9ad9d;border:1px solid #3a2f27;border-radius:8px;font:13px system-ui">Desconectar</button>':'')
 +'<div id="tvm" style="margin-top:8px;font-size:12px;color:#b9ad9d"></div><div style="margin-top:6px;font-size:11px;color:#6f6558">conexión tele v7</div>';
 function msg(m){box.querySelector("#tvm").textContent=m}
 box.querySelector("#tvc").onclick=function(){var i=box.querySelector("#tvu");function ok(){msg("Dirección copiada ✓")}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(TVURL).then(ok,function(){i.select();try{document.execCommand("copy");ok()}catch(e){msg("Mantené apretada la dirección y copiala")}});
  else{i.select();try{document.execCommand("copy");ok()}catch(e){msg("Mantené apretada la dirección y copiala")}}};
 box.querySelector("#tvg").onclick=function(){var c=cl(box.querySelector("#tvk").value);if(c.length<3){msg("Escribí el código que ves en la tele");return}
  connect(c);render();box.querySelector("#tvm").textContent="Código guardado. Mirá arriba si la tele aparece como encontrada."};
 box.querySelector("#tvq").onclick=function(){box.style.display="none";scan(function(c){connect(c);box.style.display="block";render();box.querySelector("#tvm").textContent="Código guardado. Mirá arriba si la tele aparece como encontrada."},function(m){box.style.display="block";if(m)msg(m)})};
 var d=box.querySelector("#tvd");if(d)d.onclick=function(){var o=sala;try{localStorage.removeItem(K)}catch(e){}sala="";clearInterval(t);W.send(o,{modo:"portada"});paint();render()}}
function toggle(){if(box.style.display=="block"){box.style.display="none";return}render();paint();check();box.style.display="block";
 var l=Math.max(8,Math.min(innerWidth-box.offsetWidth-8,btn.offsetLeft+34-box.offsetWidth));box.style.left=l+"px";
 box.style.top=(btn.offsetTop>innerHeight/2?Math.max(8,btn.offsetTop-box.offsetHeight-8):btn.offsetTop+42)+"px"}
var dx=0,dy=0,mv=0,dr=0;
btn.addEventListener("pointerdown",function(e){dr=1;mv=0;dx=e.clientX-btn.offsetLeft;dy=e.clientY-btn.offsetTop;try{btn.setPointerCapture(e.pointerId)}catch(x){}});
btn.addEventListener("pointermove",function(e){if(!dr)return;var x=e.clientX-dx,y=e.clientY-dy;if(Math.abs(x-btn.offsetLeft)+Math.abs(y-btn.offsetTop)>4)mv=1;if(!mv)return;box.style.display="none";btn.style.left=Math.max(0,Math.min(innerWidth-34,x))+"px";btn.style.top=Math.max(0,Math.min(innerHeight-34,y))+"px"});
btn.addEventListener("pointerup",function(){dr=0;if(mv){pos={x:btn.offsetLeft,y:btn.offsetTop};try{localStorage.setItem(P,JSON.stringify(pos))}catch(e){}}else toggle()});
function isTV(){var ua=navigator.userAgent||"";return new URLSearchParams(location.search).get("tele")==="1"||/SMART-?TV|GoogleTV|Android ?TV|Tizen|Web0S|webOS|HbbTV|CrKey|BRAVIA|AFTM|AFTT|AFTB/i.test(ua)||(/Android/i.test(ua)&&!/Mobile/i.test(ua)&&navigator.maxTouchPoints===0)}
var put=setInterval(function(){if(document.body){document.body.appendChild(btn);document.body.appendChild(box);place();paint();clearInterval(put);check();
 if(isTV()){var bn=document.createElement("a");bn.href=TVURL;bn.textContent="📺 Abrir la pantalla de tele de Warhola (apretá OK)";bn.setAttribute("tabindex","0");bn.style.cssText="position:fixed;left:50%;top:5%;transform:translateX(-50%);z-index:100001;background:#caa055;color:#0d0b0a;font:600 30px system-ui,sans-serif;padding:22px 34px;border-radius:16px;text-decoration:none;box-shadow:0 0 0 6px rgba(255,255,255,.7);text-align:center";document.body.appendChild(bn);try{bn.focus()}catch(e){}}}},200);
loop();
})();
