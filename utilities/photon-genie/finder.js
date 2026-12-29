const $=s=>document.querySelector(s)
const panel=$('section'), portrait=$('.portrait'), library=$('#catalog'), input=$('input'), filter=$('select')
const rows=db.flatMap(([b,f,t,models],i)=>models.map(([m,id,url,s,d])=>({b,f,t,m,id,url,s,d,i})))
const modeButton=$('#mode')
const sourceFor={
 OPT3001:'https://www.ti.com/product/OPT3001',OPT4048:'https://www.ti.com/product/OPT4048',
 MLX90614:'https://www.melexis.com/en/product/MLX90614/Factory-Calibrated-Infrared-Temperature-Sensor',
 MLX90640:'https://www.melexis.com/en/product/mlx90640/far-infrared-thermal-sensor-array',
 VL53L1X:'https://www.st.com/en/imaging-and-photonics-solutions/vl53l1X'}
for(const r of rows){
 if(sourceFor[r.id])r.url=sourceFor[r.id]
 if(r.m==='Hamamatsu'&&/^G121(80-00[3]A|80-010A|83-010K)$/.test(r.id))r.url='https://www.hamamatsu.com/us/en/product/optical-sensors/infrared-detector/ingaas-photodiode/'+r.id+'.html'
}
const link=(r,label)=>'<a class="source" href="'+r.url+'" target="_blank" rel="noopener noreferrer">'+label+'</a>'
for(const b of [...new Set(rows.map(x=>x.b))].sort())filter.add(new Option(b,b))
let limited=null
function search(){
 const terms=input.value.toLowerCase().trim().split(/\s+/)
 const hits=rows.filter(r=>(limited===null||limited===r.i)&&(!filter.value||filter.value===r.b)&&terms.every(t=>[r.b,r.f,r.m,r.id,r.t,r.s,summary(r.d),r.m.includes('VIGO')?'MCT HgCdTe':'',r.f.includes('MPPC')?'SiPM':''].join(' ').toLowerCase().includes(t)))
 const boardHits=limited===null&&!filter.value?[...Object.values(guides),...counters].filter(r=>terms.every(t=>[r.name,r.why,r.limit].join(' ').toLowerCase().includes(t))):[]
 $('.strip span').textContent=hits.length+' catalog · '+boardHits.length+' guide'
 const products=boardHits.map(r=>link(r,r.name+'<span>'+r.why+'</span>')).join('')
 $('.rows').innerHTML=products+hits.map(r=>link(r,r.m+' '+r.id+'<span>'+r.b+' · '+r.f+(r.s?' · '+r.s:'')+(Object.keys(r.d).length?'<br>'+summary(r.d):'')+'</span>')).join('')||'<p>No matches.</p>'
 $('.rows').scrollTop=0
}
function openLibrary(i=null){
 limited=i;input.value='';filter.value=''
 $('#catalog h2').textContent=i===null?'Sensor library':'Group examples'
 search();library.showModal();library.scrollTop=0
}
input.oninput=filter.onchange=search
$('#library').onclick=()=>openLibrary()
$('#help').onclick=()=>$('#about').showModal()
for(const btn of document.querySelectorAll('.close'))btn.onclick=()=>btn.closest('dialog').close()
$('#export').textContent='Catalog CSV';$('#export').href='Photon-Genie.csv'
let state,undo=[]
function start(technical=false){state={technical,clues:{},revisions:[],prior:{},more:false,deep:false,checked:[],history:[],excluded:[],until:0,bands:{},details:{},avoid:{},extra:{}};undo=[];draw()}
$('#restart').onclick=()=>start(state.technical)
modeButton.onclick=()=>change(()=>{state.technical=!state.technical})
function change(fn){undo.push(structuredClone(state));fn();draw()}
function act(label,fn,parent=$('.actions')){
 const b=document.createElement('button');b.textContent=label;b.onclick=fn;parent.append(b)
}
function expression(n){
 portrait.dataset.face=n
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)portrait.animate([{translate:'0 0'},{translate:n===2?'0 -10px':'0 -4px'},{translate:'0 0'}],{duration:440})
}
function screen(label,title,content){
 panel.innerHTML='<small>'+label+'</small><h1 tabindex="-1">'+title+'</h1>'+content+'<div class="actions"></div>'
 $('h1').focus({preventScroll:true})
}
function draw(){
 modeButton.textContent=state.technical?'Find by application':'Identify a detector'
 panel.classList.remove('results')
 if(!state.technical)return guideScreen()

 const {history,excluded}=state
 const decision=decide(state)
 const {top,best,canAsk,guess}=decision
 const review=reviewQuestion(state,decision)
 const i=top.i,[band,name,t,models]=db[i]
 const all=rows.filter(r=>r.i===i)
 const wave=guess&&name.startsWith('Waveguide')
 const clues=state.bands[i]||[]
 const refined=wave?waveguide(all,clues):null
 const detail=state.details[i]||[]
 const avoid=state.avoid[i]||[]
 const focus=narrow(all,detail,avoid)
 const number=history.length+state.checked.length+Object.values(state.details).flat().length+Object.values(state.bands).flat().length+1
 const askMore=focus.next&&(!focus.exact||detail.length<(state.extra[i]||0))&&detail.length<(state.extra[i]||7)
 if(review){
  expression(1)
  screen(review.probe?'Question '+number:'Let me check',review.label,(review.hint?'<p class="hint">'+review.hint+'</p>':'')+'<div class="choices"></div>')
  answers.forEach((label,a)=>act(label,()=>change(()=>recordReview(state,review,a)), $('.choices')))
 }else if(guess&&!wave&&all.length>1&&askMore){
  expression(1)
  screen('Question '+number,promptFor(focus.next),'<div class="choices"></div>')
  answers.forEach((label,a)=>act(label,()=>change(()=>{state.details[i]=[...detail,{...focus.next,a}]}),$('.choices')))
 }else if(wave&&refined.cut){
  expression(1)
  screen('Question '+(number),'Is the frequency at least '+refined.cut+' GHz?','<div class="choices"></div>')
  answers.forEach((label,a)=>act(label,()=>change(()=>{state.bands[i]=[...clues,[refined.cut,a]]}),$('.choices')))
 }else if(wave&&!refined.possible.length){
  expression(1)
  screen('Outside this band','I couldn’t match that frequency.','<p>Check the frequency or explore the other waveguide bands.</p>')
  act('View waveguides',()=>{openLibrary();input.value='waveguide';search()})
  act('Keep going',()=>change(()=>{excluded.push(i);state.until=history.length+1}))
 }else if(guess){
  const ranked=wave?refined.possible:focus.ranked.map(x=>x.r)
  const sample=ranked[0]
  const research=t.includes('space')
  const specific=wave?ranked.length===1:all.length===1||focus.exact
  expression(sample?2:1)
  let intro=research?'Research instrument':specific?'My pick':'One example'
  const asked=new Set(detail.filter(q=>scale[q.a]).map(q=>q.key))
  const shown=sample?Object.fromEntries(Object.entries(sample.d)
    .filter(([key])=>!(sample.s.includes('pixels')&&['horizontal','vertical'].includes(key)))
    .sort(([a],[b])=>Number(asked.has(b))-Number(asked.has(a)))):{}
  const hints=summary(shown).split(' · ').filter(Boolean)
  const desc=sample?[sample.s,...hints].filter(Boolean).slice(0,4).join(' · '):''
  const title=!sample?'No matching model':specific?sample.id:name
  const trail=sample&&specific?sample.m+' · '+name:sample?sample.m+' '+sample.id:''
  const note=!sample?'Try changing your last answer.':!specific?'I can narrow this to a group. Several models may fit.':wave?'Check your exact frequency against the listed band.':all.length>1?'Check the test conditions before choosing a part.':''
  screen(intro,title,'<p>'+trail+'</p>'+(desc?'<p class="spec">'+desc+'</p>':'')+(note?'<p class="note">'+note+'</p>':'')+(sample?link(sample,research?'View instrument':'View product information'):''))
  if(!wave&&focus.next)act('Keep going',()=>change(()=>{state.extra[i]=detail.length+2}))
  else if(canAsk)act('Keep going',()=>change(()=>{state.until=history.length+2}))
  if(!wave&&sample&&ranked.length>1)act('Try another model',()=>change(()=>{state.avoid[i]=[...avoid,sample.id]}))
  if(excluded.length<db.length-1)act('Wrong guess',()=>change(()=>{excluded.push(i);state.until=history.length+1}))
  if(all.length>1)act('See all '+all.length+' examples',()=>openLibrary(i))
 }else if(!canAsk||history.length>=Math.max(20,state.until)&&history.length%5===0){
  expression(1)
  const options=possibilities(decision,history)
  screen('Still thinking','I’m not sure yet.',options.length?
   '<p>These groups fit some of your clues. You can explore their examples.</p>':
   '<p>There isn’t enough evidence for a clear match.</p>')
  for(const option of options)act(db[option.i][1],()=>openLibrary(option.i))
  if(canAsk)act('Keep going',()=>change(()=>{state.until=history.length+5}))
  act('View library',()=>openLibrary())
 }else{
  expression(history.length%3===0?0:1)
  screen('Question '+(number),qs[best].label,'<div class="choices"></div>')
  answers.forEach((label,a)=>act(label,()=>change(()=>{history.push([best,a])}),$('.choices')))
 }
 if(undo.length)act('Back',()=>{state=undo.pop();draw()})
}
function reviewAnswers(){
 const draft={...state.clues}
 screen('Review answers','What should I change?','<p>Change any answers below. I’ll keep the ones that still apply.</p><div id="edits"></div>')
 for(const [key,v] of Object.entries(draft)){
  const label=document.createElement('label')
  label.textContent=prompts[key]
  const field=document.createElement('select')
  answers.forEach((name,i)=>field.add(new Option(name,i,false,scale[i]===v)))
  field.onchange=()=>{draft[key]=scale[Number(field.value)]}
  label.append(field)
  $('#edits').append(label)
 }
 act('Apply changes',()=>{
  if(Object.keys(draft).every(k=>draft[k]===state.clues[k]))return draw()
  change(()=>{
   recordRevisions(state.revisions,state.clues,draft)
   state.clues=replayClues(draft,state.deep,state.revisions)
   state.more=false
  })
 })
 act('Cancel',draw)
}
function guideScreen(){
 const {clues,more}=state
 const {q,task,opts,note,extra,review,hint:context,cautious}=interview(clues,more,state.deep,state.revisions)
 const n=Object.keys(clues).length
 if(q){
  expression(n%3===0?0:1)
  const goal=Object.keys(clues).find(k=>clues[k]>0&&['picture','presence','temperature','light','airQuality','wireless','magnet','touch'].includes(k))
  const goals={picture:'Imaging',presence:'Motion or distance',light:'Light measurement',temperature:'Temperature',airQuality:'Air or gas',wireless:'Wireless signals',magnet:'Magnetic sensing',touch:'Touch sensing'}
  const summary=goal&&n>1?goals[goal]+' · Use Review answers to change direction.':''
  const hint=context||(n===0?'Think of a job you want a sensor to do.':q==='build'?'Choose No if you want something ready to use.':summary)
  screen(review?'Let me check':'Question '+(n+1),prompts[q],(hint?'<p class="hint">'+hint+'</p>':'')+'<div class="choices"></div>')
  answers.forEach((label,a)=>act(label,()=>change(()=>{recordRevisions(state.revisions,state.prior,{[q]:scale[a]});delete state.prior[q];clues[q]=scale[a];state.more=false}),$('.choices')))
 }else{
  expression(opts.length?2:1)
  panel.classList.add('results')
  const title=cautious?'Let’s check the fit':opts.length>1?'My suggestions':opts.length?'My suggestion':'Let’s check the setup'
  const items=opts.map(r=>'<li><div>'+link(r,r.name)+'<span class="kind">'+(r.build?'DIY':r.key==='sdr'?'USB receiver':r.professional||['gas','uvCamera'].includes(r.key)?'Professional':'Ready to use')+'</span></div><p>'+r.why+'</p><p class="limit">'+r.limit+(r.when?' '+r.when:'')+'</p></li>').join('')
  const continuation=!extra&&(opts.length||state.deep)?'<p class="limit">Keep going opens the technical finder. Back returns here.</p>':''
  screen(task,title,(note?'<p class="advice">'+note+'</p>':'')+(items?'<ol>'+items+'</ol>':'')+continuation)
  if(opts.length||state.deep)act('Keep going',()=>change(()=>{
   if(extra)state.more=true
   else state.technical=true
  }))
  if(!state.deep)act(opts.length?'Try another approach':'Keep going',()=>change(()=>{
   state.deep=opts.length?task:true
   state.more=false
   // Retain practical constraints but let the new task replace a mistaken branch.
   const retain=['build','outside','glass','phone','night','dark','allow','detail']
   state.clues=Object.fromEntries(Object.entries(clues).filter(([k])=>retain.includes(k)))
  }))
  if(!opts.length&&!state.deep)act('Try technical questions',()=>change(()=>{state.technical=true}))

 }
 if(n)act('Review answers',reviewAnswers)
 if(undo.length)act('Back',()=>{
  const last=state
  state=undo.pop()
  if(!state.technical&&state.deep===last.deep&&
     Object.keys(state.clues).every(k=>state.clues[k]===last.clues[k])){
   state.prior={...last.prior,...last.clues}
   state.revisions=[...last.revisions]
  }
  draw()
 })
}
start()
