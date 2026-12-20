// Run with node --test tests/tutorial.test.cjs. The actual game script runs in a
// lightweight DOM shim; this tests gameplay, persistence and generated UI, not layout.
const {test}=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const vm=require('node:vm')
const path=require('node:path')
const script=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8').match(/<script>([\s\S]*?)<\/script>/)[1]

function game(storage=new Map()){
 const nodes=new Map()
 function element(id){
  if(!nodes.has(id))nodes.set(id,{innerHTML:'',innerText:'',dataset:{},style:{},open:false,clientWidth:1100,clientHeight:830,
   getContext:()=>({}),setAttribute(){},showModal(){this.open=true},close(){this.open=false},querySelector(){return {textContent:''}}})
  return nodes.get(id)
 }
 const ctx=vm.createContext({console,document:{getElementById:element},localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},
  performance:{now:()=>0},requestAnimationFrame(){},setTimeout(){return 0},clearTimeout(){},devicePixelRatio:1,innerWidth:1440})
 vm.runInContext(script,ctx)
 return {run:code=>vm.runInContext(code,ctx),element,storage}
}
function buildSuggested(run,k){
 run(`tutorialBuild('${k}');if(!suggested('${k}').length)throw Error('No connected suggested site for ${k}');build(suggested('${k}')[0],suggested('${k}')[0])`)
 assert.equal(run(`of('${k}').some(r=>r.doors.length&&r.staff)`),true)
}
function advanceUntil(run,condition,limit=4000){
 const ok=run(`(()=>{for(let i=0;i<${limit};i++){if(${condition})return true;tick(.25);if(i%20===0)refresh()}return !!(${condition})})()`)
 assert.equal(ok,true,`Timed out: ${condition}`)
 run('refresh()')
}
test('blank estate follows first arrival through each real service and preserves lesson state',()=>{
 const {run,element,storage}=game()
 assert.equal(run('g.rooms.length'),0)
 assert.equal(run('g.jobs[0].who'),'Arthur McBride')
 assert.equal(run("categories()[1][1].includes('kiln')"),false)
 assert.equal(run('validEstate(g)'),true)
 run('begin();pace(0)')
 assert.match(element('tutorial').innerHTML,/A soul at the gate/)
 run('inspectJob(0)')
 assert.match(element('tutorial').innerHTML,/Reception/)
 for(const [index,k] of ['desk','seance','morgue','chapel'].entries()){
  buildSuggested(run,k)
  advanceUntil(run,`lessonCase(0).step>${index}`)
  assert.equal(run('g.serial'),1,'do not crowd the player during guided first funeral')
  assert.equal(run('validEstate(g)'),true)
 }
 buildSuggested(run,'grave')
 assert.equal(run("capacity(of('grave')[0])"),8)
 assert.match(element('tutorial').innerHTML,/The last wish/)
 run("focusWish(0);let plot=siteFor(lessonCase(0)).cells[0];let spot=all.find(i=>!g.tiles[i]&&!occupant(i)&&dist(i,plot)<=3);build(spot,spot)")
 advanceUntil(run,'lessonCase(0).peace')
 assert.match(element('tutorial').innerHTML,/Your first chapter/)
 run('changePanel(3,0)')
 assert.match(element('tutorial').innerHTML,/The guides/)
 run('changePanel(2,0);hireGuide()')
 assert.match(element('tutorial').innerHTML,/Renown/)
 run('changePanel(2,3);changePanel(1,0)')
 assert.match(element('tutorial').innerHTML,/Tend the estate/)
 run('save()')
 const loaded=game(storage)
 assert.equal(loaded.run('g.tutorial.steps[0]'),11)
 assert.match(loaded.element('tutorial').innerHTML,/Tend the estate/)
 assert.equal(loaded.run('speed'),0)
 assert.equal(loaded.run('validEstate(g)'),true)
})
test('skipping one chapter or all lessons releases arrival hold; chapter one is burial only',()=>{
 for(const all of [false,true]){
  const {run,element}=game()
  run('begin();pace(0)')
  run(`skipTutorial(${all})`)
  assert.equal(element('tutorial').innerHTML,'')
  advanceUntil(run,'g.serial===8')
  assert.equal(run("g.jobs.every(j=>j.k==='grave')"),true)
  run('for(let i=0;i<100;i++)tick(.25)')
  assert.equal(run('g.serial'),8)
  assert.equal(run('g.tutorial.all'),all)
  assert.equal(run('g.tutorial.skipped[0]'),!all)
  assert.equal(run('validEstate(g)'),true)
 }
})
test('cremation unlocks only after Blackmere; gardens and hill follow in order',()=>{
 const {run,element}=game()
 run('begin();pace(0);skipTutorial();openCremation();openGardens();openHill()')
 assert.equal(run('chapterIndex()'),0)
 // Drive the actual first eight funeral plans to completion. Pre-place tributes
 // around the recommended graveyard so each reserved grave receives its wish.
 for(const k of ['desk','seance','morgue','chapel','grave'])buildSuggested(run,k)
 run(`for(let k of ['rose','lamp','yew']){
   let r=of('grave')[0]
   for(let i of all.filter(i=>!g.tiles[i]&&!occupant(i)&&r.cells.some(c=>dist(i,c)===1)).slice(0,2)){tool=k;build(i,i)}
 }
 while(g.guides<4&&g.cash>=55)hireGuide()`)
 advanceUntil(run,'g.done.length===8',9000)
 run(`for(let j of haunts()){let k=j.w,spot=all.find(i=>!g.tiles[i]&&!occupant(i)&&dist(i,j.plot)<=reach(k));if(spot!==undefined&&g.cash>=price(k,1)){tool=k;build(spot,spot)}else dedicate(j.id)}`)
 assert.equal(run('g.won'),true)
 assert.equal(run('chapterProgress(0)'),8)
 assert.match(element('modal').innerHTML,/Begin the Crematorium/)
 run('openGardens()') // premature expansion rejected
 assert.equal(run('chapterIndex()'),0)
 run('openCremation();pace(0)')
 assert.equal(run('chapterIndex()'),1)
 assert.equal(run("categories()[1][1].includes('kiln')"),true)
 assert.match(element('tutorial').innerHTML,/Crematorium/)
 advanceUntil(run,'g.serial>g.cremationStart')
 assert.equal(run("lessonCase(g.cremationStart).k"),'kiln')
 assert.equal(run("destination(lessonCase(g.cremationStart))"),'urn')
 for(const k of ['kiln','urn'])buildSuggested(run,k)
 assert.match(element('tutorial').innerHTML,/The last wish/)
 assert.equal(run('validEstate(g)'),true)
 // Expansion gates and saved state are independently checked below; a real
 // cremation must carry through both the kiln and the urn wall.
 advanceUntil(run,'complete(lessonCase(g.cremationStart))',10000)
 run(`let j=lessonCase(g.cremationStart);if(!j.peace){let i=all.find(i=>!g.tiles[i]&&!occupant(i)&&dist(i,j.plot)<=3);tool=j.w;build(i,i)}`)
 assert.equal(run('lessonCase(g.cremationStart).peace'),true)
 assert.equal(run('cremationPeace()>=1'),true)
 assert.equal(run('validEstate(g)'),true)
 const snapshot=run('JSON.stringify(makeSaveSnapshot())')
 assert.equal(run(`!!parseSnapshot(${JSON.stringify(snapshot)}).data`),true)
 run('openGardens();openHill()')
 assert.equal(run('chapterIndex()'),1)
 // Expand burial/urn capacity as needed and honour wishes through real construction.
 run(`function investMemorial(k){
  if(of(k).some(r=>r.doors.length&&free(r)>0))return
  let w=3,h=k==='urn'?1:3
  for(let i of all){
   let x=X(i),y=Y(i)
   if(x+w>N||y+h>rows)continue
   let cells=area(i,P(x+w-1,y+h-1))
   if(cells.some(c=>g.tiles[c]||occupant(c))||!cells.some(c=>adj(c).some(n=>accessible.has(n))))continue
   if(g.cash<price(k,cells.length))return
   tool=k;build(i,cells.at(-1));return
  }
 }
 function tend(){
  for(let k of ['grave','urn',...(g.gardens?['garden']:[]),...(g.hill?['crypt','tomb']:[])])if(g.jobs.some(j=>destination(j)===k))investMemorial(k)
  if(g.guides<5&&g.cash>=140)hireGuide()
  for(let j of haunts().filter(j=>!serviceWish(j))){
   let k=j.w==='grove'?'yew':j.w
   let i=all.find(i=>!g.tiles[i]&&!occupant(i)&&dist(i,j.plot)<=reach(j.w))
   if(i!==undefined&&g.cash>=price(k,1)){tool=k;build(i,i)}else if(g.cash>=40)dedicate(j.id)
  }
 }`)
 const finished=run(`(()=>{for(let i=0;i<30000;i++){
  if(g.cremationWon)return true
  if(i%20===0)tend()
  tick(.25)
 }return false})()`)
 assert.equal(finished,true,`cremation chapter should complete through actual funerals; ${run('cremationPeace()')} at peace`)
 assert.equal(run('cremationPeace()>=8'),true)
 assert.match(element('modal').innerHTML,/Open Ashen Gardens/)
 run('openGardens();pace(0)')
 assert.equal(run('chapterIndex()'),2)
 assert.match(element('tutorial').innerHTML,/Funeral Pyre/)
 assert.match(run('chapters()'),/II · The Crematorium/)
 for(const k of ['pyre','garden'])buildSuggested(run,k)
 const gardenFinished=run(`(()=>{for(let i=0;i<45000;i++){
  if(g.gardenWon)return true
  if(i%20===0)tend()
  tick(.25)
 }return false})()`)
 assert.equal(gardenFinished,true,`garden chapter should complete through actual funerals; ${run('gardenPeace()')} at peace`)
 assert.match(element('modal').innerHTML,/Open Hollow Hill/)
 run('openHill();pace(0)')
 assert.equal(run('chapterIndex()'),3)
 assert.match(element('tutorial').innerHTML,/Confessional/)
 assert.match(run('chapters()'),/III · Ashen Gardens/)
 for(const k of ['confession','embalm','shrine','crypt','tomb'])buildSuggested(run,k)
 assert.match(element('tutorial').innerHTML,/Wishes during the service/)
 run("install(of('chapel')[0].id,'organ');if(pendingEdit)applyRoomEdit()")
 assert.match(element('tutorial').innerHTML,/Communion and redemption/)
 run('changePanel(2,1)')
 assert.match(element('tutorial').innerHTML,/Tend the estate/)
 assert.equal(run('validEstate(g)'),true)
 run('skipTutorial(true);refresh()')
 assert.equal(element('tutorial').innerHTML,'')
})
test('v8 snapshots migrate instead of discarding estate or previously opened districts',()=>{
 const {run}=game()
 const old=run(`(()=>{let estate=JSON.parse(JSON.stringify(g));estate.version=8;delete estate.tutorial;delete estate.cremation;delete estate.cremationWon;delete estate.legacyCampaign;return JSON.stringify({format:saveFormat,version:8,savedAt:Date.now(),estate})})()`)
 const result=run(`parseSnapshot(${JSON.stringify(old)})`)
 assert.equal(result.data.estate.version,9)
 assert.equal(result.data.estate.legacyCampaign,true)
 assert.equal(result.data.estate.tutorial.all,true)
 assert.equal(result.data.estate.jobs[0].who,'Arthur McBride')
 const prior=JSON.parse(old).estate
 prior.won=true;prior.gardens=true;prior.gardenStart=prior.serial
 const migrated=game(new Map([['anttea.necropolis.estate.8',JSON.stringify(prior)]]))
 assert.equal(migrated.run('chapterIndex()'),2)
 assert.equal(migrated.run('g.cremationWon'),true)
 assert.match(migrated.run('chapters()'),/Carried forward/)
 assert.equal(migrated.run('validEstate(g)'),true)
})
