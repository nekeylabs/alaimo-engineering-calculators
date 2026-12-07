/* Renders the landing page and the discipline index pages from window.CATALOG.
   <body data-page="home" data-root="./">  or  <body data-page="discipline" data-discipline="stormwater" data-root="../../"> */
(function(){
'use strict';
const C=window.CATALOG,body=document.body,ROOT=body.dataset.root||'./',PAGE=body.dataset.page;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const I=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ICONS={
 road:I('<path d="M8 3 4 21M16 3l4 18"/><path d="M12 4v3M12 10.5v3M12 17v3"/>'),
 rain:I('<path d="M7 15a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 7.5a3.75 3.75 0 0 1 0 7.5"/><path d="M8 18l-1 3M12 17l-1.5 4.5M16 18l-1 3"/>'),
 drop:I('<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/><path d="M9 14.5a3 3 0 0 0 3 3"/>'),
 grade:I('<path d="M3 19h18"/><path d="M3 15l6-4 4 2 8-6"/><path d="M17 7h4v4"/>'),
 beam:I('<path d="M3 7h18M3 17h18M12 7v10"/><path d="M6 21l2-4M18 21l-2-4"/>'),
 compass:I('<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/>'),
 map:I('<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>'),
 leaf:I('<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19 13 11"/>'),
 hardhat:I('<path d="M3 17h18v2H3z"/><path d="M5 17a7 7 0 0 1 14 0"/><path d="M10 10V6h4v4"/>')};
const SEARCH=I('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>');
const href=(d,c)=>PAGE==='discipline'?`./${c.slug}.html`:`${ROOT}calculators/${d.id}/${c.slug}.html`;
const dhref=d=>PAGE==='discipline'?`../${d.id}/index.html`:`${ROOT}calculators/${d.id}/index.html`;
const all=C.disciplines.flatMap(d=>d.calcs.map(c=>({d,c})));
const ready=all.filter(x=>x.c.status==='ready');

function card({d,c}){const r=c.status==='ready',tag=r?'a':'div';
 return `<${tag} class="ccard ${r?'':'planned'}" ${r?`href="${href(d,c)}"`:'aria-disabled="true"'} data-d="${d.id}" data-s="${c.status}" data-q="${esc((c.title+' '+c.desc+' '+(c.tags||[]).join(' ')+' '+d.name).toLowerCase())}">
  <div class="top2"><span class="dl">${ICONS[d.icon]}${esc(d.short)}</span><span class="badge ${c.status}">${r?'Available':'Planned'}</span></div>
  <h3>${esc(c.title)}</h3><p>${esc(c.desc)}</p>
  ${r&&c.tex?`<div class="fx" data-tex="${esc(c.tex)}"></div>`:''}
  <div class="tags">${(c.tags||[]).map(t=>`<span>${esc(t)}</span>`).join('')}</div></${tag}>`}

function dcard(d){const n=d.calcs.filter(c=>c.status==='ready').length,t=d.calcs.length;
 return `<a class="dcard" href="${dhref(d)}"><div class="ic">${ICONS[d.icon]}</div><h3>${esc(d.name)}</h3><p>${esc(d.blurb)}</p>
  <ul>${d.calcs.filter(c=>c.status==='ready').slice(0,4).map(c=>`<li>${esc(c.title)}</li>`).join('')}</ul>
  <div class="meta"><span><b>${n}</b> ${t-n?`available · ${t-n} planned`:'calculators'}</span><span class="go">Open &rarr;</span></div>${t-n?`<div class="bar"><i style="width:${Math.round(100*n/t)}%"></i></div>`:''}</a>`}

function renderTex(root=document){if(!window.katex)return;$$('[data-tex]',root).forEach(el=>{try{katex.render(el.dataset.tex,el,{throwOnError:false,displayMode:false})}catch(e){el.textContent=el.dataset.tex}})}

function filters(list,grid,opts={}){let D='all',q='',onlyReady=!!opts.onlyReady;
 const apply=()=>{let shown=0;$$('.ccard',grid).forEach(el=>{const ok=(D==='all'||el.dataset.d===D)&&(!onlyReady||el.dataset.s==='ready')&&(!q||q.split(/\s+/).every(w=>el.dataset.q.includes(w)));el.hidden=!ok;if(ok)shown++});
  const n=$('#none');if(n)n.style.display=shown?'none':'block';const cnt=$('#count');if(cnt)cnt.textContent=`${shown} shown`};
 $$('.chip',list).forEach(b=>b.addEventListener('click',()=>{D=b.dataset.d;$$('.chip',list).forEach(x=>x.setAttribute('aria-pressed',x===b));apply()}));
 const rt=$('#onlyReady');if(rt){rt.checked=onlyReady;rt.addEventListener('change',()=>{onlyReady=rt.checked;apply()})}
 const wp=$('#withPlanned');if(wp){wp.checked=!onlyReady;wp.addEventListener('change',()=>{onlyReady=!wp.checked;apply()})}
 const s=$('#q');if(s)s.addEventListener('input',()=>{q=s.value.trim().toLowerCase();if(q&&opts.scrollTo){const t=$(opts.scrollTo);if(t&&t.getBoundingClientRect().top>innerHeight)t.scrollIntoView({behavior:'smooth'})}apply()});
 apply()}

if(PAGE==='home'){
 $('#statReady').textContent=ready.length;$('#statDisc').textContent=C.disciplines.length;$('#statPlanned').textContent=all.length-ready.length;if(all.length===ready.length){$('#statPlanned').parentElement.hidden=true;const w=$('#withPlanned');if(w)w.closest('.filters').hidden=true}
 $('#dgrid').innerHTML=C.disciplines.map(dcard).join('');
 $('#chips').innerHTML=`<button class="chip" data-d="all" aria-pressed="true">All</button>`+C.disciplines.map(d=>`<button class="chip" data-d="${d.id}" aria-pressed="false">${esc(d.short)}</button>`).join('');
 $('#cgrid').innerHTML=all.map(card).join('');
 $('#searchIc').innerHTML=SEARCH;
 filters($('#chips'),$('#cgrid'),{onlyReady:true,scrollTo:'#all'});
 const u=$('#updated');if(u)u.textContent=C.updated;
}
if(PAGE==='discipline'){const d=C.disciplines.find(x=>x.id===body.dataset.discipline);if(!d)return;
 document.title=`${d.name} | Alaimo Engineering Calculators`;
 $('#dIcon').innerHTML=ICONS[d.icon];$('#dName').textContent=d.name;$('#dBlurb').textContent=d.blurb;$('#crumbName').textContent=d.name;
 const n=d.calcs.filter(c=>c.status==='ready').length;$('#dStats').innerHTML=`<div><b>${n}</b><span>calculators</span></div>`+(d.calcs.length-n?`<div><b>${d.calcs.length-n}</b><span>planned</span></div>`:'');{const t=$('#onlyReady');if(t&&n===d.calcs.length)t.closest('label').hidden=true}
 $('#dnav').innerHTML=C.disciplines.map(x=>`<a href="${dhref(x)}" ${x.id===d.id?'aria-current="page"':''}>${esc(x.short)}</a>`).join('');
 $('#cgrid').innerHTML=d.calcs.map(c=>card({d,c})).join('');
 $('#searchIc').innerHTML=SEARCH;filters(document,$('#cgrid'),{});
}
if(document.readyState==='complete')renderTex();else window.addEventListener('load',()=>renderTex());
})();
