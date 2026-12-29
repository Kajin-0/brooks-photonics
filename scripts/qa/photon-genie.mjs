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
  assert.match(await page.locator('section a.source').innerText(),/LTR390/)
  await fit()
  await button('Start over').click()
  const overlaps=[[{"picture":1,"night":1,"uv":1,"uvImage":1},"uvCamera"],[{"picture":1,"night":1,"leak":1,"methane":1},"gas"],[{"light":1,"wireless":1,"remote":1},"ir"],[{"presence":1,"light":1,"uv":1},"uv"],[{"light":1,"uv":0,"color":-1,"uvRetry":0},"Measuring light"],[{"picture":1,"night":1,"dark":1,"allow":1,"fast":1,"build":1},"speed"],[{"picture":1,"uv":1,"uvImage":0,"uvLamp":1,"uv254":1},"uvc"]]
  for(const [prefs,expected] of overlaps){
   for(let n=0;n<18&&await button('Yes').count();n++){
    const key=await page.evaluate(()=>Object.keys(prompts).find(k=>prompts[k]===document.querySelector('h1').textContent))
    assert(key)
    await button(({1:'Yes',0:'Don’t know'})[prefs[key]]||'No').click()
   }
   if(expected==='Measuring light'){
    assert.equal(await page.locator('section a.source').count(),0)
    assert.match(await page.locator('section').innerText(),/brightness meter/)
   }else{
    const name=await page.evaluate(k=>guides[k].name,expected)
    assert.equal(await page.locator('section a.source').first().innerText(),name)
   }
   await fit()
   await button('Start over').click()
  }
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
