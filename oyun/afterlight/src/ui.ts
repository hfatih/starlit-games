import { CHUNK, DAY, MAP_X, MAP_Z, buildings, items, presets, regions, story, titleFor, weapons, weatherNames, type Difficulty, type Stock } from './data';
import { clockLabel } from './climate';
import { infectionName } from './player';
import type { Options, Run } from './state';
import { crossing, riverX } from './terrain';

export function el<K extends keyof HTMLElementTagNameMap>(tag:K,cls='',text=''):HTMLElementTagNameMap[K]{
  const node=document.createElement(tag);node.className=cls;if(text)node.textContent=text;return node;
}
export const $=<T extends HTMLElement=HTMLElement>(id:string)=>document.getElementById(id) as T;
export function button(label:string,fn:()=>void,primary=false,disabled=false){
  const b=el('button',primary?'primary':'',label);b.type='button';b.disabled=disabled;b.addEventListener('click',fn);return b;
}
export type Action = [string,()=>void,boolean?,boolean?];
export function panel(tag:string,title:string,body:Node|string,actions:Action[],wide=false){
  $('modal').hidden=false;
  $('modal').querySelector('.panel')!.classList.toggle('wide',wide);
  $('panel-tag').textContent=tag;
  $('panel-title').textContent=title;
  $('panel-body').replaceChildren(typeof body==='string'?el('p','',body):body);
  $('panel-actions').replaceChildren(...actions.map(action=>button(...action)));
  ($('panel-actions').querySelector('button:not(:disabled)') as HTMLButtonElement|null)?.focus({preventScroll:true});
}
export function row(name:string,desc:string,actions:Action[]){
  const r=el('div','row'),label=el('div');
  label.append(el('strong','',name));if(desc)label.append(el('small','',desc));
  const a=el('div','row-actions');
  a.append(...actions.map(action=>button(...action)));r.append(label,a);
  return r;
}
export const stockLabel=(s:Stock)=>Object.entries(s).map(([id,n])=>titleFor(id)+' ×'+n).join(' · ')||'Boş';
export function field(label:string, input:HTMLElement){
  const node=el('label','field');node.append(el('span','',label),input);return node;
}
export const input=(type:string)=>Object.assign(el('input'),{type});
export function range(value:number,min:number,max:number,step:number,change:(v:number)=>void){
  const i=input('range');Object.assign(i,{min,max,step,value});i.oninput=()=>change(Number(i.value));return i;
}
export function select(values:readonly string[],selected:number,change:(v:number)=>void){
  const s=el('select');s.append(...values.map((name,index)=>new Option(name,String(index))));
  s.value=String(selected);s.onchange=()=>change(Number(s.value));return s;
}
export const controls='WASD · Hareket    Fare · Bakış    Shift · Koş    Ctrl · Eğil    Boşluk · Zıpla\nE · Etkileşim    F · Fener / far    Sol / Sağ tık · Saldır / nişan    R · Doldur\nI · Envanter    Tab · Donanım    C · Üretim    B · İnşa    N · Yerleşim    J · Günlük\nM · Harita    Z · Dürbün    1–6 · Silah    G · Eşya bırak    H · Sargı    Esc · Duraklat\nİnşa: R · Döndür    Q · Izgara    E / Sol tık · Yerleştir\nAraç: W/S · Gaz / geri    A/D · Direksiyon    Boşluk · Fren    H · Korna    E · İn';
export function prefs(options:Options,update:()=>void){
  const wrapper=el('div');
  const check=(key:'invert'|'bob'|'fps')=>{const check=input('checkbox');check.checked=options[key];check.onchange=()=>{options[key]=check.checked;update();};return check;};
  wrapper.append(
    field('Fare hassasiyeti',range(options.look,.25,3,.05,n=>{options.look=n;update();})),
    field('Dikey bakışı ters çevir',check('invert')),field('Kamera sallanması',check('bob')),
    field('Ses düzeyi',range(options.volume,0,1,.05,n=>{options.volume=n;update();})),
    field('Grafik kalitesi',select(['Düşük','Orta','Yüksek','Ultra'],options.quality,n=>{options.quality=n;update();})),
    field('FPS ve simülasyon durumu',check('fps')),el('p','controls',controls));
  return wrapper;
}
export function worldForm(submit:(name:string,seed:string,difficulty:Difficulty)=>void){
  const body=el('form'),name=input('text'),seed=input('text'),extras=el('details');
  name.maxLength=48;name.placeholder='Söğüt Vadisi';name.required=false;
  seed.maxLength=80;seed.placeholder='Boş bırakılırsa rastgele';
  let difficulty={...presets[1]};
  const tune=(key:'density'|'abundance'|'hunger'|'thirst'|'infection'|'day'|'raid',title:string,step=.05)=>field(title,range(difficulty[key],.35,2.6,step,n=>difficulty[key]=n));
  const fill=()=>extras.replaceChildren(el('summary','','Dünya ayarları'),tune('density','Enfekte yoğunluğu'),tune('abundance','Kaynak bolluğu'),
    tune('hunger','Açlık hızı'),tune('thirst','Susuzluk hızı'),tune('infection','Enfeksiyon şiddeti'),tune('day','Zaman akışı'),tune('raid','Sürü sıklığı'),
    field('Ölümde envanter',select(['Koru ve yeniden doğ','Bırak ve yeniden doğ','Kalıcı ölüm'],['keep','drop','hardcore'].indexOf(difficulty.death),n=>difficulty.death=['keep','drop','hardcore'][n] as Difficulty['death'])));
  fill();
  body.append(field('Dünya adı',name),field('Dünya tohumu',seed),field('Zorluk',select(presets.map(p=>p.label),1,n=>{difficulty={...presets[n]};fill();})),extras);
  const begin=()=>submit(name.value.trim()||'Söğüt Vadisi',seed.value.trim()||Math.random().toString(36).slice(2,10),difficulty);
  body.onsubmit=e=>{e.preventDefault();begin();};
  return {body,begin};
}
export function tile(id:string,count:number,selected:boolean,choose:()=>void){
  const spec=items[id],v=button('',choose);
  v.className='tile'+(selected?' sel':'')+(spec.rarity?' rare':'');
  v.title=spec.desc;
  v.append(el('span','symbol',spec.icon),el('span','name',spec.name+' ×'+count));
  v.draggable=true;
  v.ondragstart=e=>e.dataTransfer?.setData('text/afterlight-item',id);
  return v;
}
export function ledger(values:[string,string|number][]){
  const root=el('div','ledger');
  for(const [label,value] of values){
    const node=el('div');node.append(el('small','',label),el('b','',String(value)));root.append(node);
  }
  return root;
}
export function mapView(run:Run,change:()=>void){
  const canvas=el('canvas','map');canvas.width=896;canvas.height=674;
  canvas.setAttribute('aria-label','Dünya haritası. İşaret koymak için tıkla.');
  const c=canvas.getContext('2d')!,w=canvas.width,h=canvas.height,sx=w/(MAP_X*2),sz=h/(MAP_Z*2);
  const X=(x:number)=>(x+MAP_X)*sx,Z=(z:number)=>(z+MAP_Z)*sz;
  const draw=()=>{
    c.fillStyle='#16221a';c.fillRect(0,0,w,h);
    for(const k of run.explored){
      const [x,z]=k.split(',').map(Number);
      c.fillStyle='#485941';c.fillRect(X(x*CHUNK),Z(z*CHUNK),sx*CHUNK-1,sz*CHUNK-1);
    }
    c.globalAlpha=.55;c.strokeStyle='#a4a183';c.lineWidth=2;
    for(const r of [-144,-48,48,144]){c.beginPath();c.moveTo(X(r),0);c.lineTo(X(r),h);c.stroke();}
    for(const r of [-96,0,96]){c.beginPath();c.moveTo(0,Z(r));c.lineTo(w,Z(r));c.stroke();}
    c.strokeStyle='#7d9b97';c.lineWidth=9;c.beginPath();
    for(let z=42;z<144;z+=2){if(z===42||crossing(z-2))c.moveTo(X(riverX(z)),Z(z));else if(!crossing(z))c.lineTo(X(riverX(z)),Z(z));}
    c.stroke();c.globalAlpha=1;
    c.textAlign='center';c.font='12px monospace';
    for(const [id,name,,, ,] of regions){
      const r=regions.find(i=>i[0]===id)!,x=X(r[3]),z=Z(r[4]);
      c.fillStyle=run.discovered.includes(id)?'#e3dfc1':'#879181';
      c.fillText(run.discovered.includes(id)?name:'?',x,z-9);
      c.fillRect(x-1,z-1,3,3);
    }
    const p=run.player;
    for(const m of run.marks){
      c.strokeStyle='#e1ae7e';c.lineWidth=2.5;
      c.beginPath();c.moveTo(X(m.x)-6,Z(m.z));c.lineTo(X(m.x)+6,Z(m.z));c.moveTo(X(m.x),Z(m.z)-6);c.lineTo(X(m.x),Z(m.z)+6);c.stroke();
    }
    c.fillStyle='#d7c594';c.fillRect(X(p.bed.x)-4,Z(p.bed.z)-4,8,8);
    const target=run.plotStory===1?[-52,-73]:run.plotStory===2?[52,107]:run.plotStory===3?(p.bag.documents?[-52,-73]:[147,-14]):run.plotStory===4?[-66,-10]:null;
    if(target){
      c.setLineDash([4,7]);c.strokeStyle='#d9a27296';c.lineWidth=1.7;
      c.beginPath();c.moveTo(X(p.x),Z(p.z));c.lineTo(X(target[0]),Z(target[1]));c.stroke();c.setLineDash([]);
      c.strokeStyle='#efb687';c.strokeRect(X(target[0])-5,Z(target[1])-5,10,10);
    }
    c.fillStyle='#d9f1c9';c.beginPath();c.arc(X(p.x),Z(p.z),5,0,Math.PI*2);c.fill();
  };
  canvas.onclick=e=>{
    const bound=canvas.getBoundingClientRect(),p={x:(e.clientX-bound.left)/bound.width*MAP_X*2-MAP_X,z:(e.clientY-bound.top)/bound.height*MAP_Z*2-MAP_Z};
    const near=run.marks.findIndex(a=>Math.hypot(a.x-p.x,a.z-p.z)<6);
    if(near>=0)run.marks.splice(near,1);else if(run.marks.length<32)run.marks.push(p);
    draw();change();
  };
  draw();return canvas;
}
export class HUD {
  update(run:Run,quality:Options,fps:number,extras:{ area:string; prompt:string; notice:string; aim:number; hit:boolean; damage:number; progress:number; action:string; reload:number; driving:string; fuel:number; speed:number; building:string; chunks:number; enemies:number; zoom:boolean }){
    const p=run.player,mission=story[run.plotStory];
    $('goal-tag').textContent=run.raidEnd?'SÜRÜ SALDIRISI':run.flags.raidWarning?'SÜRÜ UYARISI':mission?'GÖREV '+(run.plotStory+1)+' / '+story.length:'GÜNLÜK';
    $('goal').textContent=run.raidEnd?'Savunma sürüyor':run.flags.raidWarning?'Bir sürü yaklaşıyor':mission?.name??'Sığınak ayakta';
    $('hint').textContent=run.raidEnd?Math.ceil(run.raidEnd-run.elapsed)+' sn dayan':run.flags.raidWarning?Math.max(0,Math.ceil(run.raidClock-run.elapsed))+' sn içinde yaklaşacak':mission?.text??'Radyodan yeni çağrılar al, kampı büyüt ve bölgeyi keşfet.';
    $('area').textContent=extras.area;
    $('date').textContent='GÜN '+(Math.floor(run.elapsed/DAY)+1)+'  /  '+clockLabel(run);
    $('weather').textContent=weatherNames[run.weather];
    $('fps').textContent=quality.fps?Math.round(fps)+' FPS · '+extras.chunks+' PARÇA · '+extras.enemies+' ENFEKTE':'';
    for(const id of ['hp','hunger','thirst','stamina'] as const){
      const node=$(id);
      node.textContent=String(Math.ceil(p[id]));(node.nextElementSibling!.firstElementChild as HTMLElement).style.width=Math.min(100,p[id])+'%';
    }
    $('condition').textContent=p.temp.toFixed(1)+'°C · '+infectionName(p)+(p.bleeding>0?' · KANAMA':'');
    $('weapon').textContent=extras.driving||weapons[p.active].name;
    const spec=weapons[p.active];
    $('ammo').textContent=extras.driving?Math.round(Math.abs(extras.speed)*3.6)+' km/sa':extras.reload?'DOLDURULUYOR':spec.ammo?(p.clips[p.active]||0)+' / '+(p.bag[spec.ammo]||0):String(Math.round(p.condition[p.active]??100))+'%';
    $('torch').textContent=extras.driving?'YAKIT '+extras.fuel.toFixed(1)+' L':'FENER '+Math.ceil(p.flash)+'%'+(p.flashlight?' AÇIK':'');
    $('reticle').classList.toggle('hit',extras.hit);$('reticle').classList.toggle('aim',extras.aim>.67);
    $('scope').hidden=!extras.zoom;
    $('prompt').hidden=!extras.prompt;$('prompt').lastElementChild!.textContent=extras.prompt;
    $('damage').style.opacity=String(extras.damage);
    $('status').textContent=extras.notice;
    $('progress').hidden=!extras.action;
    $('progress').firstElementChild!.textContent=extras.action;
    ($('progress').querySelector('b') as HTMLElement).style.width=extras.progress+'%';
    $('build-hud').hidden=!extras.building;
    $('build-hud').firstElementChild!.textContent=buildings[extras.building]?.name||'';
    $('build-hud').lastElementChild!.textContent='E Yerleştir · R Döndür · Q Izgara · Tekerlek Parça · B Kapat';
    const key=p.active+'/'+p.hotbar.join('/');
    if($('hotbar').dataset.key!==key){
      $('hotbar').dataset.key=key;
      $('hotbar').replaceChildren(...Array.from({length:6},(_,i)=>{
        const id=p.hotbar[i],node=el('div','hot'+(id===p.active?' equipped':''));
        node.append(el('b','',String(i+1)),el('span','',id==='fists'?'✦':items[id]?.icon||''));
        return node;
      }));
    }
  }
}
