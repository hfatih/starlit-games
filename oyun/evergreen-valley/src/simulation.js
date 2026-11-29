import { catalog, seasons } from './data.js'
export { catalog }
const {crops, animals, items, buildings, recipes, research, npcs} = catalog
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))
const count = (store,id) => store[id] || 0
const has = (s,id) => s.research.includes(id)
const nearby = (p,x,z,range) => Math.hypot(p.x-x,p.z-z) <= range
const ok = message => ({ok:true,message})
const no = message => ({ok:false,message})
const xp = (s,skill,amount=1) => { s.skills[skill] += amount }
const level = (s,skill) => Math.min(15, Math.floor(Math.sqrt(s.skills[skill]/18)))
const fmt = n => Math.round(n)
const have = (store,requirements) => Object.entries(requirements).every(([id,n])=>count(store,id)>=n)
function add(store,id,n) {
  store[id]=Math.max(0,count(store,id)+n)
  if (!store[id]) delete store[id]
}
function transfer(store, goods, multiplier) {
  for(const [id,n] of Object.entries(goods)) add(store,id,n*multiplier)
}
function spend(s,n) { s.money-=n; s.stats.spent+=n }
function earn(s,n) { s.money+=n; s.stats.earned+=n }
function chance(seed){
  let v=Math.imul(seed^(seed>>>16),0x45d9f3b)
  v=Math.imul(v^(v>>>16),0x45d9f3b)
  return ((v^(v>>>16))>>>0)/4294967296
}
function rand(s){return chance(++s.sequence + s.worldSeed)}
const seasonLength=14
const seasonIndex = day => Math.floor((day-1)/seasonLength)%4
const seasonId = day => seasons[seasonIndex(day)][0]
const weatherTables = [
  ['sunny','sunny','cloudy','rain','wind','fog','rain','storm'],
  ['sunny','sunny','sunny','heat','wind','cloudy','rain','storm'],
  ['sunny','cloudy','rain','heavyRain','fog','wind','sunny','cloudy'],
  ['snow','snow','cloudy','fog','sunny','wind','snow','cloudy'],
]
const weatherLabels={sunny:'Güneşli',cloudy:'Bulutlu',rain:'Yağmurlu',heavyRain:'Sağanak',storm:'Fırtınalı',fog:'Sisli',snow:'Karlı',heat:'Sıcak hava',wind:'Rüzgârlı'}
function weatherId(s) {
  if(s.day===1)return 'sunny'
  const options=weatherTables[seasonIndex(s.day)]
  return options[Math.floor(chance(s.worldSeed+s.day*31)*options.length)]
}
export function envFor(s) {
  const season=seasons[seasonIndex(s.day)], w=weatherId(s)
  const minute=Math.floor(s.minutes)%60, hour=Math.floor(s.minutes/60)
  const daylight=clamp(Math.sin((s.minutes-345)*Math.PI/840)*1.35,0,1)
  return {day:s.day,dayOfSeason:(s.day-1)%seasonLength+1,season:season[1],seasonId:season[0],weather:weatherLabels[w],weatherId:w,hour,minute,time:String(hour).padStart(2,'0')+':'+String(minute).padStart(2,'0'),daylight,light:daylight}
}
function newPlot(id,x,z,i=0) {
  return {id,x,z,tilled:false,crop:null,growth:0,moisture:54,fertility:68,quality:1,weeds:0,pests:0,
    nitrogen:65,phosphorus:64,potassium:60,organic:48,ph:6.3+[0,.2,.3,-.1][i%4],soil:['tınlı','kumlu','killi','tınlı'][i%4],previous:null}
}
function makeAnimal(s,species,genetics=1) {
  const i=s.animals.length
  return {id:'a'+s.nextId++,species,x:-23+(i%4)*1.25,z:9+Math.floor(i/4)%4*1.2,
    hunger:83,thirst:84,health:95,happiness:83,age:5,product:0,progress:.2,genetics,breedDay:0}
}
export function createGame() {
  const s={version:1,worldSeed:Math.floor(Math.random()*1000000),sequence:0,nextId:20,day:1,minutes:490,
    money:180,stamina:100,player:{x:0,z:16,yaw:0,pitch:0},selectedSeed:'wheat',selectedTool:'hand',driving:null,
    inventory:{seed_wheat:6,seed_carrot:3,seed_lettuce:2,feed:4,fertilizer:2,wood:8,stone:4},
    quality:{},storage:{},cargo:{},plots:[],animals:[],buildings:[],vehicles:[{id:'tractor-1',type:'tractor',x:-10,z:14,yaw:0,fuel:82,condition:94,cargo:{},attachment:'cultivator'}],
    queue:[],output:{},research:[],relationships:{},talkDays:{},giftDays:{},discovered:['farm'],contracts:[],villageLevel:0,
    skills:{farm:0,animals:0,machinery:0,craft:0,fish:0,business:0,explore:0,social:0},
    stats:{harvested:0,earned:0,spent:0,sold:0,crafted:0,contracts:0,fish:0,planted:0,watered:0,adopted:0,built:0,research:0,maintained:0},
    market:{},story:[],lastGather:{},resources:{},notifications:[],debt:0,insured:false,policyUntil:0,workers:0,
    tools:{till:100,water:100,harvest:100},workshopLevel:0}
  for(let row=0;row<3;row++)for(let col=0;col<4;col++) s.plots.push(newPlot('p'+(row*4+col),-8+col*3,3+row*3,col))
  const starters=[[0,'wheat',1],[1,'wheat',.68],[2,'carrot',.46],[4,'lettuce',.84],[5,'carrot',.38],[8,'wheat',1]]
  for(const [i,crop,growth] of starters) Object.assign(s.plots[i],{crop,growth,tilled:true,moisture:76,quality:1.14})
  s.plots[9].tilled=true
  s.animals.push(makeAnimal(s,'chicken'))
  s.animals[0].product=1
  return s
}
export function weightOf(store) { return Object.entries(store).reduce((sum,[id,n])=>sum+(items[id]?.weight??1)*n,0) }
export const capacity = s => 75+(has(s,'logistics')?40:0)+level(s,'explore')*2
function fits(s,goods) { return weightOf(s.inventory)+weightOf(goods)<=capacity(s)+.001 }
function bestValue(s,id) {
  const crop=crops[id], item=items[id]
  if(!item)return 0
  const key=[...id].reduce((n,c)=>n+c.charCodeAt(0)*19,0)
  const daily=.9+chance(s.worldSeed+key+s.day*13)*.26
  const seasonal=crop&&!crop.seasons.includes(seasonId(s.day))?1.22:1
  return item.base*daily*seasonal*clamp(1-count(s.market,id)*.025,.58,1.25)
}
export function priceFor(s,id) {
  return items[id]?Math.max(1,Math.round(bestValue(s,id)*(has(s,'logistics')?1.12:1)*(1+level(s,'business')*.012)*(s.quality[id]||1)*(items[id].buyable?.55:1))):0
}
export function buyPrice(s,id){
  if(!items[id]?.buyable)return 0
  return Math.max(1,Math.ceil(items[id].base*(1-clamp(s.relationships.leyla||0,0,50)*.002)))
}
export const storyQuests=[
  {id:'firstHarvest',name:'İlk hasat',description:'Olgunlaşmış bir parseli hasat et.',stat:'harvested',goal:1,reward:30},
  {id:'firstSale',name:'Pazarın yolu',description:'Pazarda üç ürün sat.',stat:'sold',goal:3,reward:40},
  {id:'firstLoaf',name:'Ustalığın ilk adımı',description:'Atölyede iki üretimi tamamla.',stat:'crafted',goal:2,reward:65},
  {id:'firstBuild',name:'Çiftliği büyüt',description:'Bir çiftlik yapısı inşa et.',stat:'built',goal:1,reward:95},
  {id:'villageTrade',name:'Vadinin tedarikçisi',description:'Dört sipariş teslim et.',stat:'contracts',goal:4,reward:160},
]
const contractPool=['wheat','carrot','egg','potato','lettuce','bread','corn','flour','wool','milk','onion','honey']
export function currentContracts(s) {
  const week=Math.floor((s.day-1)/7), season=Math.floor((s.day-1)/seasonLength)
  const d=contractPool[s.day===1?0:Math.floor(chance(s.worldSeed+s.day*29)*contractPool.length)]
  const w=contractPool[(week+5)%contractPool.length], f=contractPool[(season+2)%contractPool.length]
  return [
    {id:'day'+s.day,name:'Pazar tezgâhı',item:d,qty:2+Math.floor(s.day/4)%3,reward:items[d].base*3+18+s.villageLevel*2,expires:s.day},
    {id:'week'+week,name:'Köy kooperatifi',item:w,qty:3+week%4,reward:items[w].base*(5+week%4)+40,expires:(week+1)*7},
    {id:'season'+season,name:'Mevsim şenliği',item:f,qty:7+season%5,reward:items[f].base*(9+season%5)+75,expires:(season+1)*seasonLength},
  ].filter(c=>!s.contracts.includes(c.id))
}
const street=[
  [-8,-15,12,-15],[-12,-15,-5,-15],[2,-24,4,-15],[4,-25,9,-15],[-4,-15,4,-15],
]
export function npcPosition(s,id) {
  const n=npcs[id]; if(!n)return {x:0,z:0}
  const i=Object.keys(npcs).indexOf(id), [hx,hz,wx,wz]=street[i]
  const t=(s.minutes+i*17)%1440
  // Follow the village road from home to work and back, with a short midday walk.
  const work=t<390||t>1160?0:t<510?(t-390)/120:t<1010?1:(1160-t)/150
  const stroll=t>=510&&t<1010?Math.sin((t-510)/80+i)*.55:0
  const middleZ=-15
  const distX=Math.abs(wx-hx), distZ=Math.abs(middleZ-hz), total=distX+distZ||1, traveled=work*total
  return {x:hx+Math.sign(wx-hx)*Math.max(0,traveled-distZ)+stroll,z:hz+Math.sign(middleZ-hz)*Math.min(distZ,traveled)+(wz-middleZ)*work}
}
function shelter(s,p,id,r) {return s.buildings.some(b=>b.type===id&&nearby(b,p.x,p.z,r))}
function capacityAnimals(s) { return 3+s.buildings.reduce((n,b)=>n+(b.type==='coop'?4:b.type==='barn'?8:0),0) }
function tick(s,minutes) {
  const days=minutes/1440, weather=weatherId(s), season=seasonId(s.day)
  const rainy=['rain','heavyRain','storm'].includes(weather)
  for(const p of s.plots) {
    const protectedPlot=shelter(s,p,'greenhouse',5)
    const irrigated=shelter(s,p,'irrigation',7)
    const oldMoisture=p.moisture
    const waterRate=irrigated?48:rainy&&!protectedPlot?55:weather==='heat'?-38:-20
    p.moisture=clamp(p.moisture+days*waterRate,0,100)
    if(!p.crop||p.growth>=1)continue
    const crop=crops[p.crop]
    const hydration=clamp((oldMoisture+p.moisture)/2/crop.water,0,1.15)
    const soilMatch=p.soil===crop.soil?1.12:.95
    const preferredPh=crop.shape==='berry'?5.7:crop.shape==='leaf'?6.6:6.25
    const acidity=clamp(1-Math.abs(p.ph-preferredPh)*.13,.65,1)
    const nutrient=clamp((p.fertility*.43+Math.min(p.nitrogen,p.phosphorus,p.potassium)*.43+p.organic*.14)*.016*acidity,.30,1.16)
    const climate=protectedPlot||crop.seasons.includes(season)?1:.16
    const progress=days/crop.days*hydration*soilMatch*nutrient*climate*(1-p.weeds*.26-p.pests*.3)*(has(s,'botany')?1.15:1)
    p.growth=Math.min(1,p.growth+progress)
    p.weeds=clamp(p.weeds+days*.065,0,1)
    p.pests=clamp(p.pests+days*(weather==='heat'?.085:.02),0,.7)
    p.quality=clamp(.76+hydration*.18+nutrient*.14+(soilMatch-1)*.2+(has(s,'soil')?.13:0)-p.pests*.12, .7,1.5)
  }
  for(const a of s.animals) {
    const foodRate=has(s,'nutrition')?11:16
    a.hunger=clamp(a.hunger-days*foodRate,0,100)
    a.thirst=clamp(a.thirst-days*(weather==='heat'?22:15),0,100)
    const cared=Math.min(a.hunger,a.thirst)>25
    a.health=clamp(a.health+days*(cared?3:-10),10,100)
    a.happiness=clamp(a.happiness+days*(cared?2:-12),5,100)
    if(cared) {
      const seasonal=(season==='winter'&&['bee','chicken','duck'].includes(a.species)&&!s.buildings.some(b=>b.type==='coop'))?.57:1
      a.progress+=days/animals[a.species].days*a.genetics*(a.happiness/150+.4)*seasonal
      const n=Math.floor(a.progress); a.product=Math.min(8,a.product+n); a.progress-=n
    }
    a.age+=days
  }
  // Each facility runs its first job. Jobs behind it consume leftover time in order.
  const remainingByFacility={}
  for(const job of s.queue) {
    const r=recipes[job.recipe], station=r.facility||r.boost||'public'
    const available=remainingByFacility[station]??minutes
    const used=Math.min(available,job.remaining)
    job.remaining-=used; remainingByFacility[station]=available-used
    if(job.remaining<=.00001){
      if(fits(s,r.output)) transfer(s.inventory,r.output,1)
      else transfer(s.output,r.output,1)
      s.stats.crafted++; xp(s,'craft',4)
      s.notifications.push(Object.keys(r.output).map(id=>items[id].name).join(', ')+' hazır.')
    }
  }
  s.queue=s.queue.filter(j=>j.remaining>.00001)
  s.stamina=clamp(s.stamina+minutes*.003,0,100)
  s.notifications=s.notifications.slice(-8)
}
function nextDay(s) {
  s.day++;s.minutes=0
  for(const [id,n] of Object.entries(s.market)){s.market[id]=n*.53;if(s.market[id]<.1)delete s.market[id]}
  s.contracts=s.contracts.filter(id=>id==='week'+Math.floor((s.day-1)/7)||id==='season'+Math.floor((s.day-1)/seasonLength))
  if(s.debt)s.debt=Math.ceil(s.debt*1.005)
  if(s.insured&&s.day>(s.policyUntil||0))s.insured=false
  if(weatherId(s)==='storm'){
    const damaged=s.plots.filter(p=>p.crop&&!shelter(s,p,'greenhouse',5))
    for(const p of damaged)p.growth=Math.max(.01,p.growth*.94)
    if(damaged.length&&s.insured){
      earn(s,damaged.length*8)
      s.notifications.push('Fırtına tazminatı · +'+damaged.length*8+' ₺')
    }
  }
  if(s.workers){
    const paid=Math.min(s.workers,Math.floor(s.money/8))
    if(paid<s.workers)s.notifications.push('Ücreti karşılanamayan çalışanlar ayrıldı.')
    s.workers=paid;spend(s,paid*8)
    const dry=s.plots.filter(p=>p.crop&&p.moisture<90).sort((a,b)=>a.moisture-b.moisture)
    for(const p of dry.slice(0,paid*2))p.moisture=95
    const thirsty=[...s.animals].sort((a,b)=>Math.min(a.hunger,a.thirst)-Math.min(b.hunger,b.thirst))
    for(const a of thirsty.slice(0,paid)){
      a.thirst=100
      if(a.hunger<90&&count(s.inventory,'feed')){add(s.inventory,'feed',-1);a.hunger=100}
    }
  }
}
function advanceMinutes(s,n) {
  while(n>.000001){
    const delta=Math.min(n,1440-s.minutes,120)
    tick(s,delta);s.minutes+=delta;n-=delta
    if(s.minutes>=1439.999999)nextDay(s)
  }
}
export function advance(s,seconds){
  if(Number.isFinite(seconds)&&seconds>0)advanceMinutes(s,seconds*6)
}
function plotAction(s,action,payload) {
  const p=s.plots.find(o=>o.id===payload.id)
  if(!p)return no('Parsel bulunamadı.')
  if(action==='inspect')return ok('Toprak '+p.soil+' · pH '+p.ph.toFixed(1)+' · Nem %'+fmt(p.moisture)+' · Verim %'+fmt(p.fertility)+' · N/P/K '+[p.nitrogen,p.phosphorus,p.potassium].map(fmt).join('/')+' · Ot %'+fmt(p.weeds*100)+' · Zararlı %'+fmt(p.pests*100))
  if(s.stamina<2)return no('Enerjin azaldı. Çiftlik evinde dinlen.')
  if(s.tools[action]===0)return no('Alet yıprandı. Atölyede bakım yaptır.')
  let message
  switch(action){
    case 'till':
      if(p.crop)return no('Ekili parsel sürülemez.')
      if(p.tilled)return no('Toprak ekime hazır.')
      p.tilled=true;p.weeds=0;p.pests=0;message='Toprak sürüldü.';break
    case 'plant': {
      const id=payload.seed||s.selectedSeed, crop=crops[id]
      if(!crop)return no('Bir tohum seç.')
      if(!p.tilled||p.crop)return no('Boş ve sürülmüş bir parsel gerekli.')
      if(!count(s.inventory,'seed_'+id))return no(crop.name+' tohumu kalmadı.')
      if(!crop.seasons.includes(seasonId(s.day))&&!shelter(s,p,'greenhouse',5))return no('Bu tohum için uygun mevsim veya sera gerekli.')
      add(s.inventory,'seed_'+id,-1);p.crop=id;p.growth=.008;p.quality=1
      p.fertility=clamp(p.fertility+(p.previous===id?-5:p.previous?4:0),15,100)
      s.stats.planted++;message=crop.name+' ekildi.';break
    }
    case 'water':
      if(p.moisture>=96)return no('Toprak yeterince nemli.')
      p.moisture=Math.min(100,p.moisture+52);s.stats.watered++;message='Sulandı · Nem %'+fmt(p.moisture);break
    case 'fertilize':
      if(!count(s.inventory,'fertilizer'))return no('Çantanda gübre yok.')
      add(s.inventory,'fertilizer',-1);for(const key of ['fertility','nitrogen','phosphorus','potassium','organic'])p[key]=Math.min(100,p[key]+(has(s,'organics')?33:20))
      message='Toprak gübrelendi.';break
    case 'weed':
      if(p.weeds<.01&&p.pests<.01)return no('Parsel temiz.')
      p.weeds=0;p.pests=0;message='Yabani ot ve zararlılar temizlendi.';break
    case 'harvest': {
      if(!p.crop||p.growth<.999999)return no('Henüz hasada hazır değil.')
      const id=p.crop,crop=crops[id],amount=2+(p.quality>1.1?1:0)+(level(s,'farm')>=3?1:0)
      if(!fits(s,{[id]:amount}))return no('Çantada yeterli yer yok.')
      const previous=count(s.inventory,id)
      s.quality[id]=((s.quality[id]||1)*previous+p.quality*amount)/(previous+amount)
      add(s.inventory,id,amount);s.stats.harvested+=amount;p.previous=id;p.crop=null;p.growth=0;p.tilled=false
      for(const key of ['fertility','nitrogen','phosphorus','potassium'])p[key]=Math.max(12,p[key]-crop.nutrients*(key==='nitrogen'?4:2))
      p.organic=Math.max(12,p.organic-1);xp(s,'farm',3);message=amount+' '+crop.name+' hasat edildi.';break
    }
  }
  s.stamina=clamp(s.stamina-1.8,0,100)
  if(Object.hasOwn(s.tools,action))s.tools[action]=Math.max(0,s.tools[action]-.6)
  xp(s,'farm');return ok(message)
}
function trade(s, action, p) {
  const item=items[p.id],qty=p.qty??1
  if(!item||!Number.isSafeInteger(qty)||qty<1||qty>999)return no('Geçerli bir miktar seç.')
  if(action==='buy'){
    const price=buyPrice(s,p.id)*qty
    if(!price)return no('Bu ürün dükkânda satılmıyor.')
    if(s.money<price)return no('Yeterli paran yok.')
    if(!fits(s,{[p.id]:qty}))return no('Çantada yer yok.')
    spend(s,price);add(s.inventory,p.id,qty)
    return ok(qty+' '+item.name+' alındı · −'+price+' ₺')
  }
  if(count(s.inventory,p.id)<qty)return no('Çantandaki miktar yetersiz.')
  const value=priceFor(s,p.id)*qty
  add(s.inventory,p.id,-qty);earn(s,value);s.stats.sold+=qty
  s.market[p.id]=count(s.market,p.id)+qty;xp(s,'business',qty)
  return ok(qty+' '+item.name+' satıldı · +'+value+' ₺')
}
function animalAction(s,action,p) {
  const species=animals[p.id]
  if(action==='adopt'){
    if(!species)return no('Hayvan türü bulunamadı.')
    if(s.money<species.cost)return no('Satın almak için para yetersiz.')
    if(s.animals.length>=capacityAnimals(s))return no('Kümes veya ahır inşa ederek yer aç.')
    spend(s,species.cost);s.animals.push(makeAnimal(s,p.id));s.stats.adopted++;xp(s,'animals',4)
    return ok(species.name+' çiftliğe geldi.')
  }
  const a=s.animals.find(o=>o.id===p.id)
  if(!a)return no('Hayvan bulunamadı.')
  switch(action){
    case 'feed':
      if(a.hunger>=99)return no('Hayvan tok.')
      if(!count(s.inventory,'feed'))return no('Çantanda yem kalmadı.')
      add(s.inventory,'feed',-1);a.hunger=100;a.happiness=Math.min(100,a.happiness+6);break
    case 'waterAnimal':
      if(a.thirst>=99)return no('Suluğu dolu.')
      a.thirst=100;a.happiness=Math.min(100,a.happiness+2);break
    case 'collect': {
      if(a.product<1)return no('Toplanacak ürün henüz hazır değil.')
      const id=animals[a.species].produce,n=a.product
      if(!fits(s,{[id]:n}))return no('Çantada yer yok.')
      add(s.inventory,id,n);a.product=0;xp(s,'animals',3)
      return ok(n+' '+items[id].name+' toplandı.')
    }
    case 'vet':
      if(a.health>=99)return no('Hayvanın sağlığı yerinde.')
      if(s.money<15)return no('Veteriner muayenesi 15 ₺.')
      spend(s,15);a.health=100;break
    case 'breed': {
      if(!has(s,'husbandry'))return no('Hayvan genetiği araştırması gerekli.')
      if(s.animals.length>=capacityAnimals(s))return no('Yavruya yer açmak için ahır veya kümes kur.')
      if(a.age<3||a.breedDay>s.day||a.health<60||a.happiness<55)return no('Bu hayvan henüz çiftleşmeye hazır değil.')
      const mate=s.animals.find(b=>b.id!==a.id&&b.species===a.species&&b.age>=3&&b.breedDay<=s.day&&b.health>=60&&b.happiness>=55)
      if(!mate)return no('Sağlıklı ve yetişkin ikinci bir '+animals[a.species].name.toLocaleLowerCase('tr')+' gerekli.')
      if(count(s.inventory,'feed')<2)return no('İki yem gerekli.')
      add(s.inventory,'feed',-2);const baby=makeAnimal(s,a.species,clamp((a.genetics+mate.genetics)/2+.02+rand(s)*.1,1,1.65))
      baby.age=0;baby.breedDay=s.day+3;baby.progress=0
      a.breedDay=s.day+3;mate.breedDay=s.day+3;s.animals.push(baby);xp(s,'animals',6)
      return ok(animals[a.species].name+' yavrusu sürüye katıldı.')
    }
  }
  xp(s,'animals');return ok({feed:'Hayvan beslendi.',waterAnimal:'Suluğu dolduruldu.',vet:'Veteriner bakımı tamamlandı.'}[action])
}
function build(s,p) {
  const b=buildings[p.id],x=Math.round(p.x*2)/2,z=Math.round(p.z*2)/2
  if(!b)return no('Yapı bulunamadı.')
  if(!Number.isFinite(x)||!Number.isFinite(z))return no('İnşa için bir yer seç.')
  if(b.requires&&!has(s,b.requires))return no(research[b.requires].name+' araştırması gerekli.')
  if(s.money<b.cost||!have(s.inventory,b.materials))return no('İnşaat için para veya malzeme yetersiz.')
  if(Math.hypot(x,z)>75)return no('Çiftlik sınırına daha yakın bir yer seç.')
  const radius=p.id==='field'?2.15:1.8
  const sites=p.id==='field'?[[-1.5,-1.5],[1.5,-1.5],[-1.5,1.5],[1.5,1.5]].map(([dx,dz])=>({x:x+dx,z:z+dz})):[{x,z}]
  if(sites.some(pos=>s.plots.some(o=>nearby(o,pos.x,pos.z,radius))||s.buildings.some(o=>nearby(o,pos.x,pos.z,3.7))||s.vehicles.some(o=>nearby(o,pos.x,pos.z,2))))return no('Bu alanda başka bir yapı, tarla veya araç var.')
  if([[-18,-4,6],[11,7,4.7],[12,-20,5],[-12,-22,5],[-23,10,5]].some(([a,b,r])=>nearby({x:a,z:b},x,z,r)))return no('Mevcut yapıdan uzak bir alan seç.')
  spend(s,b.cost);transfer(s.inventory,b.materials,-1)
  s.buildings.push({id:'b'+s.nextId++,type:p.id,x,z,yaw:Number.isFinite(p.yaw)?p.yaw:0,level:1})
  if(p.id==='field')for(const pos of sites)s.plots.push(newPlot('p'+s.nextId++,pos.x,pos.z,s.plots.length))
  s.stats.built++;xp(s,'craft',8);return ok(b.name+' tamamlandı.')
}
function manufacture(s,id) {
  const r=recipes[id]
  if(!r)return no('Üretim tarifi bulunamadı.')
  if(r.facility&&!s.buildings.some(b=>b.type===r.facility))return no(buildings[r.facility].name+' inşa etmelisin.')
  if(s.queue.length>=4+s.buildings.length+s.workshopLevel)return no('Üretim kuyruğu dolu.')
  if(!have(s.inventory,r.input))return no('Gerekli malzemeler eksik.')
  transfer(s.inventory,r.input,-1)
  const boosted=r.boost&&s.buildings.some(b=>b.type===r.boost)
  s.queue.push({id:'j'+s.nextId++,recipe:id,remaining:Math.ceil(r.time*(boosted?.68:1)/(1+level(s,'craft')*.035+s.workshopLevel*.12))})
  return ok(r.name+' sıraya alındı.')
}
function claimStory(s,id) {
  const quest=storyQuests.find(q=>!s.story.includes(q.id))
  if(!quest||quest.id!==id||s.stats[quest.stat]<quest.goal)return no('Görev hedefi henüz tamamlanmadı.')
  earn(s,quest.reward);s.story.push(id);return ok(quest.name+' tamamlandı · +'+quest.reward+' ₺')
}
function gather(s,action) {
  const now=s.day*1440+s.minutes
  const wait={fish:30,forage:40,mine:55}[action]
  if(s.lastGather[action]+wait>now)return no('Bölgeyi dinlendir · '+Math.ceil(s.lastGather[action]+wait-now)+' oyun dakikası.')
  if(s.stamina<4)return no('Önce evde dinlenmelisin.')
  const pick=chance(s.sequence+1+s.worldSeed),season=seasonId(s.day),w=weatherId(s)
  let goods
  if(action==='fish'){
    const rare=.025+level(s,'fish')*.014+(w==='rain'||w==='snow'?.055:0)
    const id=pick<rare?'char':pick<.32?(season==='winter'?'char':'trout'):pick<.68?'perch':'carp'
    goods={[id]:1}
  }else if(action==='forage')goods=pick<.035?{relic:1}:pick<.24?{wood:2,seed_mint:1}:{wood:3}
  else goods=pick<.26?{ore:2,stone:1}:{stone:3}
  if(!fits(s,goods))return no('Çantada yeterli yer yok.')
  s.sequence++;transfer(s.inventory,goods,1);s.lastGather[action]=now;s.stamina-=4;xp(s,action==='fish'?'fish':'explore',3)
  if(action==='fish')s.stats.fish++
  return ok(Object.entries(goods).map(([id,n])=>n+' '+items[id].name).join(' + ')+' elde edildi.')
}
function transport(s,action,p) {
  const requested=p.vehicleId||s.driving||p.id
  const vehicle=s.vehicles.find(v=>v.id===requested)||s.vehicles[0]
  const model=catalog.vehicles[vehicle?.type]
  if(!vehicle)return no('Araç bulunamadı.')
  switch(action){
    case 'drive':
      if(s.driving)return no('Zaten araçtasın.')
      if(vehicle.fuel<=0||vehicle.condition<=0)return no('Araç için yakıt ve bakım gerekli.')
      s.driving=vehicle.id;return ok(model.name+' kullanılıyor.')
    case 'exit':
      if(!s.driving)return no('Araçta değilsin.')
      s.driving=null;return ok('Araçtan indin.')
    case 'refuel': {
      if(vehicle.fuel>=99.9)return no('Yakıt deposu dolu.')
      const useFuel=count(s.inventory,'fuel')>0,fee=Math.ceil((100-vehicle.fuel)*.45)
      if(!useFuel&&s.money<fee)return no('Yakıt için '+fee+' ₺ gerekli.')
      if(useFuel)add(s.inventory,'fuel',-1);else spend(s,fee)
      vehicle.fuel=useFuel?Math.min(100,vehicle.fuel+45):100;return ok('Araca yakıt dolduruldu.')
    }
    case 'repair': {
      const fee=Math.max(3,Math.ceil((100-vehicle.condition)*.35/(has(s,'engineering')?2:1))+3)
      if(s.money<fee)return no('Bakım için '+fee+' ₺ gerekli.')
      spend(s,fee);vehicle.condition=100;for(const id of Object.keys(s.tools))s.tools[id]=100
      s.stats.maintained++;xp(s,'machinery',2);return ok('Makine ve el aletleri bakımdan geçti.')
    }
    case 'attachment':
      if(!['tractor','heavyTractor'].includes(vehicle.type))return no('Bu aracın ekipmanı sabit.')
      if(!['cultivator','seeder','harvester','sprayer'].includes(p.attachment))return no('Ekipman seç.')
      if(p.attachment!=='cultivator'&&!has(s,'engineering'))return no('Makine ustalığı araştırması gerekli.')
      vehicle.attachment=p.attachment;return ok('Traktör ekipmanı değiştirildi.')
    case 'tractorWork': {
      if(!s.driving||vehicle.fuel<.8||vehicle.condition<=0)return no('Çalışır durumda traktöre bin.')
      const x=Number.isFinite(p.x)?p.x:vehicle.x,z=Number.isFinite(p.z)?p.z:vehicle.z
      const action={cultivator:'till',seeder:'plant',harvester:'harvest',sprayer:'water'}[vehicle.attachment]||'till'
      if(!model.attachment)return no('Bu araç yük taşır. Envanterden kasayı kullan.')
      const radius=(has(s,'engineering')?5.1:3.8)+(vehicle.type==='heavyTractor'?1.5:0)
      const targets=s.plots.filter(plot=>nearby(plot,x,z,radius))
      let n=0
      for(const plot of targets){
        const previous=s.stamina;s.stamina=100
        const result=plotAction(s,action,{id:plot.id});s.stamina=previous
        if(result.ok)n++
      }
      if(!n)return no('Uygun bir parselin yanına sür.')
      vehicle.fuel=Math.max(0,vehicle.fuel-.8);vehicle.condition=Math.max(0,vehicle.condition-.18)
      xp(s,'machinery',n*2);return ok(n+' parsel işlendi.')
    }
  }
}
function storageAction(s,action,p){
  const qty=p.qty??1
  if(!items[p.id]||!Number.isSafeInteger(qty)||qty<=0)return no('Geçerli bir eşya ve miktar seç.')
  const unload=action==='withdraw'||action==='unloadCargo'||action==='collectOutput'
  const cargo=action==='loadCargo'||action==='unloadCargo'
  const vehicle=s.vehicles.find(v=>v.id===(p.vehicleId||s.driving))||s.vehicles[0]
  const container=cargo?vehicle.cargo:action==='collectOutput'?s.output:s.storage
  const limit=cargo?catalog.vehicles[vehicle.type].cargo:s.buildings.filter(b=>b.type==='warehouse').length*150
  if(!unload&&weightOf(container)+items[p.id].weight*qty>limit)return no('Depolama kapasitesi yetersiz.')
  const src=unload?container:s.inventory,dest=unload?s.inventory:container
  if(count(src,p.id)<qty)return no('Eşya miktarı yetersiz.')
  if(unload&&!fits(s,{[p.id]:qty}))return no('Çantada yer yok.')
  add(src,p.id,-qty);add(dest,p.id,qty);return ok(items[p.id].name+' taşındı.')
}
export function act(s,action,p={}) {
  if(['till','plant','water','fertilize','weed','harvest','inspect'].includes(action))return plotAction(s,action,p)
  if(['feed','waterAnimal','collect','breed','vet','adopt'].includes(action))return animalAction(s,action,p)
  if(['drive','exit','refuel','repair','attachment','tractorWork'].includes(action))return transport(s,action,p)
  if(['deposit','withdraw','loadCargo','unloadCargo','collectOutput'].includes(action))return storageAction(s,action,p)
  switch(action){
    case 'buy':case 'sell':return trade(s,action,p)
    case 'selectSeed':
      if(!crops[p.id])return no('Tohum bulunamadı.')
      s.selectedSeed=p.id;return ok(crops[p.id].name+' tohumu seçildi.')
    case 'sleep':
      advanceMinutes(s,1440-s.minutes+420);s.stamina=100
      return ok('Yeni gün başladı · '+envFor(s).weather)
    case 'mine':case 'forage':case 'fish':return gather(s,action)
    case 'build':return build(s,p)
    case 'craft':return manufacture(s,p.id)
    case 'claimStory':return claimStory(s,p.id)
    case 'deliver': {
      const c=currentContracts(s).find(q=>q.id===p.id)
      if(!c)return no('Bu sipariş artık açık değil.')
      if(count(s.inventory,c.item)<c.qty)return no('Sipariş için '+c.qty+' '+items[c.item].name+' gerekli.')
      add(s.inventory,c.item,-c.qty);earn(s,c.reward);s.stats.contracts++;s.contracts.push(c.id);xp(s,'business',8)
      return ok('Sipariş teslim edildi · +'+c.reward+' ₺')
    }
    case 'buyVehicle': {
      const spec=catalog.vehicles[p.id]
      if(!spec)return no('Araç bulunamadı.')
      if(s.money<spec.cost)return no('Araç için '+spec.cost+' ₺ gerekli.')
      const available=[]
      for(let z=20;z<=38;z+=4)for(let x=-10;x<=14;x+=4)available.push({x,z})
      const spot=available.find(pos=>!s.vehicles.some(v=>nearby(v,pos.x,pos.z,3.5))&&!s.buildings.some(b=>nearby(b,pos.x,pos.z,4))&&!s.plots.some(t=>nearby(t,pos.x,pos.z,2.8)))
      if(!spot)return no('Çiftliğin güneyinde park alanı aç.')
      spend(s,spec.cost);s.vehicles.push({id:'v'+s.nextId++,type:spec.id,...spot,yaw:0,fuel:90,condition:100,cargo:{},attachment:spec.attachment})
      xp(s,'machinery',4);return ok(spec.name+' çiftliğin güneyine teslim edildi.')
    }
    case 'research': {
      const tech=research[p.id]
      if(!tech||has(s,p.id))return no('Araştırma zaten tamamlandı veya bulunamadı.')
      if(tech.requires&&!has(s,tech.requires))return no('Önce '+research[tech.requires].name+' araştırılmalı.')
      if(s.money<tech.cost)return no('Araştırma bütçesi yetersiz.')
      spend(s,tech.cost);s.research.push(p.id);s.stats.research++;return ok(tech.name+' öğrenildi.')
    }
    case 'talk':case 'gift': {
      const npc=npcs[p.id];if(!npc)return no('Köylü bulunamadı.')
      if(action==='gift'){
        if(s.giftDays[p.id]===s.day)return no('Bugün zaten hediye verdin.')
        if(!count(s.inventory,npc.likes))return no(npc.name+' için '+items[npc.likes].name+' getir.')
        add(s.inventory,npc.likes,-1);s.giftDays[p.id]=s.day;s.relationships[p.id]=(s.relationships[p.id]||0)+4
        xp(s,'social',4);return ok(npc.name+' hediyene sevindi. Dostluk +4')
      }
      if(s.talkDays[p.id]!==s.day){s.talkDays[p.id]=s.day;s.relationships[p.id]=(s.relationships[p.id]||0)+1;xp(s,'social',2)}
      return ok(npc.name+' · '+npc.line)
    }
    case 'visit':
      if(typeof p.id!=='string'||!p.id)return no('Yer bulunamadı.')
      if(s.discovered.includes(p.id))return ok('Bilinen konum.')
      s.discovered.push(p.id);xp(s,'explore',3);return ok('Yeni yer keşfedildi.')
    case 'village': {
      const cost=120+s.villageLevel*85, materials={wood:3+s.villageLevel,stone:2+s.villageLevel}
      if(s.money<cost||!have(s.inventory,materials))return no(cost+' ₺, '+materials.wood+' kereste ve '+materials.stone+' taş gerekli.')
      spend(s,cost);transfer(s.inventory,materials,-1);s.villageLevel++;xp(s,'social',7)
      return ok('Köy yatırımı tamamlandı. Pazar siparişlerinin bütçesi arttı.')
    }
    case 'insure':
      if(s.insured)return no('Poliçen halen geçerli.')
      if(s.money<35)return no('Tarla sigortası için 35 ₺ gerekli.')
      spend(s,35);s.insured=true;s.policyUntil=s.day+13
      return ok('Tarla sigortası '+s.policyUntil+'. güne kadar geçerli.')
    case 'hire':
      if((s.workers||0)>=1+s.villageLevel)return no('Daha fazla çalışan için köy yatırımı yap.')
      if(s.money<35)return no('İşe alım için 35 ₺ gerekli.')
      spend(s,35);s.workers=(s.workers||0)+1
      return ok('Çiftlik işçisi işe başladı. Günlük ücret 8 ₺.')
    case 'dismiss':
      if(!s.workers)return no('Çiftlikte ücretli çalışan yok.')
      s.workers--;return ok('Bir işçinin sözleşmesi sona erdi.')
    case 'upgradeWorkshop': {
      const fee=100+s.workshopLevel*80,n=2+s.workshopLevel
      if(s.workshopLevel>=6)return no('Atölye en yüksek seviyede.')
      if(s.money<fee||count(s.inventory,'stone')<n)return no(fee+' ₺ ve '+n+' taş gerekli.')
      spend(s,fee);add(s.inventory,'stone',-n);s.workshopLevel++
      return ok('Atölye geliştirildi · Seviye '+s.workshopLevel)
    }
    case 'borrow':
      if(s.debt)return no('Önce mevcut krediyi öde.')
      s.debt=250;s.money+=250;return ok('250 ₺ işletme kredisi alındı. Günlük faiz %0,5.')
    case 'repay':
      if(!s.debt||s.money<s.debt)return no('Ödenecek borç yok veya bakiye yetersiz.')
      s.money-=s.debt;s.debt=0;return ok('Kredi kapatıldı.')
    default:return no('Bu işlem kullanılamıyor.')
  }
}
