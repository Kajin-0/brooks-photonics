// Application guide. A route selects the relevant tasks before ranking.
// Each question describes a decision a person can make about their project.
const prompts={
 command:'Should pressing a button on an infrared handset trigger your circuit?',
 shut:'Would you like to know if something is still open after it stops moving?',
 picture:'Do you need an image or video of the scene?',
 night:'Does your sensor need to see at night?',
 heat:'Are you trying to see where things are hot or cold?',
 dark:'Could it be completely dark, with no light at all?',
 allow:'Can you light the scene, even with invisible infrared light?',
 detail:'Do you need to recognize small details, like markings or faces?',
 glass:'Will there be a closed window between the sensor and the target?',
 fast:'Will the subject move quickly, like a spinning wheel?',
 outside:'Will it be used outdoors?',
 build:'Are you comfortable wiring a sensor to a small computer and writing some code?',
 phone:'Would you like to use your phone as the display?',
 presence:'Are you checking for movement, an open door or the distance to something?',
 distance:'Do you need an actual distance reading?',
 door:'Is the goal to tell whether a door or window is open?',
 cross:'Do you only need to know when something crosses a particular line?',
 gap:'Can you mount two parts facing each other less than half a meter apart?',
 still:'Should it keep detecting a person who is sitting still?',
 zone:'Do you need to tell which part of a room someone is in?',
 far:'Will you measure farther than 4 meters (13 feet)?',
 close:'Will the target always be within about 1 meter (3 feet)?',
 continuous:'Do you need readings automatically as the object moves?',
 temperature:'Do you want to measure temperature?',
 air:'Is it the temperature of the air around you?',
 spot:'Is a single surface temperature enough?',
 light:'Are you measuring light, including ultraviolet (UV), brightness, color or individual photons?',
 uv:'Do you need to detect ultraviolet (UV) light itself?',
 uvImage:'Do you need a UV image showing where the light falls?',
 uvLamp:'Are you measuring a UV-C source, such as a germicidal lamp?',
 uv254:'Is the lamp rated at 254 nm?',
 uvIndex:'Do you want the UV Index, like the number in a weather forecast?',
 uvRetry:'Are you checking UV exposure from sunlight or a lamp?',
 ordinary:'Do you need to see an image of the scene, even if it uses invisible light?',
 color:'Do you need to tell colors apart?',
 object:'Are you checking the color of an object rather than a light source?',
 airQuality:'Do you want to check air quality or detect a gas?',
 methane:'Are you trying to see escaping methane from a distance?',
 co2:'Is carbon dioxide in a room your main concern?',
 particles:'Do you also want to track particles like dust or smoke?',
 magnet:'Are you sensing a magnet or finding compass direction?',
 heading:'Do you want a compass direction?',
 wireless:'Are you trying to pick up a wireless signal?',
 card:'Do you need to read a card or tag held up close?',
 remote:'Is it a signal from a TV-style remote control?',
 radio:'Do you want to listen to radio signals with a computer?',
 touch:'Are you making a button that responds to a finger touching it?',
}
const guides={}
function product(key,name,url,build,why,limit){
 guides[key]={key,name,url:typeof url==='number'?'https://www.adafruit.com/product/'+url:url,build,why,limit}
}
const pi='https://www.raspberrypi.com/products/camera-module-3/'
product('camera','Reolink Argus 3 Pro','https://reolink.com/us/product/argus-3-pro/',false,'A battery camera with built-in night vision. Turn on its spotlights for color.','In darkness without the spotlights, the picture is black and white.')
product('noir','Raspberry Pi Camera Module 3 NoIR',pi,true,'Captures detail at night using invisible infrared light.','Needs a Raspberry Pi and a separate infrared light in darkness. Daytime colors can shift.')
product('day','Raspberry Pi Camera Module 3',pi,true,'Captures ordinary color photos or video in a compact build.','Needs a Raspberry Pi and visible light. Its filter blocks infrared illumination.')
product('speed','Raspberry Pi Global Shutter Camera','https://www.raspberrypi.com/documentation/accessories/global-shutter-camera.html',true,'Captures the frame at once so fast objects keep their shape.','Requires a compatible lens, a Raspberry Pi and enough light for short exposures.')
product('phone','FLIR ONE Pro','https://www.flir.com/products/flir-one-pro/',false,'Shows warm outlines and hot spots on a phone in complete darkness.','Check phone compatibility. The 160 × 120 heat image cannot show fine visual details.')
product('hand','FLIR TG165-X','https://support.flir.com/dsdownload/assets/87501-0101-en-us.html',false,'A handheld 80 × 60 heat map helps locate hot spots without a phone.','Best for inspecting surfaces up close. Distant objects occupy very few pixels.')
product('array','Adafruit MLX90640',4407,true,'Gives a 32 × 24 grid of temperatures that you can monitor continuously.','Enough for broad warm shapes, too coarse for faces or small details.')
product('thermo','Fluke 62 MAX','https://www.fluke.com/en-us/product/temperature-measurement/ir-thermometers/fluke-62-max',false,'Point it at a surface to read one temperature without touching it.','The measured spot grows with distance. Shiny surfaces can give misleading readings.')
product('spot','Melexis MLX90614',1748,true,'Lets a project log the temperature of one surface without contact.','The object must fill the view. Reflections from shiny surfaces affect the reading.')
product('room','Adafruit BME280',2652,true,'Measures air temperature, humidity and pressure in one small board.','Keep it away from hot electronics and direct sun to measure the surrounding air.')
product('air','Airthings View Plus','https://www.airthings.com/en/view-plus',false,'Tracks room temperature, CO₂, fine particles and other indoor air trends.','More equipment than a simple thermometer. This is an indoor monitor.')
product('aranet','Aranet4 HOME','https://aranet.com/attachment/47/Aranet4_User_Manual_WEB.pdf#page=2',false,'Displays indoor CO₂, temperature and humidity without a custom build.','Does not measure smoke particles or identify gas leaks.')
product('co2','Adafruit SCD-41',5190,true,'Adds direct CO₂ measurements to a room monitor you build.','Needs a controller, ventilation around the board and appropriate calibration.')
product('voc','Adafruit SGP40',4829,true,'Tracks changes in airborne chemicals such as fumes from cleaning products.','Gives a relative index. It cannot tell you which chemical is present.')
product('gas','FLIR G-Series','https://www.flir.com/products/flir-g-series/?model=10401-0101',false,'Specialized cameras can reveal escaping methane under suitable conditions.','Professional equipment. Gas type, background and viewing conditions matter. A general thermal camera cannot substitute.')
product('motion','Aqara Motion Sensor P1','https://us.aqara.com/products/motion-sensor-p1',false,'Triggers a smart-home action when a warm body moves through its view.','Needs a compatible hub. Someone sitting still may stop triggering it.')
product('presence','Aqara Presence Sensor FP2','https://www.aqara.com/us/product/presence-sensor-fp2',false,'Uses radar to follow room occupancy and zones without recording images.','Needs power and room setup. Moving objects can cause unwanted detections.')
product('pir','Adafruit PIR motion sensor',189,true,'A simple signal tells your project when a person or animal moves past.','Does not measure distance or reliably detect someone sitting still.')
product('stay','Adafruit STHS34PF80',6426,true,'Detects body heat and motion without a camera, even when someone pauses.','Room temperature, mounting and the size of the warm target affect detection.')
product('radar','TI IWRL6432BOOST','https://www.ti.com/tool/IWRL6432BOOST',true,'A radar development board for measuring presence, movement and range in darkness.','Requires radar software and tuning. This development kit takes work to set up.')
product('open','Aqara Door and Window Sensor','https://www.aqara.com/en/product/door-and-window-sensor',false,'Reports opening and closing as a magnet moves away from the frame.','Requires a compatible hub and space to align both pieces.')
product('contact','Adafruit magnetic contact switch',375,true,'Gives a controller a simple open or closed signal without needing light.','Align the magnet and wired switch closely when the door is shut.')
product('beam','Adafruit 5 mm break beam',2168,true,'Detects an object blocking a narrow invisible beam. Useful for counting passes.','Mount both ends facing each other up to 50 cm apart. Direct sunlight can interfere.')
product('short','Adafruit VL53L4CD',5396,true,'Measures very small gaps and nearby objects from one side.','Its quoted range ends around 1.3 m. Check performance on your target.')
product('range','Adafruit VL53L1X',3967,true,'Measures changing distance from one side or signals when an object comes close.','Up to 4 m in favorable conditions. Bright sun and dark targets shorten the range.')
product('bosch','Bosch GLM 20','https://www.bosch-professional.com/ge/en/products/glm-20-0601072E00',false,'A handheld meter for checking room dimensions and distances up to 20 m.','Designed for aimed measurements. It does not send readings to a controller.')
product('lux','Extech LT300','https://www.flir.com/globalassets/imported-assets/document/extech-catalog-41.pdf#page=101',false,'Read brightness directly in lux to compare lighting across a space.','Measures light falling on its probe. It cannot identify colors.')
product('ambient','Adafruit VEML7700',4162,true,'Logs brightness in lux or helps automate a lamp as daylight changes.','Needs a controller. A tinted cover changes the reading.')
product('rgb','Adafruit TCS34725',1334,true,'Its built-in white light helps compare the colors of nearby objects.','Keep distance and lighting consistent. Glossy surfaces can reflect the lamp.')
product('spectrum','Adafruit AS7341',4698,true,'Separates light into several color bands for comparing lamps or materials.','Needs controlled lighting and a controller. It does not provide a continuous spectrum.')
product('uvCamera','Basler ace 2 X a2A2840-48umUV','https://www.baslerweb.com/en/shop/a2a2840-48umuv/',false,'Captures a UV image with a Sony IMX487 sensor over USB 3.0.','Needs UV-transmitting optics and suitable filters. Check the response at your wavelength.')
product('uvc','Solarmeter Model 8.0-RP','https://www.solarmeter.com/wp-content/uploads/solarmeter-8.0-rp-01252023.pdf#page=2',false,'Measures UV-C irradiance near 254 nm with a remote probe.','Its response spans 246–262 nm. Check the lamp spectrum before choosing this meter.')
product('uvi','Solarmeter Model 6.5','https://www.solarmeter.com/wp-content/uploads/Solarmeter-Model-6.5-UV-Index-01252023.pdf#page=2',false,'Displays the UV index directly for quick comparisons.','Use a different meter if you need power at a specific wavelength.')
product('uv','Adafruit LTR390',4831,true,'Logs changes in ultraviolet and ambient light over time.','Needs code and calibration for quantitative UV readings.')
product('mag','Adafruit LIS3MDL',4479,true,'Measures magnetic fields along three axes for compass projects.','Nearby steel and motors distort readings. Calibrate after installation.')
product('hall','Adafruit US5881LUA',158,true,'Switches when the right pole of a magnet passes nearby.','Check magnet orientation and spacing. It gives no compass direction.')
product('nfc','Adafruit PN532',364,true,'Reads compatible contactless tags held close to the board.','Check tag compatibility. This is a short-range reader.')
product('ir','Vishay TSOP38238',157,true,'Receives commands from common infrared remotes.','Needs a compatible 38 kHz signal and code to decode the command.')
product('sdr','RTL-SDR Blog V4','https://www.rtl-sdr.com/V4/',false,'Turns a computer into a receiver for exploring radio signals.','You need a suitable antenna, drivers and receiver software.')
product('touch','Adafruit AT42QT1010',1374,true,'Acts like a button without moving parts.','Needs a power supply and a connection to the device it controls.')
Object.assign(prompts,{
 leak:'Are you trying to find a leak that’s invisible to the eye?',
 manual:'Will you be there to take readings by hand?',
 fixed:'Should it stay in one place and run unattended?',
 tag:'Does the object carry a small magnet?',
 readout:'Do you want to see a number directly on the device?',
 sunlight:'Could bright sunlight shine directly on the sensor?',
 fine:'Do you need to tell apart very similar shades?',
})
// Imaging and wavelength are independent. A person may also mean a
// screen showing one reading when they say they need a picture.
function ultraviolet(a){
 if(a.picture>=0){
  if(!('uvImage' in a))return {q:'uvImage',hint:'Choose No if a single reading or a graph over time is enough.'}
  if(a.uvImage>0)return recommend('UV imaging',a)
  if(a.uvImage===0&&!('uvLamp' in a))return {q:'uvLamp'}
  // Separate a map from a scalar reading when "UV image" was unclear.
  if(a.uvImage===0&&a.uvLamp===-1){
   if(!('ordinary' in a))return {q:'ordinary',review:true,hint:'Think about the output. Would a single number miss where the UV falls?'}
   if(a.ordinary<0)return ultraviolet({...a,uvImage:-1})
  }
  if(a.uvImage===0&&a.uvLamp===-1)return {task:'UV measurement',opts:[guides.uvCamera,guides.uv,guides.uvi],cautious:true,note:'Only the camera makes an image. The other devices give individual readings. Check the source wavelength first.'}
 }
 if(!('uvLamp' in a))return {q:'uvLamp',hint:'I’m looking for a UV reading. If you meant a different measurement, review your answers.'}
 if(a.uvLamp===0||a.uvLamp===-.5)return {task:'UV source',opts:[],note:'Check the source label for UV-C or a wavelength in nm. A UV Index meter cannot establish the output of an unidentified lamp.'}
 if(a.uvLamp>0){
  if(!('uv254' in a))return {q:'uv254',hint:'Check the wavelength on the lamp or its data sheet.'}
  if(a.uv254!==1)return {task:'UV-C measurement',opts:[],note:'Match the meter to the wavelength listed for your source. I can’t confirm a suitable UV-C meter for this lamp.'}
  return recommend('UV-C measurement',a)
 }
 // Check a common invisible-light alternative only after ruling out
 // UV imaging and UV-C. Keep both scalar UV options on the shortlist.
 if(a.picture>0&&a.uvImage<0&&a.uv===1&&!('uvIndex' in a)){
  if(!('command' in a))return {q:'command',review:true,hint:'A handheld remote typically uses infrared, a different signal from UV.'}
  if(a.command>0)return recommend('Wireless signals',{...a,remote:1})
  return {...recommend('UV light',a),extra:true,cautious:true,note:'For a single reading, choose UV intensity or the weather-style UV Index. Neither produces an image. Choose Keep going to narrow the options.'}
 }
 if(!('uvIndex' in a))return {q:'uvIndex'}
 if(a.uvIndex>0)return recommend('UV Index',a)
 if(a.picture>0&&a.uvImage<0){
  const result=recommend('UV light',a)
  return {...result,cautious:true,note:'You asked for a picture but ruled out UV imaging. This sensor gives readings only. If you need a picture, review the first two answers.'}
 }
 return {task:'UV light',required:['build'],extra:['readout']}
}
// Relative application probabilities. Each row links a candidate to its
// primary question and optional supporting or opposing clues. A definite
// answer has full weight in the original score, tentative answers half.
const applications=[
 ['picture',1.6,{heat:3,night:1}],
 ['light',1.25,{color:4,remote:-3}],
 ['presence',1.3,{distance:4,door:2,cross:3}],
 ['temperature',1.2,{air:3,spot:2}],
 ['airQuality',1.1,{co2:3,particles:2}],
 ['magnet',1,{heading:4}],
 ['wireless',1.19,{remote:6,radio:4,card:4}],
 ['touch',.9,{}],
 ['uv',.6,{picture:.3,light:1}],
 ['methane',.45,{picture:.6,airQuality:1,leak:3}]
]
// Marginalize over attentive and confused users. Each response may
// disagree with the intended task, even when it was given firmly.
// These priors are design assumptions, not measured population rates.
const errorModes=[[.82,.045],[.18,.31]]
function evidence(a,traits){
 return errorModes.reduce((total,[prior,error])=>{
  let likelihood=prior
  for(const [key,expected] of Object.entries(traits)){
   const answer=a[key]
   if(!answer)continue
   const reliability=(1-2*error)*Math.abs(answer)
   likelihood*=(1+reliability*Math.sign(answer)*expected)/2
  }
  return total+likelihood
 },0)
}
// Each task predicts noisy answers to the common intent questions.
// Pool the original score (90%) with error-adjusted odds (10%).
function posterior(a){
 const rows=applications.map(([key,prior,traits])=>{
  // Log likelihood ratios relative to a negative answer, marginalized
  // over an unknown error rate. Work in odds so unused traits cancel.
  const features={...traits,[key]:key==='uv'||key==='methane'?10:4}
  let mass=0
  for(const [priorMode,error] of errorModes){
   let log=0
   for(const [q,w] of Object.entries(features)){
    if(!a[q])continue
    const p=error+(1-2*error)/(1+Math.exp(-w))
    log+=a[q]*Math.log(p/(1-p))
   }
   mass+=priorMode*Math.exp(log)
  }
  return {key,mass:prior*Math.pow(mass,.1)*Math.exp(.9*Object.entries(features).reduce((sum,[q,w])=>sum+w*(a[q]||0),0))}
 })
 const total=rows.reduce((n,r)=>n+r.mass,0)
 return rows.map(r=>({key:r.key,p:r.mass/total})).sort((x,y)=>y.p-x.p)
}
// Compare a misread goal against equally likely subtypes of the goal.
// Use equal prior odds for this local consistency check.
function mismatch(a,goal,choices){
 const absent=Object.fromEntries([goal,...choices].map(k=>[k,-1]))
 const other=evidence(a,absent)
 const matched=choices.reduce((v,k)=>v+evidence(a,{...absent,[goal]:1,[k]:1}),0)/choices.length
 return other/(other+matched)
}
function selectApplication(a){
 const ranked=posterior(a)
 const available=ranked.filter(r=>!['uv','methane'].includes(r.key))
 const leader=ranked.find(r=>a[r.key]>0||r.key==='wireless'&&a.remote>0)
 const next=available.find(r=>!(r.key in a))
 if(!leader)return {q:next?.key}
 return {key:leader.key}
}
function route(a){
 const yes=k=>a[k]>0, no=k=>a[k]<0
 const ask=(...keys)=>keys.find(k=>k&&!(k in a))
 let task,required,extra=[]
 const choose=(name,requiredKeys,extraKeys=[])=>{task=name;required=requiredKeys;extra=extraKeys}
 let q=ask('picture')
 if(q)return {q}
 // A tentative identification cannot establish instrument compatibility.
 if(a.methane===.5)return {task:'Leak detection',opts:[],note:'Confirm the gas first. A camera selected for methane may miss other gases.'}
 // Use the output the user recognizes when a broad term is unfamiliar.
 if(a.picture>0&&a.heat===0&&a.uv<0){
  if(!('warmCheck' in a))return {q:'warmCheck',review:true}
  if(a.warmCheck!==0)a.heat=a.warmCheck
 }
 if(a.picture>0&&a.uv===0&&a.ordinary>0){
  if(!('uvRetry' in a))return {q:'uvRetry',review:true}
  if(a.uvRetry!==0)a.uv=a.uvRetry
 }
 if(a.light>0&&a.remote===0&&a.color<0&&a.uv<=0){
  if(!('command' in a))return {q:'command',review:true}
  if(a.command>0)return recommend('Wireless signals',{...a,remote:1})
 }
 if(a.presence>0&&a.door===0&&a.cross<0){
  if(!('shut' in a))return {q:'shut',review:true}
  if(a.shut>0)a.door=1
 }
 // A short, non-tracking measurement may be an open/closed indication.
 if(a.distance>0&&a.far<0&&a.continuous<0){
  if(!('shut' in a))return {q:'shut',review:true}
  if(a.shut>0){a.distance=-1;a.door=1}
  if(a.shut<0&&a.presence===1){
   if(!('cross' in a))return {q:'cross',review:true}
   if(a.cross>0){a.distance=-1;a.door=-1}
  }
 }
 if(a.presence===.5&&a.distance<0&&'cross' in a){
  if(!('rangeCheck' in a))return {q:'rangeCheck',review:true}
  if(a.rangeCheck>0)a.distance=a.rangeCheck
 }
 const pick=selectApplication(a)
 if(pick.q)return pick
 if(pick.key==='uv'){
  const result=ultraviolet(a)
  if(yes('presence')&&!result.q&&result.opts)result.note='These measure UV. Use a separate sensor to detect motion.'
  return result
 }
 if(pick.key==='methane')return recommend('Gas imaging',a)
 if(pick.key==='picture'){
  if(!('uv' in a)&&!yes('heat'))return {q:'uv',hint:'Choose Yes to detect UV itself. An ordinary camera can photograph a visible glow under a black light.'}
  if(!no('night')&&'night' in a&&!yes('heat')){
   q=ask('uv','methane')
   if(q)return {q}
  }
  q=ask('heat',!yes('heat')&&'night',no('night')&&no('heat')&&'leak',yes('leak')&&'methane')
  if(q)return {q}
  if(yes('leak')&&!yes('methane'))return {task:'Leak detection',note:'The material matters. A camera for methane may miss other gases. Identify the substance before choosing a detector.',opts:[]}
  if(yes('methane'))choose('Gas imaging',[])
  else if(yes('heat'))choose('Heat maps',['glass',!yes('glass')&&'build',!yes('glass')&&'phone'],['fixed','detail'])
  else if(a.uv===0&&!('ordinary' in a))return {q:'ordinary',hint:'I’ll check the type of light separately.'}
  else if(a.uv===0&&!yes('ordinary'))return {task:'Imaging',opts:[],note:'I need to know what light reaches the camera. Choose Back to revisit UV, or try the technical questions.'}
  else choose('Cameras',[!no('night')&&'dark',!no('night')&&!no('dark')&&'allow',!no('night')&&(!no('heat')||yes('dark')&&!yes('allow'))&&'glass','detail','build'],['fast','outside'])
 }else{
  const key=pick.key
  if(key){
   if(key==='presence'){
    q=ask('distance',!yes('distance')&&'door',!yes('distance')&&!yes('door')&&'cross')
    if(q)return {q}
    if(yes('distance'))choose('Distance',['far',!yes('far')&&'close','continuous','build'],['sunlight',!yes('continuous')&&'manual'])
    else if(yes('door')){
     if(a.picture===0&&!('shut' in a)){
      if(!('warmCheck' in a))return {q:'warmCheck',review:true,hint:'Checking for heat loss around a door needs a different sensor from checking whether it is open.'}
      if(yes('warmCheck')){a.heat=a.warmCheck;a.picture=1;a.presence=-1;return route(a)}
     }
     choose('Door state',['build'],['tag'])
    }
    else if(yes('cross'))choose('Counting passes',['gap','build'],['sunlight','close'])
    else if(!('uv' in a))return {q:'uv',hint:'Does the moving object also need a UV reading?'}
    else if([a.distance,a.door,a.uv].some(v=>Math.abs(v)<1)&&!('ordinary' in a))return {q:'ordinary',review:true,hint:'Do you need to see the scene, or just detect activity?'}
    else if(yes('ordinary')){a.picture=1;a.presence=-1;return route(a)}
    else if(a.distance<0&&!('rangeCheck' in a))return {q:'rangeCheck',review:true,hint:'You mentioned movement but haven’t identified the kind of alert. Let’s check if you need a measurement.'}
    else if(yes('rangeCheck')){a.distance=a.rangeCheck;return route(a)}
    else choose('Motion and presence',['still','outside','build'],yes('outside')?[]:['zone'])
   }else if(key==='temperature'){
    if(ask('air'))return {q:'air'}
    if(yes('air'))choose('Room temperature',['build'],['readout','particles'])
    else choose('Surface temperature',['spot','glass',!yes('glass')&&'build'],yes('spot')?['manual']:['phone'])
   }else if(key==='light'){
    q=ask('uv','color',!yes('color')&&'remote')
    if(q)return {q}
    if(a.uv===0&&!yes('color')){
     if(!('uvRetry' in a))return {q:'uvRetry',review:true,hint:'A visible brightness reading cannot measure UV exposure.'}
     if(a.uvRetry!==0)return route({...a,uv:a.uvRetry})
    }
    if(yes('color'))choose('Color',['object','build'],['fine'])
    else if(a.uv===0&&!yes('color'))choose('Measuring light',['build'])
    else choose('Brightness',['build'],['readout','fixed'])
   }else if(key==='airQuality'){
    if(ask('methane'))return {q:'methane'}
    if(yes('methane'))choose('Gas imaging',[])
    else if(a.methane===0){
     q=ask('particles','co2')
     if(q)return {q}
     if(!yes('particles')&&!yes('co2'))return {task:'Air quality',opts:[],note:'Identify the gas or pollutant first. A general air monitor cannot confirm an unknown gas.'}
     choose('Indoor air',['build'],['readout'])
    }
    else choose('Indoor air',['co2','particles','build'],['readout'])
   }else if(key==='magnet')choose('Magnetic sensing',['heading','build'],yes('heading')?[]:['door'])
   else if(key==='wireless'){
    if(yes('remote'))return recommend('Wireless signals',a)
    if(ask('card',!yes('card')&&'remote',!yes('card')&&!yes('remote')&&'radio'))return {q:ask('card',!yes('card')&&'remote',!yes('card')&&!yes('remote')&&'radio')}
    if(yes('card')||yes('remote')||yes('radio'))choose('Wireless signals',['build'])
   }else choose('Touch sensing',['build'])
  }
 }
 if(!task)return {miss:true}
 return {task,required:required.filter(Boolean),extra:extra.filter(Boolean)}
}
function recommend(task,a){
 const yes=k=>a[k]>0, no=k=>a[k]<0
 let note='',opts=[]
 const offer=(id,score,when='')=>opts.push({...guides[id],score,when})
 const v=k=>a[k]||0
 switch(task){
  case 'Cameras':{
   const unlit=yes('dark')&&no('allow')
   if(!unlit&&yes('fast')&&!no('night')){
    offer('speed',10,'Check available light and exposure time for the moving subject.')
    note='Fast motion needs short exposures. Confirm adequate lighting at night.'
    break
   }
   if(!unlit){
    offer('camera',5+v('night')+v('outside'),yes('glass')?'Place the camera outside the window.':'')
    if(!no('night'))offer('noir',3+3*v('night')-v('outside'),yes('outside')?'Add a weatherproof housing.':'')
    if(no('night')){offer('day',6+v('detail'));offer('speed',3+7*v('fast'))}
   }
   if(!no('night')&&!yes('glass')&&(unlit||(!yes('detail')&&!no('heat')))){
    offer('phone',3+2*v('dark')-v('detail'),'For warm outlines only.')
    offer('array',2+2*v('dark')-v('detail'),'For warm outlines only.')
   }
   if(unlit)note=yes('detail')?'Fine markings need reflected light. These alternatives show only heat patterns.':'With no light, these options show heat patterns. They need a temperature difference.'
   if(!no('night')&&!yes('dark')&&no('allow'))note='These cameras need enough existing light. Disable built-in lighting if it is not permitted.'
   if(!unlit&&yes('dark')&&a.allow===0)note='For fine detail in complete darkness, plan for an infrared light. A heat image alone won’t show markings.'
   if(!no('night')&&!('glass' in a))note+=' If filming through glass, keep the infrared light outside to avoid glare.'
   if(yes('glass'))note=unlit?'Ordinary glass blocks thermal imaging. Move the sensor outside or add light outside the window.':'Keep infrared lights outside the window to avoid glare. Thermal cameras see the glass surface.'
   break
  }
  case 'Heat maps':
  case 'Surface temperature':
   if(yes('glass')){note='These sensors would measure the window itself. Move the sensor to the same side of the glass as the target.';break}
   if(task==='Surface temperature'&&!no('spot')){
    offer('thermo',6+v('manual'));offer('spot',6-v('manual'))
    offer('hand',2,'If a temperature map would help.')
   }else{
    offer('hand',5-3*v('phone')-v('fixed'))
    if(a.phone!==-1)offer('phone',5+3*v('phone')+v('detail')-v('fixed'))
    offer('array',4+6*v('fixed')-v('detail'))
   }
   break
  case 'Room temperature':offer('room',5);offer('aranet',4+v('readout'));offer('air',3+3*v('particles'));break
  case 'Door state':offer('open',6);offer('contact',5);if(yes('tag'))offer('hall',4);break
  case 'Counting passes':
   if(!no('gap'))offer('beam',6+v('gap')-3*v('sunlight'))
   offer('range',4-v('close'));if(!no('close'))offer('short',3+3*v('close'))
   note='These detect crossings. To count reliably, allow for objects that stop or pass together.'
   break
  case 'Motion and presence':
   if(yes('outside')){
    offer('radar',4,'Needs weather protection and field testing.')
    if(!yes('still'))offer('outdoor',6)
    note='Outdoor conditions change detection range. Check the enclosure and coverage before installation.'
   }else{
    offer('presence',5+3*v('still')+3*v('zone'));offer('stay',4+2*v('still')-v('zone'))
    if(!yes('still')&&!yes('zone')){offer('motion',6);offer('pir',5)}
    if(!no('build'))offer('radar',2+2*v('zone'))
   }break
  case 'Distance':
   if(!yes('continuous'))offer('bosch',5+v('manual'),yes('close')?'Minimum distance is 15 cm.':'')
   if(!yes('far')){
    offer('range',5+v('continuous')-v('close')-v('sunlight'))
    if(!no('close'))offer('short',4+3*v('close')+v('continuous')-v('sunlight'))
   }
   if(!yes('close'))offer('radar',1+2*v('continuous')+2*v('sunlight'),'Confirm range with the intended target.')
   if(yes('far'))note='Check your maximum distance. A room measurement and continuous tracking need different equipment.'
   break
  case 'Measuring light':
   if(a.uv===0&&!yes('color'))return {task,opts:[],note:'A brightness meter cannot tell you the UV level. Check whether you need visible light or UV before choosing.'}
   note='The choice depends on whether you want brightness, color or ultraviolet light.'
   offer(yes('build')?'ambient':'lux',5);offer('spectrum',4);offer(yes('build')?'uv':'uvi',3);break
  case 'Brightness':offer('lux',5+2*v('readout'));offer('ambient',5+2*v('fixed'));break
  case 'Color':offer('rgb',5+2*v('object')-v('fine'));offer('spectrum',5-v('object')+2*v('fine'));break
  case 'UV imaging':offer('uvCamera',5);break
  case 'UV-C measurement':offer('uvc',5);break
  case 'UV Index':offer('uvi',5);break
  case 'UV light':
   if(yes('presence'))note='This measures UV. Use a separate sensor for motion.'
   else if(a.uvLamp===0)note='These suggestions assume a non-UV-C source. Check your source wavelength.'
   offer('uv',5-v('readout'))
   if(!no('uvIndex'))offer('uvi',5+v('readout'))
   break
  case 'Indoor air':
   if(!yes('co2')&&!yes('particles')){note='These compare indoor air trends. They cannot identify an unknown gas.';offer('voc',4)}
   offer('air',4+4*v('particles')+v('readout'))
   if(!no('co2')&&!yes('particles')){offer('aranet',6+v('readout'));offer('co2',6-v('readout'))}
   if(yes('co2')&&yes('particles'))note='For both CO₂ and particles, look for a monitor that measures them separately.'
   break
  case 'Gas imaging':offer('gas',6);break
  case 'Magnetic sensing':
   if(!yes('heading')){offer('hall',5);offer('contact',4+2*v('door'));if(yes('door'))offer('open',5)}
   if(!no('heading')||!yes('door'))offer('mag',3+4*v('heading'))
   break
  case 'Wireless signals':offer(yes('card')?'nfc':yes('remote')?'ir':'sdr',5);break
  case 'Touch sensing':offer('touch',5);break
 }
 for(const r of opts)r.score+=(r.build?1:-1)*3*v('build')
 opts.sort((a,b)=>b.score-a.score)
 if(no('build')&&opts.length&&opts.every(r=>r.build))note+=(note?' ':'')+'The options I found need electronics work. Look for a finished device using the same sensing method.'
 return {task,opts:opts.slice(0,3),note}
}
product('outdoor','Philips Hue Outdoor Motion Sensor','https://www.philips-hue.com/en-us/p/hue-outdoor-motion-sensor/046677570989',false,'Triggers outdoor lighting when someone walks past, even at night.','Requires a Hue Bridge. It detects movement, so it can miss a person who stays still.')

// Each unfinished setup is evaluated both ways. The vote distribution
// estimates stability of the first pick, not a chance of success in use.
function lookAhead(task,a,keys){
 const votes=new Map(), splits=keys.map(()=>[new Map(),new Map()])
 const total=2**keys.length
 for(let mask=0;mask<total;mask++){
  const sample={...a}
  keys.forEach((k,j)=>sample[k]=(mask>>j)&1?1:-1)
  const id=recommend(task,sample).opts[0]?.key||'none'
  votes.set(id,(votes.get(id)||0)+1)
  splits.forEach((pair,j)=>{
   const half=pair[(mask>>j)&1]
   half.set(id,(half.get(id)||0)+1)
  })
 }
 const entropy=(m,n)=>[...m.values()].reduce((s,x)=>s-x/n*Math.log2(x/n),0)
 const h=entropy(votes,total)
 const scores=splits.map(pair=>h-pair.reduce((s,m)=>s+.5*entropy(m,total/2),0))
 const first=recommend(task,a).opts[0]?.key||'none'
 const stability=(votes.get(first)||0)/total
 const next=keys[scores.indexOf(Math.max(...scores))]
 return {stability,next}
}
Object.assign(prompts,{
 warmCheck:'Would a map of warm and cool areas help, even if it looks nothing like a photograph?',
 lightCheck:'Would seeing a warm outline be enough without colors or fine markings?',
 mountCheck:'Could you put the sensor on the same side of the window as the target?',
 motionOnly:'Would a simple alert when something moves be useful instead of an image?',
 warmth:'Would you like to check how hot a surface is without touching it?',
 scene:'Would you like to spot an animal or person in the dark?',
 opening:'Is detecting a door opening or an object passing by enough?',
 brightness:'Would you like a lamp to turn on when a room gets dark?',
 airCheck:'Are you checking how fresh the air in a room is?',
 signalCheck:'Are you looking for an invisible signal from a remote, a card or a radio?',
 surfaceCheck:'Is the warmth coming from an object rather than the surrounding air?',
 rangeCheck:'Would a number in centimeters or feet help more than an alert?',

 colorCheck:'Would you like to sort objects by their color?',
 stillCheck:'Do you want the lights to stay on when someone sits quietly?'
})
// These are fresh everyday descriptions, used only after the first pass
// has no supported task or the user explicitly dismisses a suggestion.
const rescue=[
 ['warmth',{picture:-1,presence:-1,temperature:1,air:-1}],
 ['uvRetry',{picture:0,uv:1}],
 ['scene',{picture:1,night:1}],
 ['opening',{picture:-1,presence:1}],
 ['brightness',{picture:-1,presence:-1,temperature:-1,light:1,uv:-1,color:-1}],
 ['airCheck',{picture:-1,presence:-1,temperature:-1,light:-1,airQuality:1,methane:-1}],
 ['signalCheck',{picture:-1,presence:-1,temperature:-1,light:-1,airQuality:-1,magnet:-1,wireless:1}]
]
function discover(raw,deep=false){
 const a={...raw}
 let r=route(a)
 if(!deep)return {a,r}
 for(const [q,correction] of rescue){
  if(!(q in raw))return {a,r:{q,hint:'Let’s try a different way of describing the job.'}}
  if(raw[q]>0){
   Object.assign(a,correction)
   return {a,r:route(a)}
  }
 }
 return {a,r:{miss:true}}
}
// A rejected suggestion calls for a check of the disputed output first.
// These checks are phrased in terms of the result, not the sensor technology.
Object.assign(prompts,{
 exposureCheck:'Is it ultraviolet exposure or a UV image that you need to measure?',
 contactCheck:'If the door stayed open for an hour, would you want the sensor to report “open” the entire time?',
 lengthCheck:'Do you want the answer in units of length, like feet or centimeters?',
 sceneCheck:'Would you need to see where things are in an image or video?',
 activityCheck:'Would you want an alert when a person or object moves or stays nearby?',
 levelCheck:'Do you want to know how bright the light is?',
 eventOutput:'Is the goal to detect an action, an object nearby, or a signal from another device?',
 objectOutput:'Are you sensing where something is, whether it moves, or whether it is open?',
 deviceOutput:'Do you want to read a tag, a remote control, or a radio transmission?',
 environmentOutput:'Are you checking temperature, air quality, or a gas?',
 lightOutput:'Do you want a reading of brightness, color, or ultraviolet light?'
})
const rechecks={
 'Door state':['contactCheck',{presence:1,distance:-1,door:1}],
 'Distance':['lengthCheck',{presence:1,distance:1}],
 'Motion and presence':['activityCheck',{presence:1,distance:-1,door:-1,cross:-1}],
 'Cameras':['sceneCheck',{picture:1}],
 'Brightness':['levelCheck',{light:1,uv:-1,color:-1,remote:-1}]
}
function retryGuide(raw,more,previous,imageFirst=false){
 const ask=q=>({q,review:true,hint:'Let’s check the result you need.'})
 const check=previous.startsWith('UV ')?['exposureCheck',{picture:0,uv:1}]:rechecks[previous]
 // Build the effective answers again on every turn. A correction supersedes
 // the old interpretation. Unknown does not exclude a candidate.
 const a={picture:-1,...raw}
 const follow=goal=>evaluate({...a,...goal},more,false)
 // The automatic pass can enter at the image split when all the
 // specific motion outputs have been rejected. A negative leaves the
 // original motion route available instead of forcing a new category.
 const imageSplit=()=>{
  if(!('ordinary' in raw))return {...ask('ordinary'),hint:'Would a simple alert leave out something you need to see?'}
  if(raw.ordinary>0)return follow({picture:1,presence:-1})
  return null
 }
 if(imageFirst)return imageSplit()
 if(check){
  const [q,goal]=check
  if(!(q in raw))return ask(q)
  if(raw[q]>0)return follow(goal)
  if(raw[q]<0){
   if(q==='exposureCheck')a.uv=-1
   if(q==='contactCheck')a.door=-1
   if(q==='lengthCheck')a.distance=-1
  }
 }
 if(!('eventOutput' in raw))return ask('eventOutput')
 if(raw.eventOutput>0){
  if(!('objectOutput' in raw))return ask('objectOutput')
  if(raw.objectOutput>0)return follow({presence:1})
  if(!('deviceOutput' in raw))return ask('deviceOutput')
  if(raw.deviceOutput>0)return follow({wireless:1})
  if(!('touch' in raw))return ask('touch')
  if(raw.touch>0)return follow({touch:1})
  if(raw.objectOutput<0)a.presence=-1
  if(raw.deviceOutput<0)a.wireless=-1
  if(!('magnet' in raw))return ask('magnet')
  if(raw.magnet>0)return follow({magnet:1})
 }else if(raw.eventOutput<0){
  const image=imageSplit()
  if(image)return image
  if(!('environmentOutput' in raw))return ask('environmentOutput')
  if(raw.environmentOutput>0){
   if(!('temperature' in raw))return ask('temperature')
   if(raw.temperature>0)return follow({temperature:1})
   if(raw.temperature<0)return follow({airQuality:1})
  }
  if(!('lightOutput' in raw))return ask('lightOutput')
  if(raw.lightOutput>0)return follow({light:1})
 }
 // No definite split: let the ordinary guide ask the remaining goals.
 if(!('picture' in raw)&&!(raw.ordinary<0))delete a.picture
 return evaluate(a,more,false)
}
function evaluate(raw,more=false,deep=false){
 if(typeof deep==='string')return retryGuide(raw,more,deep)
 const {a,r}=discover(raw,deep)
 if(more&&r.task==='UV light'&&r.extra&&!('uvIndex' in a))return {q:'uvIndex'}
 if(r.miss&&!deep&&a.wireless>0&&a.card<0&&a.remote<0&&a.radio<0&&mismatch(a,'wireless',['card','remote','radio'])>.1){
  if(!('rangeCheck' in a))return {q:'rangeCheck',review:true,hint:'A wireless device can also sense nearby objects.'}
  if(a.rangeCheck>0)return evaluate({...a,wireless:-1,presence:1,distance:a.rangeCheck},more)
  if(!('shut' in a))return {q:'shut',review:true}
  if(a.shut>0)return evaluate({...a,wireless:-1,presence:1,distance:-1,door:1},more)
 }
 // Keep the UV safety check automatic. Other unconfirmed goals can
 // be revisited through the existing second pass when no task matches.
 if(r.miss&&!deep&&a.light===0&&Object.values(a).some(v=>v<0)){
  if(!('uvRetry' in a))return {q:'uvRetry',review:true}
  if(a.uvRetry>0)return evaluate({...a,picture:0,uv:1},more)
 }
 if(r.miss)return {task:'More clues needed',opts:[],retry:!deep,note:deep?'I’m still unsure. Try the technical finder or change a clue.':'I haven’t found a clear match yet. I can try a few everyday examples.'}
 if(r.q||r.opts)return r
 const {task,required,extra}=r
 if(task==='Door state'&&a.shut>0&&a.build===0&&a.rangeCheck<0)return {task,opts:[],retry:true,note:'Would you prefer a complete alarm or a switch to wire into a project? Review your build preference.'}
 const check=(q,hint)=>({q,hint,review:true})
 // Clarifications replace the ambiguous interpretation for this turn.
 // Never multiply two answers about the same fact.
 if(task==='Surface temperature'&&a.picture<=0&&a.spot<0){
  if(!('warmCheck' in a))return check('warmCheck','You can compare temperatures across a scene without a regular camera.')
  if(a.warmCheck>0)return evaluate({...a,picture:1,night:0,heat:1},more,false)
  else if(a.warmCheck<0&&mismatch(a,'temperature',['air','spot','warmCheck'])>.1){
   if(!('rangeCheck' in a))return check('rangeCheck','A noncontact sensor can also measure distance.')
   if(a.rangeCheck>0)return evaluate({...a,temperature:-1,presence:1,distance:a.rangeCheck},more)
   if(!('shut' in a))return check('shut','A sensor can also track whether two surfaces are apart.')
   if(a.shut<0&&a.spot===-1){
    if(!('cross' in a))return check('cross','Is the goal an alert rather than a temperature reading?')
    if(a.cross>0)return evaluate({...a,temperature:-1,presence:1,distance:-1,door:-1},more)
   }
   if(a.shut>0)return evaluate({...a,temperature:-1,presence:1,distance:-1,door:1},more)
  }
  if(a.warmCheck<0)return {task,opts:[],retry:true,note:'A spot reading and a heat map both seem unsuitable. Let’s try another way to describe the measurement.'}
 }
 if((task==='Surface temperature'||task==='Heat maps')&&a.glass>0){
  if(!('mountCheck' in a))return check('mountCheck','Ordinary glass blocks the heat signal these sensors use.')
  if(a.mountCheck>0)return evaluate({...a,glass:-1},more,false)
 }
 if(task==='Cameras'&&!('fast' in a)&&!(a.dark>0&&a.allow<0)&&
   (a.night<0||('dark' in a&&(a.dark<0||'allow' in a))))return {q:'fast'}
 if(task==='Cameras'&&a.dark>0&&a.allow<0&&a.heat<=0&&a.glass<=0){
  if(!('lightCheck' in a))return check('lightCheck','Without any light, a normal camera can’t show fine details.')
  if(a.lightCheck>0){a.detail=-1;a.heat=1}
  if(a.lightCheck<0){
   if(!('motionOnly' in a))return check('motionOnly','You can detect movement in darkness without making a picture.')
   if(a.motionOnly>0)return evaluate({...a,ordinary:-1,picture:-1,presence:1,distance:-1,door:-1,cross:-1},more,false)
   return {task,opts:[],retry:true,note:'These cameras need light or a heat pattern. Change the lighting or reconsider what you need to see.'}
  }
 }
 const clarify=[
  ['Surface temperature','air','surfaceCheck',-1],
  ['Motion and presence','distance','rangeCheck',1],
  ['Motion and presence','still','stillCheck',1],
  ['Brightness','color','colorCheck',1]
 ]
 for(const [topic,key,q,sign] of clarify){
  if(task!==topic||!(key in a)||Math.abs(a[key])===1)continue
  if(a[key]===-.5)continue
  if(!(q in a))return check(q,'This could change which sensor I suggest.')
  if(a[q]!==0)return evaluate({...a,[key]:sign*Math.sign(a[q])},more,false)
 }
 if(task==='Surface temperature'&&a.air===0&&a.surfaceCheck===0)
  return {task,opts:[],note:'Decide whether you want the air temperature or the temperature of a surface. A spot thermometer reads the surface.'}
 const keys=[...new Set([...required,...extra])].filter(k=>!(k in a))
 if(task==='Heat maps'&&a.glass<0&&a.phone<0&&!('fixed' in a))return {q:'fixed'}
 const hard=required.find(k=>!(k in a)&&['glass','dark','allow','outside','continuous','far','gap','spot'].includes(k))
 if(hard)return {q:hard}
 const result=recommend(task,a)
 if(!result.opts.length)return {...result,retry:true}
 const {next,stability}=lookAhead(task,a,keys)
 const uncertain=Object.values(raw).filter(x=>x===0||x===.5).length
 const cutoff=uncertain>=2 ? .96 : .85
 // Optional refinements can wait until Keep going when the leading
 // choice fits and the remaining preferences can refine the shortlist.
 const optional=(task==='Cameras'&&(a.night<0||a.dark<0||a.lightCheck>0)&&next==='build')||
  (task==='Motion and presence'&&a.outside>0&&next==='build')||
  (task==='Room temperature'&&next==='build')||
  (task==='Cameras'&&next==='detail'&&a.build<0&&a.night<0)||(task==='Heat maps'&&next==='build'&&(a.phone>0||a.phone<0&&Math.abs(a.fixed)>0))||
  ['sunlight','fine','door'].includes(next)||
  (task==='Brightness'&&(next==='fixed'||next==='readout'&&Math.abs(a.build)>0))||
  (task==='Distance'&&['close','build'].includes(next)&&a.continuous<0)||
  (task==='Motion and presence'&&next==='zone'&&a.build>0)
 if(next&&(more||(!optional&&stability<cutoff)))return {q:next,task}
 if(uncertain>=3&&result.opts.length>1&&result.opts[0].score-result.opts[1].score<=1)
  result.cautious=true
 return {...result,extra:!!next,stability}
}

// Keep the retry transcript distinct so Review and Back can replay the
// original path. Never count a corrected goal twice or start a third pass.
// Check the requested output independently of the original terminology.
// A confirmation keeps the existing shortlist and its compatibility checks.
// A rejection enters the same bounded alternative-goal search as manual retry.
Object.assign(prompts,{
 mapGoal:'Do you want a picture that shows warmer and cooler areas?',
 airGoal:'Do you need a reading of the air temperature?',
 surfaceGoal:'Do you need the temperature at one spot on an object?',
 countGoal:'Do you want to count objects as they pass a particular point?',
 colorGoal:'Do you need to tell colors or shades apart?',
 qualityGoal:'Do you need a reading of a gas or particles in the air?',
 gasGoal:'Do you need to see where methane is escaping?',
 fieldGoal:'Is the result a compass direction or a response to a magnet?',
 receiverGoal:'Do you need to receive a transmission from a tag, remote or radio?',
 touchGoal:'Should touching a surface trigger an action?',
 uvMapGoal:'Do you want to see the pattern of UV across a surface?',
 indexGoal:'Do you want a UV Index reading like the one in a weather report?',
 lampGoal:'Are you checking the output of a UV-C lamp?'
})
const outputChecks={
 ...Object.fromEntries(Object.entries(rechecks).map(([task,[key]])=>[task,key])),
 'Heat maps':'mapGoal','Room temperature':'airGoal','Surface temperature':'surfaceGoal',
 'Counting passes':'countGoal','Color':'colorGoal','Indoor air':'qualityGoal',
 'Gas imaging':'gasGoal','Magnetic sensing':'fieldGoal','Wireless signals':'receiverGoal',
 'Touch sensing':'touchGoal','UV imaging':'uvMapGoal','UV light':'exposureCheck',
 'UV measurement':'exposureCheck','UV Index':'indexGoal','UV-C measurement':'lampGoal'
}
const intentKeys=new Set('picture ordinary presence distance door cross still light uv uvImage uvLamp uvIndex color remote temperature air spot heat airQuality co2 particles methane magnet heading wireless card radio touch'.split(' '))
function recordRevisions(history,before,after){
 for(const key of Object.keys(after)){
  if(intentKeys.has(key)&&before[key]*after[key]<0&&!history.includes(key))history.push(key)
 }
}
function disputedGoal(a,revisions){
 // Setup preferences never count as a change of sensing goal.
 const checks=['ordinary','warmCheck','shut','rangeCheck','uvRetry','colorCheck','surfaceCheck','command','stillCheck']
 const unclear=checks.filter(k=>a[k]===0).length
 const goals=applications.filter(([key])=>key!=='uv'&&key!=='methane'&&a[key]>0)
 return revisions.length>=2||unclear>=2||unclear===1&&(revisions.length>0||goals.length>1)
}
const retryPrefix='retry_'
for(const [key,label] of Object.entries(prompts))prompts[retryPrefix+key]=label
prompts.retry_exposureCheck='Do you need a single ultraviolet exposure reading instead of an image?'
function advise(raw,more=false,deep=false,revisions=[]){
 if(deep)return evaluate(raw,more,deep)
 const first={},second={}
 for(const [k,v] of Object.entries(raw)){
  if(k.startsWith(retryPrefix))second[k.slice(retryPrefix.length)]=v
  else first[k]=v
 }
 const motion=first.presence>0&&first.distance<0&&first.door<0&&first.cross<0&&
  first.rangeCheck<0&&first.uv<=0&&first.picture<=0
 if(motion&&!('ordinary' in first)&&!('still' in first))return {q:'still'}
 if(motion&&first.still===-1&&first.ordinary!==0){
  const alt=retryGuide(first,more,'Motion and presence',true)
  if(alt)return alt
 }
 // Unresolved clarification plus a second conflicting or missing clue:
 // verify the leading task before showing a product. Unknown alone is neutral.
 const unanswered=['ordinary','warmCheck','shut','rangeCheck','uvRetry','colorCheck','surfaceCheck','command','stillCheck']
 const uncertain=unanswered.some(k=>first[k]===0)
 const conflict=motion||first.picture>0&&first.uv>0&&first.uvImage<0||
  first.presence>0&&first.door===0&&first.cross<0||
  first.light>0&&first.remote===0&&first.color<0||
  first.temperature>0&&first.air===0&&first.spot<=0
 if(!(uncertain&&conflict)&&!disputedGoal(first,revisions))return evaluate(first,more)
 // Evaluate the first shortlist without requesting more refinements. A
 // Keep going click here belongs to the recovered branch.
 const result=evaluate(first,false)
 if(!result.opts?.length)return more?evaluate(first,true):result
 const confirmation=outputChecks[result.task]
 if(confirmation){
  if(!(confirmation in second))return {q:retryPrefix+confirmation,review:true,hint:'Before I suggest a sensor, let’s check what you need it to do.'}
  if(second[confirmation]>0)return more?evaluate(first,true):result
 }
 const setup=Object.fromEntries(Object.entries(first).filter(([k])=>['build','outside','glass','phone','night','dark','allow','detail'].includes(k)))
 const retry=retryGuide({...setup,...second},more,confirmation===rechecks[result.task]?.[0]?result.task:'')
 return retry.q?{...retry,q:retryPrefix+retry.q,review:true,hint:retry.hint||'Let’s verify the measurement before choosing a device.'}:retry
}

// The application ranker identifies the general use. Before presenting a
// lux meter, establish whether the output must resolve photon arrivals.
Object.assign(prompts,{
 photons:'Do you need to count single photons?',
 pulses:'Do you need a separate pulse or timestamp for each detected photon?',
 siliconBand:'Is the light between 400 and 1064 nm?',
 telecomBand:'Is the wavelength above 1064 nm and up to 1700 nm?',
 uvBand:'Is the wavelength from 230 nm up to, but below, 400 nm?'
})
const counters=[
 {key:'spcm',name:'Excelitas SPCM-AQRH',url:'https://www.excelitas.com/product/spcm-aqrh',
  why:'Counts individual detections from 400 to 1064 nm using a silicon avalanche photodiode.',
  limit:'Use a pulse counter or time tagger. Check detection efficiency at your wavelength and allow for dead time.'},
 {key:'idqube',name:'ID Quantique ID Qube NIR Free-Running',url:'https://www.idquantique.com/quantum-detection-systems/products/id-qube-nir-free-running/',
  why:'Counts near-infrared photons from 900 to 1700 nm, including 1310 and 1550 nm.',
  limit:'Check fiber coupling, dark counts and the tradeoff between dead time and afterpulsing.'},
 {key:'pmt',name:'Hamamatsu H10682-210',url:'https://www.hamamatsu.com/eu/en/product/optical-sensors/pmt/pmt-module/photon-counting-head/H10682-210.html',
  why:'Counts UV and visible photons from 230 to 700 nm with a photomultiplier head.',
  limit:'Check transmission through your optics and sensitivity at the target wavelength. Protect the detector from excess light.'}
].map(row=>({...row,professional:true}))
function photonGuide(a){
 const task='Single-photon counting'
 const bands=['siliconBand','telecomBand','uvBand']
 const hints=['This includes most visible light and common 850 nm sources.','Examples include 1310 and 1550 nm fiber signals.','This includes many ultraviolet sources.']
 const choices=[]
 for(const [i,key] of bands.entries()){
  if(!(key in a))return {q:key,hint:hints[i]+' Choose Don’t know if you’re unsure.'}
  if(a[key]>0)return {task,opts:[counters[i]],cautious:a[key]<1,note:'Check the source wavelength before choosing. These modules count detection events, not the number of photons arriving simultaneously.'}
  if(a[key]!==-1)choices.push(counters[i])
 }
 return {task,opts:choices,cautious:true,note:choices.length?
  'These are possibilities by wavelength. Check your source before choosing. A lux meter cannot count individual photons.':
  'No confirmed match in these wavelength ranges. Try the technical finder for other detectors.'}
}
function interview(raw,more=false,deep=false,revisions=[]){
 const {photons,pulses,siliconBand,telecomBand,uvBand,...general}=raw
 const step=advise(general,more,deep,revisions)
 if(step.task!=='Brightness')return step
 if(photons===undefined)return {q:'photons',hint:'Choose Yes to detect individual arrivals of light, even from a very faint source. Choose No for everyday brightness in lux.'}
 if(photons>0)return photonGuide(raw)
 if(photons===0||photons===-.5){
  if(pulses===undefined)return {q:'pulses',review:true,hint:'For example, a lab experiment might record when individual particles of light arrive.'}
  if(pulses>0)return photonGuide(raw)
  if(pulses===0)return {task:'Light measurement',opts:[],note:'A lux meter averages light. A photon counter records individual detections. Review your answers or try the technical finder.'}
 }
 return step
}

// Replay only reachable questions. Editing a broad goal must invalidate
// stale answers from its abandoned branch. Retain shared setup preferences.
function replayClues(values,deep=false,revisions=[]){
 const active={}
 for(let i=0;i<=Object.keys(values).length;i++){
  const step=interview(active,false,deep,revisions)
  const {q}=step.extra&&!step.q
   ?interview(active,true,deep,revisions):step
  if(!q||!(q in values)||q in active)break
  active[q]=values[q]
 }
 return active
}

