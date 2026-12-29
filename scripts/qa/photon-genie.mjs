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
