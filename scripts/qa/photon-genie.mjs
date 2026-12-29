import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const base=process.argv[2]
const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH,headless:true})
try {
 for(const width of [360,390,1440]){
  const page=await browser.newPage({viewport:{width,height:850}})
  page.setDefaultTimeout(8000)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(base+'/utilities/',{waitUntil:'domcontentloaded'})
  await page.getByText('Open Photon Genie',{exact:true}).click()
  const button=name=>page.getByRole('button',{name,exact:true})
  await button('Yes').waitFor()
  if(width===360){
   const result=await page.evaluate(function simulate(){
const scenarios=`Nest box video|camera|picture night dark allow outside
Night robotics feed|noir|picture night dark allow build ~detail
High speed conveyor|speed|picture fast build
Strobe inspection at night|speed|picture night fast allow build
Unlit fine print without lamp|none|picture night dark detail
Thermal inspection behind fixed window|none|picture heat glass
Thermal through openable window|phone|picture heat glass mountCheck phone
Map insulation loss handheld|hand|picture heat
Thermal ceiling grid|array|picture heat fixed build
Night animal silhouettes|phone hand array|picture night dark lightCheck phone
Daytime plant growth video|day|picture build
Night methane plume|gas|picture night methane
Unknown gas leak|none|picture leak ?methane
Suspected methane leak unconfirmed|none|picture leak ~methane
Glare inspection UV|uvCamera|picture uv uvImage
UV index weather station|uvi|light uv uvIndex
Log sunlight to microcontroller|uv|light uv build
Germicidal 254 nm meter|uvc|light uv uvLamp uv254
Germicidal 222 nm meter|none|light uv uvLamp
Unlabelled UV-C lamp|none|light uv uvLamp ?uv254
Index requested from unlabelled lamp|none|light uv ?uvLamp uvIndex
UV image or reading on lamp|uvc|picture uv ?uvImage uvLamp uv254
Ambiguous UV exposure clarified|uvi|light ?uv uvRetry uvIndex
Screen mistaken for camera|uv|picture uv build
Possible UV from motion trigger|uv|presence ~uv build
Unclear UV versus lux|none|light ?uv ?uvRetry
Unclear output near germicidal lamp|none|picture uv ?uvImage ?uvLamp
UV-C uncertain wavelength|none|light uv uvLamp ~uv254
Unconfirmed UV source|none|light uv ?uvLamp ?uvIndex
Uncertain imaging spectrum|none|picture ?uv ?ordinary
Fruit sorting|rgb|light color object build
Compare LED channels|spectrum|light color fine build
Read illuminance handheld|lux|light readout
Automatic dimmer|ambient|light build fixed
Remote command logger|ir|light remote build
Unknown light color resolved|rgb|light ?color colorCheck object build
Optical remote probable|ir|light ~remote
Light level possible UV ruled out|lux|light ?uv readout
Match fabric hues|rgb spectrum|light color object ~fine
Brightness with unknown display|ambient|light build ?readout
Fridge door alarm|open|presence door
Wired gate reed switch|contact|presence door build
Count narrow chute parts|beam|presence cross gap build
Count wide conveyor|range short|presence cross build
Robot near wall|short range|presence distance close continuous build
Tape replacement across room|bosch|presence distance far manual
Track forklift at 8 m|radar|presence distance far continuous build
Counting stacked cartons|range beam|presence cross gap sunlight build
Dark hallway movement|motion|presence
Porch floodlight|outdoor|presence outside
Still person desk|presence|presence still
Stationary DIY occupancy|stay radar|presence still build
Room by zone|presence|presence zone
Possible range clarified|range short|presence ?distance rangeCheck continuous build
Uncertain still user clarified|presence|presence ?still stillCheck
Office air logger|room|temperature air build
Workshop IR gun|thermo|temperature spot manual
Embedded spot sensor|spot|temperature spot build
Scan warm pipes|hand|temperature warmCheck
Map heat on phone|phone|temperature warmCheck phone
Window blocks thermometer|none|temperature spot glass
Air or pipe clarified|spot|temperature ?air surfaceCheck spot build
Room temperature unclear|none|temperature ?air ?surfaceCheck ?spot
Air temperature after clarification|room|temperature ?air build
Temperature map not required|none|temperature
CO2 logging|co2|airQuality co2 build
Classroom display|aranet air|airQuality co2 readout
Particle pollution|air|airQuality particles
Particles and CO2|air|airQuality particles co2
Unidentified gas|none|airQuality ?methane ?particles ?co2
Methane camera|gas|airQuality methane
Heading for robot|mag|magnet heading build
Magnetic latch|contact open hall|magnet door
Read NFC tag|nfc|wireless card
USB broadcast receiver|sdr|wireless radio
TV remote decoder|ir|wireless remote
Unknown radio protocol|none|wireless ?card ?remote ?radio
Capacitive panel|touch|touch
Possible NFC badge|nfc|wireless ~card
No known task|none|?picture ?presence ?temperature ?airQuality ?light ?wireless ?magnet ?touch`.split('\n')
const technical=`29|Measure modulated THz with pneumatic cell
30|Image THz transmission
31|Rectify millimeter waveguide power
34|Track speed with chirped radar
38|Receive directional wideband radio
39|Log slow geomagnetic variation
41|Atomic vapor magnetometry
42|Monitor atmospheric electric field
43|Measure capacitance change
49|Identify mid infrared mission instrument
53|Cryogenic microwave sky bolometry
54|Microwave background radiometry
56|Map polarized far IR emission
59|Resolve far IR lines via heterodyne
60|Sample air showers in water
61|Image atmospheric Cherenkov flashes
62|Count photons with cryogenic nanowire
65|Measure IR with lead sulfide
66|Measure inductance displacement
68|Scan X-ray baggage lines`.split('\n')
function stress(){
 let totals=[0,0],fails=[],ambiguous=0
 for(const line of scenarios){
  const [title,expected,traits]=line.split('|'),prefs={},a={}
  if(/[?~]/.test(traits))ambiguous++
  for(const word of traits.split(' '))prefs[word.replace(/^[?~]/,'')]=word.startsWith('?')?0:word.startsWith('~')?.5:1
  for(;;){
   const r=interview(a)
   if(!r.q){
    const id=r.opts[0]?.key||'none'
    if(!expected.split(' ').includes(id))fails.push([title,id,Object.keys(a).join(' ')])
    break
   }
   if(r.q in a||!prompts[r.q]||Object.keys(a).length>25)throw Error(title+' '+r.q)
   a[r.q]=prefs[r.q]??-1;totals[0]++
  }
 }
 for(const line of technical){
  const [id,title]=line.split('|'),s={history:[],checked:[],excluded:[],until:0}
  for(let n=0;n<=25;n++){
   const d=decide(s),r=reviewQuestion(s,d)
   if(!r&&d.guess||n===25){
    if(n===25||d.top.i!==Number(id))fails.push([title,d.top.i])
    break
   }
   const q=r?.index??d.best
   let a=+!qs[q].yes[id]
   if(n===2)a=a?4:3
   if(r)recordReview(s,r,a);else s.history.push([q,a])
   totals[1]++
  }
 }
 return {totals,fails,ambiguous}
}
return stress()
})
   console.log('100 browser simulations',result)
   assert.deepEqual(result.fails,[])
   assert(result.totals[0]<=593&&result.totals[1]<=178)
  }
  const fit=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  await fit()
  await button('Yes').click()
  assert.match(await page.locator('h1').innerText(),/ultraviolet/)
  await button('Yes').click()
  await button('Yes').click()
  assert.match(await page.locator('section a.source').innerText(),/Basler/)
  await fit()
  await button('Back').click()
  for(const answer of ['No','No','No'])await button(answer).click()
  const uvChoices=page.locator('section a.source')
  assert.equal(await uvChoices.count(),2)
  assert.match(await uvChoices.nth(0).innerText(),/LTR390/)
  assert.match(await uvChoices.nth(1).innerText(),/Solarmeter Model 6\.5/)
  await fit()
  await button('Keep going').click()
  assert.match(await page.locator('h1').innerText(),/UV Index/)
  await button('Yes').click()
  assert.match(await uvChoices.innerText(),/Solarmeter Model 6\.5/)
  await fit()
  await button('Start over').click()
  if(width===360){
   const score=await page.evaluate(()=>{
const tasks=`Record daylight work|day|picture build detail
Film fast machinery|speed|picture fast build
Watch after hours|camera|picture night dark allow outside
Make DIY IR video|noir|picture night dark allow build
Locate heat loss with phone|phone|picture heat phone
Inspect hot panels handheld|hand|picture heat
Log a heat map continuously|array|picture heat fixed build
Map reflected ultraviolet|uvCamera|picture uv uvImage
Read sunlight UV index|uvi|light uv uvIndex
Log UV intensity changes|uv|light uv build
Check a labelled 254 nm source|uvc|light uv uvLamp uv254
Compare light levels by hand|lux|light readout
Automate lighting by brightness|ambient|light build fixed
Sort items by color|rgb|light color object build
Compare lamp color bands|spectrum|light color fine build
Decode an optical remote|ir|light remote build
Log air temperature|room|temperature air build
Find hot surfaces by hand|thermo|temperature spot manual
Automate surface readings|spot|temperature spot build
Check whether door is open|open|presence door
Wire a cabinet switch|contact|presence door build
Count items through a slot|beam|presence cross gap build
Track nearby objects|short|presence distance continuous close build
Range across three meters|range|presence distance continuous build
Measure wall separation|bosch|presence distance far manual
Track objects beyond four meters|radar|presence distance continuous far build
Trigger lights on motion|motion|presence
Detect seated occupants|presence|presence still
Log stationary presence DIY|stay radar|presence still build
Monitor outdoor movement|outdoor|presence outside
Monitor CO2 on a display|aranet air|airQuality co2 readout
Wire a CO2 logger|co2|airQuality co2 build
Track dust levels|air|airQuality particles
Image escaping methane|gas|picture leak methane
Measure compass heading|mag|magnet heading build
Detect a magnetic marker|hall|magnet build
Read contactless tags|nfc|wireless card
Receive local broadcasts|sdr|wireless radio
Read a handheld remote|ir|wireless remote
Build a touch control|touch|touch build`.split('\n')
const sites='school museum greenhouse warehouse farm studio workshop factory garage observatory laboratory library theater aquarium airport hotel stadium marina bakery office depot mill hangar campus makerspace'.split(' ')
const roots='picture presence light temperature airQuality magnet wireless touch'.split(' ')
function simulate(advise,clean=false){
 let seed=9127
 function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const rows=[]
 for(const line of tasks)for(const site of sites){
  const [job,ids,list]=line.split('|'),yes=new Set(list.split(' '))
  if(yes.has("door"))yes.add("shut");if(yes.has("remote"))yes.add("command")
  const truth=k=>yes.has(k)?1:-1
  const prefs={surfaceCheck:-truth('air'),rangeCheck:truth('distance'),colorCheck:truth('color'),stillCheck:truth('still'),uvRetry:truth('uv'),warmCheck:truth('heat'),ordinary:truth('picture')}
  const i=sites.indexOf(site),a={},errors=[],unsure=[]
  const noise={}
  for(const k of [...roots,...'night heat dark uv uvImage uvLamp fast door distance glass spot air remote color methane allow still build'.split(' ')]){
   const n=random()
   noise[k]=n<.07?0:n<.26?.5:1
  }
  // Misread the first two questions, confuse a display with a photo,
  // miss the key signal or mistake a requirement for a preference.
  const flips=i%5===0?[0,1]:i%5===1?[1,3]:i%5===2?[2]:[]
  let r
  for(let j=0;j<25;j++){
   r=advise(a)
   if(!r.q)break
   const k=r.q
   if(k in a)throw Error(k)
   let v=prefs[k]??truth(k)
   if(!clean&&flips.includes(j)){v=-v;errors.push(k)}
   else if(!clean&&k in noise){v*=noise[k];if(Math.abs(v)<1)unsure.push(k)}
   a[k]=v
  }
  if(r.q)throw Error('loop')
  const id=r.opts[0]?.key
  rows.push({job,site,a,errors,unsure,id,ok:ids.split(' ').includes(id)})
 }
 return rows
}
function report(rows){
 const result={total:rows.length,correct:rows.filter(x=>x.ok).length,wrong:rows.filter(x=>x.id&&!x.ok).length,unresolved:rows.filter(x=>!x.id).length,questions:rows.reduce((n,x)=>n+Object.keys(x.a).length,0),multiple:rows.filter(x=>x.errors.length>=2).length}
 console.log(result)
 return result
}
    const core=simulate(advise),sample=simulate(interview);return {coreQuestions:report(core).questions,same:core.every((x,i)=>x.id===sample[i].id),checks:sample.filter(x=>"photons" in x.a).length,...report(sample),doubleCorrect:sample.filter(x=>x.ok&&x.errors.length===2).length}
   })
   console.log('Live 1000',JSON.stringify(score))
   assert(score.total===1000&&score.correct>=486&&score.doubleCorrect>=82&&score.same&&score.coreQuestions<=6982&&score.questions===score.coreQuestions+score.checks&&score.checks<=78&&score.wrong<=353&&score.unresolved<=161)
  }
  for(const answer of ['Yes','Yes','Yes'])await button(answer).click()
  await button('Review answers').click()
  await fit()
  for(const index of [0,1])await page.locator('#edits select').nth(index).selectOption({label:'No'})
  await button('Apply changes').click()
  assert.match(await page.locator('h1').innerText(),/movement/)
  await button('Back').click()
  assert.match(await page.locator('section a.source').innerText(),/Basler/)
  await button('Start over').click()
  const overlaps=[[{"picture":1,"night":1,"uv":1,"uvImage":1},"uvCamera"],[{"picture":1,"night":1,"leak":1,"methane":1},"gas"],[{"light":1,"wireless":1,"remote":1},"ir"],[{"presence":1,"light":1,"uv":1},"uv"],[{"light":1,"uv":0,"color":-1,"uvRetry":0},"Measuring light"],[{"picture":1,"night":1,"dark":1,"allow":1,"fast":1,"build":1},"speed"],[{"picture":1,"uv":1,"uvImage":0,"uvLamp":1,"uv254":1},"uvc"]]
  for(const prefs of [{light:1,uv:1,uvLamp:1,uv254:.5},{light:1,uv:1,uvLamp:0},{picture:1,leak:1,methane:.5},{airQuality:1,methane:0,particles:0,co2:0},{temperature:1,air:0,surfaceCheck:0,spot:0}])overlaps.push([prefs,'withhold'])
  for(const [prefs,expected] of overlaps){
   for(let n=0;n<18&&await button('Yes').count();n++){
    const key=await page.evaluate(()=>Object.keys(prompts).find(k=>prompts[k]===document.querySelector('h1').textContent))
    assert(key)
    await button(({1:'Yes',0:'Don’t know',0.5:'Probably'})[prefs[key]]||'No').click()
   }
   if(expected==='withhold'){
    assert.equal(await page.locator('section a.source').count(),0)
    assert.equal(await button('Yes').count(),0)
   }else if(expected==='Measuring light'){
    assert.equal(await page.locator('section a.source').count(),0)
    assert.match(await page.locator('section').innerText(),/brightness meter/)
   }else{
    const name=await page.evaluate(k=>guides[k].name,expected)
    assert.equal(await page.locator('section a.source').first().innerText(),name)
   }
   await fit()
   await button('Start over').click()
  }
  for(const answer of ['No','Yes','No','Yes','No'])await button(answer).click()
  await button('Try another approach').click()
  assert.match(await page.locator('h1').innerText(),/hour/)
  for(const answer of ['No','Yes','No','Yes','No','Yes'])await button(answer).click()
  assert.match(await page.locator('section a.source').first().innerText(),/TSOP38238/)
  await fit()
  await button('Start over').click()
  for(const answer of ['No','Yes','No','No','No','No','No','No'])await button(answer).click()
  assert.match(await page.locator('h1').innerText(),/image/)
  await button('Yes').click()
  assert.match(await page.locator('h1').innerText(),/hot or cold/)
  await button('Start over').click()
  for(const answer of ['Yes','Yes','No','No','Don’t know'])await button(answer).click()
  assert.match(await page.locator('h1').innerText(),/ultraviolet exposure/)
  assert.equal(await page.locator('section a.source').count(),0)
  await button('Back').click()
  assert.match(await page.locator('h1').innerText(),/handset/)
  await button('Don’t know').click()
  for(const answer of ['No','Yes','No','Yes','No','Yes'])await button(answer).click()
  assert.match(await page.locator('section a.source').first().innerText(),/TSOP38238/)
  await fit()
  await button('Start over').click()
  for(const answer of ['No','Back','Yes','No','Back','Yes','Yes'])await button(answer).click()
  assert.match(await page.locator('h1').innerText(),/pattern of UV/)
  assert.equal(await page.locator('section a.source').count(),0)
  await button('Yes').click()
  assert.match(await page.locator('section a.source').first().innerText(),/Basler/)
  await fit()
  await button('Start over').click()
  for(const answer of ['No','No','Yes','No','No','No'])await button(answer).click()
  assert.match(await page.locator('h1').innerText(),/single photons/i)
  const links=page.locator('section a.source')
  assert.equal(await links.count(),0)
  for(const answer of ['Yes','Yes'])await button(answer).click()
  assert.match(await links.first().innerText(),/SPCM-AQRH/)
  for(const answer of ['Back','No','Yes'])await button(answer).click()
  assert.match(await links.first().innerText(),/ID Qube/)
  await fit()
  await button('Start over').click()
  for(const answer of ['No','No','Yes','No','No','No','No','Yes'])await button(answer).click()
  assert.match(await links.first().innerText(),/VEML7700/)
  assert.match(await links.nth(1).innerText(),/LT300/)
  for(let i=0;i<5;i++){
   await button('Keep going').click()
   if(await button('Find by application').count())break
   await button('No').click()
  }
  await button('Find by application').waitFor()
  await button('Back').click()
  await links.first().waitFor()
  await button('Start over').click()
  for(let n=0;n<16&&await button('Yes').count();n++)await button('Yes').click()
  await page.locator('section a.source').first().waitFor()
  await fit()
  await button('Identify a detector').click()
  await button('No').click()
  await button('No').click()
  await button('Yes').click()
  assert.match(await page.locator('h1').innerText(),/invisible light/)
  await button('Back').click()
  await button('Sensor library').click()
  await page.locator('input').fill('MLX90640')
  await page.locator('.rows a').first().waitFor()
  await button('Close').click()
  await page.getByText('All utilities',{exact:true}).click()
  await page.getByText('Open Photon Genie',{exact:true}).waitFor()
  assert.deepEqual(errors,[])
  console.log(width,'passed')
  await page.close()
 }
} finally {await browser.close()}
