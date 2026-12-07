#!/usr/bin/env node
/* Smoke-test calculator pages in headless Chromium.
   Usage:  python3 -m http.server 8765 &      (from the repo root)
           node tools/check-pages.js                  # every ready calculator in the catalog
           node tools/check-pages.js calculators/stormwater/mannings-pipe.html --pdf
   Needs: npm i playwright (or a global Playwright install). Fails (exit 1) on any page error,
   KaTeX error, missing result, failed request, empty chart or horizontal overflow. */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),vm=require('vm');
const BASE=process.env.BASE||'http://localhost:8765/';const args=process.argv.slice(2),pdf=args.includes('--pdf');
let pages=args.filter(a=>!a.startsWith('--'));
if(!pages.length){const ctx={window:{}};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../assets/js/catalog.js'),'utf8'),ctx);
 pages=['index.html'];for(const d of ctx.window.CATALOG.disciplines){pages.push(`calculators/${d.id}/index.html`);for(const c of d.calcs)if(c.status==='ready')pages.push(`calculators/${d.id}/${c.slug}.html`)}}
(async()=>{const b=await chromium.launch();let bad=0;
 for(const pg of pages){const ctx=await b.newContext({viewport:{width:1360,height:900},acceptDownloads:true});const p=await ctx.newPage();const errs=[];
  p.on('pageerror',e=>errs.push('pageerror: '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
  p.on('response',r=>{if(r.status()>=400)errs.push('http '+r.status()+' '+r.url())});
  try{await p.goto(BASE+pg,{waitUntil:'networkidle',timeout:30000});await p.waitForTimeout(700);
   const i=await p.evaluate(()=>({kerr:document.querySelectorAll('.katex-error').length,isCalc:!!document.querySelector('#proof'),steps:document.querySelectorAll('#live .step').length,
    res:(document.querySelector('.qbox')||{}).innerText||'',charts:[...document.querySelectorAll('.cfig canvas')].filter(c=>!c.width).length,ovf:document.documentElement.scrollWidth>innerWidth+1}));
   if(i.kerr)errs.push(i.kerr+' KaTeX errors');if(i.ovf)errs.push('horizontal overflow');
   if(i.isCalc){if(!i.steps)errs.push('no Part 1 proof steps');if(!i.res||/(^|\s)-(\s|$)/.test(i.res.split('\n')[1]||''))errs.push('no headline result');if(i.charts)errs.push(i.charts+' empty charts')}
   if(pdf&&await p.$('#pdf')){const [d]=await Promise.all([p.waitForEvent('download',{timeout:20000}).catch(()=>null),p.click('#pdf')]);if(!d)errs.push('PDF export produced no download')}
  }catch(e){errs.push(String(e.message||e))}
  console.log((errs.length?'FAIL ':'ok   ')+pg+(errs.length?'\n     '+errs.join('\n     '):''));if(errs.length)bad++;await ctx.close()}
 await b.close();console.log(`\n${pages.length-bad}/${pages.length} pages passed`);process.exit(bad?1:0)})();
