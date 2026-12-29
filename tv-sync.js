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
if(S.home)return{modo:"inicio",edicion:"",datos:{}};
var tm=null,x=0,lv="",co=[];if(S.tm&&S.tm.l>0){if(S.tm!==tmo){tmo=S.tm;tmAt=Date.now()}tm={s:S.tm.t,at:tmAt}}
try{x=window.xp?window.xp():0;lv=window.lvl?window.lvl():"";co=window.coll?window.coll():[]}catch(e){}
var E0=window.E||{};
if(E0.tipo==="licor"||E0.tipo==="vodka"){try{var M=E0.tipo==="licor"?window.WARHOLA_LICOR:window.WARHOLA_VODKA,m=M&&M.state&&M.state();
 if(m){var n=[],pn={};["vista","nariz","boca","final"].forEach(function(k){(m.pick[k]||[]).forEach(function(j){var l=m.opc[k][j],i2=k+":"+j;n.push(i2);pn[i2]={l:l,f:slug(l)}})});
 var p=m.pasos[m.st]||{};return{modo:"cata",edicion:id,datos:{tipo:E0.tipo,a:m.st,k:p.k,t:p.t,c:p.d||"",ns:m.pasos.length,n:n,pn:pn,b:[],rn:[],P:[],ck:0,xp:0,lv:"",co:[],tm:null,rd:[]}}}}catch(e){}}
return{modo:"cata",edicion:id,datos:{a:S.a||0,n:S.n||[],b:S.b||[],rn:S.rn||[],P:S.P||[],ck:S.ck||0,xp:x,lv:lv,co:co,tm:tm,rd:(S.rd||[]).slice(),dz:(function(){var o=[];try{var N=(window.E||{}).notas||[];[].concat(S.n||[],S.b||[],S.rn||[]).forEach(function(i){for(var k=0;k<N.length;k++)if(N[k].id===i&&N[k].trampa&&o.indexOf(N[k].l)<0)o.push(N[k].l)})}catch(e){}return o})(),sv:(S.gar!=null&&S.rat!=null&&S.dsh!=null)?1:0,sl:S.sealOn?1:0,tn:S.ton?1:0}}}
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
function connect(c){try{localStorage.setItem(K,c)}catch(e){}if(G&&G.sala!==c){G=null;gsave()}sala=c;paint();loop()}
var GK="warhola.grp",G=null,qs=new URLSearchParams(location.search),COLS=["#e05500","#2a9df4","#34c759","#ff2d9b","#ffcc00","#9b5de5","#00c2a8","#ff6b6b"];
try{G=JSON.parse(sessionStorage.getItem(GK)||"null")}catch(e){}
function gsave(){try{if(G)sessionStorage.setItem(GK,JSON.stringify(G));else sessionStorage.removeItem(GK)}catch(e){}}
function gAct(){return !!(G&&sala&&G.sala===sala)}
function rid(){return Math.random().toString(36).slice(2,7)}
function hostRow(estado){W.send(sala,{modo:"grupo",edicion:G.ed,datos:{estado:estado}})}
function loop(){clearInterval(t);if(!sala)return;last="";t=setInterval(function(){if(window.__roscoOn||Date.now()<(window.__pausa||0))return;if(!gAct()&&qs.get("g")==="1")return;var s=snap();if(!s)return;var k=JSON.stringify(s);if(k===last)return;last=k;
 if(gAct()){if(s.modo==="inicio")return;W.send(sala+":p-"+G.pid,{modo:"jugador",edicion:s.edicion,datos:Object.assign({},s.datos,{nombre:G.nombre,color:G.color,pid:G.pid,foto:G.foto||""})})}else W.send(sala,s)},600)}
function selfie(file,cb){try{var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var c=document.createElement("canvas"),z=96,m=Math.min(im.width,im.height);c.width=c.height=z;c.getContext("2d").drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,z,z);cb(c.toDataURL("image/jpeg",.72))};im.src=r.result};r.readAsDataURL(file)}catch(e){}}
function joinModal(host){var m=document.createElement("div");m.style.cssText="position:fixed;top:0;right:0;bottom:0;left:0;z-index:100003;background:rgba(0,0,0,.8);display:flex;align-items:center;justify-content:center;padding:20px";
 var b=document.createElement("div"),col=COLS[Math.floor(Math.random()*COLS.length)];b.style.cssText="background:#15110f;color:#f5eedf;border:1px solid #caa055;border-radius:14px;padding:18px;width:min(340px,100%);font:15px/1.4 system-ui";
 b.innerHTML='<div style="font-weight:600;font-size:17px;margin-bottom:4px">'+(host?"Armar la cata en grupo":"Sumate a la cata en grupo")+'</div><div style="color:#b9ad9d;margin-bottom:10px">¿Cómo te llamás? Es el nombre que se ve en la tele.</div><input id="gnm" maxlength="14" placeholder="Tu nombre" style="width:100%;padding:11px;background:#0d0b0a;color:#f5eedf;border:1px solid #3a2f27;border-radius:8px;font:600 17px system-ui"><div style="display:flex;align-items:center;gap:12px;margin:12px 0 2px"><div id="gfo" style="width:60px;height:60px;border-radius:50%;background:#2a2320 center/cover;border:2px solid #caa055;flex:none"></div><label style="flex:1;padding:10px;border:1px dashed #caa055;border-radius:10px;text-align:center;font:600 14px system-ui;color:#caa055">📸 Sacate una selfie<input id="gfi" type="file" accept="image/*" capture="user" style="display:none"></label></div><div style="margin:10px 0 4px;color:#b9ad9d">Tu color:</div><div id="gcl" style="display:flex;gap:8px;flex-wrap:wrap"></div><button id="gok" style="width:100%;margin-top:14px;padding:12px;border:0;border-radius:10px;background:#caa055;color:#0d0b0a;font:600 16px system-ui">'+(host?"Abrir la sala":"Sumarme")+'</button><div id="gms" style="margin-top:6px;font-size:12px;color:#ff9b8b"></div>';
 var foto="",gi=b.querySelector("#gfi");gi.onchange=function(){var f=gi.files&&gi.files[0];if(!f)return;selfie(f,function(u){foto=u;b.querySelector("#gfo").style.backgroundImage="url("+u+")"})};var cl=b.querySelector("#gcl");COLS.forEach(function(c){var x=document.createElement("button");x.style.cssText="width:34px;height:34px;border-radius:50%;border:3px solid "+(c===col?"#fff":"transparent")+";background:"+c;x.onclick=function(){col=c;[].slice.call(cl.children).forEach(function(y){y.style.borderColor="transparent"});x.style.borderColor="#fff"};cl.appendChild(x)});
 b.querySelector("#gok").onclick=function(){var n=b.querySelector("#gnm").value.trim();if(n.length<1){b.querySelector("#gms").textContent="Escribí tu nombre";return}
  G={sala:sala,pid:qs.get("p")||rid(),nombre:n.slice(0,14),color:col,foto:foto,host:!!host,ed:(window.EID||"")};gsave();if(host){hostRow("sala");setTimeout(function(){location.reload()},700)}loop();if(m.parentNode)m.parentNode.removeChild(m);if(box.style.display=="block")render()};
 m.appendChild(b);document.body.appendChild(m)}
function gHtml(){if(!sala)return"";var bs="display:block;width:100%;margin-top:8px;padding:10px;border-radius:8px;font:600 14px system-ui;border:0;background:#caa055;color:#0d0b0a",bs2="display:block;width:100%;margin-top:8px;padding:9px;border-radius:8px;font:13px system-ui;border:1px solid #3a2f27;background:none;color:#b9ad9d",h='<div style="border:1px solid #3a2f27;border-radius:10px;padding:10px;margin-bottom:10px">';
 if(!gAct())h+='<div style="font-weight:600">Tipo de cata</div><div style="color:#b9ad9d;font-size:13px">Ahora: individual</div>'+((window.S&&window.S.home)?'<div style="color:#ffb86b;font-size:13px;margin-top:6px">Para armar un grupo, primero elegí un gin en el inicio.</div>':'<button id="gg" style="'+bs+'">👥 Hacer una cata en grupo</button>')+'';
 else if(G.host)h+='<div style="font-weight:600">👥 Cata en grupo · anfitrión: '+G.nombre+'</div><div style="color:#b9ad9d;font-size:13px">Los demás escanean el QR de la tele. Cada uno cata en su celular.</div><button id="gs" style="'+bs+'">▶ Empezar la cata</button><button id="gf" style="'+bs+'">📊 Ver resultados en la tele</button><button id="gx" style="'+bs2+'">Terminar el grupo</button>';
 else h+='<div style="font-weight:600">👥 Cata en grupo · '+G.nombre+'</div><div style="color:#b9ad9d;font-size:13px">Catá a tu ritmo: la tele muestra tu avance.</div><button id="gl" style="'+bs2+'">Salir del grupo</button>';
 if(window.WARHOLA_ROSCO&&(!gAct()||G.host))h+='<button id="gr" style="'+bs+'">🎲 Jugar al Rosco Warhola</button>';return h+'</div>'}
function gBind(msg){var q=function(i){return box.querySelector(i)};
 if(q("#gr"))q("#gr").onclick=function(){box.style.display="none";window.__roscoOn=true;WARHOLA_ROSCO.open({send:function(d){W.send(sala,{modo:"rosco",datos:d})},exit:function(){W.send(sala,{modo:"salir"});setTimeout(function(){W.send(sala,{modo:"salir"})},1500);window.__pausa=Date.now()+4300;window.__roscoOn=false;last=""}})};
 if(q("#gg"))q("#gg").onclick=function(){box.style.display="none";joinModal(true)};
 if(q("#gs"))q("#gs").onclick=function(){hostRow("jugando");msg("La cata empezó en la tele ✓")};
 if(q("#gf"))q("#gf").onclick=function(){hostRow("final");msg("Mostrando los resultados en la tele ✓")};
 if(q("#gx"))q("#gx").onclick=function(){W.send(sala,{modo:"salir"});setTimeout(function(){W.send(sala,{modo:"salir"})},1500);window.__pausa=Date.now()+4300;G=null;gsave();last="";loop();render()};
 if(q("#gl"))q("#gl").onclick=function(){try{W.send(sala+":p-"+G.pid,{modo:"jugador",edicion:G.ed,datos:{salio:1,pid:G.pid,nombre:G.nombre,color:G.color}})}catch(e){}G=null;gsave();try{localStorage.removeItem(K)}catch(e){}sala="";clearInterval(t);paint();render()}}
var btn=document.createElement("div"),box=document.createElement("div"),pos=null;
try{pos=JSON.parse(localStorage.getItem(P)||"null")}catch(e){}
btn.textContent="📺";btn.setAttribute("aria-label","Conectar con la tele");
btn.style.cssText="position:fixed;z-index:99999;width:34px;height:34px;border-radius:50%;background:rgba(0,0,0,.7);border:1px solid #caa055;color:#f5eedf;font:16px/32px system-ui;text-align:center;opacity:.65;cursor:pointer;touch-action:none;user-select:none";
box.style.cssText="position:fixed;z-index:99999;width:min(310px,90vw);background:#15110f;color:#f5eedf;border:1px solid #caa055;border-radius:12px;padding:14px;font:14px/1.45 system-ui;display:none";
function place(){var x=pos?pos.x:innerWidth-44,y=pos?pos.y:10;btn.style.left=Math.max(0,Math.min(innerWidth-34,x))+"px";btn.style.top=Math.max(0,Math.min(innerHeight-34,y))+"px"}
function paint(){btn.style.borderColor=sala?"#4caf50":"#caa055";btn.style.opacity=sala?".85":".65"}
function render(){box.innerHTML='<div style="font-weight:600;margin-bottom:6px">Conectar con la tele</div>'
 +(sala?'<div style="margin-bottom:8px;color:#8fd19e">Conectada a la sala '+sala+' ✓</div>':'')+gHtml()
 +'<button id="tvq" style="width:100%;padding:11px;margin-bottom:10px;background:#caa055;color:#0d0b0a;border:0;border-radius:8px;font:600 15px system-ui">📷 Escanear el QR de la tele</button><div style="color:#b9ad9d;margin-bottom:6px">O hacelo a mano:</div><div style="color:#b9ad9d">1. En la tele (o la compu) abrí esta dirección:</div><input id="tvu" readonly value="'+TVURL+'" style="width:100%;margin:6px 0;padding:8px;background:#0d0b0a;color:#f5eedf;border:1px solid #3a2f27;border-radius:8px;font:12px system-ui"><button id="tvc" style="width:100%;padding:9px;margin-bottom:10px;background:#caa055;color:#0d0b0a;border:0;border-radius:8px;font:600 14px system-ui">Copiar dirección</button>'
 +'<div style="color:#b9ad9d">2. Escribí el código que aparece en la pantalla:</div><input id="tvk" maxlength="8" autocapitalize="characters" placeholder="CÓDIGO" style="width:100%;margin:6px 0;padding:10px;background:#0d0b0a;color:#f5eedf;border:1px solid #3a2f27;border-radius:8px;font:600 18px system-ui;letter-spacing:.25em;text-transform:uppercase"><button id="tvg" style="width:100%;padding:9px;background:#caa055;color:#0d0b0a;border:0;border-radius:8px;font:600 14px system-ui">Conectar</button>'
 +(sala?'<button id="tvd" style="width:100%;padding:8px;margin-top:8px;background:none;color:#b9ad9d;border:1px solid #3a2f27;border-radius:8px;font:13px system-ui">Desconectar</button>':'')
 +'<div id="tvm" style="margin-top:8px;font-size:12px;color:#b9ad9d"></div><div style="margin-top:6px;font-size:11px;color:#6f6558">conexión tele v23</div>';
 function msg(m){box.querySelector("#tvm").textContent=m}
 gBind(msg);
 box.querySelector("#tvc").onclick=function(){var i=box.querySelector("#tvu");function ok(){msg("Dirección copiada ✓")}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(TVURL).then(ok,function(){i.select();try{document.execCommand("copy");ok()}catch(e){msg("Mantené apretada la dirección y copiala")}});
  else{i.select();try{document.execCommand("copy");ok()}catch(e){msg("Mantené apretada la dirección y copiala")}}};
 box.querySelector("#tvg").onclick=function(){var c=cl(box.querySelector("#tvk").value);if(c.length<3){msg("Escribí el código que ves en la tele");return}
  connect(c);render();box.querySelector("#tvm").textContent="Conectado ✓ Ya podés empezar tu cata"};
 box.querySelector("#tvq").onclick=function(){box.style.display="none";scan(function(c){connect(c);box.style.display="block";render();box.querySelector("#tvm").textContent="Conectado ✓ Ya podés empezar tu cata"},function(m){box.style.display="block";if(m)msg(m)})};
 var d=box.querySelector("#tvd");if(d)d.onclick=function(){var o=sala;G=null;gsave();try{localStorage.removeItem(K)}catch(e){}sala="";clearInterval(t);W.send(o,{modo:"portada"});paint();render()}}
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
W.cine=function(){if(!sala||(gAct()&&!G.host)){cinePhone();return}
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
if(qs.get("g")==="1"&&sala&&!gAct()){var gn=qs.get("gn");if(gn){G={sala:sala,pid:qs.get("p")||rid(),nombre:gn,color:qs.get("gc")||COLS[Math.floor(Math.random()*COLS.length)],host:false,ed:(window.EID||"")};gsave()}else{var jt=setInterval(function(){if(document.body&&document.readyState!=="loading"){clearInterval(jt);joinModal(false)}},300)}}
loop();
})();
