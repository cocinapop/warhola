/* WARHOLA · la app avisa a la tele. Se agrega en index.html, justo después de tienda.js:
   <script src="tv-comun.js"></script><script src="tv-sync.js"></script>
   Lee window.S (acto, notas de nariz, boca y retronasal, pirámide, coctel) y window.E (edición); no modifica la app. */
(function(){var W=window.WARHOLA_TV;if(!W)return;
var sala="",q=new URLSearchParams(location.search).get("tv");
try{if(q)localStorage.setItem("warhola.tvsala",q.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8));sala=localStorage.getItem("warhola.tvsala")||""}catch(e){}
if(!sala)return;
var last="",tmo=null,tmAt=0,pill=document.createElement("div");
pill.style.cssText="position:fixed;left:10px;bottom:10px;z-index:99999;background:rgba(0,0,0,.7);color:#f5eedf;font:12px system-ui;padding:6px 10px;border-radius:99px;border:1px solid #caa055";
pill.textContent="Tele · "+sala+"  ✕";
pill.onclick=function(){try{localStorage.removeItem("warhola.tvsala")}catch(e){}W.send(sala,{modo:"portada"});pill.remove();clearInterval(t)};
var put=setInterval(function(){if(document.body){document.body.appendChild(pill);clearInterval(put)}},200);
function snap(){var S=window.S||{},id=window.EID||(window.E||{}).id;if(!id||S.lib||S.shop||S.admin||S.rev||S.labv)return null;
var tm=null,x=0,lv="",co=[];if(S.tm&&S.tm.l>0){if(S.tm!==tmo){tmo=S.tm;tmAt=Date.now()}tm={s:S.tm.t,at:tmAt}}
try{x=window.xp?window.xp():0;lv=window.lvl?window.lvl():"";co=window.coll?window.coll():[]}catch(e){}
return{modo:"cata",edicion:id,datos:{a:S.a||0,n:S.n||[],b:S.b||[],rn:S.rn||[],P:S.P||[],ck:S.ck||0,xp:x,lv:lv,co:co,tm:tm}}}
var t=setInterval(function(){var s=snap();if(!s)return;var k=JSON.stringify(s);if(k===last)return;last=k;W.send(sala,s)},600);
})();
