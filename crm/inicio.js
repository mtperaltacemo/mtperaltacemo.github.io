/* CRM Línea Amarilla y Agrícolas · portada con video y página de Inicio (misma estructura que el Buscador SAP) */
(function(){
"use strict";
const $=s=>document.querySelector(s),B=document.body;
const css=document.createElement('style');css.textContent=`
body.spl{overflow:hidden}body:not(.spl) #splash{display:none}
#splash{position:fixed;inset:0;z-index:200;background:radial-gradient(ellipse at 50% 40%,#1c3350 0%,#0b1522 70%);display:flex;align-items:center;justify-content:center}
.spw{container-type:inline-size;width:min(100vw,177.78vh)}
.spst{position:relative;width:100%;aspect-ratio:16/9}
#spv{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
.spt{position:absolute;left:50%;top:1%;transform:translateX(-50%);text-align:center;width:44%;opacity:0;animation:sptin 1s ease .6s forwards}
.spt h1{margin:0;font:800 clamp(17px,3cqw,44px)/1.1 Montserrat,Inter,"Segoe UI",sans-serif;color:#fff;text-shadow:0 0 18px rgba(255,196,0,.7),0 2px 5px rgba(0,0,0,.9)}
.spt p{margin:.3em 0 0;font:600 clamp(10px,1.3cqw,18px) Inter,"Segoe UI",sans-serif;color:#ffe27a;text-shadow:0 2px 4px #000}
@keyframes sptin{to{opacity:1}}
.spl-l{position:absolute;transform:translate(-50%,-50%) translateY(8px);opacity:0;transition:opacity .6s,transform .6s;white-space:nowrap;font:700 clamp(10px,1.3cqw,18px) Inter,"Segoe UI",sans-serif;color:#fff;background:rgba(9,18,46,.8);border:1px solid rgba(255,216,74,.8);border-radius:99px;padding:.45em 1em;box-shadow:0 0 16px rgba(255,200,0,.4)}
.spl-l.on{opacity:1;transform:translate(-50%,-50%)}
#spgo{position:absolute;left:50%;top:91%;transform:translate(-50%,-50%);font:800 clamp(15px,1.9cqw,26px) Montserrat,Inter,sans-serif;color:#1d2417;background:#ffd84a;border:0;border-radius:99px;padding:.55em 2.6em;cursor:pointer;box-shadow:0 0 0 .35em rgba(255,216,74,.22),0 8px 24px rgba(0,0,0,.45);z-index:2}
@media (max-aspect-ratio:1/1){.spst{overflow:visible}.spl-l{display:none}.spt{top:auto;bottom:calc(100% + 14px);width:96%}#spgo{top:calc(100% + 56px)}}
#inicio{display:none;max-width:1240px;margin:10px auto;padding:14px 16px 40px;border-radius:18px;background:radial-gradient(ellipse at 50% 0%,#1c3350 0%,#0b1522 75%)}
body.listo.ini #inicio{display:block}
body.listo.ini #app,body.listo.ini #tabs{display:none}
body.listo #tabs .tab{display:none}
.itit{color:#fff;text-align:center;margin:10px 0 2px;font:800 26px Montserrat,Inter,"Segoe UI",sans-serif}
.isub{color:#9fb0d6;text-align:center;margin:0 0 8px;font-size:14px}
.igrp>h3{display:flex;align-items:center;gap:8px;color:#dbe6ff;font:800 13px Inter,"Segoe UI",sans-serif;letter-spacing:.8px;text-transform:uppercase;margin:22px 4px 10px}
.igrp>h3::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(160,190,255,.35),transparent)}
.igrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:12px}
button.ic{display:flex;gap:12px;align-items:flex-start;text-align:left;width:100%;border:0;border-radius:14px;padding:14px;cursor:pointer;color:#fff;font:inherit;background:linear-gradient(150deg,color-mix(in srgb,var(--c) 84%,#fff),var(--c) 55%,color-mix(in srgb,var(--c) 82%,#000));box-shadow:0 4px 16px rgba(0,0,0,.45);transition:transform .15s,box-shadow .15s}
button.ic:hover,button.ic:focus-visible{transform:translateY(-4px) scale(1.02);box-shadow:0 0 0 3px #fff,0 0 34px 10px color-mix(in srgb,var(--c) 75%,transparent);outline:none}
.ic .ii{flex:0 0 42px;height:42px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:24px;background:rgba(255,255,255,.18)}
.ic b{display:block;font-size:16px;margin-bottom:3px}.ic .d{display:block;font-size:13px;line-height:1.4;font-weight:500;opacity:.92}
#dock{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:120;display:none;gap:8px;background:rgba(9,15,38,.92);border:1px solid rgba(160,190,255,.45);border-radius:99px;padding:6px;box-shadow:0 8px 28px rgba(0,0,0,.55);white-space:nowrap}
body.listo:not(.ini):not(.spl) #dock{display:flex}
body.listo:not(.ini){padding-bottom:80px}
#dock button{border:0;border-radius:99px;padding:10px 18px;font:800 14px Inter,"Segoe UI",sans-serif;cursor:pointer}
#dka{background:#334155;color:#fff}#dkh{background:#ffd84a;color:#1d2417}
@media (max-width:640px){#dock{bottom:58px}}
.hd h1{cursor:pointer}`;
document.head.appendChild(css);

const LAB=[['📊 Panel',10,12],['👥 Clientes',12,40],['📅 Visitas y agenda',88,12],['💼 Oportunidades',89,42],['🗺️ Plan de visitas',14,88],['🔧 Equipos y mantenimiento',83,88]];
B.insertAdjacentHTML('afterbegin','<div id="splash"><div class="spw"><div class="spst"><video id="spv" src="intro2.mp4" poster="intro2.jpg" playsinline preload="auto" muted></video><div class="spt"><h1>CRM Línea Amarilla</h1><p>y Agrícolas · clientes, visitas y oportunidades</p></div>'+LAB.map(l=>'<span class="spl-l" style="left:'+l[1]+'%;top:'+l[2]+'%">'+l[0]+'</span>').join('')+'<button id="spgo" type="button">Inicio</button></div></div></div>');
$('#app').insertAdjacentHTML('beforebegin','<section id="inicio"></section>');
B.insertAdjacentHTML('beforeend','<div id="dock"><button id="dka" type="button">← Atrás</button><button id="dkh" type="button">🏠 Volver al Inicio</button></div>');
B.classList.add('spl','ini');

const M={cli:['👥','#15803d','Cartera por vendedor y regional, ficha de cada cliente e historial de compras.'],
 vis:['📅','#c2410c','Registra visitas y llamadas, y revisa las próximas acciones.'],
 plan:['🗺️','#0e7490','A quién visitar primero según la prioridad.'],
 opp:['💼','#7c3aed','Sigue cada negocio desde el prospecto hasta la venta ganada.'],
 mant:['🔧','#be123c','Maquinaria del cliente, repuestos y próximos cambios.'],
 panel:['📊','#2563eb','Resumen del equipo y alertas de seguimiento.'],
 rep:['📈','#a21caf','Visitas, cobertura y oportunidades por segmento, regional y vendedor.'],
 adm:['⚙️','#475569','Base de clientes, usuarios, perfiles y respaldo.']};
const GR=[['Clientes y visitas',['cli','vis','plan']],['Negocios y equipos',['opp','mant']],['Seguimiento',['panel','rep']],['Ajustes',['adm']]];
let firma='';
function pintar(){
 const tabs=[...document.querySelectorAll('#tabs .tab')],ok=tabs.length>0;
 if(!ok){B.classList.remove('listo');B.classList.add('ini');firma='';return}
 B.classList.add('listo');
 const nom={};tabs.forEach(t=>nom[t.dataset.v]=t.textContent);
 const f=Object.keys(nom).join();if(f===firma)return;firma=f;
 $('#inicio').innerHTML='<h2 class="itit">Elige un módulo</h2><p class="isub">Toca una tarjeta para abrirlo. Abajo tendrás «Volver al Inicio».</p>'+GR.map(g=>{const it=g[1].filter(k=>nom[k]);return it.length?'<div class="igrp"><h3>'+g[0]+'</h3><div class="igrid">'+it.map(k=>'<button type="button" class="ic" data-go="'+k+'" style="--c:'+M[k][1]+'"><span class="ii">'+M[k][0]+'</span><span><b>'+nom[k]+'</b><span class="d">'+M[k][2]+'</span></span></button>').join('')+'</div></div>':''}).join('');
}
new MutationObserver(pintar).observe($('#tabs'),{childList:true});pintar();
const inicio=()=>{$('#ov').hidden=true;B.classList.add('ini');window.scrollTo(0,0)};
$('#inicio').addEventListener('click',e=>{const c=e.target.closest('[data-go]');if(!c)return;const t=document.querySelector('#tabs .tab[data-v="'+c.dataset.go+'"]');if(!t)return;B.classList.remove('ini');t.click();window.scrollTo(0,0)});
$('#dka').onclick=()=>{if(!$('#ov').hidden)$('#ov').hidden=true;else inicio()};
$('#dkh').onclick=inicio;
$('.hd h1').addEventListener('click',inicio);

const v=$('#spv'),ls=[...document.querySelectorAll('.spl-l')];let lab=false;
function etiquetas(){if(lab)return;lab=true;ls.forEach((e,i)=>setTimeout(()=>e.classList.add('on'),i*350))}
function entrar(){B.classList.remove('spl');v.pause()}
v.addEventListener('ended',etiquetas);v.addEventListener('error',etiquetas);setTimeout(etiquetas,4500);
v.muted=false;const pr=v.play();if(pr&&pr.catch)pr.catch(()=>{v.muted=true;const q=v.play();if(q&&q.catch)q.catch(etiquetas)});
$('#spgo').onclick=entrar;
document.addEventListener('keydown',e=>{if(B.classList.contains('spl')&&['Enter',' ','Escape'].includes(e.key)){e.preventDefault();entrar()}});
})();
