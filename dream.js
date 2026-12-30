/* WARHOLA · Dream Objects: productos nuevos de la tienda cargados desde el panel (foto, nombre, descripción, qué incluye, precio, stock).
   Las fotos se achican en el celular antes de subir y se guardan en Supabase Storage (bucket "tienda").
   Los datos van en la tabla tienda_objetos. Se carga después de la app (necesita S, ED, TI, sbH, sbOn, esc, money, toast). */
(function(){
var MAXF=4,MAXKB=220,PX=1200,PXT=640,KBT=70;
var OBJ=[],ST=null;
function B(){return TI.supabase.url.replace(/\/$/,"")}
function pub(p){return B()+"/storage/v1/object/public/tienda/"+p}
function rid(){return Math.random().toString(36).slice(2,7)}
function slug(s){return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,28)||"objeto"}
function kb(n){return Math.max(1,Math.round(n/1024))}
/* ---------- datos -> tienda ---------- */
function registrar(rows){
 Object.keys(ED).forEach(function(k){if(ED[k]&&ED[k].objeto)delete ED[k]});
 OBJ=rows||[];
 OBJ.forEach(function(r){var f=r.fotos||[];
  ED[r.id]={id:r.id,objeto:1,marca:r.nombre,sub:r.nombre,tagline:"Dream Objects",venta:r.descripcion||"",incluye:r.incluye||[],imagenes:{bottle:f[0]?(f[0].t||f[0].u):""},fotos:f};
  TI.productos=TI.productos||{};
  TI.productos[r.id]={precio:+r.precio||0,formato:r.formato||"",disponible:r.disponible!==false,stock:(r.stock===null||r.stock===undefined)?undefined:r.stock}})}
function cargar(){if(!sbOn()||!window.fetch)return Promise.resolve();
 return fetch(B()+"/rest/v1/tienda_objetos?select=*&order=orden.asc,creado.asc",{headers:sbH(S.sbTok||undefined),cache:"no-store"}).then(function(r){return r.ok?r.json():Promise.reject()}).then(function(rows){registrar(rows);if(S.shop||S.admin)render(1)}).catch(function(){})}
/* ---------- tienda ---------- */
window.dreamHead=function(){return'<div style="margin:30px 0 4px"><span class="eyebrow">Dream Objects</span><h3 class="serif" style="margin:6px 0 4px">Objetos para beber</h3><p class="mute" style="margin:0">Combos, copas y accesorios de la línea Dream Objects.</p></div>'};
window.dreamExtra=function(X){var h="";if(X.incluye&&X.incluye.length)h+='<ul class="drinc">'+X.incluye.map(function(i){return'<li>'+esc(i)+'</li>'}).join("")+'</ul>';
 if(X.fotos&&X.fotos.length>1)h+='<div class="drth">'+X.fotos.map(function(f,i){return'<img src="'+esc(f.t||f.u)+'" alt="" loading="lazy" data-a="dr-foto" data-id="'+esc(X.id)+'" data-i="'+i+'">'}).join("")+'</div>';return h};
var css=document.createElement("style");css.textContent='.shobj{flex-direction:column;gap:0}.shobj .shopi{flex:none;background:#fff}.shobj .shopi img{height:auto;min-height:0;max-height:380px;object-fit:contain;display:block;width:100%}.shobj .shopb{padding:12px}.drinc{margin:6px 0 10px;padding-left:18px;font-size:calc(13px*var(--fs,1));line-height:1.5}.drth{display:flex;gap:6px;margin:6px 0 10px}.drth img{width:40px;height:40px;object-fit:cover;border:1px solid var(--line);cursor:pointer}'+
'.dradm{display:flex;gap:10px;align-items:center;padding:8px 0;border-top:1px solid var(--line)}.dradm img,.dradm .dradm0{width:46px;height:46px;object-fit:cover;flex:none;background:var(--card2)}.dradm span{flex:1;min-width:0}.dradm .btn{margin:0;width:auto}'+
'#drm{position:fixed;top:0;right:0;bottom:0;left:0;z-index:100010;background:rgba(0,0,0,.82);overflow:auto;padding:14px}#drm .drc{max-width:520px;margin:0 auto;background:var(--bg,#0d0b0a);border:1px solid var(--line);padding:16px}#drm label{display:block;margin:10px 0 3px}#drm input[type=text],#drm input[type=number],#drm textarea{width:100%;box-sizing:border-box;background:var(--card2);color:var(--ink);border:1px solid var(--line);padding:10px;font:inherit;border-radius:0}#drm textarea{min-height:70px;font:inherit;background:var(--card2);color:var(--ink);border:1px solid var(--line);padding:10px}'+
'#drm label.chk{display:flex;align-items:center;gap:10px;margin-top:6px}#drm .chk input{width:24px;height:24px}#drm .drf{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:8px 0}#drm .drs{position:relative;aspect-ratio:1;background:var(--card2);border:1px solid var(--line)}#drm .drs img{width:100%;height:100%;object-fit:cover;display:block}#drm .drs b{position:absolute;left:0;right:0;bottom:0;background:rgba(0,0,0,.7);color:#fff;font:600 11px system-ui;text-align:center;padding:2px}#drm .drs i{position:absolute;top:2px;right:2px;background:rgba(0,0,0,.75);color:#fff;font:700 13px system-ui;font-style:normal;width:22px;height:22px;text-align:center;line-height:22px;border-radius:50%}#drm .drst{margin-top:10px;font-size:13px}';document.head.appendChild(css);
/* ---------- fotos: achicar antes de subir ---------- */
function dibujar(file,px,q){return new Promise(function(ok,no){var r=new FileReader();r.onerror=no;r.onload=function(){var im=new Image();im.onerror=no;im.onload=function(){var k=Math.min(1,px/Math.max(im.width,im.height)),w=Math.max(1,Math.round(im.width*k)),h=Math.max(1,Math.round(im.height*k)),c=document.createElement("canvas");c.width=w;c.height=h;var x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,w,h);x.drawImage(im,0,0,w,h);
 c.toBlob(function(b){if(b&&b.type==="image/webp")ok({blob:b,w:w,h:h,ext:"webp"});else c.toBlob(function(b2){b2?ok({blob:b2,w:w,h:h,ext:"jpg"}):no()},"image/jpeg",q)},"image/webp",q)};im.src=r.result};r.readAsDataURL(file)})}
function achicar(file,px,maxkb,q0){var q=q0,p=px;return dibujar(file,p,q).then(function paso(r){if(r.blob.size/1024<=maxkb||(q<=.52&&p<=640))return r;if(q>.6)q-=.08;else p=Math.round(p*.85);return dibujar(file,p,q).then(paso)})}
/* ---------- Supabase ---------- */
function msg(r){return r.text().then(function(t){var m=t;try{var j=JSON.parse(t);m=j.message||j.error||j.hint||t}catch(e){}
 if(/relation .* does not exist|42P01|schema cache/i.test(m))return"Falta la tabla de Dream Objects. Corré supabase-tienda-objetos.sql en el SQL Editor de Supabase.";
 if(/bucket not found|not found/i.test(m)&&/storage|bucket/i.test(m+r.url))return"Falta la carpeta de fotos. Corré supabase-tienda-objetos.sql en el SQL Editor de Supabase.";
 if(r.status===401||r.status===403||/row-level security|violates|unauthorized/i.test(m))return"Supabase no te dejó guardar. Entrá con tu usuario de administración (el mismo email del SQL). Detalle: "+m;
 if(r.status===413||/too large|exceeded|size/i.test(m))return"La foto sigue pesando demasiado para Supabase. Probá con otra foto.";
 return"Supabase respondió: "+m+" (código "+r.status+")"})}
function subir(path,blob){return fetch(B()+"/storage/v1/object/tienda/"+path,{method:"POST",headers:{"apikey":TI.supabase.anonKey,"Authorization":"Bearer "+S.sbTok,"Content-Type":blob.type,"x-upsert":"true","Cache-Control":"max-age=31536000"},body:blob}).then(function(r){if(r.ok)return;return msg(r).then(function(m){throw new Error(m)})})}
function borrarArchivos(paths){if(!paths.length)return Promise.resolve();return fetch(B()+"/storage/v1/object/tienda",{method:"DELETE",headers:{"apikey":TI.supabase.anonKey,"Authorization":"Bearer "+S.sbTok,"Content-Type":"application/json"},body:JSON.stringify({prefixes:paths})}).catch(function(){})}
/* ---------- panel de administración ---------- */
var _aa=window.actAdmin;
window.actAdmin=function(){var h=_aa.apply(this,arguments);if(!S.adminOK)return h;var k='<div class="card"><span class="eyebrow">Contacto</span>',i=h.indexOf(k);return i<0?h:h.slice(0,i)+admCard()+h.slice(i)};
function admCard(){
 if(!(sbOn()&&S.sbTok))return'<div class="card"><span class="eyebrow">Dream Objects</span><p class="mute" style="margin:6px 0 0">Para cargar productos nuevos ingresá con tu usuario de administración (no con la clave local).</p></div>';
 var h='<div class="card"><span class="eyebrow">Dream Objects</span><p class="mute" style="margin:6px 0 10px">Cargá tus objetos para beber: fotos, precio y qué incluye. Aparecen en la tienda debajo de los gins.</p>';
 OBJ.forEach(function(r){var f=(r.fotos||[])[0];h+='<div class="dradm">'+(f?'<img src="'+esc(f.t||f.u)+'" alt="">':'<span class="dradm0"></span>')+'<span><b>'+esc(r.nombre)+'</b><br><small class="mute">'+money(r.precio||0)+(r.stock!=null?' · stock '+r.stock:'')+(r.disponible===false?' · no disponible':'')+'</small></span><button class="btn sec" data-a="dr-edit" data-id="'+esc(r.id)+'">Editar</button></div>'});
 h+='<button class="btn" style="margin-top:12px" data-a="dr-new"><span>Agregar producto</span><span>＋</span></button>';
 if(OBJ.length)h+='<button class="btn sec" data-a="dr-copy"><span>Copiar respaldo (texto)</span><span>⧉</span></button>';
 return h+'</div>'}
function editor(row){var D=row?JSON.parse(JSON.stringify(row)):{id:"",nombre:"",descripcion:"",incluye:[],precio:"",formato:"",stock:null,disponible:true,fotos:[],orden:0};
 ST={d:D,nuevo:!row,fotos:(D.fotos||[]).map(function(f){return{ya:f,url:f.t||f.u,kb:0}}),borradas:[],ocupado:false};pintar()}
function pintar(){var D=ST.d,m=document.getElementById("drm");if(!m){m=document.createElement("div");m.id="drm";document.body.appendChild(m)}
 var fs=ST.fotos.map(function(f,i){return'<div class="drs"><img src="'+esc(f.url)+'" alt=""><i data-a="dr-qf" data-i="'+i+'">✕</i>'+(f.kb?'<b>'+f.kb+' KB</b>':'')+'</div>'}).join("");
 m.innerHTML='<div class="drc"><span class="eyebrow">Dream Objects</span><h3 class="serif" style="margin:4px 0 6px">'+(ST.nuevo?'Producto nuevo':'Editar producto')+'</h3>'+
 '<label>Fotos (hasta '+MAXF+'). La primera es la principal.</label><div class="drf">'+fs+'</div>'+(ST.fotos.length<MAXF?'<label class="btn sec" style="margin:0;text-align:center">＋ Sacar o elegir foto<input type="file" accept="image/*" multiple id="drfile" style="display:none"></label>':'')+'<div class="mute" style="font-size:12px;margin-top:4px">Las fotos se achican solas antes de subir (quedan en unos 100–200 KB).</div>'+
 '<label>Nombre</label><input type="text" id="drn" maxlength="60" placeholder="Combo Fear" value="'+esc(D.nombre)+'">'+
 '<label>Descripción</label><textarea id="drd" maxlength="600" placeholder="Contá de qué se trata el producto">'+esc(D.descripcion||"")+'</textarea>'+
 '<label>Qué incluye (una cosa por línea)</label><textarea id="dri" placeholder="Copa Fear&#10;Jigger">'+esc((D.incluye||[]).join("\n"))+'</textarea>'+
 '<div class="row2"><div><label>Precio ($)</label><input type="number" inputmode="numeric" id="drp" value="'+(D.precio===""?"":D.precio)+'"></div><div><label>Medida / formato</label><input type="text" id="drfm" value="'+esc(D.formato||"")+'" placeholder="Opcional"></div></div>'+
 '<div class="row2"><div><label>Unidades en stock</label><input type="number" inputmode="numeric" min="0" id="drs" placeholder="Sin límite" value="'+(D.stock==null?"":D.stock)+'"></div><div><label>&nbsp;</label><label class="chk" style="margin-top:0"><input type="checkbox" id="drdisp" '+(D.disponible!==false?"checked":"")+'> Disponible</label></div></div>'+
 '<div class="drst" id="drst"></div><button class="btn" style="margin-top:12px" data-a="dr-save"><span>Guardar</span><span>✓</span></button><button class="btn sec" data-a="dr-cancel"><span>Cancelar</span></button>'+(ST.nuevo?'':'<button class="btn sec" data-a="dr-del"><span>Borrar este producto</span><span>🗑</span></button>')+'</div>';
 var fi=document.getElementById("drfile");if(fi)fi.onchange=function(){agregarFotos(fi.files)}}
function est(t,mal){var e=document.getElementById("drst");if(e){e.textContent=t;e.style.color=mal?"var(--ac,#ff9b8b)":""}}
function agregarFotos(files){var L=[].slice.call(files||[]).slice(0,MAXF-ST.fotos.length);if(!L.length)return;est("Achicando fotos…");
 var p=Promise.resolve();L.forEach(function(file){p=p.then(function(){return achicar(file,PX,MAXKB,.82).then(function(m){return achicar(file,PXT,KBT,.78).then(function(t){ST.fotos.push({main:m,thumb:t,url:URL.createObjectURL(m.blob),kb:kb(m.blob.size),orig:kb(file.size)})})})})});
 p.then(function(){pintar();var ult=ST.fotos[ST.fotos.length-1];est(ult&&ult.orig?"Listo: la foto pasó de "+ult.orig+" KB a "+ult.kb+" KB.":"")}).catch(function(){pintar();est("No pude leer esa foto. Probá con otra.",1)})}
function guardar(){if(ST.ocupado)return;var g=function(i){var e=document.getElementById(i);return e?String(e.value||"").trim():""};
 var nombre=g("drn"),precio=+g("drp");if(!nombre){est("Poné el nombre del producto.",1);return}if(!(precio>=0)||g("drp")===""){est("Poné el precio (si todavía no lo tenés, poné 0).",1);return}
 ST.ocupado=true;est("Subiendo…");var id=ST.d.id||(slug(nombre)+"-"+rid()),subidas=[],chain=Promise.resolve([]);
 ST.fotos.forEach(function(f){chain=chain.then(function(acc){if(f.ya){acc.push(f.ya);return acc}var base="dream/"+id+"/"+Date.now().toString(36)+"-"+rid(),p=base+"."+f.main.ext,tp=base+"-t."+f.thumb.ext;
  return subir(p,f.main.blob).then(function(){subidas.push(p);return subir(tp,f.thumb.blob)}).then(function(){subidas.push(tp);acc.push({u:pub(p),t:pub(tp),p:p,tp:tp});return acc})})});
 chain.then(function(fotos){var orden=ST.d.orden||(OBJ.reduce(function(m,r){return Math.max(m,r.orden||0)},0)+1),
  row={id:id,nombre:nombre,descripcion:g("drd")||null,incluye:g("dri").split("\n").map(function(s){return s.trim()}).filter(Boolean),precio:precio,formato:g("drfm")||null,stock:g("drs")===""?null:Math.max(0,+g("drs")||0),disponible:document.getElementById("drdisp").checked,fotos:fotos,orden:orden,actualizado:new Date().toISOString()};
  return fetch(B()+"/rest/v1/tienda_objetos?on_conflict=id",{method:"POST",headers:Object.assign(sbH(S.sbTok),{"Prefer":"resolution=merge-duplicates,return=minimal"}),body:JSON.stringify([row])}).then(function(r){if(r.ok)return;return msg(r).then(function(m){throw new Error(m)})})})
 .then(function(){var del=[];ST.borradas.forEach(function(f){if(f.p)del.push(f.p);if(f.tp)del.push(f.tp)});return borrarArchivos(del)})
 .then(function(){cerrar();toast("Guardado: ya está en la tienda");return cargar()})
 .catch(function(e){if(subidas.length)borrarArchivos(subidas);ST.ocupado=false;est(String(e&&e.message||"No se pudo conectar. Probá de nuevo."),1)})}
function borrar(){if(!ST||ST.nuevo||ST.ocupado||!confirm("¿Borrar este producto y sus fotos?"))return;ST.ocupado=true;est("Borrando…");var id=ST.d.id,fl=[];(ST.d.fotos||[]).forEach(function(f){if(f.p)fl.push(f.p);if(f.tp)fl.push(f.tp)});
 fetch(B()+"/rest/v1/tienda_objetos?id=eq."+encodeURIComponent(id),{method:"DELETE",headers:sbH(S.sbTok)}).then(function(r){if(r.ok)return borrarArchivos(fl);return msg(r).then(function(m){throw new Error(m)})}).then(function(){cerrar();toast("Producto borrado");return cargar()}).catch(function(e){ST.ocupado=false;est(String(e&&e.message||"No se pudo borrar."),1)})}
function cerrar(){var m=document.getElementById("drm");if(m&&m.parentNode)m.parentNode.removeChild(m);ST=null}
document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest('[data-a^="dr-"]');if(!t)return;var a=t.getAttribute("data-a");e.stopPropagation();e.preventDefault();
 if(a==="dr-foto"){var X=ED[t.getAttribute("data-id")],f=X&&X.fotos&&X.fotos[+t.getAttribute("data-i")],im=document.querySelector("#sh-"+t.getAttribute("data-id")+" .shimg");if(f&&im)im.src=f.u;return}
 if(a==="dr-new"){editor(null);return}
 if(a==="dr-edit"){var r=OBJ.filter(function(x){return x.id===t.getAttribute("data-id")})[0];if(r)editor(r);return}
 if(a==="dr-cancel"){cerrar();return}
 if(a==="dr-save"){guardar();return}
 if(a==="dr-del"){borrar();return}
 if(a==="dr-qf"){var i=+t.getAttribute("data-i"),f2=ST.fotos[i];if(f2&&f2.ya)ST.borradas.push(f2.ya);ST.fotos.splice(i,1);pintar();return}
 if(a==="dr-copy"){cpy(JSON.stringify(OBJ,null,1));toast("Respaldo copiado");return}
},true);
window.WARHOLA_DREAM={recargar:cargar,_obj:function(){return OBJ}};
cargar();
})();
