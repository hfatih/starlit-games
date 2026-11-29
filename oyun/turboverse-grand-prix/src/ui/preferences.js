import { ACTIONS,DEFAULT_KEYS,DEFAULT_BUTTONS,keyLabel } from '../controls/input.js';
import {attr,html,fmt,icon,rangeField,rangeLabel,selectField,toggleField} from './components.js';
const tabs={game:'Oynanış',graphics:'Görüntü',audio:'Ses',input:'Kontroller',data:'Kayıt'};
const graded=[['low','Düşük'],['medium','Orta'],['high','Yüksek'],['ultra','Ultra']];
const numeric=new Set(['fps','resolution','steeringSensitivity','cameraSensitivity','shake','hudScale','deadzone','master','effects','music']);
export function keyNames(settings,action) {
  const v=settings.bindings?.[action],defaultKeys=DEFAULT_KEYS[action] || [];
  return (!v||v===defaultKeys[0]?defaultKeys:[].concat(v)).map(keyLabel).join(' / ');
}
function controls(ctx,s) {
  const keys=Object.entries(ACTIONS).map(([key,label])=>'<div class="tv-bind"><span>'+html(label)+'</span><button data-bind="'+key+'" aria-label="'+attr(label+' tuşunu değiştir')+'" class="'+(ctx.rebinding===key?'is-recording':'')+'">'+(ctx.rebinding===key?'Bir tuşa bas…':html(keyNames(s,key)))+'</button></div>').join('');
  const gamepadLabels={0:'A / Çarpı',1:'B / Daire',2:'X / Kare',3:'Y / Üçgen',4:'Sol omuz',5:'Sağ omuz',6:'Sol tetik',7:'Sağ tetik',8:'Seç',9:'Başlat',10:'Sol çubuk',11:'Sağ çubuk',12:'D-pad yukarı',13:'D-pad aşağı',14:'D-pad sol',15:'D-pad sağ'};
  const buttons=Object.entries(gamepadLabels).map(([k,v])=>[k,k+' · '+v]);
  const pad=Object.keys(s.gamepad || DEFAULT_BUTTONS).filter(k=>k in ACTIONS).map(key=>selectField(ACTIONS[key],key,buttons,s.gamepad?.[key]??DEFAULT_BUTTONS[key],'gamepad')).join('');
  return '<div class="tv-preference-columns"><section><h3 class="tv-subheading">Klavye</h3><div class="tv-bindings">'+keys+'</div><button class="tv-text-button" data-action="default-keys">Varsayılan tuşlara dön</button></section><section><h3 class="tv-subheading">Oyun kolu</h3><p class="tv-help">Kolunu bağla ve bir düğmeye bas. Sol çubukla yön ver.</p><div class="tv-fields">'+rangeField('Ölü bölge','deadzone',0,.75,.05,s.deadzone,'%')+toggleField('Titreşim','vibration',s.vibration)+selectField('Direksiyon ekseni','steerAxis',[[0,'Sol yatay'],[1,'Sol dikey'],[2,'Sağ yatay'],[3,'Sağ dikey']],s.gamepad?.steerAxis??0,'gamepad')+'</div><details class="tv-disclosure"><summary>Düğme eşlemeleri</summary><div class="tv-fields">'+pad+'</div></details></section></div>';
}
function saveOption(name,description,button,action) {
  return '<div class="tv-save-option"><div><strong>'+html(name)+'</strong><p>'+html(description)+'</p></div><button class="tv-secondary" data-action="'+action+'">'+html(button)+'</button></div>';
}
function savePage(ctx) {
  let confirm='';
  if(ctx.pendingData){
    const reset=ctx.pendingData.kind==='reset';
    confirm='<div class="tv-confirm" role="alert"><div><strong>'+(reset?'Tüm ilerleme silinsin mi?':'İçe aktarılan kayıt kullanılsın mı?')+'</strong><p>Mevcut yerel kaydın '+(reset?'silinecek.':'yerine dosyadaki ilerleme geçecek.')+'</p></div><button class="tv-secondary" data-action="data-cancel">Vazgeç</button><button class="tv-primary" data-action="data-confirm">'+(reset?'İlerlemeyi sil':'Kaydı yükle')+'</button></div>';
  }
  return '<h3 class="tv-subheading">Yerel oyuncu kaydı</h3><div class="tv-save-list">'+saveOption('Şimdi kaydet','Yarışlardan ve değişikliklerden sonra ilerlemen otomatik kaydedilir.','Kaydet','save')+saveOption('Dışa aktar','Ayarların, araçların ve yarış geçmişin bir JSON dosyasına yazılır.','Dosyayı indir','export')+saveOption('İçe aktar','Daha önce dışa aktardığın bir Turboverse kayıt dosyasını seç.','Dosya seç','import')+saveOption('İlerlemeyi sıfırla','Jetonlar, açılan parçalar, ayarlar ve rekorlar temizlenir.','Sıfırla','reset')+'</div><input type="file" data-import-file accept=".json,application/json" hidden>'+confirm;
}
export function preferencesContent(ctx) {
  const s=ctx.profile.data.settings,tab=ctx.settingsTab;
  const tabsHTML='<nav class="tv-tabs" aria-label="Ayar kategorileri">'+Object.entries(tabs).map(([id,label])=>'<button data-settings-tab="'+id+'" aria-pressed="'+(id===tab)+'">'+label+'</button>').join('')+'</nav>';
  let body='';
  if(tab==='input') body=controls(ctx,s);
  if(tab==='data') body=savePage(ctx);
  if(tab==='graphics') body='<div class="tv-fields">'+selectField('Grafik kalitesi','graphics',graded,s.graphics,'setting')+rangeField('Çözünürlük ölçeği','resolution',.5,1.5,.1,s.resolution,'%')+selectField('Gölgeler','shadows',[['off','Kapalı'],...graded],s.shadows,'setting')+selectField('Parçacıklar','particles',[['off','Kapalı'],...graded],s.particles,'setting')+toggleField('Kenar yumuşatma','antialias',s.antialias)+toggleField('Renk işleme','postProcessing',s.postProcessing)+selectField('Kare hızı sınırı','fps',[[30,'30 FPS'],[60,'60 FPS'],[90,'90 FPS'],[120,'120 FPS']],s.fps,'setting')+toggleField('Performans göstergesi','debug',s.debug)+'</div>';
  if(tab==='audio') body='<div class="tv-fields">'+toggleField('Sessiz mod','mute',s.mute)+rangeField('Ana ses','master',0,1,.05,s.master,'%')+rangeField('Müzik','music',0,1,.05,s.music,'%')+rangeField('Efektler','effects',0,1,.05,s.effects,'%')+'</div>';
  if(tab==='game') body='<div class="tv-preference-columns"><section><h3 class="tv-subheading">Sürüş</h3><div class="tv-fields">'+toggleField('Otomatik gaz','autoAccelerate',s.autoAccelerate)+toggleField('Sürüş yardımı','assist',s.assist)+rangeField('Direksiyon hassasiyeti','steeringSensitivity',.35,1.7,.05,s.steeringSensitivity,'%')+selectField('Takip kamerası','camera',[['close','Yakın'],['standard','Standart'],['wide','Geniş']],s.camera,'setting')+rangeField('Kamera hassasiyeti','cameraSensitivity',.25,2,.05,s.cameraSensitivity,'%')+'</div></section><section><h3 class="tv-subheading">Erişilebilirlik</h3><div class="tv-fields">'+toggleField('Mini harita','minimap',s.minimap)+rangeField('Gösterge ölçeği','hudScale',.65,1.6,.05,s.hudScale,'%')+rangeField('Kamera sarsıntısı','shake',0,1,.05,s.shake,'%')+toggleField('Azaltılmış hareket','reducedMotion',s.reducedMotion)+toggleField('Yüksek kontrastlı göstergeler','colorblind',s.colorblind)+'</div></section></div>';
  return {body:tabsHTML+'<div class="tv-settings-content">'+body+'</div>'};
}
export function settingChanged(ctx,input) {
  const key=input.dataset.setting;
  const value=input.type==='checkbox'?input.checked:numeric.has(key)?Number(input.value):input.value;
  ctx.profile.updateSettings({[key]:value});
  if(input.type==='range') input.parentElement.querySelector('output').textContent=rangeLabel(value,input.dataset.unit);
  ctx.onSettingsChange(ctx.profile.data.settings);
}
export function recordKey(ctx,e) {
  const action=ctx.rebinding;
  if(!action || ctx.page!=='settings')return false;
  e.preventDefault();e.stopImmediatePropagation();
  if(e.repeat||['MetaLeft','MetaRight','CapsLock','NumLock','Unidentified','Tab'].includes(e.code)) return true;
  if(e.code==='Escape' && action!=='pause'){ctx.rebinding=null;ctx.draw(true);return true;}
  if(!/^[a-zA-Z0-9]{1,30}$/.test(e.code))return true;
  const old=ctx.profile.data.settings.bindings || {};
  const collision=Object.entries(old).find(([key,v])=>key!==action && [].concat(v).includes(e.code));
  const patch={...old,[action]:e.code};
  if(collision)patch[collision[0]]=old[action];
  ctx.profile.updateSettings({bindings:patch});
  ctx.rebinding=null;ctx.onSettingsChange(ctx.profile.data.settings);ctx.draw(true);
  return true;
}
export async function saveAction(ctx,action) {
  if(action==='save'){await ctx.profile.save();ctx.toast('İlerleme kaydedildi.');}
  else if(action==='export') {
    const url=URL.createObjectURL(new Blob([ctx.profile.exportSave()],{type:'application/json'}));
    const a=document.createElement('a');a.href=url;a.download='turboverse-kayit.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  } else if(action==='import') ctx.root.querySelector('[data-import-file]').click();
  else if(action==='reset'){ctx.pendingData={kind:'reset'};ctx.draw(true);}
  else if(action==='data-cancel'){ctx.pendingData=null;ctx.draw(true);}
  else if(action==='data-confirm' && ctx.pendingData) {
    const p=ctx.pendingData;ctx.pendingData=null;
    if(p.kind==='reset')await ctx.profile.reset();
    else await ctx.profile.importSave(p.text);
    ctx.onSettingsChange(ctx.profile.data.settings);ctx.draw();ctx.toast(p.kind==='reset'?'İlerleme sıfırlandı.':'Kayıt yüklendi.');
  }
}
export async function readImport(ctx,file) {
  if(!file)return;
  if(file.size>12e6)throw new Error('Kayıt dosyası 12 MB sınırını aşıyor.');
  const text=await file.text();
  let parsed;try {parsed=JSON.parse(text);}catch{throw new Error('Geçerli bir JSON kayıt dosyası seç.');}
  if(!parsed || typeof parsed!=='object')throw new Error('Geçerli bir Turboverse kayıt dosyası seç.');
  ctx.pendingData={kind:'import',text};ctx.draw(true);
}
