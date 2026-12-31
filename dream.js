/* WARHOLA · Dream Objects y bebidas nuevas: productos cargados desde el panel (fotos, nombre, descripción, qué incluye, precio, stock),
   fotos extra para las bebidas que ya existen y visor de fotos a pantalla completa.
   Las fotos se achican en el celular antes de subir y se guardan en Supabase Storage (bucket "tienda").
   Tablas: tienda_objetos (productos nuevos) y tienda_fotos (fotos extra de las ediciones).
   Se carga después de la app (necesita S, ED, TI, sbH, sbOn, esc, money, toast, cpy). */
(function(){
var MAXF=6,MAXKB=220,PX=1200,PXT=640,KBT=70;
var OBJ=[],FEX={},ST=null,LB=null;
function B(){return TI.supabase.url.replace(/\/$/,"")}
function pub(p){return B()+"/storage/v1/object/public/tienda/"+p}
function rid(){return Math.random().toString(36).slice(2,7)}
function slug(s){return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,28)||"objeto"}
function kb(n){return Math.max(1,Math.round(n/1024))}
function esBebida(r){return r.linea==="bebida"}
/* ---------- datos -> tienda ---------- */
function registrar(rows){
 Object.keys(ED).forEach(function(k){if(ED[k]&&ED[k].objeto)delete ED[k]});
 OBJ=rows||[];
 OBJ.slice().sort(function(a,b){return (esBebida(b)?1:0)-(esBebida(a)?1:0)}).forEach(function(r){var f=r.fotos||[];
  ED[r.id]={id:r.id,objeto:1,linea:esBebida(r)?"bebida":"dream",marca:r.nombre,sub:r.nombre,tagline:esBebida(r)?"Bebidas Warhola":"Dream Objects",venta:r.descripcion||"",incluye:r.incluye||[],imagenes:{bottle:f[0]?(f[0].t||f[0].u):""},fotos:f};
  TI.productos=TI.productos||{};
  TI.productos[r.id]={precio:+r.precio||0,formato:r.formato||"",disponible:r.disponible!==false,stock:(r.stock===null||r.stock===undefined)?undefined:r.stock}})}
function cargar(){if(!sbOn()||!window.fetch)return Promise.resolve();
 var H=sbH(S.sbTok||undefined);
 var a=fetch(B()+"/rest/v1/tienda_objetos?select=*&order=orden.asc,creado.asc",{headers:H,cache:"no-store"}).then(function(r){return r.ok?r.json():Promise.reject()}),
     b=fetch(B()+"/rest/v1/tienda_fotos?select=*",{headers:H,cache:"no-store"}).then(function(r){return r.ok?r.json():[]}).catch(function(){return[]});
 return Promise.all([a.catch(function(){return null}),b]).then(function(x){if(x[0])registrar(x[0]);FEX={};(x[1]||[]).forEach(function(r){FEX[r.id]=r.fotos||[]});if(S.shop||S.admin)render(1)}).catch(function(){})}
/* lista de fotos de un producto: la principal y las extra */
function lista(id){var X=ED[id];if(!X)return[];if(X.objeto)return(X.fotos||[]).map(function(f){return{u:f.u,t:f.t||f.u}});
 var m=X.imagenes&&X.imagenes.bottle;return(m?[{u:m,t:m}]:[]).concat((FEX[id]||[]).map(function(f){return{u:f.u,t:f.t||f.u}}))}
/* ---------- tienda ---------- */
window.dreamHead=function(l){return l==="bebida"?'<div style="margin:30px 0 4px"><span class="eyebrow">Más bebidas</span><h3 class="serif" style="margin:6px 0 4px">Bebidas Warhola</h3><p class="mute" style="margin:0">Bebidas nuevas de la línea Warhola.</p></div>':'<div style="margin:30px 0 4px"><span class="eyebrow">Dream Objects</span><h3 class="serif" style="margin:6px 0 4px">Objetos para beber</h3><p class="mute" style="margin:0">Combos, copas y accesorios de la línea Dream Objects.</p></div>'};
function thumbs(id){var L=lista(id);return L.length>1?'<div class="drth">'+L.map(function(f,i){return'<img src="'+esc(f.t)+'" alt="" loading="lazy" data-a="dr-foto" data-id="'+esc(id)+'" data-i="'+i+'">'}).join("")+'</div>':""}
window.dreamExtra=function(X){var h="";if(X.incluye&&X.incluye.length)h+='<ul class="drinc">'+X.incluye.map(function(i){return'<li>'+esc(i)+'</li>'}).join("")+'</ul>';return h+thumbs(X.id)};
window.dreamEd=function(X){return thumbs(X.id)};
var css=document.createElement("style");css.textContent='.shobj{flex-direction:column;gap:0}.shobj .shopi{flex:none;background:#fff}.shobj .shopi img{height:auto;min-height:0;max-height:380px;object-fit:contain;display:block;width:100%}.shobj .shopb{padding:12px}.shopi img{cursor:zoom-in}'+
'.drinc{margin:6px 0 10px;padding-left:18px;font-size:calc(13px*var(--fs,1));line-height:1.5}.drth{display:flex;gap:6px;margin:6px 0 10px;flex-wrap:wrap}.drth img{width:40px;height:40px;object-fit:cover;border:1px solid var(--line);cursor:pointer}'+
'.dradm{display:flex;gap:10px;align-items:center;padding:8px 0;border-top:1px solid var(--line)}.dradm img,.dradm .dradm0{width:46px;height:46px;object-fit:cover;flex:none;background:var(--card2)}.dradm span{flex:1;min-width:0}.dradm .btn{margin:0;width:auto}'+
'#drm{position:fixed;top:0;right:0;bottom:0;left:0;z-index:100010;background:rgba(0,0,0,.82);overflow:auto;padding:14px}#drm .drc{max-width:520px;margin:0 auto;background:var(--bg,#0d0b0a);border:1px solid var(--line);padding:16px}#drm label{display:block;margin:10px 0 3px}#drm label.chk{display:flex;align-items:center;gap:10px;margin-top:6px}#drm .chk input{width:24px;height:24px}#drm input[type=text],#drm input[type=number],#drm textarea,#drm select{width:100%;box-sizing:border-box;background:var(--card2);color:var(--ink);border:1px solid var(--line);padding:10px;font:inherit;border-radius:0}#drm textarea{min-height:70px}'+
'#drm .drf{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:8px 0}#drm .drs{position:relative;aspect-ratio:1;background:var(--card2);border:1px solid var(--line)}#drm .drs img{width:100%;height:100%;object-fit:cover;display:block}#drm .drs b{position:absolute;left:0;right:0;bottom:0;background:rgba(0,0,0,.7);color:#fff;font:600 11px system-ui;text-align:center;padding:2px}#drm .drs i{position:absolute;top:2px;right:2px;background:rgba(0,0,0,.75);color:#fff;font:700 13px system-ui;font-style:normal;width:22px;height:22px;text-align:center;line-height:22px;border-radius:50%}#drm .drst{margin-top:10px;font-size:13px}'+
'#drlb{position:fixed;top:0;right:0;bottom:0;left:0;z-index:100020;background:rgba(0,0,0,.94);display:none;align-items:center;justify-content:center}#drlb img{max-width:100%;max-height:100%;object-fit:contain;display:block;cursor:zoom-in}#drlb.z{overflow:auto;align-items:flex-start;justify-content:flex-start}#drlb.z img{width:230vw;max-width:none;max-height:none;cursor:zoom-out}'+
'#drlb b,#drlb i{position:fixed;color:#fff;background:rgba(0,0,0,.55);font:700 26px system-ui;font-style:normal;width:46px;height:46px;line-height:46px;text-align:center;border-radius:50%;cursor:pointer;user-select:none}#drlb b{top:12px;right:12px}#drlb .drlp{left:10px;top:50%;margin-top:-23px}#drlb .drln{right:10px;top:50%;margin-top:-23px}#drlb span{position:fixed;left:0;right:0;bottom:14px;text-align:center;color:#fff;font:600 13px system-ui;text-shadow:0 1px 3px #000;pointer-events:none}';document.head.appendChild(css);
/* ---------- visor de fotos ---------- */
function lb(id,i){var L=lista(id);if(!L.length)return;LB={l:L,i:Math.max(0,Math.min(i,L.length-1))};var m=document.getElementById("drlb");if(!m){m=document.createElement("div");m.id="drlb";document.body.appendChild(m)}
 m.className="";m.innerHTML='<img alt=""><b data-a="dr-lbx">✕</b>'+(L.length>1?'<i class="drlp" data-a="dr-lbp">‹</i><i class="drln" data-a="dr-lbn">›</i>':'')+'<span></span>';m.style.display="flex";verLB()}
function verLB(){var m=document.getElementById("drlb");if(!m||!LB)return;m.className="";var im=m.querySelector("img");im.src=LB.l[LB.i].u;m.querySelector("span").textContent=LB.l.length>1?(LB.i+1)+" / "+LB.l.length:""}
function cierraLB(){var m=document.getElementById("drlb");if(m)m.style.display="none";LB=null}
function pasoLB(d){if(!LB||LB.l.length<2)return;LB.i=(LB.i+d+LB.l.length)%LB.l.length;verLB()}
function zoomLB(){var m=document.getElementById("drlb");if(!m)return;var z=m.className==="z";m.className=z?"":"z";if(!z)setTimeout(function(){m.scrollLeft=(m.scrollWidth-m.clientWidth)/2;m.scrollTop=(m.scrollHeight-m.clientHeight)/2},30)}
var tx=null;document.addEventListener("touchstart",function(e){if(LB&&document.getElementById("drlb").className!=="z")tx=e.touches[0].clientX},{passive:true});
document.addEventListener("touchend",function(e){if(!LB||tx===null)return;var d=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(d)>50)pasoLB(d<0?1:-1)},{passive:true});
document.addEventListener("keydown",function(e){if(!LB)return;if(e.key==="Escape")cierraLB();else if(e.key==="ArrowRight")pasoLB(1);else if(e.key==="ArrowLeft")pasoLB(-1)});
/* ---------- fotos: achicar antes de subir ---------- */
function dibujar(file,px,q){return new Promise(function(ok,no){var r=new FileReader();r.onerror=no;r.onload=function(){var im=new Image();im.onerror=no;im.onload=function(){var k=Math.min(1,px/Math.max(im.width,im.height)),w=Math.max(1,Math.round(im.width*k)),h=Math.max(1,Math.round(im.height*k)),c=document.createElement("canvas");c.width=w;c.height=h;var x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,w,h);x.drawImage(im,0,0,w,h);
 c.toBlob(function(b){if(b&&b.type==="image/webp")ok({blob:b,w:w,h:h,ext:"webp"});else c.toBlob(function(b2){b2?ok({blob:b2,w:w,h:h,ext:"jpg"}):no()},"image/jpeg",q)},"image/webp",q)};im.src=r.result};r.readAsDataURL(file)})}
function achicar(file,px,maxkb,q0){var q=q0,p=px;return dibujar(file,p,q).then(function paso(r){if(r.blob.size/1024<=maxkb||(q<=.52&&p<=640))return r;if(q>.6)q-=.08;else p=Math.round(p*.85);return dibujar(file,p,q).then(paso)})}
/* ---------- Supabase ---------- */
function msg(r){return r.text().then(function(t){var m=t;try{var j=JSON.parse(t);m=j.message||j.error||j.hint||t}catch(e){}
 if(/relation .* does not exist|42P01|schema cache/i.test(m))return"Falta una tabla. Corré de nuevo supabase-tienda-objetos.sql en el SQL Editor de Supabase.";
 if(/bucket not found|not found/i.test(m)&&/storage|bucket/i.test(m+r.url))return"Falta la carpeta de fotos. Corré supabase-tienda-objetos.sql en el SQL Editor de Supabase.";
 if(r.status===401||r.status===403||/row-level security|violates|unauthorized/i.test(m))return"Supabase no te dejó guardar. Entrá con tu usuario de administración (el mismo email del SQL). Detalle: "+m;
 if(r.status===413||/too large|exceeded|size/i.test(m))return"La foto sigue pesando demasiado para Supabase. Probá con otra foto.";
 return"Supabase respondió: "+m+" (código "+r.status+")"})}
function subir(path,blob){return fetch(B()+"/storage/v1/object/tienda/"+path,{method:"POST",headers:{"apikey":TI.supabase.anonKey,"Authorization":"Bearer "+S.sbTok,"Content-Type":blob.type,"x-upsert":"true","Cache-Control":"max-age=31536000"},body:blob}).then(function(r){if(r.ok)return;return msg(r).then(function(m){throw new Error(m)})})}
function borrarArchivos(paths){if(!paths.length)return Promise.resolve();return fetch(B()+"/storage/v1/object/tienda",{method:"DELETE",headers:{"apikey":TI.supabase.anonKey,"Authorization":"Bearer "+S.sbTok,"Content-Type":"application/json"},body:JSON.stringify({prefixes:paths})}).catch(function(){})}
function upsert(tabla,row){return fetch(B()+"/rest/v1/"+tabla+"?on_conflict=id",{method:"POST",headers:Object.assign(sbH(S.sbTok),{"Prefer":"resolution=merge-duplicates,return=minimal"}),body:JSON.stringify([row])}).then(function(r){if(r.ok)return;return msg(r).then(function(m){throw new Error(m)})})}
/* ---------- panel de administración ---------- */
var _aa=window.actAdmin;
window.actAdmin=function(){var h=_aa.apply(this,arguments);if(!S.adminOK)return h;var k='<div class="card"><span class="eyebrow">Contacto</span>',i=h.indexOf(k);return i<0?h:h.slice(0,i)+admCard()+admFotos()+h.slice(i)};
function sinLogin(t){return'<div class="card"><span class="eyebrow">'+t+'</span><p class="mute" style="margin:6px 0 0">Para cargar productos y fotos ingresá con tu usuario de administración (no con la clave local).</p></div>'}
function admCard(){
 if(!(sbOn()&&S.sbTok))return sinLogin("Dream Objects y bebidas nuevas");
 var h='<div class="card"><span class="eyebrow">Dream Objects y bebidas nuevas</span><p class="mute" style="margin:6px 0 10px">Cargá objetos para beber o bebidas nuevas: fotos, precio y qué incluye. Aparecen en la tienda debajo de los gins que ya existen.</p>';
 OBJ.forEach(function(r){var f=(r.fotos||[])[0];h+='<div class="dradm">'+(f?'<img src="'+esc(f.t||f.u)+'" alt="">':'<span class="dradm0"></span>')+'<span><b>'+esc(r.nombre)+'</b><br><small class="mute">'+(esBebida(r)?'Bebida · ':'Dream Object · ')+money(r.precio||0)+(r.stock!=null?' · stock '+r.stock:'')+(r.disponible===false?' · no disponible':'')+'</small></span><button class="btn sec" data-a="dr-edit" data-id="'+esc(r.id)+'">Editar</button></div>'});
 h+='<button class="btn" style="margin-top:12px" data-a="dr-new"><span>Agregar producto</span><span>＋</span></button>';
 if(OBJ.length)h+='<button class="btn sec" data-a="dr-copy"><span>Copiar respaldo (texto)</span><span>⧉</span></button>';
 return h+'</div>'}
function admFotos(){if(!(sbOn()&&S.sbTok))return"";
 var h='<div class="card"><span class="eyebrow">Fotos extra de las bebidas</span><p class="mute" style="margin:6px 0 10px">Sumá más fotos a las bebidas que ya existen. Se ven debajo de la botella y se agrandan al tocarlas.</p>';
 Object.keys(ED).filter(function(k){return k[0]!=="_"&&!ED[k].objeto}).forEach(function(k){var X=ED[k],n=(FEX[k]||[]).length;h+='<div class="dradm"><span><b>'+esc(X.sub||k)+'</b><br><small class="mute">'+(n?n+(n===1?' foto extra':' fotos extra'):'Sin fotos extra')+'</small></span><button class="btn sec" data-a="dr-fe" data-id="'+esc(k)+'">Fotos</button></div>'});
 return h+'</div>'}
function editor(row){var D=row?JSON.parse(JSON.stringify(row)):{id:"",nombre:"",descripcion:"",incluye:[],precio:"",formato:"",stock:null,disponible:true,fotos:[],orden:0,linea:"dream"};
 ST={modo:"obj",d:D,nuevo:!row,fotos:(D.fotos||[]).map(function(f){return{ya:f,url:f.t||f.u,kb:0}}),borradas:[],ocupado:false};pintar()}
function editorFotos(id){ST={modo:"ed",id:id,nuevo:false,fotos:(FEX[id]||[]).map(function(f){return{ya:f,url:f.t||f.u,kb:0}}),borradas:[],ocupado:false};pintar()}
function leer(){if(!ST||ST.modo!=="obj"||!document.getElementById("drn"))return;var g=function(i){var e=document.getElementById(i);return e?e.value:""},D=ST.d;D.nombre=g("drn");D.descripcion=g("drd");D.incluyeTxt=g("dri");D.precio=g("drp");D.formato=g("drfm");D.stock=g("drs")===""?null:g("drs");D.disponible=document.getElementById("drdisp").checked;D.linea=g("drl")==="bebida"?"bebida":"dream"}
function pintar(){leer();var D=ST.d||{},m=document.getElementById("drm");if(!m){m=document.createElement("div");m.id="drm";document.body.appendChild(m)}
 var fs=ST.fotos.map(function(f,i){return'<div class="drs"><img src="'+esc(f.url)+'" alt=""><i data-a="dr-qf" data-i="'+i+'">✕</i>'+(f.kb?'<b>'+f.kb+' KB</b>':'')+'</div>'}).join("");
 var ed=ST.modo==="ed",tit=ed?'Fotos de '+esc((ED[ST.id]||{}).sub||ST.id):(ST.nuevo?'Producto nuevo':'Editar producto');
 var foto='<label>Fotos (hasta '+MAXF+')'+(ed?'. Se suman a la foto de la botella.':'. La primera es la principal.')+'</label><div class="drf">'+fs+'</div>'+(ST.fotos.length<MAXF?'<label class="btn sec" style="margin:0;text-align:center">＋ Sacar o elegir foto<input type="file" accept="image/*" multiple id="drfile" style="display:none"></label>':'<div class="mute" style="font-size:12px">Llegaste al máximo de '+MAXF+' fotos. Sacá alguna para poner otra.</div>')+'<div class="mute" style="font-size:12px;margin-top:4px">Las fotos se achican solas antes de subir (quedan en unos 100–200 KB).</div>';
 var campos=ed?'':'<label>Sección de la tienda</label><select id="drl"><option value="dream"'+(D.linea!=="bebida"?" selected":"")+'>Dream Objects (objetos para beber)</option><option value="bebida"'+(D.linea==="bebida"?" selected":"")+'>Bebidas (una bebida nueva)</option></select>'+
 '<label>Nombre</label><input type="text" id="drn" maxlength="60" placeholder="Combo Fear" value="'+esc(D.nombre)+'">'+
 '<label>Descripción</label><textarea id="drd" maxlength="600" placeholder="Contá de qué se trata el producto">'+esc(D.descripcion||"")+'</textarea>'+
 '<label>Qué incluye (una cosa por línea)</label><textarea id="dri" placeholder="Copa Fear&#10;Jigger">'+esc(D.incluyeTxt!=null?D.incluyeTxt:(D.incluye||[]).join("\n"))+'</textarea>'+
 '<div class="row2"><div><label>Precio ($)</label><input type="number" inputmode="numeric" id="drp" value="'+(D.precio===""?"":D.precio)+'"></div><div><label>Medida / formato</label><input type="text" id="drfm" value="'+esc(D.formato||"")+'" placeholder="Opcional"></div></div>'+
 '<div class="row2"><div><label>Unidades en stock</label><input type="number" inputmode="numeric" min="0" id="drs" placeholder="Sin límite" value="'+(D.stock==null?"":D.stock)+'"></div><div><label>&nbsp;</label><label class="chk" style="margin-top:0"><input type="checkbox" id="drdisp" '+(D.disponible!==false?"checked":"")+'> Disponible</label></div></div>';
 m.innerHTML='<div class="drc"><span class="eyebrow">'+(ed?'Fotos extra':'Tienda')+'</span><h3 class="serif" style="margin:4px 0 6px">'+tit+'</h3>'+foto+campos+
 '<div class="drst" id="drst"></div><button class="btn" style="margin-top:12px" data-a="dr-save"><span>Guardar</span><span>✓</span></button><button class="btn sec" data-a="dr-cancel"><span>Cancelar</span></button>'+(ST.nuevo||ed?'':'<button class="btn sec" data-a="dr-del"><span>Borrar este producto</span><span>🗑</span></button>')+'</div>';
 var fi=document.getElementById("drfile");if(fi)fi.onchange=function(){agregarFotos(fi.files)}}
function est(t,mal){var e=document.getElementById("drst");if(e){e.textContent=t;e.style.color=mal?"var(--ac,#ff9b8b)":""}}
function agregarFotos(files){var L=[].slice.call(files||[]).slice(0,MAXF-ST.fotos.length);if(!L.length)return;est("Achicando fotos…");
 var p=Promise.resolve();L.forEach(function(file){p=p.then(function(){return achicar(file,PX,MAXKB,.82).then(function(m){return achicar(file,PXT,KBT,.78).then(function(t){ST.fotos.push({main:m,thumb:t,url:URL.createObjectURL(m.blob),kb:kb(m.blob.size),orig:kb(file.size)})})})})});
 p.then(function(){pintar();var ult=ST.fotos[ST.fotos.length-1];est(ult&&ult.orig?"Listo: la foto pasó de "+ult.orig+" KB a "+ult.kb+" KB.":"")}).catch(function(){pintar();est("No pude leer esa foto. Probá con otra.",1)})}
function subirFotos(carpeta,subidas){var chain=Promise.resolve([]);ST.fotos.forEach(function(f){chain=chain.then(function(acc){if(f.ya){acc.push(f.ya);return acc}var base=carpeta+"/"+Date.now().toString(36)+"-"+rid(),p=base+"."+f.main.ext,tp=base+"-t."+f.thumb.ext;
  return subir(p,f.main.blob).then(function(){subidas.push(p);return subir(tp,f.thumb.blob)}).then(function(){subidas.push(tp);acc.push({u:pub(p),t:pub(tp),p:p,tp:tp});return acc})})});return chain}
function archivosDe(fl){var del=[];fl.forEach(function(f){if(f.p)del.push(f.p);if(f.tp)del.push(f.tp)});return del}
function guardar(){if(ST.ocupado)return;var g=function(i){var e=document.getElementById(i);return e?String(e.value||"").trim():""},ed=ST.modo==="ed",subidas=[];
 if(ed){ST.ocupado=true;est("Subiendo…");subirFotos("ed/"+ST.id,subidas).then(function(fotos){return upsert("tienda_fotos",{id:ST.id,fotos:fotos,actualizado:new Date().toISOString()})}).then(function(){return borrarArchivos(archivosDe(ST.borradas))}).then(function(){cerrar();toast("Fotos guardadas");return cargar()}).catch(function(e){if(subidas.length)borrarArchivos(subidas);ST.ocupado=false;est(String(e&&e.message||"No se pudo conectar. Probá de nuevo."),1)});return}
 var nombre=g("drn"),precio=+g("drp");if(!nombre){est("Poné el nombre del producto.",1);return}if(!(precio>=0)||g("drp")===""){est("Poné el precio (si todavía no lo tenés, poné 0).",1);return}
 ST.ocupado=true;est("Subiendo…");var id=ST.d.id||(slug(nombre)+"-"+rid());
 subirFotos("dream/"+id,subidas).then(function(fotos){var orden=ST.d.orden||(OBJ.reduce(function(m,r){return Math.max(m,r.orden||0)},0)+1);
  return upsert("tienda_objetos",{id:id,nombre:nombre,descripcion:g("drd")||null,incluye:g("dri").split("\n").map(function(s){return s.trim()}).filter(Boolean),precio:precio,formato:g("drfm")||null,stock:g("drs")===""?null:Math.max(0,+g("drs")||0),disponible:document.getElementById("drdisp").checked,fotos:fotos,orden:orden,linea:g("drl")==="bebida"?"bebida":"dream",actualizado:new Date().toISOString()})})
 .then(function(){return borrarArchivos(archivosDe(ST.borradas))}).then(function(){cerrar();toast("Guardado: ya está en la tienda");return cargar()})
 .catch(function(e){if(subidas.length)borrarArchivos(subidas);ST.ocupado=false;est(String(e&&e.message||"No se pudo conectar. Probá de nuevo."),1)})}
function borrar(){if(!ST||ST.nuevo||ST.modo!=="obj"||ST.ocupado||!confirm("¿Borrar este producto y sus fotos?"))return;ST.ocupado=true;est("Borrando…");var id=ST.d.id,fl=archivosDe(ST.d.fotos||[]);
 fetch(B()+"/rest/v1/tienda_objetos?id=eq."+encodeURIComponent(id),{method:"DELETE",headers:sbH(S.sbTok)}).then(function(r){if(r.ok)return borrarArchivos(fl);return msg(r).then(function(m){throw new Error(m)})}).then(function(){cerrar();toast("Producto borrado");return cargar()}).catch(function(e){ST.ocupado=false;est(String(e&&e.message||"No se pudo borrar."),1)})}
function cerrar(){var m=document.getElementById("drm");if(m&&m.parentNode)m.parentNode.removeChild(m);ST=null}
document.addEventListener("click",function(e){
 var im=e.target.closest&&e.target.closest(".shopc .shopi img");
 if(im){var c=im.closest(".shopc"),id=c&&c.id.replace(/^sh-/,""),L=lista(id),src=im.getAttribute("src")||"",ix=0;L.forEach(function(f,k){if(src.indexOf(f.t)>=0||src.indexOf(f.u)>=0||f.t.indexOf(src)>=0&&src)ix=k});e.stopPropagation();e.preventDefault();lb(id,ix);return}
 var lbm=document.getElementById("drlb");if(lbm&&lbm.style.display==="flex"&&lbm.contains(e.target)){e.stopPropagation();e.preventDefault();var ta=e.target.closest("[data-a]"),aa=ta&&ta.getAttribute("data-a");if(aa==="dr-lbx"||e.target===lbm)cierraLB();else if(aa==="dr-lbp")pasoLB(-1);else if(aa==="dr-lbn")pasoLB(1);else if(e.target.tagName==="IMG")zoomLB();return}
 var t=e.target.closest&&e.target.closest('[data-a^="dr-"]');if(!t)return;var a=t.getAttribute("data-a");e.stopPropagation();e.preventDefault();
 if(a==="dr-foto"){var id2=t.getAttribute("data-id"),L2=lista(id2),f=L2[+t.getAttribute("data-i")],im2=document.querySelector("#sh-"+id2+" .shimg");if(f&&im2)im2.src=f.u;return}
 if(a==="dr-new"){editor(null);return}
 if(a==="dr-edit"){var r=OBJ.filter(function(x){return x.id===t.getAttribute("data-id")})[0];if(r)editor(r);return}
 if(a==="dr-fe"){editorFotos(t.getAttribute("data-id"));return}
 if(a==="dr-cancel"){cerrar();return}
 if(a==="dr-save"){guardar();return}
 if(a==="dr-del"){borrar();return}
 if(a==="dr-qf"){var i=+t.getAttribute("data-i"),f2=ST.fotos[i];if(f2&&f2.ya)ST.borradas.push(f2.ya);ST.fotos.splice(i,1);pintar();return}
 if(a==="dr-copy"){cpy(JSON.stringify({objetos:OBJ,fotos_extra:FEX},null,1));toast("Respaldo copiado");return}
},true);
window.WARHOLA_DREAM={recargar:cargar,_obj:function(){return OBJ},_fex:function(){return FEX}};
cargar();
})();
