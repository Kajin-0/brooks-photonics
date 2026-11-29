import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import fs from 'node:fs/promises';
const [label,base,out]=process.argv.slice(2);
await fs.mkdir(out,{recursive:true});
const chrome=await chromeLauncher.launch({chromePath:process.env.BROWSER_PATH,chromeFlags:['--headless','--no-sandbox','--disable-dev-shm-usage']});
const summary={label,base,runs:[],conditions:'Lighthouse 13.0.1; Chromium 156 (see userAgent for exact build); mobile simulated throttling; 360x640 DPR 1; CPU slowdown 4; cold storage; sequential 3 runs per page; local HTTP; headless Linux. Laboratory evidence, not field data.'};
let completed=0;
try { const prior=JSON.parse(await fs.readFile(out+'/summary.json','utf8')); if(prior.label===label&&prior.base===base) summary.runs=prior.runs; } catch(error) { if(error.code!=='ENOENT') throw error; }
try{runs: for(const route of ['/','/services/','/about/','/utilities/','/contact/'])for(let run=1;run<=3;run++){
if(summary.runs.some(r=>r.route===route&&r.run===run)) continue;
if(completed>=Number(process.env.MAX_NEW_RUNS||100)) break runs;
const health=await fetch(base+route); if(!health.ok) throw new Error('Preview health check failed: '+health.status);
const result=await lighthouse(base+route,{port:chrome.port,output:'json',logLevel:'error',onlyCategories:['performance','accessibility','best-practices','seo'],formFactor:'mobile',screenEmulation:{mobile:true,width:360,height:640,deviceScaleFactor:1,disabled:false}});
const {lhr}=result; if(lhr.runtimeError) throw new Error('Invalid Lighthouse navigation: '+lhr.runtimeError.code+' '+lhr.runtimeError.message);await fs.writeFile(out+'/'+(route==='/'?'home':route.split('/')[1])+'-'+run+'.json',JSON.stringify(lhr));
completed++; summary.runs.push({route,run,fetchTime:lhr.fetchTime,userAgent:lhr.userAgent,settings:lhr.configSettings,scores:Object.fromEntries(Object.entries(lhr.categories).map(([k,v])=>[k,Math.round(v.score*100)])),metrics:Object.fromEntries(['first-contentful-paint','largest-contentful-paint','speed-index','total-blocking-time','cumulative-layout-shift'].map(k=>[k,lhr.audits[k].numericValue]))});
await fs.writeFile(out+'/summary.json',JSON.stringify(summary,null,2));console.log(label,route,run,summary.runs.at(-1).scores);
}}finally{await chrome.kill();}
