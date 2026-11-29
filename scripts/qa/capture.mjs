import {chromium} from 'playwright';
import fs from 'node:fs/promises';
const [label, base, out] = process.argv.slice(2);
const routes=['/','/services/','/about/','/utilities/','/contact/','/posts/','/class/','/case-studies/wfc3-ir-ramp/','/posts/radiometry-source-radiance-to-detector-signal/','/posts/carrier-lifetime-bandwidth-rise-time/','/posts/photoconductor-noise-ratio/','/posts/how-to-read-photodetector-noise-spectrum/','/posts/lock-in-noise-enbw/','/utilities/test-measurement-sim/','/utilities/worksheet/','/utilities/lpe-reactor/'];
const widths=label==='production'?[375,1440]:[320,375,390,768,1024,1440,1920];
await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.BROWSER_PATH,args:['--no-sandbox','--enable-unsafe-swiftshader']});
const result={label,base,captured:new Date().toISOString(),browser:browser.version(),pages:[]};
for(const route of (process.env.AUDIT_ROUTES?JSON.parse(process.env.AUDIT_ROUTES):routes)){
 const record={route,viewports:[],errors:[]};
 for(const width of widths){
  const context=await browser.newContext({viewport:{width,height:900},deviceScaleFactor:1});
  if(base.startsWith('http://127.0.0.1:')) await context.route('https://brooks-photonics.com/**', route => { const u=new URL(route.request().url()); return route.fetch({url:base+u.pathname+u.search}).then(response=>route.fulfill({response})); });
  const page=await context.newPage();
  page.on('pageerror',e=>record.errors.push(e.message));
  const response=await page.goto(base+route,{waitUntil:'networkidle',timeout:45000}).catch(e=>{record.errors.push(e.message);return null;});
  await page.evaluate(()=>document.fonts.ready); await page.waitForTimeout(500);
  const data=await page.evaluate(()=>{
   const main=document.querySelector('main')||document.body;
   const copy=main.cloneNode(true); copy.querySelectorAll('script,style,noscript,label,input,textarea,select,.form-note').forEach(e=>e.remove());
   const walker=document.createTreeWalker(copy,NodeFilter.SHOW_TEXT); const textNodes=[]; while(walker.nextNode()) textNodes.push(walker.currentNode.textContent);
   const words=(textNodes.join(' ').match(/[\p{L}\p{N}]+(?:[’'./*−–-][\p{L}\p{N}]+)*/gu)||[]).length;
   const style=e=>{if(!e)return null;const c=getComputedStyle(e);return Object.fromEntries(['fontFamily','fontSize','fontWeight','lineHeight','color','backgroundColor','padding','margin','borderRadius','borderColor','animation','transition','maxWidth','gap'].map(k=>[k,c[k]]));};
   const tokens=Object.fromEntries(['--bg','--surface','--surface-soft','--ink','--ink-soft','--purple','--purple-dark','--purple-light','--line','--container','--radius','--radius-sm','--radius-lg'].map(k=>[k,getComputedStyle(document.documentElement).getPropertyValue(k)]));
   return {words,sections:main.querySelectorAll(':scope > section').length,headings:[...main.querySelectorAll('h1,h2,h3,h4')].map(e=>[e.tagName,e.innerText]),overflow:document.documentElement.scrollWidth>innerWidth,overflowElements:[...document.body.querySelectorAll('*')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&(r.right>innerWidth+1||r.left< -1)&&getComputedStyle(e).position!=='fixed';}).slice(0,15).map(e=>[e.tagName,e.id,e.className?.baseVal??e.className]),canonical:document.querySelector('link[rel=canonical]')?.href,nav:[...document.querySelectorAll('.desktop-nav a')].map(a=>[a.innerText,a.getAttribute('href')]),ctas:[...main.querySelectorAll('a.button,button')].map(a=>[a.innerText,a.getAttribute('href')]),styles:{tokens,body:style(document.body),h1:style(main.querySelector('h1')),h2:style(main.querySelector('h2')),hero:style(main.querySelector('.hero,.page-hero')),section:style(main.querySelector('.section')),card:style(main.querySelector('.feature-card,.service-card,.tool-card')),button:style(main.querySelector('.button')),footer:style(document.querySelector('footer'))},links:[...main.querySelectorAll('a[href]')].map(a=>a.getAttribute('href'))};
  });
  if(width===375||width===1440){
   await page.screenshot({path:out+'/'+(route==='/'?'home':route.replaceAll('/','_').replace(/^_|_$/g,''))+'-'+width+'.png',fullPage:true});
   await page.addScriptTag({path:new URL('./node_modules/axe-core/axe.min.js',import.meta.url).pathname});
   data.accessibility=await page.evaluate(async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}});return {violations:r.violations.map(v=>({id:v.id,impact:v.impact,description:v.description,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),incomplete:r.incomplete.map(v=>({id:v.id,nodes:v.nodes.length})),passes:r.passes.length};});
  }
  record.viewports.push({width,status:response?.status(),...data});
  await context.close();
 }
 result.pages.push(record);await fs.writeFile(out+'/audit.json',JSON.stringify(result,null,2));
 console.log(label,route,record.viewports[0]?.words,'words',record.viewports.filter(v=>v.overflow).map(v=>v.width),'overflow');
}
await browser.close();
