/* ============================================================
   WARHOLA MAG · módulo de la revista (v1)
   Lee window.WARHOLA_REV_DATA (revista/numeros.js) y dibuja la lista de números
   y cada número como páginas verticales. Mismo patrón que vodka.js y licor.js:
   expone view(), nav() y act(). Se abre con index.html?revista=1 (o ?revista=<id del número>).
   ============================================================ */
(function(){
var R={n:null};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
function D(){return window.WARHOLA_REV_DATA||{numeros:[]}}
function N(){return D().numeros||[]}
function src(f){return 'revista/'+esc(f)}
function css(t){return '--mgbg:'+t.bg+';--mgink:'+t.ink+';--mgacc:'+t.acc+';--mgsoft:'+t.soft}
function cover(n,i,list){
 var big=!list;
 return '<div class="mg-cover'+(big?' big':'')+'" style="'+css(n.tema)+'">'
  +(n.video&&big?'<video class="mg-vid" src="'+src(n.video)+'" poster="'+src(n.poster||"")+'" autoplay muted loop playsinline preload="metadata"></video>':'<img class="mg-vid" src="'+src(n.poster||"")+'" alt="" loading="lazy">')
  +'<div class="mg-shade"></div><div class="mg-ct"><span class="mg-no">Nº '+esc(n.n)+'</span><h1 class="mg-title">'+esc(n.titulo)+'</h1><p class="mg-sub">'+esc(n.sub||"")+'</p>'
  +(list?'<span class="mg-read">Leer →</span>':'<span class="mg-read">Deslizá ↓</span>')+'</div></div>'
}
function page(p,n){
 var h='<section class="mg-p mg-'+p.t+'" style="'+css(n.tema)+'">';
 if(p.t=="texto"){
  h+='<span class="mg-k">'+esc(p.k||"")+'</span><h2 class="mg-h">'+esc(p.h||"")+'</h2>'+(p.p||[]).map(function(t,i){return '<p class="mg-body'+(i==0?' lead':'')+'">'+esc(t)+'</p>'}).join("");
 }else if(p.t=="foto"){
  h+='<figure><img src="'+src(p.img)+'" alt="'+esc(p.pie||"")+'" loading="lazy">'+(p.pie?'<figcaption>'+esc(p.pie)+'</figcaption>':'')+'</figure>';
 }else if(p.t=="notas"){
  h+='<span class="mg-k">'+esc(p.k||"")+'</span><h2 class="mg-h">'+esc(p.h||"")+'</h2>'+(p.items||[]).map(function(x,i){return '<div class="mg-it"><i>'+(i+1)+'</i><div><b>'+esc(x[0])+'</b><span>'+esc(x[1])+'</span></div></div>'}).join("");
 }else if(p.t=="receta"){
  h+='<span class="mg-k">'+esc(p.k||"")+'</span><h2 class="mg-h">'+esc(p.h||"")+'</h2><div class="mg-rows">'+(p.lista||[]).map(function(x){return '<div class="mg-row"><b>'+esc(x[0])+'</b><span>'+esc(x[1])+'</span></div>'}).join("")+'</div>'
   +'<ol class="mg-steps">'+(p.pasos||[]).map(function(s){return '<li>'+esc(s)+'</li>'}).join("")+'</ol>'+(p.nota?'<p class="mg-note">'+esc(p.nota)+'</p>':'');
 }
 return h+'</section>'
}
function closing(n){
 var TI=window.TI||{},wa=TI.whatsapp?"https://wa.me/"+encodeURIComponent(TI.whatsapp)+"?text="+encodeURIComponent("Hola! Vi "+n.titulo+" en Warhola Mag y quiero consultar."):"";
 return '<section class="mg-p mg-cierre" style="'+css(n.tema)+'"><span class="mg-k">Para seguir</span><h2 class="mg-h">Probalo en casa</h2>'
  +(n.edicion?'<button class="mg-btn" data-a="revcata" data-id="'+esc(n.edicion)+'">Hacé la cata en la app →</button>':'')
  +(wa?'<a class="mg-btn sec" href="'+wa+'" target="_blank" rel="noopener">Consultá por mensaje</a>':'')
  +(TI.instagram?'<a class="mg-btn sec" href="https://instagram.com/'+encodeURIComponent(TI.instagram)+'" target="_blank" rel="noopener">Instagram @'+esc(TI.instagram)+'</a>':'')
  +'<button class="mg-btn ghost" data-a="revback">← Todos los números</button></section>'
}
function view(){
 var L=N();
 if(R.n==null||!L[R.n]){
  return '<div class="mg-list"><span class="mg-k2">Warhola Mag</span><h1 class="mg-lt">'+esc(D().titulo||"Warhola Mag")+'</h1><p class="mg-li">'+esc(D().intro||"")+'</p>'
   +L.slice().reverse().map(function(n,j){var i=L.length-1-j;return '<div class="mg-card" data-a="revopen" data-i="'+i+'">'+cover(n,i,true)+'</div>'}).join("")+'</div>'
 }
 var n=L[R.n];
 return '<div class="mg-issue"><button class="mg-back" data-a="revback">← Todos los números</button>'+cover(n,R.n,false)+(n.paginas||[]).map(function(p){return page(p,n)}).join("")+closing(n)+'</div>'
}
function nav(){var n=R.n!=null?N()[R.n]:null;return '<div class="prog"><b>Warhola Mag</b><span>'+(n?'Nº '+esc(n.n)+' · '+esc(n.titulo):'Revista')+'</span></div>'}
function top(){try{window.scrollTo(0,0)}catch(e){}}
function act(a,d){
 if(a=="revgo"){R.n=null;window.S.rev=1;window.render();top();return}
 if(a=="revopen"){R.n=+d.i;window.render();top();return}
 if(a=="revback"){R.n=null;window.render();top();return}
 if(a=="revcata"){location.href=location.pathname+"?edition="+encodeURIComponent(d.id);return}
}
function open(i){R.n=(i!=null&&N()[i])?i:null}
var st=document.createElement("style");
st.textContent=".mg-list,.mg-issue{margin:0 -4px}.mg-k2{display:block;font-size:calc(12px*var(--fs,1));letter-spacing:.3em;text-transform:uppercase;color:var(--gold);margin:8px 0 6px}"
+".mg-lt{font-family:Didot,'Bodoni 72','Playfair Display',Georgia,serif;font-size:clamp(46px,15vw,84px);line-height:.92;letter-spacing:-.02em;margin:0 0 10px;text-transform:uppercase}.mg-li{color:var(--mute);margin:0 0 22px;max-width:30em}"
+".mg-card{cursor:pointer;margin:0 0 16px}.mg-cover{position:relative;overflow:hidden;background:#000;color:#fff;aspect-ratio:4/5}.mg-cover.big{aspect-ratio:auto;height:calc(100svh - 170px);min-height:460px}"
+".mg-vid{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.mg-shade{position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.72),rgba(0,0,0,.05) 55%,rgba(0,0,0,.25))}"
+".mg-ct{position:absolute;left:0;right:0;bottom:0;padding:22px}.mg-no{display:block;font-size:12px;letter-spacing:.3em;text-transform:uppercase;opacity:.85;margin-bottom:6px}"
+".mg-title{font-family:Didot,'Bodoni 72','Playfair Display',Georgia,serif;font-size:clamp(40px,13vw,76px);line-height:.92;letter-spacing:-.02em;margin:0 0 8px;text-transform:uppercase;color:#fff}.mg-sub{margin:0 0 12px;font-size:16px;opacity:.92}.mg-read{font-size:12px;letter-spacing:.2em;text-transform:uppercase;opacity:.9}"
+".mg-back{display:block;margin:0 0 10px;background:none;border:0;color:var(--gold);font-size:13px;letter-spacing:.12em;text-transform:uppercase;padding:6px 0}"
+".mg-p{background:var(--mgbg);color:var(--mgink);padding:38px 24px}.mg-p.mg-foto{padding:0}.mg-p figure{margin:0;padding:0}.mg-p figure img{display:block;width:100%;height:auto}.mg-p figcaption{padding:12px 20px 14px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;opacity:.75}"
+".mg-k{display:block;font-size:12px;letter-spacing:.3em;text-transform:uppercase;color:var(--mgacc);margin:0 0 10px}.mg-h{font-family:Didot,'Bodoni 72','Playfair Display',Georgia,serif;font-size:clamp(32px,10vw,54px);line-height:.98;letter-spacing:-.015em;margin:0 0 18px;color:var(--mgink)}"
+".mg-body{font-size:17px;line-height:1.6;margin:0 0 14px}.mg-body.lead{font-size:20px;line-height:1.5}"
+".mg-it{display:flex;gap:14px;align-items:baseline;padding:14px 0;border-top:1px solid var(--mgsoft)}.mg-it i{font-style:normal;font-family:Didot,Georgia,serif;font-size:30px;color:var(--mgacc);min-width:28px}.mg-it b{display:block;font-size:19px}.mg-it span{opacity:.8}"
+".mg-rows{margin:0 0 18px}.mg-row{display:flex;gap:16px;align-items:baseline;padding:11px 0;border-top:1px solid var(--mgsoft)}.mg-row b{font-family:Didot,Georgia,serif;font-size:24px;color:var(--mgacc);min-width:112px}.mg-row span{font-size:17px}"
+".mg-steps{margin:0 0 14px;padding-left:22px}.mg-steps li{margin:0 0 8px;line-height:1.5}.mg-note{font-style:italic;opacity:.8;margin:6px 0 0}"
+".mg-cierre .mg-btn{display:block;width:100%;text-align:center;text-decoration:none;box-sizing:border-box;background:var(--mgacc);color:var(--mgbg);border:0;padding:16px;margin:0 0 10px;font-size:15px;letter-spacing:.08em;text-transform:uppercase}.mg-cierre .mg-btn.sec{background:none;color:var(--mgink);border:1px solid var(--mgink)}.mg-cierre .mg-btn.ghost{background:none;color:var(--mgink);opacity:.7}";
document.head.appendChild(st);
window.WARHOLA_REV={view:view,nav:nav,act:act,open:open};
})();
