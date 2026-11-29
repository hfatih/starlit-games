import {icon} from './icons.js'
import {exportBackup, parseBackup} from './saves.js'
const q = s => document.querySelector(s)
const number = n => new Intl.NumberFormat('tr-TR').format(Math.round(n))
const btn = (id,text,symbol,accent=false) => '<button class="modal-btn'+(accent?' accent':'')+'" data-do="'+id+'">'+icon(symbol)+text+'</button>'
export function createDialogs(api) {
  const shade=q('#modal-shade'), box=q('#modal')
  let screen='', back=null, lastFocus=null
  function hide() {
    if (!shade.hidden) lastFocus?.focus?.({preventScroll:true})
    shade.hidden=true; screen=''; back=null
  }
  function show(name,title,html,onBack) {
    if(shade.hidden) lastFocus=document.activeElement
    screen=name;back=onBack;shade.hidden=false
    box.innerHTML='<div class="modal-head"><h2 id="modal-title">'+title+'</h2><button data-do="back" aria-label="Geri dön" class="close-modal">'+icon('close')+'</button></div>'+html
    box.querySelector('button')?.focus({preventScroll:true})
  }
  function escape() {if(!shade.hidden){back?.();return true}return false}
  function settings(returnTo=hide) {
    const s=api.config()
    show('settings','Ayarlar',
      '<label class="setting-row">Ana ses<input data-set="volume" type="range" min="0" max="1" step=".05" value="'+s.volume+'"></label>'+
      '<label class="setting-row">Müzik<input data-set="music" type="checkbox" '+(s.music?'checked':'')+'></label>'+
      '<label class="setting-row">Ses açık<input data-set="audible" type="checkbox" '+(!s.muted?'checked':'')+'></label>'+
      '<label class="setting-row">Fare hassasiyeti<input data-set="sensitivity" type="range" min=".3" max="3" step=".1" value="'+s.sensitivity+'"></label>'+
      '<label class="setting-row">Yürüme sarsıntısı<input data-set="headBob" type="checkbox" '+(s.headBob?'checked':'')+'></label>'+
      '<label class="setting-row">Görüntü kalitesi<select data-set="quality">'+[['low','Düşük'],['medium','Orta'],['high','Yüksek']].map(([v,t])=>'<option value="'+v+'" '+(s.quality===v?'selected':'')+'>'+t+'</option>').join('')+'</select></label>'+
      '<div class="dialog-footer modal-actions">'+btn('controls','Oyun kontrolleri','keyboard')+'</div>',returnTo)
  }
  function controls(returnTo=hide) {
    const keys=[['W A S D','Yürü'],['Fare / Yön tuşları','Etrafa bak'],['Shift / C','Koş / Eğil'],['Boşluk','Zıpla · Traktörde tarla işle'],['1 – 5','Alet seç'],['E / Sol tık','Etkileşim / Alet kullan'],['F / B','Gübrele / İnşaat menüsü'],['I / M / J','Envanter / Harita / Günlük'],['R / X','Yapıyı döndür / Yerleşimi iptal et'],['Esc','Oyunu duraklat']]
    show('controls','Oyun kontrolleri','<div class="keys-grid">'+keys.map(([k,l])=>'<kbd>'+k+'</kbd><span>'+l+'</span>').join('')+'</div>',returnTo)
  }
  function credits() {
    show('credits','Yapım ekibi','<div class="credits-row"><small>Oyun</small><b>Evergreen Valley · Starlit Games</b></div><div class="credits-row"><small>Görsel dünya ve müzik</small><b>Özgün vadi illüstrasyonu, üç boyutlu modeller ve sentezlenmiş sesler</b></div><div class="credits-row"><small>Teknoloji</small><b>Three.js · MIT Lisansı</b></div><div class="credits-row"><small>Yazı karakterleri</small><b>Gloock ve Barlow · SIL Open Font License</b></div>',hide)
  }
  function pause() {
    show('pause','Oyun duraklatıldı','<div class="modal-actions">'+btn('resume','Oyuna dön','play',true)+btn('save','Çiftliği kaydet','save')+btn('backup-current','Çiftliğin yedeğini indir','file')+btn('journal','Çiftlik defterini aç','journal')+btn('settings','Ayarlar','sliders')+btn('paused-controls','Oyun kontrolleri','keyboard')+btn('title','Kaydet ve ana menüye dön','exit')+'</div>',api.resume)
  }
  let slotsMode='load', importState=null
  async function slots(mode='load', incoming=null) {
    slotsMode=mode;importState=incoming
    const newSlot=mode==='new', importing=mode==='import'
    const title=importing?'Yedek için kayıt seç':newSlot?'Yeni çiftlik için kayıt seç':'Kayıtlı çiftlikler'
    const items=api.slots()
    const rows=[1,2,3].map(i=>{
      const s=items.find(o=>o.slot===i)
      const desc=s?new Intl.DateTimeFormat('tr-TR',{dateStyle:'short',timeStyle:'short'}).format(new Date(s.updated)):'Boş kayıt yuvası'
      return '<button class="slot-card" data-slot="'+i+'" '+(!s&&!newSlot&&!importing?'disabled':'')+'>'+icon(s?'sprout':'folder')+'<span><b>'+i+'. Çiftlik'+(s?' · '+s.day+'. gün · '+number(s.money)+' ₺':'')+'</b><small>'+desc+'</small></span></button>'
    }).join('')
    const aux=mode==='load'?'<div class="slot-aux">'+btn('import','Yedeği içe aktar','folder')+(items.length?btn('export','Yedek indir','file'):'')+'</div><input type="file" id="backfile" accept="application/json,.json" hidden>':''
    show('slots',title,'<div class="modal-actions">'+rows+'</div>'+aux,hide)
  }
  function confirm(index,mode,state) {
    show('confirm','Mevcut kaydın üzerine yazılsın mı?','<p class="modal-copy">'+index+'. yuvadaki çiftliğin yerine '+(mode==='import'?'içe aktardığın yedek':'yeni çiftliğin')+' kaydedilecek.</p><div class="modal-actions">'+btn('replace','Üzerine yaz','save',true)+btn('back','Vazgeç','close')+'</div>',()=>slots(mode,state))
    box.querySelector('[data-do="replace"]').onclick=()=>api.begin(index,state,mode==='import'?'import':'new')
  }
  function error(text,returnTo=hide) { show('error','Oyun açılamadı','<p id="game-error-text" class="modal-copy"></p><div class="modal-actions">'+btn('back','Geri dön','close')+'</div>',returnTo);q('#game-error-text').textContent=text }
  shade.onclick=async e=>{
    if(e.target===shade){escape();return}
    const b=e.target.closest('button');if(!b)return
    const d=b.dataset.do
    try{
      if(b.dataset.slot){
        const i=Number(b.dataset.slot)
        const used=api.slots().some(s=>s.slot===i)
        if(slotsMode==='export'){const s=await api.read(i);if(s)exportBackup(s);slots();return}
        if(slotsMode==='load'){await api.begin(i,null,'load');return}
        if(used){confirm(i,slotsMode,importState);return}
        await api.begin(i,importState,slotsMode==='import'?'import':'new');return
      }
      if(d==='back'){escape();return}
      if(d==='settings'){settings(pause);return}
      if(d==='controls'){const fn=back;controls(()=>settings(fn));return}
      if(d==='paused-controls'){controls(pause);return}
      if(d==='resume'){api.resume();return}
      if(d==='save'){await api.save();return}
      if(d==='backup-current'){exportBackup(api.current());return}
      if(d==='journal'){hide();api.panel('journal');return}
      if(d==='title'){await api.toTitle();return}
      if(d==='import'){q('#backfile').click();return}
      if(d==='export'){
        slotsMode='export';q('#modal-title').textContent='Yedeklenecek çiftliği seç';box.querySelector('.slot-aux').hidden=true;back=()=>slots()
      }
    }catch(err){api.toast(err.message||'İşlem tamamlanamadı.',false)}
  }
  box.addEventListener('change',async e=>{
    const el=e.target
    if(el.id==='backfile'){
      const file=el.files[0];if(!file)return
      try {await slots('import',await parseBackup(file))}catch(err){api.toast(err.message||'Yedek okunamadı.',false);el.value=''}
      return
    }
    if(!el.dataset.set)return
    const key=el.dataset.set
    if(key==='audible')api.configure({muted:!el.checked})
    if(key==='music')api.configure({music:el.checked})
    if(key==='headBob')api.configure({headBob:el.checked})
    if(key==='quality')api.configure({quality:el.value})
  })
  box.addEventListener('input',e=>{if(['volume','sensitivity'].includes(e.target.dataset.set))api.configure({[e.target.dataset.set]:Number(e.target.value)})})
  box.addEventListener('keydown',e=>{
    if(e.key!=='Tab')return
    const all=[...box.querySelectorAll('button:not(:disabled),input:not([hidden]),select')].filter(el=>el.offsetParent!==null)
    if(!all.length)return
    if(e.shiftKey&&document.activeElement===all[0]){e.preventDefault();all.at(-1).focus()}
    if(!e.shiftKey&&document.activeElement===all.at(-1)){e.preventDefault();all[0].focus()}
  })
  return {hide,settings,credits,pause,slots,escape,error,visible:()=>!shade.hidden}
}
