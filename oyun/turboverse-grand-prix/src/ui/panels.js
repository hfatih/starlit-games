import './panels.css';
import {profile as sharedProfile,DEFAULT_SETTINGS} from '../profile/profile.js';
import {DRIVERS,KARTS} from '../data/index.js';
import {html,icon,byId} from './components.js';
import {MODES,defaultConfig,setupContent,raceConfig} from './setup.js';
import {startGarage,garageContent,selectGear,equip,attachPreview} from './garage.js';
import {preferencesContent,settingChanged,recordKey,saveAction,readImport} from './preferences.js';
import {paddockContent} from './paddock.js';

const titles={...MODES,tracks:['Pist koleksiyonu','Parkurları incele, rekorlarını gör ve yarışacağın pisti seç.'],garage:['Garaj','Pilotunu, kartını ve yarış parçalarını seç.'],drivers:['Pilot seçimi','Yarış stiline uygun bir pilot seç.'],settings:['Ayarlar',''],stats:['İstatistikler',''],achievements:['Başarımlar',''],tutorial:['Sürüş rehberi',''],credits:['Yapım ekibi','']};
const aliases={grandprix:'gp',timetrial:'time',characters:'drivers',collection:'tracks',statistics:'stats',help:'tutorial'};

export function createPanels({root,home=()=>{},startRace=()=>{},onSettingsChange=()=>{},sound=()=>{},save=sharedProfile}={}) {
  if(typeof root==='string') root=document.querySelector(root);
  if(!root)throw new Error('Oyun panelleri için bir ekran alanı gerekli.');
  const ctx={root,profile:save,home,startRace,onSettingsChange,sound:typeof sound==='function'?sound:(key)=>sound?.sfx?.(key),page:null,config:defaultConfig(),preview:null,garage:null,settingsTab:'game',statsTab:'records',tutorialStep:0,rebinding:null,pendingData:null,rulesOpen:false};
  const listeners=new AbortController();
  let returning=null,toastTimer=null,opener=null;
  const listen=(target,event,callback,opts={})=>target.addEventListener(event,callback,{...opts,signal:listeners.signal});
  function toast(message){
    const el=root.querySelector('.tv-toast');
    if(!el)return;
    el.textContent=message;el.classList.add('tv-show');
    clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('tv-show'),2300);
  }
  function disposePreview(){
    ctx.preview?.dispose();
    ctx.preview=null;
  }
  function close(){
    disposePreview();clearTimeout(toastTimer);
    ctx.page=null;ctx.rebinding=null;ctx.pendingData=null;returning=null;
    root.hidden=true;root.classList.remove('tv-panels');root.replaceChildren();
    if(opener?.isConnected)opener.focus({preventScroll:true});
    opener=null;
  }
  function back(){
    if(returning){const p=returning;returning=null;open(p,{preserve:true});return;}
    close();home();
  }
  function draw(preserve=false) {
    if(!ctx.page)return;
    const isGarage=['drivers','garage'].includes(ctx.page);
    const oldCanvas=isGarage && ctx.preview?root.querySelector('[data-preview]'):null;
    if(!oldCanvas)disposePreview();
    const scroll=preserve?(root.querySelector('.tv-panel-scroll')?.scrollTop||0):0;
    const focus=preserve?document.activeElement?.closest('button,select,input,summary'):null;
    const focusData=focus && root.contains(focus) ? Object.entries(focus.dataset)[0] : null;
    const pageData=ctx.page in MODES||ctx.page==='tracks'?setupContent(ctx):isGarage?garageContent(ctx):ctx.page==='settings'?preferencesContent(ctx):paddockContent(ctx);
    const [title,desc]=titles[ctx.page];
    root.innerHTML='<section class="tv-window" aria-labelledby="tv-panel-title"><header class="tv-panel-header"><div><button type="button" class="tv-back" data-action="back" aria-label="Geri">'+icon('back',17)+' '+(returning?'Yarış ayarları':'Yarış merkezi')+'</button><h2 id="tv-panel-title" tabindex="-1">'+html(title)+'</h2>'+(desc?'<p>'+html(desc)+'</p>':'')+'</div><button class="tv-close" type="button" data-action="home" aria-label="Ana menüye dön">'+icon('close',21)+'</button></header><div class="tv-panel-scroll"><div class="tv-page-body">'+pageData.body+'</div></div><footer class="tv-panel-foot"><button class="tv-footer-back" data-action="back">'+icon('back',16)+' Geri</button><div class="tv-foot-actions">'+(pageData.action||'')+'</div></footer><div class="tv-toast" role="status"></div></section>';
    root.querySelector('.tv-panel-scroll').scrollTop=scroll;
    if(isGarage){
      const newCanvas=root.querySelector('[data-preview]');
      if(oldCanvas){newCanvas.replaceWith(oldCanvas);const d=ctx.garage.draft;ctx.preview.setBuild({...d,character:byId(DRIVERS,d.character),kart:byId(KARTS,d.kart)});}
      else attachPreview(ctx,newCanvas);
    }
    if(!preserve)root.querySelector('#tv-panel-title').focus({preventScroll:true});
    else if(focusData){
      const [k,v]=focusData;
      const replacement=[...root.querySelectorAll('button,select,input')].find(el=>el.dataset[k]===v && (!focus.dataset.id || el.dataset.id===focus.dataset.id));
      replacement?.focus({preventScroll:true});
    }
  }
  function open(page,opts={}){
    page=aliases[page]||page;
    if(!(page in titles))return false;
    if(!ctx.page)opener=document.activeElement;
    if(!opts.preserve && !opts.fromRace){returning=null;ctx.config={...defaultConfig(),...(opts.config||{})};}
    if(opts.fromRace)returning=ctx.page;
    for(const k of Object.keys(ctx.config))if(Object.hasOwn(opts,k))ctx.config[k]=opts[k];
    ctx.page=page;ctx.rebinding=null;ctx.pendingData=null;
    ctx.rulesOpen=page==='versus';
    if(page==='garage'||page==='drivers')startGarage(ctx,opts.tab||(page==='drivers'?'drivers':'karts'));
    if(page==='settings')ctx.settingsTab=opts.tab||'game';
    if(page==='stats')ctx.statsTab=opts.tab||'records';
    if(page==='tutorial')ctx.tutorialStep=0;
    root.hidden=false;root.classList.add('tv-panels');draw();return true;
  }
  ctx.draw=draw;ctx.toast=toast;
  listen(root,'click',async event=>{
    const btn=event.target.closest('button');if(!btn||btn.disabled||!ctx.page)return;
    const b=btn.dataset;const act=b.action;
    try{
      ctx.sound(act==='start'?'confirm':'menu');
      if(act==='back')return back();
      if(act==='home'){close();home();return;}
      if(act==='start'){const config=raceConfig(ctx);close();startRace(config);return;}
      if(act==='garage'){open('garage',{fromRace:true});return;}
      if(act==='selected-track'){open('quick',{trackId:ctx.config.trackId});return;}
      if(b.go){open(b.go);return;}
      if(b.select){ctx.config[b.select]=b.id;draw(true);return;}
      if(b.garageTab){startGarage(ctx,b.garageTab);draw(true);return;}
      if(b.part){ctx.garage.part=b.part;ctx.garage.draft={...save.data.garage};draw(true);return;}
      if(b.gear){selectGear(ctx,b.gear);draw(true);return;}
      if(act==='equip'){equip(ctx);draw(true);return;}
      if(act==='reset-build'){save.resetBuild();startGarage(ctx,'builds');draw(true);toast('Varsayılan araç seçildi.');return;}
      if(b.loadBuild!=null){const name=save.data.builds[Number(b.loadBuild)]?.name;if(name && save.loadBuild(name)){startGarage(ctx,'builds');draw(true);toast(name+' yüklendi.');}return;}
      if(b.statsTab){ctx.statsTab=b.statsTab;draw(true);return;}
      if(b.settingsTab){ctx.settingsTab=b.settingsTab;ctx.rebinding=null;ctx.pendingData=null;draw(true);return;}
      if(b.bind){ctx.rebinding=ctx.rebinding===b.bind?null:b.bind;draw(true);return;}
      if(act==='default-keys'){save.updateSettings({bindings:{...DEFAULT_SETTINGS.bindings}});ctx.rebinding=null;onSettingsChange(save.data.settings);draw(true);return;}
      if(b.lesson!=null){ctx.tutorialStep=Number(b.lesson);draw(true);return;}
      if(ctx.page==='settings' && act) await saveAction(ctx,act);
    }catch(error){toast(error?.message || 'İşlem tamamlanamadı.');}
  });
  listen(root,'change',async event=>{
    const t=event.target;
    if(!ctx.page)return;
    try {
      if(t.dataset.race){const key=t.dataset.race;ctx.config[key]=t.type==='checkbox'?t.checked:['racers','laps','speedClass'].includes(key)?Number(t.value):t.value;}
      if(t.dataset.setting)settingChanged(ctx,t);
      if(t.dataset.gamepad){const map={...save.data.settings.gamepad};const key=t.dataset.gamepad,chosen=Number(t.value);if(key!=='steerAxis'){const collision=Object.keys(map).find(k=>k!=='steerAxis' && k!==key && map[k]===chosen);if(collision)map[collision]=map[key];}map[key]=chosen;save.updateSettings({gamepad:map});onSettingsChange(save.data.settings);draw(true);}
      if(t.hasAttribute('data-import-file') && t.files[0])await readImport(ctx,t.files[0]);
    }catch(error){toast(error?.message || 'Değişiklik kaydedilemedi.');}
  });
  listen(root,'input',event=>{const t=event.target;if(t.type==='range'){const out=t.parentElement.querySelector('output');if(out)out.textContent=t.dataset.unit==='%'?Math.round(Number(t.value)*100)+'%':t.value;}});
  listen(root,'toggle',event=>{if(ctx.page in MODES && event.target.matches?.('.tv-disclosure'))ctx.rulesOpen=event.target.open;},{capture:true});
  listen(root,'submit',event=>{
    if(!event.target.matches('[data-build-form]'))return;
    event.preventDefault();
    const name=new FormData(event.target).get('buildName')?.trim();
    if(!name)return;
    if(save.saveBuild(name)){draw(true);toast('Araç yapılandırması kaydedildi.');}else toast('En fazla 24 ayrı araç kaydedebilirsin.');
  });
  listen(window,'keydown',event=>{
    if(!ctx.page||event.defaultPrevented)return;
    if(recordKey(ctx,event))return;
    if(event.code==='Escape'){event.preventDefault();event.stopImmediatePropagation();back();}
  },{capture:true});
  return {open,close,refresh:()=>draw(true),get page(){return ctx.page;},destroy(){close();listeners.abort();}};
}
