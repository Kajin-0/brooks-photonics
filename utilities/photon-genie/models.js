// A missing specification is neutral. Split the known models, preferring
// traits with good coverage. Never infer a missing rating from a suffix.
const units={
 cathode:['photocathode',''],housing:['housing',''],response:['typical responsivity at the specified wavelength','A/W'],anode:['typical anode dark current after 30 minutes','nA'],transit:['typical transit time','ns'],leak:['maximum dark current','pA'],quench:['minimum quench time','ms'],
 low:['short-wavelength limit','nm'],high:['long-wavelength limit','nm'],peak:['peak wavelength','nm'],
 width:['active width','mm'],height:['active height','mm'],diameter:['active diameter','mm'],
 pitch:['pixel pitch','µm'],cells:['microcell count',''],pixels:['pixel count',''],
 filter:['filter center wavelength','nm'],mhz:['typical cutoff frequency','MHz'],
 cap:['typical terminal capacitance','pF'],rise:['typical rise time','ns'],
 stages:['dynode count',''],tube:['tube diameter','mm'],breakdown:['typical breakdown voltage','V'],
 resolution:['typical spectral resolution (FWHM)','nm'],channels:['input channel count',''],
 bits:['output resolution','bits'],dark:['maximum dark count rate','counts/s'],
 carrier:['remote control carrier frequency','kHz'],horizontal:['image width','pixels'],
 vertical:['image height','pixels'],fov:['field of view','degrees'],
 family:['receiver series',''],agc:['gain control',''],package:['package',''],
 cooling:['cooling',''],view:['viewing geometry',''],window:['window',''],electrode:['electrode','']
}
const priority=['carrier','filter','dark','horizontal','channels','pitch','high','low','diameter','width','cooling','mhz','view','agc','bits']
function summary(d){
 return Object.entries(d).map(([k,v])=>units[k][0]+' '+v+' '+units[k][1]).map(s=>s.trim()).join(' · ')
}
function predicate(d,{key,value}){
 const v=d[key]
 return v==null?null:typeof value==='number'?v>=value:v===value
}
function promptFor({key,value}){
 const [label,unit]=units[key]
 if(key==='cooling')return value==='Non-cooled'?'Would you prefer a detector that runs without cooling?':'Do you want this cooling method — '+value+'?'
 if(key==='family')return 'Do you need the '+value+' receiver series?'
 if(key==='package')return 'Do you want the '+value+' package?'
 if(key==='agc')return 'Do you want '+value+' automatic gain control?'
 if(typeof value==='string')return 'Is '+value+' your preferred '+label+'?'
 return 'Should the '+label+' be at least '+value+(unit?' '+unit:'')+'?'
}
function narrow(models,clues,rejected=[]){
 const ranked=models.filter(r=>!rejected.includes(r.id)).map(r=>{
  let hits=0,misses=0,score=0
  for(const q of clues){
   const y=predicate(r.d,q),v=scale[q.a]
   if(y===null||!v)continue
   score+=(y?1:-1)*v
   if((v>0)===y)hits++
   else if(Math.abs(v)===1)misses++
  }
  return {r,hits,misses,score}
 }).filter(x=>!x.misses).sort((a,b)=>b.score-a.score)
 const max=ranked[0]?.score||0
 const informed=ranked.filter(x=>Object.keys(x.r.d).length)
 for(const x of informed)x.w=Math.exp((x.score-max)*1.55)
 const total=informed.reduce((n,x)=>n+x.w,0)
 const lead=ranked[0]
 const share=(lead?.w||0)/(total||1)
 const exact=!!lead&&lead.hits>0&&share>=threshold&&lead.hits===clues.filter(q=>scale[q.a]).length
 let best=0,next=null
 const keys=new Set(informed.flatMap(x=>Object.keys(x.r.d)))
 for(const key of keys){
  const values=new Set(informed.map(x=>x.r.d[key]).filter(x=>x!=null))
  if(values.size<2)continue
  for(const value of values){
   const q={key,value}
   if(clues.some(c=>c.key===key&&(c.value===value||c.a===2||typeof value==='number'&&Math.abs(scale[c.a])===1&&(c.a===0?value<c.value:value>c.value))))continue
   let y=0,n=0
   for(const x of informed){
    const v=predicate(x.r.d,q)
    if(v===true)y+=x.w
    if(v===false)n+=x.w
   }
   const gain=y*n/(total*total)*(priority.includes(key)?1.2:1)
   if(gain>best+1e-10){best=gain;next=q}
  }
 }
 return {ranked,next,exact,share}
}
