import {DRIVERS,KARTS,PARTS} from '../data/index.js';
import {attr,html,color,byId,fmt,icon,statBars,empty} from './components.js';

const categories = {wheels:'Tekerlek',spoiler:'Kanat',engine:'Motor',paint:'Boya',decal:'Çıkartma',exhaust:'Egzoz',neon:'Neon',horn:'Korna',trail:'İz'};
const tabs = {drivers:'Pilotlar',karts:'Kartlar',custom:'Parçalar',builds:'Kayıtlı araçlar'};
export function startGarage(ctx,tab) {
  ctx.garage = {tab:tab || 'karts',part:'paint',draft:{...ctx.profile.data.garage},previous:null};
}
function specs(g) {
  if(g.tab==='drivers') return {kind:'characters',key:'character',entries:DRIVERS};
  if(g.tab==='karts') return {kind:'karts',key:'kart',entries:KARTS};
  return {kind:g.part,key:g.part,entries:PARTS[g.part] || []};
}
function owned(ctx,kind,entry) {
  return entry.price===0 || ctx.profile.isUnlocked(kind,entry.id);
}
function priceLabel(ctx,kind,item) {
  return owned(ctx,kind,item)?'':icon('coin',13)+' '+fmt(item.price);
}
function driverPortrait(item,index) {
  const h=color(item.color), a=color(item.accent,'#d9ffe7');
  const silhouettes=['M11 35Q10 12 24 9Q41 5 45 21L43 39L33 45L18 43Z','M10 34L11 20L16 8L25 12Q45 8 46 31L41 41L19 44Z','M10 34L9 16L20 21Q26 11 35 15L44 8L46 33L39 43L16 43Z','M8 35L12 19L20 11L34 9L41 17L46 36L36 44H18Z'];
  const stripe = index%2 ? '<path d="m21 14 6-2-1 7-5 2z"/>' : '<path d="M26 9h7l-3 8h-7z"/>';
  return '<svg class="tv-portrait" aria-hidden="true" viewBox="0 0 56 52"><ellipse cx="27" cy="48" rx="18" ry="2" fill="'+a+'" opacity=".13"/><path d="'+silhouettes[index%4]+'" fill="'+h+'"/><g fill="'+a+'">'+stripe+'</g><path d="m13 27 28-6 1 9-9 6-16 1-4-3z" fill="#121926"/><path d="m16 28 20-4-3 2-16 4z" fill="'+a+'"/><path d="m30 40 8-2-3 3-5 1z" fill="'+a+'"/></svg>';
}
function card(ctx,g,kind,key,entry,index) {
  const chosen=g.draft[key]===entry.id;
  const equipped=ctx.profile.data.garage[key]===entry.id;
  const tone = color(entry.color || entry.value || entry.accent,'#88efd4');
  let art = '';
  if(kind==='characters') art=driverPortrait(entry,index);
  else if(kind==='karts') art='<i class="tv-kart-chip" style="--chip:'+tone+'"></i>';
  else if(kind==='paint'||kind==='neon'||kind==='trail') art='<i class="tv-color-chip" style="--chip:'+tone+'"></i>';
  const tag = priceLabel(ctx,kind,entry) || (equipped?'Takılı':'');
  return '<button class="tv-gear-card '+(chosen?'is-selected':'')+'" data-gear="'+attr(entry.id)+'" aria-pressed="'+chosen+'">'+art+'<span><strong>'+html(entry.name)+'</strong><small>'+html(entry.className || '')+'</small></span>'+(tag?'<em>'+tag+'</em>':'')+'</button>';
}
export function garageContent(ctx) {
  const g=ctx.garage,d=ctx.profile.data;
  const {kind,key,entries}=specs(g);
  const entry=byId(entries,g.draft[key]);
  const driver=byId(DRIVERS,g.draft.character),kart=byId(KARTS,g.draft.kart);
  const equipped=byId(entries,d.garage[key]);
  const pilot=g.tab==='drivers';
  const part=g.tab==='custom';
  const selectedName=pilot?driver.name:kart.name;
  const description=pilot?driver.description:kart.description;
  const header='<nav class="tv-tabs" aria-label="Garaj bölümleri">'+Object.entries(tabs).map(([id,label])=>'<button data-garage-tab="'+id+'" aria-pressed="'+(g.tab===id)+'">'+label+'</button>').join('')+'</nav>';
  let editor='',action='';
  if(g.tab==='builds') {
    editor='<h3 class="tv-subheading">Araç yapılandırmaları</h3><form class="tv-build-form" data-build-form><label class="tv-field"><span>Yapılandırma adı</span><input name="buildName" required maxlength="40" placeholder="Sahil ayarım" autocomplete="off"></label><button class="tv-secondary" type="submit">Kaydet</button></form>' +
    (d.builds.length?'<div class="tv-options">'+d.builds.map((build,i)=>'<button class="tv-option" data-load-build="'+i+'"><span class="tv-option-mark">'+icon('wrench',18)+'</span><span><strong>'+html(build.name)+'</strong><small>'+html(byId(KARTS,build.build?.kart).name)+' · '+html(byId(DRIVERS,build.build?.character).name)+'</small></span>'+icon('next',16)+'</button>').join('')+'</div>':empty('Kaydettiğin araçlar burada görünür.'))+'<button class="tv-text-button" data-action="reset-build">Varsayılan aracı kullan</button>';
  } else {
    const partSelect=part?'<div class="tv-part-types">'+Object.entries(categories).filter(([k])=>PARTS[k]?.length).map(([id,label])=>'<button data-part="'+id+'" aria-pressed="'+(g.part===id)+'">'+label+'</button>').join('')+'</div>':'';
    editor=partSelect+'<h3 class="tv-subheading">'+(pilot?'Pilot kadrosu':part?categories[g.part]:'Kart koleksiyonu')+'</h3><div class="tv-gear-grid">'+entries.map((e,i)=>card(ctx,g,kind,key,e,i)).join('')+'</div>';
    if(entry) {
      const isOwned=owned(ctx,kind,entry),active=d.garage[key]===entry.id;
      const price=Number(entry.price)||0;
      action= '<span class="tv-wallet">'+icon('coin',19)+' '+fmt(d.currency)+'</span><button class="tv-primary" data-action="equip" '+(active || (!isOwned && d.currency<price)?'disabled':'')+'>'+icon(active?'check':isOwned?'wrench':'coin',18)+' '+(active?'Takılı':isOwned?(pilot?'Pilotu seç':part?'Parçayı tak':'Kartı seç'):fmt(price)+' jetonla aç')+'</button>';
    }
  }
  const stats=pilot?driver.stats:kart.stats;
  const preview='<div class="tv-preview"><canvas aria-label="Seçili pilot ve kartın üç boyutlu görünümü" data-preview></canvas><small>'+icon('rotate',14)+' Sürükleyerek döndür</small></div>';
  const detail='<article class="tv-garage-info">'+preview+'<div class="tv-course-copy"><div class="tv-garage-title"><h3>'+html(selectedName)+'</h3><small>'+html(pilot?driver.className:kart.className)+'</small></div><p>'+html(part && entry?.description?entry.description:description)+'</p>'+statBars(stats,(!part&&g.tab!=='builds')?equipped?.stats:{})+'</div></article>';
  return {body:header+'<div class="tv-setup-layout tv-garage-layout"><aside>'+detail+'</aside><section class="tv-picker">'+editor+'</section></div>',action};
}
export function selectGear(ctx,id) {
  const {key,entries}=specs(ctx.garage);
  const entry=entries.find(e=>e.id===id);if (!entry) return;
  ctx.garage.draft={...ctx.profile.data.garage,[key]:id};
}
export function equip(ctx) {
  const {key,kind,entries}=specs(ctx.garage);
  const entry=byId(entries,ctx.garage.draft[key]);if(!entry)return;
  if(!owned(ctx,kind,entry)) {
    ctx.profile.unlock(kind,entry.id,entry.price);
    if(!owned(ctx,kind,entry)){ctx.toast('Bu seçim için yeterli jeton yok.');return;}
  }
  ctx.profile.setBuild({[key]:entry.id});
  ctx.garage.draft={...ctx.profile.data.garage};
  ctx.toast(entry.name+' seçildi.');
  if(kind==='horn') ctx.sound('horn');
}
export async function attachPreview(ctx,canvas) {
  const g=ctx.garage;
  const build={...g.draft,character:byId(DRIVERS,g.draft.character),kart:byId(KARTS,g.draft.kart)};
  const settings=ctx.profile.data.settings;
  const stillVisible=()=>canvas.isConnected && ctx.root.contains(canvas);
  try {
    if (typeof WebGL2RenderingContext==='undefined') throw new Error('WebGL2');
    const {GarageView}=await import('../render/GarageView.js');
    if(!stillVisible())return;
    if(!canvas.getContext('webgl2',{alpha:true,antialias:settings.antialias!==false,powerPreference:'high-performance'}))throw new Error('WebGL2');
    const preview=new GarageView(canvas,settings);
    ctx.preview=preview;
    preview.setBuild(build);
    preview.start();
    return;
  } catch {
    if(!stillVisible())return;
    ctx.preview?.dispose();
    ctx.preview=null;
  }
  const {fallbackGarage}=await import('../render/FallbackView.js');
  if(!stillVisible())return;
  const freshCanvas=canvas.cloneNode(false);
  freshCanvas.setAttribute('aria-label','Seçili pilot ve kartın görünümü');
  canvas.replaceWith(freshCanvas);
  try {
    ctx.preview=fallbackGarage(freshCanvas,build);
  } catch {
    const parent=freshCanvas.parentElement;
    if(parent) parent.innerHTML='<div class="tv-preview-off">'+driverPortrait(build.character,DRIVERS.indexOf(build.character))+'<span>Önizleme bu cihazda açılamadı.</span></div>';
  }
}
