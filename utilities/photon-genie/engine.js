// Family priors are independent of the number of catalog variants.
const threshold=.86
const qs=[]
function trait(label,test,weight=1){
 const yes=db.map(([b,f,t,models])=>typeof test==='function'?test(b,f,t,models):t.split(' ').includes(test))
 if(yes.some(Boolean)&&yes.some(x=>!x))qs.push({label,yes,weight})
}
const band=(q,s,w=1)=>trait(q,b=>s.split('|').includes(b),w)
const group=(q,re,w=1)=>trait(q,(b,f)=>re.test(f),w)
band('Are you trying to detect light, including infrared or ultraviolet?','EUV|UV|Visible|Near IR|SWIR|MWIR|Mid IR|LWIR|Far IR',1.5)
trait('Are you looking for a particular scientific instrument from a research mission or observatory?','space',1.25)
trait('Do you want to form an image or map?','image',1.15)
band('Are you measuring infrared radiation?','Near IR|SWIR|MWIR|Mid IR|LWIR|Far IR')
band('Are you detecting X-rays or gamma rays?','Gamma|X-ray')
band('Is the signal a radio or microwave signal, including millimeter waves?','Radio|Microwave|Millimeter wave|mmWave / THz')
band('Are you sensing an electric or magnetic field that is steady or changing slowly?','Static field|Low frequency|Electric field')
band('Is the light visible to the human eye?','Visible')
band('Are you detecting ultraviolet light?','EUV|UV')
band('Are you specifically interested in extreme ultraviolet radiation?','EUV')
band('Is the radiation coming from radioactive decay or another gamma-ray source?','Gamma')
band('Is the source an X-ray tube or X-ray beam?','X-ray')
band('Is your signal in the near infrared, like a TV remote or a 940 nm LED?','Near IR')
band('Are you working in the shortwave infrared, such as 1550 nm telecom light?','SWIR')
band('Is the wavelength in the mid-infrared, around 3 to 5 micrometers?','MWIR|Mid IR')
band('Are you interested in longwave infrared, around 8 to 14 micrometers?','LWIR')
band('Are you studying far-infrared radiation beyond roughly 30 micrometers?','Far IR')
band('Are you looking for terahertz or submillimeter signals?','Terahertz|mmWave / THz')
band('Is your signal in the millimeter-wave range, roughly 30 to 300 GHz?','Millimeter wave|mmWave / THz')
band('Is this primarily a microwave measurement?','Microwave')
band('Is this a radio receiver or antenna application?','Radio')
band('Are you interested in electric fields or capacitance?','Electric field')
band('Is the field you want to measure static?','Static field')
const tags={
 spectrum:'Do you need to distinguish wavelengths or photon energies?',
 range:'Do you want to measure the distance to an object?',
 heat:'Is the goal to sense heat or temperature?',
 count:'Do you need to count individual photons?',
 mag:'Are you measuring a magnetic field?',
 diode:'Are you looking for a photodiode or a diode detector?',
 gain:'Do you need internal amplification for a very faint optical signal?',
 cooled:'Are you specifically looking for a cooled detector?',
 portable:'Do you need a compact radiation monitor you can carry?',
 dose:'Do you want to check radiation dose with a pocket device?',
 flame:'Are you trying to detect a flame or an electrical spark?',
 color:'Do you need to identify the color of light?',
 ambient:'Are you measuring how bright a room looks to a person?',
 remote:'Are you receiving commands from an infrared remote?',
 resist:'Should the detector change electrical resistance when illuminated?',
 power:'Are you measuring the power or envelope of a radio-frequency signal?',
 sdr:'Do you need to process radio waveforms in software?',
 antenna:'Are you looking for a directional antenna?',
 radar:'Do you want to detect objects using radar?',
 chip:'Are you integrating a radio or field-sensing chip into a circuit?',
 proximity:'Are you sensing a nearby object through changes in capacitance or inductance?',
 weather:'Are you measuring atmospheric electricity, such as during a storm?',
 atomic:'Are you interested in an atomic magnetometer?',
 tube:'Do you want a vacuum photomultiplier tube?',
 line:'Does the image need to be captured one line at a time?',
 position:'Do you want to track the position of a light spot?',
 ground:'Are you detecting gamma rays indirectly through air showers?'
}
for(const [k,q] of Object.entries(tags))trait(q,k,({heat:3,range:2.4,ambient:2.6,color:2,remote:2,flame:2,weather:2,position:2,diode:.46,resist:.4,gain:.65,cooled:.75,chip:.65})[k]||1)
group('Are you interested in the cosmic microwave background?',/Cosmic/)
group('Is this instrument part of the James Webb Space Telescope?',/Near infrared (camera|spectrograph|imager)|Mid infrared instrument/)
group('Do you need a thermal camera core rather than a small temperature array?',/Lepton/)
group('Is the detector intended for a free-space optical bench setup?',/Free space/)
group('Do you need a fast silicon PIN detector for a modulated beam?',/Silicon PIN/)
group('Do you need a large silicon area to collect ultraviolet light?',/Large-area/)
group('Is the wavelength longer than 1700 nm but still below 2600 nm?',/Extended InGaAs/)
group('Are you specifically looking for an indium antimonide detector?',/InSb/)
group('Are you interested in an indium arsenide antimonide detector?',/InAsSb/)
group('Do you need a photodiode with internal avalanche gain?',/avalanche|MPPC/)
group('Do you need a multi-pixel silicon photomultiplier?',/MPPC/)
group('Do you want a radio platform that can also transmit?',/USRP|transceiver/)
group('Is a pulsed optical time-of-flight sensor what you have in mind?',/time of flight|Time-of-flight/)
group('Are you specifically looking for a single-zone sensor rated up to four meters?',/Time-of-flight ranging/)
group('Do you want a superconducting detector?',/Superconducting/)
group('Do you need a fluxgate magnetometer?',/Fluxgate/)
group('Do you want to detect light through gas expansion inside a cell?',/Golay/)
group('Is the signal delivered through a waveguide?',/Waveguide/)
group('Are you studying sudden bursts of high-energy radiation?',/burst|Burst/)
group('Does the instrument use a heterodyne receiver?',/Heterodyne/)
group('Do you need an instrument that measures polarization?',/polarimetric/)
group('Is this a high-purity germanium detector?',/HPGe/)
group('Is the sensor based on silicon carbide?',/Silicon carbide/)
group('Do you want a passive reading of surface temperature without contact?',/thermometer|Thermal sensor|Lepton/,1.75)
group('Is this for machine vision in an industrial camera?',/machine vision/)
group('Are you specifically measuring human-perceived color coordinates?',/Tristimulus/)
group('Is the instrument aboard a high-altitude aircraft?',/Far infrared (polarimetric|spectrometer)/)
group('Are you looking for an infrared detector made from lead sulfide?',/PbS/)
group('Do you need a flat panel for X-ray images?',/flat panel/)
group('Do you want a photon-counting pixel detector for X-ray diffraction?',/Hybrid photon/)
group('Is the sensor intended to measure magnetic fields using the Hall effect?',/Hall effect/)
group('Is the device based on inductive sensing?',/Inductance/)
group('Do you need to measure temperature at just one spot?',/thermometer/,2)
group('Are you interested in a superconducting or cryogenic bolometer?',/bolometer/)
group('Do you need a silicon photodiode for precision brightness measurements?',/photometry/)
group('Is your target a solar probe?',/Solar electric/)
group('Are you looking for a gamma-ray telescope in orbit?',/Large Area Telescope/)
group('Is this a burst alert instrument?',/Burst Alert/)
group('Are you interested in a slitless spectrograph?',/slitless/)
group('Is it a water Cherenkov detector?',/water Cherenkov/)
group('Are you looking for an imaging camera for terahertz radiation?',/Terahertz imaging/)
group('Are you detecting signals with a silicon avalanche diode operated below breakdown?',/avalanche photodiode/)
group('Do you need to detect several color bands at once?',/Multispectral/)
group('Are you measuring an energy spectrum using X-ray fluorescence?',/Energy dispersive/)
group('Are you looking for a CMOS sensor that images shortwave infrared?',/SenSWIR/)
group('Is the detector a thermal array for mapping a scene?',/Thermal sensor array|Lepton/)
group('Do you need to measure a light beam using indium gallium arsenide?',/InGaAs/)
group('Is the target a mid-infrared instrument on a space telescope?',/^Mid infrared instrument/)
group('Are you looking for a camera to image the sky in near infrared?',/Near infrared camera/)
group('Do you want a radio receiver with no transmitter?',/Software defined radio receiver/)
group('Is the light converted to an electrical signal by a photovoltaic infrared detector?',/photovoltaic|InAsSb/,.4)
group('Do you need a compact radiation spectrometer based on a scintillator?',/Pocket scintillation/)
group('Are you measuring gas absorption with a narrow infrared filter?',/InAsSb/,2.5)
trait('Do you need an instrument that separates shortwave infrared light into a spectrum?',(b,f)=>b==='SWIR'&&f.includes('Miniature'))
// Used only to resolve contradictory band answers.
const shortBand=qs.length
band('Is your signal in the visible or ultraviolet range, including extreme UV?','Visible|UV|EUV',0)
// Secondary questions split otherwise tied explanations. Zero selection
// weight keeps them out of the normal interview.
const secondary=qs.length
group('Are you looking for a discrete photodiode component to wire into a circuit?',/photodiode/i,0)
group('Does your setup use a detector module for an unenclosed beam on an optics bench?',/Free space/,0)
group('Would the output be a graph of intensity across wavelengths or energies?',/spectromet|spectrograph|spectroscopy/i,0)
group('Is the detector intended for an infrared link or for timing light pulses?',/remote control|flight|photon counting module/i,0)
group('Are you looking for a device that receives coded commands from a handset?',/remote control/i,0)
group('Do you need a two-dimensional X-ray image from a panel or pixel array?',/flat panel|pixel detector/i,0)
group('Are you considering a silicon photodiode for a large illuminated spot or for photometry?',/Large-area|photometry/i,0)
band('Is the source in the UV or visible range but outside the extreme UV?', 'UV|Visible',0)
band('Is the wavelength in the longwave or far infrared?', 'LWIR|Far IR',0)
group('Are you looking for a silicon component for fast optical pulses?',/Silicon PIN photodiode|Silicon avalanche photodiode/i,0)
group('Are you looking for a silicon photodiode, including PIN or avalanche types?',/silicon (PIN |avalanche )?photodiode/i,0)
const answers=['Yes','No','Don’t know','Probably','Probably not']
const scale=[1,-1,0,.5,-.5]
function rank(history,excluded=[],scoreOnly=false,confirmed=[]){
 const scores=db.map((_,i)=>excluded.includes(i)?-Infinity:history.reduce((v,[q,a])=>v+(qs[q].yes[i]?1:-1)*scale[a]*1.56*(confirmed.includes(q)?2:1),0))
 const max=Math.max(...scores)
 const weights=scores.map(x=>Math.exp(x-max)),sum=weights.reduce((a,b)=>a+b,0)
 const sorted=weights.map((v,i)=>({p:v/sum,i})).sort((a,b)=>b.p-a.p)
 if(scoreOnly)return {sorted}
 let best=-1,gain=0
 qs.forEach(({yes,weight},q)=>{
  if(history.some(([id])=>id===q))return
  let mass=weights.reduce((s,w,i)=>s+(yes[i]?w:0),0)/sum
  let value=mass*(1-mass)*weight
  if(value>gain+1e-12){gain=value;best=q}
 })
 return {sorted,best,gain}
}
function decide(state){
 const {history,excluded,until}=state
 // Two consistent firm confirmations carry more weight than an isolated
 // conflicting clue. Never boost a correction or an uncertain answer.
 const confirmed=state.checked?.length===2&&!state.corrected&&!state.uncertainReview&&
  history.every(([,a])=>a===0||a===1)?state.checked:[]
 const {sorted,best,gain}=rank(history,excluded,false,confirmed)
 const top=sorted[0]
 const supported=history.some(([q,a])=>scale[a]>0&&qs[q].yes[top.i])
 const strong=history.filter(([q,a])=>scale[a]!==0).length>=4&&supported&&top.p>=threshold
 const canAsk=best>=0&&gain>1e-10&&history.length<qs.length
 const guess=strong&&(history.length>=until||!canAsk)
 return {top,best,canAsk,guess,sorted}
}
// Only definite answers constrain the RF band. Unknown and tentative
// answers leave the compatible models visible without claiming a fit.
function waveguide(models,clues){
 const ranges=models.map(r=>r.s.match(/\d+/g).map(Number))
 let lo=0,hi=Infinity
 for(const [cut,a] of clues){
  if(a===0)lo=Math.max(lo,cut)
  if(a===1)hi=Math.min(hi,cut)
 }
 const possible=models.filter((r,i)=>ranges[i][0]<hi&&ranges[i][1]>=lo)
 const ends=[...new Set(ranges.flat())].filter(v=>v>lo&&v<hi&&!clues.some(x=>x[0]===v)).sort((a,b)=>a-b)
 const cut=ends[Math.floor(ends.length/2)]
 return {possible,cut:clues.length<6&&possible.length>1?cut:null}
}

// Prefer a less technical wording when available.
// A correction replaces evidence and never contributes an extra vote.
const secondLook=new Map()
function rephrase(prefix,label){
 const index=qs.findIndex(q=>q.label.startsWith(prefix))
 if(index<0)throw Error('Missing question: '+prefix)
 secondLook.set(index,label)
}
rephrase('Are you trying to detect light','Should I include invisible light, such as the heat a warm object gives off?')
rephrase('Are you measuring infrared radiation','Could the signal be warmth from an object or invisible light like a TV remote uses?')
rephrase('Do you want to form an image','Would it help to see where the signal is strongest across a scene?')
rephrase('Are you looking for a particular scientific','Are you trying to identify a named telescope or research mission instrument?')
rephrase('Do you want to measure the distance','Do you want to know how far away the target is?')
rephrase('Is the goal to sense heat','Are you trying to find hot or cold objects or take a temperature reading?')
rephrase('Is the light visible','Could you see this kind of light with your eyes?')
rephrase('Are you measuring a magnetic','Are you trying to pick up the field of a magnet or the Earth?')
rephrase('Do you need to distinguish wavelengths','Do you want a breakdown of how much signal there is at different colors or energies?')
rephrase('Are you detecting X-rays','Are you working with the kind of radiation used in X-ray images or emitted by radioactive sources?')
rephrase('Do you need to measure temperature at just one spot','Would one temperature reading cover the area you care about?')
rephrase('Are you interested in longwave infrared','Should I look for the band that thermal cameras commonly use around room temperature?')
rephrase('Are you measuring how bright','Do you want the brightness of a space in lux, as a person would perceive it?')
rephrase('Do you want to track the position','Are you following a dot of light as it moves across a surface?')
rephrase('Do you need to identify the color','Does telling one color from another matter for your task?')
rephrase('Do you need a thermal camera core','Do you need a detailed thermal camera image instead of a coarse grid of temperatures?')
rephrase('Do you need to measure a light beam','Would an indium gallium arsenide light sensor suit your beam?')
rephrase('Are you detecting ultraviolet','Is the signal ultraviolet, like the part of sunlight associated with sunburn?')
rephrase('Are you trying to detect a flame','Would you like to notice a flame or a spark as it appears?')
rephrase('Are you looking for a photodiode','Should a diode convert the incoming signal into an electrical reading?')
rephrase('Do you need to detect several color','Do you need separate readings for multiple colors at the same time?')
rephrase('Are you specifically measuring human-perceived','Should the result be color coordinates based on human vision?')
rephrase('Are you working in the shortwave','Does the source operate in the shortwave infrared band used by telecom lasers?')
rephrase('Is the signal a radio','Should I include radio waves, microwaves and millimeter-wave signals?')
rephrase('Do you want a radio platform','Does the receiver also need to send radio signals?')
rephrase('Are you sensing an electric','Is the electric or magnetic field you care about constant or slowly varying?')
rephrase('Is the source an X-ray','Are you trying to pick up X-rays?')
rephrase('Are you specifically looking for a single-zone','Is one distance reading at a time, with a rated maximum of four meters, what you need?')
const lightId=qs.findIndex(q=>q.label.startsWith('Are you trying to detect light'))
const lightBands=['Is the light visible','Are you detecting ultraviolet','Are you measuring infrared radiation'].map(p=>qs.findIndex(x=>x.label.startsWith(p)))
const heatId=qs.findIndex(q=>q.label.startsWith('Is the goal to sense heat'))
function reviewQuestion(s,decision){
 const {history,excluded,checked=[]}=s
 const votes=new Map(history)
 const val=q=>scale[votes.get(q)]
 if(checked.length>=2){
  if(history.filter(([q])=>q>=secondary).length>=3||history.length<9||s.corrected||!history.every(([,a])=>Math.abs(scale[a])===1))return null
  const possible=decision.sorted.filter(({i,p})=>p>0&&history.filter(([q,a])=>qs[q].yes[i] !== (a===0)).length<=1)
  let best=0,probe
  for(let k=secondary;k<qs.length;k++){
   if(votes.has(k))continue
   const n=possible.filter(({i})=>qs[k].yes[i]).length
   const split=n*(possible.length-n)
   if(split>best){best=split;probe={index:k,label:qs[k].label,probe:true}}
  }
  return probe||null
 }
 // Stop extra probes after a correction only for a complete, firm match.
 if(s.corrected&&!excluded.length&&decision.guess&&history.every(([q,a])=>
  Math.abs(scale[a])===1&&qs[q].yes[decision.top.i]===(scale[a]>0)))return null
 if(val(lightId)<0&&!checked.includes(lightId)){
  if(val(heatId)>0)return {index:lightId,label:secondLook.get(lightId),hint:'A sensor can read heat from a distance without seeing anything bright.'}
  if(history.length>=2&&!votes.has(heatId)&&!decision.guess)
   return {index:heatId,label:'Would you like to sense warmth from a distance?',probe:true}
 }
 if(history.length<4)return null
 if(val(lightId)>0&&lightBands.every(k=>val(k)<0)){
  if(!votes.has(shortBand))return {index:shortBand,label:qs[shortBand].label,probe:true,hint:'You ruled out all three light bands. Let’s check which part of the spectrum fits.'}
  const [visible,uv,ir]=lightBands
  const pair=val(shortBand)>0?[visible,uv]:[lightId,ir]
  const missed=pair.find(k=>!checked.includes(k))
  if(missed===lightId)return {index:lightId,label:'Should I still limit the search to visible, infrared or ultraviolet light?'}
  if(missed!=null)return {index:missed,label:secondLook.get(missed)}
 }
 // Find the smallest sets of conflicting clues across the surviving groups.
 const conflicts=i=>history.filter(([q,a])=>scale[a]&&qs[q].yes[i]!== (scale[a]>0))
 const verify=q=>({index:q,label:secondLook.get(q)||qs[q].label,hint:secondLook.has(q)?'This detail could change my suggestion.':'Your earlier answer conflicts with other clues. Please check this detail.'})
 const canReview=q=>!checked.includes(q)&&secondLook.has(q)
 const lead=decision.top.i
 const misses=conflicts(lead)
 if(misses.length&&history.every(([q,a])=>Math.abs(scale[a])===1)){
  // Compare one-error explanations. A confirmed clue is no longer a
  // plausible single mistake, even if the score still favors that group.
  const viable=decision.sorted.filter(({i,p})=>{
   if(!p)return false
   const errors=conflicts(i)
   return errors.length===1&&!checked.includes(errors[0][0])
  })
  if(viable.length){
   const repairs=new Map()
   for(const {i} of viable){
    const q=conflicts(i)[0][0]
    repairs.set(q,(repairs.get(q)||0)+1)
   }
   let bestSplit=-1,choice
   for(const [q] of history){
    const n=repairs.get(q)
    if(!n)continue
    const split=n*(viable.length-n)
    if(split>bestSplit){choice=q;bestSplit=split}
   }
   if(repairs.size>1){
    for(const [k,x] of qs.entries()){
     if(votes.has(k)||!x.weight)continue
     const n=viable.filter(({i})=>x.yes[i]).length
     const split=n*(viable.length-n)
     if(split>0&&split>=bestSplit){choice=k;bestSplit=split}
    }
   }
   if(!votes.has(choice))return {index:choice,label:qs[choice].label,probe:true}
   return verify(choice)
  }
 }
 let confirm,splitProbe
 if(decision.guess&&!misses.length){
  for(const {i,p} of decision.sorted.slice(1)){
   if(p<.02)break
   const errors=conflicts(i)
   if(errors.length!==1)continue
   const q=errors[0][0]
   if(checked.includes(q))continue
   const diff=qs.flatMap((x,k)=>k<secondary&&x.yes[i]!==x.yes[lead]?[k]:[])
   if(diff.filter(k=>qs[k].weight>0).length>4)continue
   const available=diff.filter(k=>qs[k].weight>0&&!votes.has(k))
   if(available.length&&scale[votes.get(q)]&&!history.some(([id,v])=>diff.includes(id)&&v===2)){
    for(const k of available){
     const gain=decision.sorted.reduce((sum,r)=>sum+(qs[k].yes[r.i]!==qs[k].yes[lead]?r.p:0),0)
     if(!splitProbe||gain>splitProbe.gain)splitProbe={index:k,label:qs[k].label,probe:true,group:lead,gain}
    }
    continue
   }
   if(canReview(q))return verify(q)
   if(diff.length===1)confirm=q
  }
 }
 if(splitProbe)return splitProbe
 let best=null,importance=0
 for(const [q,a] of history){
  if(checked.includes(q)||!secondLook.has(q)||!scale[a])continue
  const other=rank(history.filter(([k])=>k!==q),excluded,true).sorted[0]
  if(other.p<.72||qs[q].yes[other.i]===(scale[a]>0))continue
  const before=decision.sorted.find(x=>x.i===other.i).p
  const loss=other.p-before
  if(loss>.15&&loss>importance){
   importance=loss
   best={index:q,label:secondLook.get(q),hint:'This detail could change my suggestion.'}
  }
 }
 // If the search stalls, test a hypothetical reversed answer. This only
 // selects a clarification. A reversal is never applied automatically.
 if(!best&&!decision.guess&&misses.length&&history.length>=11&&decision.top.p<.86){
  let improvement=.28
  for(const [q,a] of history){
   if(!secondLook.has(q)||checked.includes(q)||Math.abs(scale[a])!==1)continue
   const flip=history.map(([k,v])=>[k,k===q?1-v:v])
   const rival=rank(flip,excluded,true).sorted[0]
   const delta=rival.p-decision.top.p
   if(flip.filter(([k,v])=>k!==q&&scale[v]>0&&qs[k].yes[rival.i]).length>=2&&rival.p>.64&&delta>improvement){
    improvement=delta
    best={index:q,label:secondLook.get(q),hint:'Let’s double-check one clue before I narrow this down.'}
   }
  }
 }
 // When a single answer tips a close result, ask an independent question
 // about the two plausible groups. Do this only once per proposed group.
 if(!best&&decision.guess&&decision.top.p<.96&&confirm==null&&!(s.probed||[]).includes(decision.top.i)){
  let weakest=.5,probe
  for(const [q,a] of history){
   if(!scale[a]||checked.includes(q))continue
   const alternative=rank(history.filter(([k])=>k!==q),excluded,true)
   const support=alternative.sorted.find(x=>x.i===decision.top.i).p
   if(support>weakest)continue
   const rival=alternative.sorted.find(x=>x.i!==decision.top.i)
   if(!rival||rival.p<.09)continue
   const distinguishing=qs.map((x,i)=>({x,i})).filter(({x,i})=>x.weight>0&&!votes.has(i)&&x.yes[rival.i]!==x.yes[decision.top.i])
     .sort((a,b)=>b.x.weight-a.x.weight)[0]
   if(!distinguishing)continue
   weakest=support
   probe={index:distinguishing.i,label:distinguishing.x.label,probe:true,group:decision.top.i}
  }
  if(probe)return probe
 }
 return best??(confirm!=null?verify(confirm):null)
}
function recordReview(s,request,a){
 if(request.probe){if(request.group!=null)(s.probed??=[]).push(request.group);s.history.push([request.index,a]);return}
 const entry=s.history.find(([id])=>id===request.index)
 if(entry[1]>1||a>1)s.uncertainReview=true
 if(scale[entry[1]]*scale[a]<0)s.corrected=true
 entry[1]=a
 s.checked.push(request.index)
}

function possibilities(decision,history){
 return decision.sorted.filter(({p,i})=>p>=.08&&
  history.some(([q,a])=>scale[a]>0&&qs[q].yes[i])).slice(0,3)
}
