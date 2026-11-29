import {TRACKS, ARENAS, CUPS, CHALLENGES, DRIVERS, KARTS} from '../data/index.js';
import {attr,html,byId,color,fmt,trackMap,timer,icon,selectField,toggleField} from './components.js';

export const MODES = {
  gp:['Grand Prix','Dört pistlik kupada her finiş puan kazandırır.'],
  quick:['Hızlı Yarış','Bir pist seç, start çizgisine geç.'],
  time:['Zamana Karşı','Tek başına yarış ve pist rekorunu geliştir.'],
  versus:['Özel Yarış','Rakipleri, tur sayısını ve pist kurallarını seç.'],
  battle:['Savaş Arenası','Kapalı arenada eşyalarla rakiplerine isabet ettir.'],
  challenge:['Görevler','Yarışırken seçtiğin hedefi tamamla.'],
  practice:['Antrenman','Pisti tanı, virajlarda drift ve mini turbo çalış.'],
};
export function defaultConfig() {
  return {trackId:TRACKS[0].id,arenaId:ARENAS[0].id,cupId:CUPS[0].id,challengeId:CHALLENGES[0].id,difficulty:'normal',laps:3,racers:8,speedClass:100,items:true,modifier:'standard',reverse:false,mirror:false};
}
const difficulties = [['easy','Kolay'],['normal','Normal'],['hard','Zor'],['expert','Uzman']];
const modifiers = [['standard','Klasik'],['doubleItems','Çift eşya'],['noItems','Eşyasız'],['highSpeed','Yüksek hız'],['lowGrip','Düşük yol tutuş'],['coins','Jeton avı'],['elimination','Eleme'],['short','Tek tur'],['long','Uzun yarış']];
export function trackCards(ctx,key='trackId') {
  return '<div class="tv-tracks">' + TRACKS.map((track,i)=> {
    const on = ctx.config[key]===track.id;
    return '<button type="button" class="tv-track-card ' + (on?'is-selected':'') + '" data-select="' + key + '" data-id="' + attr(track.id) + '" aria-pressed="' + on + '" style="--trail:'+color(track.palette?.accent)+'"><span class="tv-course-number">'+String(i+1).padStart(2,'0')+'</span>'+trackMap(track)+'<strong>'+html(track.name)+'</strong></button>';
  }).join('')+'</div>';
}
function courseDetails(ctx,track) {
  const record=ctx.profile.data.records[track.id];
  return '<article class="tv-course-detail"><div class="tv-route" style="--trail:'+color(track.palette?.accent)+'">'+trackMap(track,true)+'</div><div class="tv-course-copy"><h3>'+html(track.name)+'</h3><p>'+html(track.description)+'</p><dl class="tv-details"><div><dt>Pist uzunluğu</dt><dd>'+fmt(Math.round(track.length))+' m</dd></div><div><dt>Zorluk</dt><dd>'+fmt(track.difficulty)+' / 5</dd></div><div><dt>En iyi tur</dt><dd>'+timer(record?.bestLap)+'</dd></div></dl></div></article>';
}
function selections(list,key,selected,detail) {
  return '<div class="tv-options">'+list.map((e,i)=>'<button type="button" class="tv-option '+(selected===e.id?'is-selected':'')+'" data-select="'+key+'" data-id="'+attr(e.id)+'" aria-pressed="'+(selected===e.id)+'"><span class="tv-option-mark">'+(selected===e.id?icon('check',16):String(i+1).padStart(2,'0'))+'</span><span><strong>'+html(e.name)+'</strong><small>'+html(detail(e))+'</small></span></button>').join('')+'</div>';
}
function garageLink(ctx) {
  const build=ctx.profile.data.garage, driver=byId(DRIVERS,build.character), kart=byId(KARTS,build.kart);
  return '<button class="tv-loadout" data-action="garage"><i>'+icon('driver')+'</i><span><small>Pilot ve kart</small><strong>'+html(driver.name)+' · '+html(kart.name)+'</strong></span>'+icon('next',17)+'</button>';
}
function rules(ctx) {
  const cfg=ctx.config,mode=ctx.page;
  const solo=mode==='time'||mode==='practice';
  let fields='';
  if(!solo) fields+=selectField('Rakip seviyesi','difficulty',difficulties,cfg.difficulty);
  fields+=selectField('Motor sınıfı','speedClass',[50,100,150,200].map(n=>[n,n+' cc']),cfg.speedClass);
  if(mode!=='battle'&&mode!=='gp'&&mode!=='time') fields+=selectField('Tur sayısı','laps',[1,2,3,4,5],cfg.laps);
  if(mode==='versus'||mode==='battle'||mode==='quick') fields+=selectField('Yarışçı sayısı','racers',[2,3,4,5,6,7,8,9,10,11,12],cfg.racers);
  if(mode==='versus') fields+=selectField('Yarış kuralı','modifier',modifiers,cfg.modifier)+toggleField('Eşyalar açık','items',cfg.items,'race');
  if(mode==='versus'||mode==='practice') fields+=toggleField('Ters yön','reverse',cfg.reverse,'race')+toggleField('Ayna pist','mirror',cfg.mirror,'race');
  return '<details class="tv-disclosure" '+(ctx.rulesOpen?'open':'')+'><summary>'+icon('tune',17)+' Yarış ayarları</summary><div class="tv-form-grid">'+fields+'</div></details>';
}
export function setupContent(ctx) {
  const cfg=ctx.config, mode=ctx.page;
  let summary, selection, title='Pist seçimi';
  if(mode==='gp') {
    const cup=byId(CUPS,cfg.cupId);
    summary='<article class="tv-course-detail"><div class="tv-cup-art">'+icon('trophy',96)+'</div><div class="tv-course-copy"><h3>'+html(cup.name)+'</h3><p>'+html(cup.description)+'</p><ol class="tv-cup-list">'+cup.tracks.map(id=>'<li>'+html(byId(TRACKS,id).name)+'</li>').join('')+'</ol></div></article>';
    selection=selections(CUPS,'cupId',cup.id,c=>c.tracks.map(id=>byId(TRACKS,id).name).join(' · '));title='Kupa seçimi';
  } else if(mode==='battle') {
    const arena=byId(ARENAS,cfg.arenaId);
    summary='<article class="tv-course-detail"><div class="tv-arena-art" aria-hidden="true"><i></i><i></i><i></i><b>◎</b></div><div class="tv-course-copy"><h3>'+html(arena.name)+'</h3><p>'+html(arena.description)+'</p><dl class="tv-details"><div><dt>Arena çapı</dt><dd>'+fmt(Math.round(arena.radius*2))+' m</dd></div></dl></div></article>';
    selection=selections(ARENAS,'arenaId',arena.id,a=>a.description);title='Arena seçimi';
  } else {
    const track=byId(TRACKS,cfg.trackId);
    summary=courseDetails(ctx,track);selection=trackCards(ctx);
    if(mode==='challenge') {
      const current=byId(CHALLENGES,cfg.challengeId);
      selection=selections(CHALLENGES,'challengeId',current.id,ch=>ch.description)+'<h3 class="tv-subheading">Pist seçimi</h3>'+selection;
      title='Yarış hedefi';
    }
  }
  const setup = mode!=='tracks';
  return {body:'<div class="tv-setup-layout"><aside class="tv-inspect">'+summary+(setup?garageLink(ctx):'')+'</aside><section class="tv-picker"><h3 class="tv-subheading">'+title+'</h3>'+selection+(setup?rules(ctx):'')+'</section></div>',action: setup?'<button class="tv-primary" data-action="start">'+icon('race',19)+' '+(mode==='gp'?'Kupayı başlat':mode==='battle'?'Arenaya gir':mode==='practice'?'Antrenmana başla':'Yarışa başla')+'</button>':'<button class="tv-primary" data-action="selected-track">'+icon('race',19)+' Bu pistte yarış</button>'};
}
export function raceConfig(ctx) {
  const d=ctx.profile.data, cfg={...ctx.config}, mode=ctx.page;
  if(mode==='gp') {cfg.trackId=byId(CUPS,cfg.cupId).tracks[0];cfg.laps=3;}
  if(mode==='time'){cfg.laps=3;cfg.items=false;cfg.racers=1;}
  if(mode==='practice') cfg.racers=1;
  if(mode!=='versus') cfg.modifier='standard';
  if(!['versus','practice'].includes(mode)) {cfg.reverse=false;cfg.mirror=false;}
  return {...cfg,mode,driverId:d.garage.character,kartId:d.garage.kart,build:{...d.garage},assist:d.settings.assist,autoAccelerate:d.settings.autoAccelerate,steeringSensitivity:d.settings.steeringSensitivity};
}
