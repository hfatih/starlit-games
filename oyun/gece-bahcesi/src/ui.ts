import { LANE_INFO, PLANTS, ROBOTS, SLOTS, WAVES, type Lane, type PlantType, type SlotId } from './data.ts'
import type { GardenState } from './simulation.ts'
import type { BestVictory, Settings } from './save.ts'

type Screen = 'loading'|'title'|'playing'|'pause'|'victory'|'defeat'|'error'
type Callbacks = {
  newGame:(confirmed?:boolean)=>void; continueGame:()=>void; pause:()=>void; resume:()=>void
  mainMenu:()=>void; retry:()=>void; replay:()=>void; startWave:()=>void
  selectSlot:(slot:SlotId|null)=>void; selectPlant:(type:PlantType)=>void; plant:()=>void; upgrade:()=>void; sell:()=>void
  setMirror:(lane:Lane)=>void; setSpeed:(speed:1|2)=>void; changeSettings:(settings:Settings)=>void
}
const $=<T extends HTMLElement=HTMLElement>(id:string)=>document.getElementById(id) as T
const esc=(value:string)=>value.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!))
const typeIcon:Record<PlantType,string>={needle:'i-needle',fern:'i-fern',mushroom:'i-mushroom'}
const plantNames:Record<PlantType,string>={needle:'İğne Çiçeği',fern:'Sis Eğreltisi',mushroom:'Fener Mantarı'}
const robotNames:Record<string,string>={B:'Böcek',K:'Kıvılcım',Z:'Zırhlı',H:'Hasatçı'}

export class GardenUI {
  readonly canvas=$<HTMLCanvasElement>('game-canvas')
  readonly stage=$('game-stage')
  private cb:Callbacks
  private settings:Settings={volume:.64,muted:false,quality:'auto',reducedMotion:false}
  private state:GardenState|null=null
  private selected:SlotId|null=null
  private chosen:PlantType='needle'
  private hasSave=false
  private best:BestVictory|null=null
  private noticeTimer=0
  private dialogPage:'pause'|'settings'|'help'|'confirm'|'slots'|null=null
  private returnTo:'title'|'pause'='pause'
  private plantCards=new Map<PlantType,HTMLButtonElement>()
  private previewWave=0
  private lastInspectKey=''
  constructor(callbacks:Callbacks){
    this.cb=callbacks
    this.buildPlantChoices()
    this.bind()
  }
  private bind(){
    $('new-game').addEventListener('click',()=>this.hasSave?this.openDialog('confirm','Yeni bahçe'):this.cb.newGame(false))
    $('confirm-new').addEventListener('click',()=>{this.closeDialog();this.cb.newGame(true)})
    $('cancel-new').addEventListener('click',()=>this.closeDialog())
    $('continue-game').addEventListener('click',()=>this.cb.continueGame())
    $('how-to').addEventListener('click',()=>{this.returnTo='title';this.openDialog('help','Nasıl oynanır?')})
    $('title-settings').addEventListener('click',()=>{this.returnTo='title';this.openDialog('settings','Ayarlar')})
    $('pause-button').addEventListener('click',()=>this.cb.pause())
    $('resume').addEventListener('click',()=>{this.closeDialog();this.cb.resume()})
    $('pause-settings').addEventListener('click',()=>{this.returnTo='pause';this.openDialog('settings','Ayarlar')})
    $('pause-menu').addEventListener('click',()=>{this.closeDialog();this.cb.mainMenu()})
    $('settings-back').addEventListener('click',()=>this.returnTo==='title'?this.closeDialog():this.openDialog('pause','Duraklatıldı','pause'))
    $('help-back').addEventListener('click',()=>this.closeDialog())
    $('slots-button').addEventListener('click',()=>this.openSlots())
    $('slots-back').addEventListener('click',()=>this.closeDialog())
    $('start-wave').addEventListener('click',()=>this.cb.startWave())
    $('mirror-a').addEventListener('click',()=>this.cb.setMirror('A'))
    $('mirror-b').addEventListener('click',()=>this.cb.setMirror('B'))
    $('speed-1').addEventListener('click',()=>this.cb.setSpeed(1))
    $('speed-2').addEventListener('click',()=>this.cb.setSpeed(2))
    $('plant-confirm').addEventListener('click',()=>this.cb.plant())
    $('plant-upgrade').addEventListener('click',()=>this.cb.upgrade())
    $('plant-sell').addEventListener('click',()=>this.cb.sell())
    $('close-inspect').addEventListener('click',()=>this.cb.selectSlot(null))
    $('replay').addEventListener('click',()=>this.cb.replay())
    $('result-menu').addEventListener('click',()=>this.cb.mainMenu())
    $('retry').addEventListener('click',()=>this.cb.retry())
    $('volume').addEventListener('input',()=>this.changeSetting('volume',Number(($('volume') as HTMLInputElement).value)))
    $('muted').addEventListener('change',()=>this.changeSetting('muted',($('muted') as HTMLInputElement).checked))
    $('quality').addEventListener('change',()=>this.changeSetting('quality',($('quality') as HTMLSelectElement).value as Settings['quality']))
    $('reduced-motion').addEventListener('change',()=>this.changeSetting('reducedMotion',($('reduced-motion') as HTMLInputElement).checked))
    $('game-dialog').addEventListener('cancel',event=>{event.preventDefault();this.closeOverlay()})
    $('game-dialog').addEventListener('click',event=>{if(event.target===$('game-dialog'))this.closeOverlay()})
    window.addEventListener('keydown',event=>{if(event.key==='Escape'&&this.closeOverlay())return;if(event.key==='Escape'&&this.state&&this.state.mode!=='won'&&this.state.mode!=='lost')this.cb.pause()})
  }
  private buildPlantChoices(){
    const root=$('plant-choices')
    for(const type of ['needle','fern','mushroom'] as PlantType[]){
      const def=PLANTS[type],button=document.createElement('button');button.type='button';button.className='plant-card';button.dataset.type=type
      button.innerHTML=`<svg class="icon" aria-hidden="true"><use href="#${typeIcon[type]}"></use></svg><span class="plant-card-name">${def.name}</span><span class="plant-card-cost">${def.cost} tohum</span>`
      button.addEventListener('click',()=>this.cb.selectPlant(type));root.append(button);this.plantCards.set(type,button)
    }
  }
  show(screen:Screen){
    document.documentElement.dataset.screen=screen
    for(const id of ['loading-screen','title-screen','result-screen','error-screen'])$(id).hidden=true
    $('game-hud').hidden=screen!=='playing'&&screen!=='pause'
    $('control-deck').hidden=screen!=='playing'&&screen!=='pause'
    if(screen==='loading')$('loading-screen').hidden=false
    if(screen==='title')$('title-screen').hidden=false
    if(screen==='error')$('error-screen').hidden=false
    if(screen==='victory'||screen==='defeat')$('result-screen').hidden=false
    if(screen==='pause')this.openDialog('pause','Duraklatıldı')
    else if(this.dialogPage==='pause')this.closeDialog()
  }
  setLoading(text:string){$('loading-text').textContent=text}
  setError(message:string){$('error-text').textContent=message;this.show('error')}
  setSave(hasSave:boolean,best:BestVictory|null){this.hasSave=hasSave;this.best=best;$('continue-game').hidden=!hasSave}
  setSettings(settings:Settings){
    this.settings={...settings};($('volume') as HTMLInputElement).value=String(settings.volume);$('volume-value').textContent=`${Math.round(settings.volume*100)}%`
    ;($('muted') as HTMLInputElement).checked=settings.muted;($('quality') as HTMLSelectElement).value=settings.quality;($('reduced-motion') as HTMLInputElement).checked=settings.reducedMotion
  }
  getSettings(){return {...this.settings}}
  changeSetting<K extends keyof Settings>(key:K,value:Settings[K]){this.settings={...this.settings,[key]:value};this.setSettings(this.settings);this.cb.changeSettings({...this.settings})}
  setStorageWarning(message:string){$('storage-warning').textContent=message}
  setSpeed(speed:1|2){
    $('speed-1').setAttribute('aria-pressed',String(speed===1));$('speed-2').setAttribute('aria-pressed',String(speed===2))
  }
  setSelection(slot:SlotId|null,plant:PlantType=this.chosen){this.selected=slot;this.chosen=plant;this.renderInspect()}
  update(state:GardenState){
    this.state=state
    const core=`${state.core} / 20`,wave=`${Math.min(state.wave,7)} / 7`,active=state.mode==='wave'
    const setText=(id:string,value:string)=>{const el=$(id);if(el.textContent!==value)el.textContent=value}
    const setHidden=(id:string,value:boolean)=>{const el=$(id);if(el.hidden!==value)el.hidden=value}
    setText('core-value',core);$('core-metric').setAttribute('aria-label',`Çekirdek dayanıklılığı ${core}`)
    const health=`${state.core/20*100}%`;if($('core-metric').style.getPropertyValue('--health')!==health)$('core-metric').style.setProperty('--health',health)
    setText('seeds-value',String(state.seeds));setText('wave-value',wave)
    setText('wave-name',WAVES[state.wave-1]?.name??'Sabah oldu')
    setText('phase-label',active?'Savunma sürüyor':state.mode==='won'?'Sera güvende':'Hazırlık')
    setHidden('wave-preview',active);setHidden('active-wave-copy',!active)
    setHidden('start-wave',active);setHidden('active-wave',!active)
    const mirrorA=String(state.mirror==='A'),mirrorB=String(state.mirror==='B')
    if($('mirror-a').getAttribute('aria-pressed')!==mirrorA)$('mirror-a').setAttribute('aria-pressed',mirrorA)
    if($('mirror-b').getAttribute('aria-pressed')!==mirrorB)$('mirror-b').setAttribute('aria-pressed',mirrorB)
    const effect=`${LANE_INFO[state.mirror].name} yuvalarında saldırı aralığı %20 daha kısa.`;setText('mirror-effect',effect)
    $<HTMLButtonElement>('mirror-a').disabled=active;$<HTMLButtonElement>('mirror-b').disabled=active
    setText('remaining-value',String(state.pending+state.robots.length))
    setHidden('placement-hint',!(state.mode==='preparation'&&state.wave===1&&Object.keys(state.plants).length===0))
    if(this.previewWave!==state.wave){this.renderWavePreview(state.wave);this.previewWave=state.wave}
    this.renderInspect()
  }
  private renderWavePreview(wave:number){
    const groups=WAVES[wave-1]?.groups??[]
    for(const [lane,id] of [['A','lane-a-groups'],['B','lane-b-groups']] as const){
      const root=$(id);root.replaceChildren()
      const laneGroups=groups.filter(group=>group.lane===lane)
      if(!laneGroups.length){const li=document.createElement('li');li.className='empty-group';li.textContent='Bu dalgada giriş yok';root.append(li);continue}
      for(const group of laneGroups){const li=document.createElement('li');li.innerHTML=`<span class="robot-dot robot-${group.type}" aria-hidden="true"></span><span>${esc(robotNames[group.type])}</span><b>×${group.count}</b>`;root.append(li)}
    }
  }
  private renderInspect(){
    const slot=this.selected,state=this.state
    const panel=$('inspect-panel');if(panel.hidden===!slot&&(!slot||this.lastInspectKey===this.inspectKey()))return
    panel.hidden=!slot
    if(!slot){this.lastInspectKey='';return}
    const key=this.inspectKey();if(this.lastInspectKey===key)return;this.lastInspectKey=key
    const plant=state?.plants[slot],active=state?.mode==='wave'
    $('inspect-slot').textContent=`EKİM YUVASI · ${slot}`
    $('inspect-title').textContent=plant?PLANTS[plant.type].name:'Bitki ek'
    for(const [type,button] of this.plantCards){button.classList.toggle('selected',type===this.chosen);button.disabled=!!plant||active}
    const type=plant?.type??this.chosen,def=PLANTS[type],level=plant?.level??1,info=def.levels[level-1]
    $('plant-description').textContent=plant?`${def.description} · Seviye ${level}`:def.description
    const stats=$('plant-stats');stats.hidden=false
    $('stat-damage').textContent=String(info.damage);$('stat-interval').textContent=`${info.interval.toFixed(2)} sn`;$('stat-range').textContent=`${info.range.toFixed(1)} m`
    const extras:string[]=[];if(info.slow)extras.push(`Yavaşlatma: %${Math.round(info.slow*100)} · ${info.slowDuration} sn`);if(info.radius)extras.push(`Etki alanı: ${info.radius.toFixed(1)} m`);if(info.maxTargets)extras.push(`Hedef: ${info.maxTargets} robot`)
    $('plant-extra').textContent=extras.join(' · ')
    const confirm=$('plant-confirm') as HTMLButtonElement,upgrade=$('plant-upgrade') as HTMLButtonElement,sell=$('plant-sell') as HTMLButtonElement
    confirm.hidden=!!plant;upgrade.hidden=!plant||plant.level===2;sell.hidden=!plant
    confirm.textContent=`Ekle · ${def.cost} tohum`;confirm.disabled=!!plant||active||!state||state.seeds<def.cost
    upgrade.textContent=`Geliştir · ${plant?PLANTS[plant.type].upgradeCost:0} tohum`;upgrade.disabled=active||!state||state.seeds<(plant?PLANTS[plant.type].upgradeCost:Infinity)
    sell.textContent=`Sök · +${plant?Math.floor((PLANTS[plant.type].cost+(plant.level===2?PLANTS[plant.type].upgradeCost:0))*.65):0} tohum`;sell.disabled=active
    $('action-reason').textContent=active?'Dalga sürerken bitki yerleşimi değiştirilemez.':plant?(plant.level===2?'Bu bitki en yüksek seviyede.':'Geliştir veya tohumların bir kısmını geri almak için sök.'):state&&state.seeds<def.cost?'Bu bitki için yeterli tohum yok.':'Seçtiğin yuvaya ekilecek bitkiyi seç.'
  }
  private inspectKey(){
    const slot=this.selected,state=this.state,plant=slot?state?.plants[slot]:undefined
    return `${slot??''}|${this.chosen}|${plant?.type??''}|${plant?.level??''}|${state?.mode??''}|${state?.seeds??''}`
  }
  private openSlots(){
    this.returnTo='pause';this.updateSlotsDialog();this.openDialog('slots','Ekim yuvaları')
  }
  private updateSlotsDialog(){
    if(!this.state)return
    const root=$('slots-list');root.replaceChildren()
    for(const slot of SLOTS){const plant=this.state.plants[slot.id],button=document.createElement('button');button.type='button';button.className='slot-choice';button.setAttribute('aria-pressed',String(this.selected===slot.id));const location=slot.region==='shared'?'İki koridor':LANE_INFO[slot.region].name;button.innerHTML=`<span class="slot-id">${slot.id}</span><span>${plant?esc(PLANTS[plant.type].name):'Boş yuva'}</span><small>${plant?`Seviye ${plant.level}`:location}</small>`;button.addEventListener('click',()=>{this.closeDialog();this.cb.selectSlot(slot.id)});root.append(button)}
  }
  private openDialog(page:NonNullable<GardenUI['dialogPage']>,title:string,screenOverride?:'title'|'pause'){
    const dialog=$<HTMLDialogElement>('game-dialog');this.dialogPage=page;$('dialog-title').textContent=title
    for(const id of ['pause-panel','settings-panel','help-panel','confirm-panel','slots-panel'])$(id).hidden=true
    const panel={pause:'pause-panel',settings:'settings-panel',help:'help-panel',confirm:'confirm-panel',slots:'slots-panel'}[page];$(panel).hidden=false
    if(!dialog.open)dialog.showModal()
    if(screenOverride)this.returnTo=screenOverride
  }
  private closeDialog(){const dialog=$<HTMLDialogElement>('game-dialog');if(dialog.open)dialog.close();this.dialogPage=null}
  closeOverlay(){
    if(!$<HTMLDialogElement>('game-dialog').open)return false
    const page=this.dialogPage,wasPaused=document.documentElement.dataset.screen==='pause';this.closeDialog()
    if(page==='pause')this.cb.resume()
    else if(wasPaused&&(page==='settings'||page==='slots'))this.openDialog('pause','Duraklatıldı')
    return true
  }
  notify(message:string){const el=$('board-notice');el.textContent=message;el.dataset.visible='true';window.clearTimeout(this.noticeTimer);this.noticeTimer=window.setTimeout(()=>el.dataset.visible='false',2100)}
  setResult(won:boolean,state:GardenState){
    $('result-title').textContent=won?'Bahçe sabaha ulaştı':'Çekirdek söndü'
    $('result-wave').textContent=won?'7 / 7':`${state.wave} / 7`;$('result-core').textContent=`${state.core} / 20`;$('result-stopped').textContent=String(state.stats.stopped)
    if(won&&this.best)$('result-stopped').setAttribute('aria-label',`Durdurulan robot: ${state.stats.stopped}. En iyi çekirdek: ${this.best.core} / 20.`)
  }
  dispose(){window.clearTimeout(this.noticeTimer);this.closeDialog()}
}
