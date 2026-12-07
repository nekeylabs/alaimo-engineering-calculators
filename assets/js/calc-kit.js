/* Alaimo Engineering Calculators: shared calculator kit (window.AK).
   Load order on every calculator page (end of <body>):
     <script src="../../assets/vendor/katex/katex.min.js"></script>
     <script src="../../assets/vendor/chart.umd.js"></script>          (only if the page has charts)
     <script src="../../assets/vendor/jspdf.umd.min.js"></script>
     <script src="../../assets/vendor/jspdf.plugin.autotable.min.js"></script>
     <script src="../../assets/js/calc-kit.js"></script>
     <script> ...page code calling AK.app({...}) ... </script>
   See templates/calculator-template.html and calculators/stormwater/mannings-pipe.html for a full example. */
(function(){
'use strict';
const SRC=document.currentScript&&document.currentScript.src;
const ASSETS=SRC?new URL('../',SRC).href:'../../assets/';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/** Format a number with fixed decimals and thousands separators; '-' if not finite. */
const f=(x,d=2)=>{if(!Number.isFinite(x))return'-';d=Math.max(0,Math.min(20,Math.round(+d)||0));if(Math.abs(x)<0.5*Math.pow(10,-d))x=0;return x.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d})};
/** Same as f, but safe inside KaTeX (commas wrapped as {,}). */
const tf=(x,d=2)=>f(x,d).replace(/,/g,'{,}').replace(/^-/,'-');
/** Format to n significant figures (no exponent for ordinary engineering magnitudes). */
const sig=(x,n=3)=>{if(!Number.isFinite(x))return'-';if(x===0)return'0';const d=Math.max(0,n-1-Math.floor(Math.log10(Math.abs(x))));return f(x,Math.min(d,8))};
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
/** Colour with alpha: works for #hex and rgb()/rgba() strings (AK.pal() returns rgb()). */
const alpha=(c,a)=>{c=String(c).trim();if(c[0]==='#'){let h=c.slice(1);if(h.length===3)h=[...h].map(x=>x+x).join('');const n=parseInt(h.slice(0,6),16);return`rgba(${n>>16&255},${n>>8&255},${n&255},${a})`}const m=c.match(/rgba?\(([^)]+)\)/);if(m){const p=m[1].split(/[ ,\/]+/).filter(Boolean).slice(0,3);return`rgba(${p.join(',')},${a})`}return c};
const clone=o=>JSON.parse(JSON.stringify(o));
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const today=()=>new Date().toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'});
function toast(m){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');document.body.appendChild(t)}
 t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),3200)}

/* ---------------- theme ---------------- */
const THEME_KEY='alaimo.theme';
const ICON={light:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>',
 dark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>'};
function isDark(){const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches}
function setTheme(t){if(t)document.documentElement.dataset.theme=t;else delete document.documentElement.dataset.theme;store.set(THEME_KEY,t||null);paintThemeBtn();document.dispatchEvent(new CustomEvent('ak:theme'))}
function paintThemeBtn(){const b=$('#themeBtn');if(!b)return;const d=isDark();b.innerHTML=(d?ICON.light:ICON.dark)+'<span class="sr">'+(d?'Switch to light mode':'Switch to dark mode')+'</span>';b.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode')}
(function initTheme(){const t=store.get(THEME_KEY);if(t)document.documentElement.dataset.theme=t;
 const go=()=>{paintThemeBtn();const b=$('#themeBtn');if(b)b.addEventListener('click',()=>setTheme(isDark()?'light':'dark'))};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
 matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if(!document.documentElement.dataset.theme){paintThemeBtn();document.dispatchEvent(new CustomEvent('ak:theme'))}})})();

/** Resolved colours for the current theme. Use these literal values inside SVG figures
    (not CSS var()) so the figure exports to PDF/PNG with the right colours. */
function pal(){const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue(n).trim();
 // light-dark() is resolved by the browser only on real properties, so probe with an element
 const probe=document.createElement('i');probe.style.display='none';document.body.appendChild(probe);
 const get=n=>{probe.style.color=`var(${n})`;return getComputedStyle(probe).color};
 const p={dark:isDark(),bg:get('--bg'),card:get('--card'),ink:get('--ink'),mute:get('--mute'),line:get('--line'),soft:get('--soft'),fig:get('--fig'),
  navy:'#002E5F',navyT:get('--navyT'),gold:'#B6985B',goldT:get('--goldT'),ok:get('--ok'),bad:get('--bad'),warn:get('--warn'),
  series:['--c1','--c2','--c3','--c4','--c5','--c6'].map(get)};
 if(p.dark)p.series[0]='#8fb3dc';probe.remove();return p}

/* ---------------- KaTeX ---------------- */
function tex(el,s,display=true){if(!el)return;if(!window.katex){el.textContent=s;return}
 try{katex.render(s,el,{displayMode:display,throwOnError:false,trust:false})}catch(e){el.textContent=s}}
/** Render every element with data-tex inside root (display mode unless data-inline is set). */
function renderTex(root=document){$$('[data-tex]',root).forEach(el=>tex(el,el.dataset.tex,!('inline' in el.dataset)))}
/** Part 1 of the proof: numbered steps with the user's numbers substituted.
    items: [{t:'Title', tex:'LaTeX with numbers', x:'one-line explanation (HTML allowed)'}] */
function steps(el,items){if(!el)return;el.innerHTML='';items.filter(Boolean).forEach((it,i)=>{const d=document.createElement('div');d.className='step';
 d.innerHTML=`<div class="no">${i+1}</div><div class="tt">${esc(it.t)}</div>${it.tex?'<div class="eq"></div>':''}${it.x?`<div class="tx">${it.x}</div>`:''}`;
 if(it.tex)tex($('.eq',d),it.tex);el.appendChild(d)})}

/* ---------------- result widgets ---------------- */
/** items: [{l:'Label', v:'1.23', u:'cfs', cls:'ok'|'bad'|''}] */
function kpis(el,items){if(!el)return;el.innerHTML=items.filter(Boolean).map(k=>`<div class="kpi ${k.cls||''}"><div class="l">${esc(k.l)}</div><div class="v">${k.v}${k.u?`<em>${esc(k.u)}</em>`:''}</div></div>`).join('')}
/** items: strings (warn) or {t:'text', cls:'warn'|'ok'|'bad'} */
function warns(el,items){if(!el)return;el.innerHTML=items.filter(Boolean).map(w=>typeof w==='string'?{t:w,cls:'warn'}:w).map(w=>`<p class="${w.cls||'warn'}">${w.t}</p>`).join('')}
function legend(el,items){if(!el)return;el.innerHTML=items.map(([c,t,dash])=>`<span><i style="background:${dash?`repeating-linear-gradient(90deg,${c} 0 5px,transparent 5px 8px)`:c}"></i>${esc(t)}</span>`).join('')}

/* ---------------- form builder ----------------
   defs: array of
     {k,label,unit,type:'range',min,max,step,hint,show:S=>bool, smin,smax}   slider + number box (slider spans smin..smax if given, box allows min..max)
     {k,label,unit,type:'number',min,max,step,hint}
     {k,label,type:'select',options:[[value,'Label'],...]}
     {k,label,type:'seg',options:[[value,'Label'],...]}                    segmented buttons
     {k,label,type:'check'}
     {k,label,type:'text'}
     {grid:2|3, fields:[...]}                                              side-by-side number fields
     {html:'<p class="note">...</p>'}                                         static html
   Values live in S[k]. Numbers are stored as numbers. Calls onChange(k) after every edit. */
let FID=0;
function form(root,defs,S,onChange){const syncers=[],shows=[];
 const numIn=(d,id)=>`<input type="number" id="${id}" inputmode="decimal" ${d.min!=null?`min="${d.min}"`:''} ${d.max!=null?`max="${d.max}"`:''} step="${d.step??'any'}">`;
 function build(d,host){
  if(d.html!=null){const w=document.createElement('div');w.innerHTML=d.html;host.appendChild(w);if(d.show)shows.push([w,d.show]);return}
  if(d.fields){const g=document.createElement('div');g.className='grid'+(d.grid||2);host.appendChild(g);d.fields.forEach(x=>build(x,g));if(d.show)shows.push([g,d.show]);return}
  const id='f'+(++FID)+'_'+String(d.k).replace(/\W/g,''),w=document.createElement('div');w.className='fld';host.appendChild(w);if(d.show)shows.push([w,d.show]);
  const unit=d.unit?`<em>${d.unit}</em>`:'',hint=d.hint?`<p class="hint">${d.hint}</p>`:'';
  const set=v=>{S[d.k]=v;onChange&&onChange(d.k)};
  if(d.type==='range'||d.type==='number'){
   w.innerHTML=`<div class="sh"><label for="${id}">${d.label}</label><span class="nv">${numIn(d,id)}${unit}</span></div>${d.type==='range'?`<input type="range" aria-label="${esc(d.label.replace(/<[^>]+>/g,''))}" min="${d.smin??d.min}" max="${d.smax??d.max}" step="${d.step??'any'}">`:''}${hint}`;
   const n=$('#'+id,w),r=$('input[type=range]',w);
   const ok=v=>Number.isFinite(v)&&(d.min==null||v>=d.min)&&(d.max==null||v<=d.max);
   n.addEventListener('input',()=>{const v=parseFloat(n.value);const good=ok(v);n.setAttribute('aria-invalid',!good);if(good){if(r)r.value=v;set(v)}});
   n.addEventListener('change',()=>{if(!ok(parseFloat(n.value))){n.value=S[d.k];n.setAttribute('aria-invalid',false)}});
   if(r)r.addEventListener('input',()=>{const v=parseFloat(r.value);n.value=v;n.setAttribute('aria-invalid',false);set(v)});
   syncers.push(()=>{if(document.activeElement!==n)n.value=S[d.k];if(r)r.value=S[d.k]})}
  else if(d.type==='select'){w.innerHTML=`<label for="${id}">${d.label}</label><select id="${id}">${d.options.map(([v,t])=>`<option value="${esc(v)}">${t}</option>`).join('')}</select>${hint}`;
   const s=$('select',w),num=typeof d.options[0][0]==='number';s.addEventListener('change',()=>set(num?parseFloat(s.value):s.value));syncers.push(()=>{s.value=S[d.k]})}
  else if(d.type==='seg'){w.innerHTML=`${d.label?`<div class="sh"><label id="${id}">${d.label}</label></div>`:''}<div class="seg" role="group" ${d.label?`aria-labelledby="${id}"`:''}>${d.options.map(([v,t])=>`<button type="button" data-v="${esc(v)}">${t}</button>`).join('')}</div>${hint}`;
   const num=typeof d.options[0][0]==='number';$$('button',w).forEach(b=>b.addEventListener('click',()=>{set(num?parseFloat(b.dataset.v):b.dataset.v);sync()}));
   syncers.push(()=>$$('button',w).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v)===String(S[d.k]))))}
  else if(d.type==='check'){w.innerHTML=`<label class="chk"><input type="checkbox" id="${id}"> ${d.label}</label>${hint}`;const c=$('input',w);c.addEventListener('change',()=>{set(c.checked);sync()});syncers.push(()=>{c.checked=!!S[d.k]})}
  else if(d.type==='text'){w.innerHTML=`<label for="${id}">${d.label}</label><input type="text" id="${id}" autocomplete="off" style="width:100%;margin-top:6px">${hint}`;const t=$('input',w);t.addEventListener('input',()=>set(t.value));syncers.push(()=>{if(document.activeElement!==t)t.value=S[d.k]??''})}
 }
 defs.forEach(d=>build(d,root));
 function sync(){syncers.forEach(s=>s());shows.forEach(([el,fn])=>{el.hidden=!fn(S)})}
 sync();return{sync}}

/* ---------------- charts (Chart.js) ---------------- */
const CH={};
/** Base options for a Chart.js line/scatter chart in Alaimo style. P = AK.pal(). */
function chartBase(P,xt,yt,extra={}){const ax=(t)=>({ticks:{color:P.mute},grid:{color:P.line},border:{color:P.line},title:{display:!!t,text:t,color:P.mute}});
 return Object.assign({responsive:true,maintainAspectRatio:false,animation:{duration:200},interaction:{mode:'nearest',intersect:false},
  plugins:{legend:{labels:{color:P.ink,boxWidth:14,usePointStyle:true}},tooltip:{backgroundColor:P.dark?'#10213a':'#fff',titleColor:P.ink,bodyColor:P.ink,borderColor:P.line,borderWidth:1}},
  scales:{x:Object.assign({type:'linear'},ax(xt)),y:ax(yt)}},extra)}
/** Create or update a chart. cfgFn(P) must return a full Chart.js config. */
function chart(canvasOrId,cfgFn){if(!window.Chart)return null;const c=typeof canvasOrId==='string'?document.getElementById(canvasOrId):canvasOrId;if(!c)return null;
 const id=c.id||(c.id='ch'+(++FID));const cfg=cfgFn(pal());
 if(CH[id]&&CH[id].config.type===cfg.type){CH[id].data=cfg.data;CH[id].options=cfg.options;CH[id].update('none');return CH[id]}
 if(CH[id])CH[id].destroy();CH[id]=new Chart(c,cfg);return CH[id]}
function destroyCharts(){for(const k in CH){CH[k].destroy();delete CH[k]}}
/** Render a chart off-screen (light theme colours) and return a PNG data URL, for PDF export. */
async function chartPNG(cfgFn,w=640,h=300){if(!window.Chart)return null;const host=document.createElement('div');host.style.cssText=`position:fixed;left:-10000px;top:0;width:${w}px;height:${h}px`;
 const c=document.createElement('canvas');host.appendChild(c);document.body.appendChild(host);
 const P=await withLight(()=>pal());const cfg=cfgFn(P);cfg.options=Object.assign({},cfg.options,{animation:false,responsive:false,devicePixelRatio:2});c.width=w;c.height=h;
 const ch=new Chart(c,cfg);const url=c.toDataURL('image/png');ch.destroy();host.remove();return url}

/* ---------------- SVG helpers ---------------- */
const NS='http://www.w3.org/2000/svg';
/** Create an SVG element: AK.svg('line',{x1:0,y1:0,x2:10,y2:10,stroke:'#000'}, parent) */
function svg(tag,attrs={},parent){const e=document.createElementNS(NS,tag);for(const k in attrs){if(k==='text')e.textContent=attrs[k];else if(attrs[k]!=null)e.setAttribute(k,attrs[k])}if(parent)parent.appendChild(e);return e}
/** Rasterise an inline <svg> to a PNG data URL (uses its viewBox for aspect). */
function svgPNG(svgEl,w=1200){return new Promise((res)=>{if(!svgEl)return res(null);const vb=(svgEl.getAttribute('viewBox')||'').split(/[\s,]+/).map(Number);
 const r=svgEl.getBoundingClientRect(),vw=vb[2]||r.width||800,vh=vb[3]||r.height||500,h=Math.round(w*vh/vw);
 const cl=svgEl.cloneNode(true);cl.setAttribute('xmlns',NS);cl.setAttribute('width',w);cl.setAttribute('height',h);
 const css=`text{font-family:Helvetica,Arial,sans-serif}`;const st=document.createElementNS(NS,'style');st.textContent=css;cl.insertBefore(st,cl.firstChild);
 const blob=new Blob([new XMLSerializer().serializeToString(cl)],{type:'image/svg+xml'}),u=URL.createObjectURL(blob),img=new Image();
 img.onload=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#ffffff';x.fillRect(0,0,w,h);x.drawImage(img,0,0,w,h);URL.revokeObjectURL(u);res({url:c.toDataURL('image/png'),w,h})};
 img.onerror=()=>{URL.revokeObjectURL(u);res(null)};img.src=u})}
/** Temporarily switch to light theme, run fn (may be async), restore. Used for PDF snapshots. */
async function withLight(fn){const root=document.documentElement,prev=root.dataset.theme,dark=isDark();
 if(dark){root.dataset.theme='light';document.dispatchEvent(new CustomEvent('ak:theme',{detail:{silent:true}}))}
 try{return await fn()}finally{if(dark){if(prev)root.dataset.theme=prev;else delete root.dataset.theme;document.dispatchEvent(new CustomEvent('ak:theme',{detail:{silent:true}}))}}}

/* ---------------- logo for PDF ---------------- */
let LOGO=null;const logoP=fetch(ASSETS+'img/alaimo-logo.png').then(r=>r.ok?r.blob():null).then(b=>b&&new Promise(res=>{const fr=new FileReader();fr.onload=()=>res(fr.result);fr.readAsDataURL(b)})).then(d=>LOGO=d).catch(()=>null);

/* ---------------- PDF report ----------------
   opts = {
     title:'Pipe Capacity: Manning\'s Equation', short:'Pipe capacity | Manning',  (header right text)
     project, by,
     headline:{label:'Full-flow capacity', value:'Q = 12.4 cfs', side:['line 1','line 2','line 3']},
     sections:[ {h:'Inputs', kv:[['Diameter','24 in'],...]},
                {h:'Results', table:{head:[['A','B']], body:[['1','2']], foot:[[...]]}, right:[1,2]},
                {h:'Computation', lines:['1. ...','2. ...']},
                {h:'Cross-section', image:{url,w,h}, caption:'...'},
                {h:'Review notes', notes:['...']},
                {pagebreak:true} ],
     footer:'Preliminary design calculation...', filename:'Manning pipe X.pdf' } */
async function pdf(opts){if(!window.jspdf){toast('PDF library is still loading, try again in a moment.');return}
 await logoP;const {jsPDF}=window.jspdf,doc=new jsPDF({unit:'pt',format:'letter'}),W=612,H=792,M=46,NV=[0,46,95],GD=[182,152,91];
 const head=()=>{if(LOGO)doc.addImage(LOGO,'PNG',M,28,150,150*84/771,'alaimo-logo','FAST');doc.setFont('helvetica','normal');doc.setFontSize(8.5);doc.setTextColor(86,98,117);doc.text(opts.short||opts.title,W-M,40,{align:'right'});doc.setDrawColor(...GD);doc.setLineWidth(1.5);doc.line(M,54,W-M,54)};
 let y;const need=h=>{if(y+h>H-56){doc.addPage();head();y=80}};
 const h2=t=>{need(34);doc.setFont('helvetica','bold');doc.setFontSize(12.5);doc.setTextColor(...NV);doc.text(t,M,y);y+=14};
 const GR={'α':'alpha','β':'beta','γ':'gamma','Γ':'Gamma','δ':'delta','Δ':'Delta','ε':'eps','ζ':'zeta','η':'eta','θ':'theta','Θ':'Theta','κ':'kappa','λ':'lambda','μ':'µ','ν':'nu','ξ':'xi','π':'pi','ρ':'rho','σ':'sigma','Σ':'Sum','τ':'tau','φ':'phi','ϕ':'phi','Φ':'Phi','ψ':'psi','Ψ':'Psi','ω':'omega','Ω':'Omega','≤':'<=','≥':'>=','≈':'~','≠':'!=','√':'sqrt','∞':'inf','→':'->','←':'<-','−':'-','∎':'','′':"'",'″':'"','ᐟ':'/','⁄':'/','∑':'Sum','∆':'Delta','⋅':'·','∙':'·','✓':'OK','✗':'X','⁰':'^0','⁴':'^4','⁵':'^5','⁶':'^6','⁷':'^7','⁸':'^8','⁹':'^9','⁻':'^-','ⁿ':'^n'};
 /* PDF text: strip HTML tags, decode entities, and map characters outside WinAnsi (Greek, math, sub/superscripts) to ASCII so the standard fonts render them */
 const clean=s=>String(s??'').replace(/<\/?[a-zA-Z][^>]*>/g,'').replace(/&nbsp;/g,' ').replace(/&middot;/g,'·').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&le;/g,'<=').replace(/&ge;/g,'>=').replace(/&amp;/g,'&')
  .replace(/[₀-₉]/g,c=>String(c.charCodeAt(0)-0x2080)).replace(/[\u0370-\u03ff\u2032\u2033\u2044\u2190-\u22ff\u2070-\u207f\u1427\u220e\u2713\u2717]/g,c=>GR[c]??c)
   .replace(/[−]/g,'-').replace(/[≤]/g,'<=').replace(/[≥]/g,'>=').replace(/[×]/g,'x').replace(/[≈]/g,'~').replace(/[√]/g,'sqrt').replace(/[Δ]/g,'Delta ').replace(/[θ]/g,'theta').replace(/[π]/g,'pi').replace(/[–—]/g,'-').replace(/[→]/g,'->').replace(/[′]/g,"'").replace(/[″]/g,'"');
 head();y=84;
 doc.setFont('helvetica','bold');doc.setFontSize(18);doc.setTextColor(...NV);doc.splitTextToSize(clean(opts.title),W-2*M).forEach(l=>{doc.text(l,M,y);y+=20});
 doc.setFont('helvetica','normal');doc.setFontSize(10);doc.setTextColor(40,48,60);
 doc.text(`Project: ${clean(opts.project)||'-'}`,M,y);y+=14;doc.text(`Prepared by: ${clean(opts.by)||'-'}      Date: ${today()}`,M,y);y+=16;
 if(opts.headline){const hl=opts.headline;doc.setFillColor(...NV);doc.roundedRect(M,y,W-2*M,70,4,4,'F');
  doc.setTextColor(201,214,230);doc.setFontSize(9);doc.text(clean(hl.label),M+16,y+20);
  doc.setFont('helvetica','bold');doc.setFontSize(24);doc.setTextColor(255);doc.text(clean(hl.value),M+16,y+52);
  doc.setFont('helvetica','normal');doc.setFontSize(9.5);doc.setTextColor(...GD);if(hl.side)doc.text(hl.side.map(clean).slice(0,4),W-M-16,y+20,{align:'right'});y+=88}
 for(const s of (opts.sections||[]).filter(s=>s&&!(s.notes&&!s.notes.length&&!s.kv&&!s.table&&!s.lines&&!s.image))){
  if(s.pagebreak){doc.addPage();head();y=80;continue}
  // keep a heading with the start of its content (no orphaned headings)
  let first=40;if(s.image&&s.image.url){const bw0=W-2*M,mh=s.maxH||260;first=Math.min(bw0*s.image.h/s.image.w,mh)+30}else if(s.table||s.kv)first=70;
  if(s.h){need(first+20);h2(clean(s.h))}
  if(s.kv){doc.autoTable({startY:y,margin:{left:M,right:M},body:s.kv.map(([a,b])=>[clean(a),clean(b)]),theme:'striped',styles:{fontSize:9,cellPadding:4},columnStyles:{0:{fontStyle:'bold',cellWidth:200,textColor:NV}},alternateRowStyles:{fillColor:[247,244,238]}});y=doc.lastAutoTable.finalY+18}
  if(s.table){const cs={};(s.right||[]).forEach(i=>cs[i]={halign:'right'});const t=s.table;
   doc.autoTable({startY:y,margin:{left:M,right:M},head:t.head&&t.head.map(r=>r.map(clean)),body:t.body.map(r=>r.map(clean)),foot:t.foot&&t.foot.map(r=>r.map(clean)),theme:'grid',
    headStyles:{fillColor:NV,textColor:255},footStyles:{fillColor:[244,240,230],textColor:[15,29,46],fontStyle:'bold'},styles:{fontSize:8.6,cellPadding:3.5,lineColor:[224,219,208]},columnStyles:cs});y=doc.lastAutoTable.finalY+18}
  if(s.lines){doc.setFont('courier','normal');doc.setFontSize(8.6);doc.setTextColor(25,32,44);s.lines.filter(Boolean).forEach(l=>{const ln=doc.splitTextToSize(clean(l),W-2*M);need(ln.length*11+4);doc.text(ln,M,y);y+=ln.length*11+4});y+=8}
  if(s.notes&&s.notes.length){doc.setFont('helvetica','normal');doc.setFontSize(9);doc.setTextColor(138,75,15);s.notes.forEach(w=>{const ln=doc.splitTextToSize('- '+clean(w),W-2*M);need(ln.length*12+2);doc.text(ln,M,y);y+=ln.length*12+2});y+=10}
  if(s.image&&s.image.url){const bw=W-2*M,maxH=s.maxH||260;let iw=bw,ih=bw*s.image.h/s.image.w;if(ih>maxH){ih=maxH;iw=maxH*s.image.w/s.image.h}need(ih+24);
   doc.addImage(s.image.url,'PNG',M+(bw-iw)/2,y,iw,ih,undefined,'FAST');y+=ih+8;if(s.caption){doc.setFont('helvetica','normal');doc.setFontSize(8);doc.setTextColor(86,98,117);const ln=doc.splitTextToSize(clean(s.caption),bw);doc.text(ln,M,y+4);y+=ln.length*10+8}y+=8}
 }
 const n=doc.getNumberOfPages();for(let p=1;p<=n;p++){doc.setPage(p);doc.setFont('helvetica','normal');doc.setFontSize(7.5);doc.setTextColor(120,128,140);
  doc.text(doc.splitTextToSize(clean(opts.footer||'Preliminary engineering calculation. Must be checked by a licensed professional engineer against governing codes and agency criteria.'),W-2*M-60),M,H-30);doc.text(`Page ${p} of ${n}`,W-M,H-30,{align:'right'})}
 const name=(clean(opts.filename||opts.title)+'.pdf').replace(/[^\p{L}\p{N} ._()-]/gu,'').replace(/\s+/g,' ').replace(/(\.pdf)+$/i,'.pdf');
 doc.save(name);toast('PDF report downloaded')}

/* ---------------- share link (state in URL hash) ---------------- */
const enc=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const dec=s=>{try{return JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/')))))}catch(e){return null}};

/* ---------------- app orchestrator ----------------
   AK.app({
     key:'stormwater.mannings-pipe',          localStorage key (versioned internally)
     defaults:{proj:'',by:'', ...inputs},     every input with its default
     calc:S=>R,                               pure function, returns results object (no DOM)
     forms:{'#inA':[defs], '#inB':[defs]},    form definitions per container (see AK.form)
     render:(S,R)=>{},                        fast DOM updates: big result, KPIs, warnings, figure
     heavy:(S,R)=>{},                         slower updates (charts, Part 1 proof steps); debounced
     scenarios:{cols:[['Label',(S,R)=>'text'],...]},   comparison table columns
     pdf:async(S,R)=>({...AK.pdf opts}),      build the report options (figure via AK.svgPNG)
     setup:(S,update)=>{},                    optional: build custom inputs (row tables etc.) bound to S; call update() after edits
     onSync:S=>{},                            optional: refresh those custom inputs after reset / scenario load
   S may hold arrays/objects (e.g. S.legs=[{b:..,d:..}]); defaults are deep-cloned.
   NOTE: render/heavy/pdf receive (S,R); do not reference the returned handle inside render (it is called before AK.app returns).
   })  -> {S, get R(), update(), sync()}
   Wires these ids when present: #proj #by #reset #pdf #share #toScen #toProof #scName #scSave #scList */
function app(o){const KEY='alaimo.'+o.key+'.v1',SKEY='alaimo.'+o.key+'.scen.v1';
 const load=x=>Object.assign(clone(o.defaults),x||{});
 let fromHash=null;const m=location.hash.match(/[#&]s=([^&]+)/);if(m){fromHash=dec(m[1]);history.replaceState(null,'',location.pathname+location.search)}
 const S=load(fromHash||store.get(KEY));let SC=store.get(SKEY)||[],R=null,hv=0;
 const forms=[];const onCh=()=>update();
 for(const sel in (o.forms||{})){const el=$(sel);if(el)forms.push(form(el,o.forms[sel],S,onCh))}
 const sync=()=>{forms.forEach(fm=>fm.sync());if(o.onSync)try{o.onSync(S)}catch(e){console.error(e)}const p=$('#proj'),b=$('#by');if(p&&document.activeElement!==p)p.value=S.proj||'';if(b&&document.activeElement!==b)b.value=S.by||''};
 function update(){try{R=o.calc(S)}catch(e){console.error(e);R=null}store.set(KEY,S);forms.forEach(fm=>fm.sync());
  if(R){try{o.render&&o.render(S,R)}catch(e){console.error(e)}}
  clearTimeout(hv);hv=setTimeout(()=>{if(R)try{o.heavy&&o.heavy(S,R)}catch(e){console.error(e)}},90)}
 if(o.setup)o.setup(S,update);
 const p=$('#proj'),b=$('#by');if(p)p.addEventListener('input',()=>{S.proj=p.value;store.set(KEY,S)});if(b)b.addEventListener('input',()=>{S.by=b.value;store.set(KEY,S)});
 const rs=$('#reset');if(rs)rs.addEventListener('click',()=>{const keep={proj:S.proj,by:S.by};Object.keys(S).forEach(k=>delete S[k]);Object.assign(S,clone(o.defaults),keep);sync();update();toast('Inputs reset to defaults')});
 const tp=$('#toProof');if(tp)tp.addEventListener('click',()=>$('#proof')?.scrollIntoView({behavior:'smooth'}));
 const ts=$('#toScen');if(ts)ts.addEventListener('click',()=>{$('#scen')?.scrollIntoView({behavior:'smooth'});setTimeout(()=>$('#scName')?.focus(),400)});
 const sh=$('#share');if(sh)sh.addEventListener('click',async()=>{const url=location.origin+location.pathname+'#s='+enc(S);
  try{await navigator.clipboard.writeText(url);toast('Link with these inputs copied')}catch(e){prompt('Copy this link:',url)}});
 const pb=$('#pdf');if(pb&&o.pdf)pb.addEventListener('click',async()=>{const t=pb.textContent;pb.disabled=true;pb.textContent='Building PDF...';
  try{const opts=await withLight(async()=>{if(R){o.render&&o.render(S,R)}return await o.pdf(S,R)});if(R)o.render&&o.render(S,R);opts.project=opts.project??S.proj;opts.by=opts.by??S.by;await pdf(opts)}
  catch(e){console.error(e);toast('PDF export failed: '+e.message)}finally{pb.disabled=false;pb.textContent=t}});
 // scenarios
 function renderSC(){const el=$('#scList');if(!el)return;if(!SC.length){el.innerHTML='<p class="empty">No saved scenarios yet.</p>';return}
  const cols=(o.scenarios&&o.scenarios.cols)||[];
  el.innerHTML=`<div class="scroll"><table class="tbl stack"><thead><tr><th>Scenario</th>${cols.map(c=>`<th class="r">${c[0]}</th>`).join('')}<th></th></tr></thead><tbody>${SC.map((sc,i)=>{let r=null;try{r=o.calc(load(sc.s))}catch(e){}
   return`<tr><td>${esc(sc.n)}</td>${cols.map(c=>{let v='-';try{v=r?c[1](load(sc.s),r):'-'}catch(e){}return`<td class="r">${v}</td>`}).join('')}<td class="r"><button class="btn alt mini" data-load="${i}">Load</button> <button class="btn alt mini" data-del="${i}" aria-label="Delete ${esc(sc.n)}">Delete</button></td></tr>`}).join('')}</tbody></table></div>`;
  $$('[data-load]',el).forEach(bt=>bt.addEventListener('click',()=>{const sc=SC[+bt.dataset.load];const keep={proj:S.proj,by:S.by};Object.keys(S).forEach(k=>delete S[k]);Object.assign(S,load(sc.s),keep);sync();update();toast('Loaded "'+sc.n+'"');window.scrollTo({top:0,behavior:'smooth'})}));
  $$('[data-del]',el).forEach(bt=>bt.addEventListener('click',()=>{SC.splice(+bt.dataset.del,1);store.set(SKEY,SC);renderSC()}))}
 const ss=$('#scSave');if(ss)ss.addEventListener('click',()=>{const nm=$('#scName');const n=(nm&&nm.value.trim())||('Scenario '+(SC.length+1));const s=clone(S);delete s.proj;delete s.by;SC.push({n,s});store.set(SKEY,SC);if(nm)nm.value='';renderSC();toast('Saved "'+n+'"')});
 const sn=$('#scName');if(sn)sn.addEventListener('keydown',e=>{if(e.key==='Enter')ss&&ss.click()});
 document.addEventListener('ak:theme',e=>{if(e.detail&&e.detail.silent){if(R)try{o.render&&o.render(S,R)}catch(x){}return}destroyCharts();if(R){try{o.render&&o.render(S,R)}catch(x){}try{o.heavy&&o.heavy(S,R)}catch(x){}}});
 sync();renderSC();update();
 const fin=()=>{if(window.Chart){Chart.defaults.font.family='"Libre Franklin",system-ui,sans-serif';Chart.defaults.font.size=12}renderTex();update()};
 if(document.readyState==='complete')fin();else window.addEventListener('load',fin);
 // keep stacked-table labels for small screens
 new MutationObserver(()=>{for(const c of $$('.stack td:not([data-l])')){let i=0,q=c;while(q=q.previousElementSibling)i+=q.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document.body,{childList:true,subtree:true});
 return{S,get R(){return R},update,sync,renderSC}}

window.AK={ASSETS,$,$$,esc,f,tf,sig,clamp,alpha,clone,store,today,toast,isDark,setTheme,pal,tex,renderTex,steps,kpis,warns,legend,form,chartBase,chart,chartPNG,destroyCharts,svg,svgPNG,withLight,pdf,app};
})();
