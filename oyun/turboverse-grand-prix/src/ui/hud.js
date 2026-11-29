import {ITEMS} from '../data/index.js';
import {icon} from './icons.js';

export const raceTime = value => {
  const cs=Math.floor(Math.max(0,value||0)*100);
  return Math.floor(cs/6000)+':'+String(Math.floor(cs%6000/100)).padStart(2,'0')+'.'+String(cs%100).padStart(2,'0');
};
const byId = Object.fromEntries(ITEMS.map(item=>[item.id,item]));
function layoutMap(layout){
  const points=Array.from({length:161},(_,i)=>layout.kind==='arena'?
    {x:Math.sin(i/160*Math.PI*2)*layout.arenaRadius,z:Math.cos(i/160*Math.PI*2)*layout.arenaRadius}:layout.sample(i/160));
  const xs=points.map(p=>p.x),zs=points.map(p=>p.z);
  const minX=Math.min(...xs),maxX=Math.max(...xs),minZ=Math.min(...zs),maxZ=Math.max(...zs);
  const ratio=Math.min(188/(maxX-minX||1),132/(maxZ-minZ||1));
  const locate=p=>[108+(p.x-(maxX+minX)/2)*ratio,77-(p.z-(maxZ+minZ)/2)*ratio];
  const path=new Path2D();
  points.forEach((pt,i)=>{const [x,y]=locate(pt);if(i===0)path.moveTo(x,y);else path.lineTo(x,y)});
  path.closePath();
  return {locate,path};
}
export class Hud {
  constructor(root,race,settings,onPause){
    this.root=root;this.race=race;this.settings=settings;
    this.map=layoutMap(race.layout);this.messageUntil=0;this.goUntil=0;
    const battle=race.layout.kind==='arena';
    root.innerHTML='<div class="hud-top"><div class="hud-stack"><div class="track-strip">'+icon('flag')+' <span></span></div><div class="position"><b id="h-position"></b><small id="h-field"></small></div><div class="lap-strip"><span>'+(battle?'İSABET':'TUR')+'</span><b id="h-lap"></b></div></div><div class="hud-right"><div class="clock-strip">'+icon('clock')+'<b id="h-time"></b></div><button class="hud-pause" aria-label="Yarışı duraklat">'+icon('pause')+'</button></div></div>'+
    '<div class="countdown" aria-live="polite"></div><div class="race-message" role="status" hidden></div><div class="wrong-way" hidden>TERS YÖN</div>'+
    '<div class="hud-bottom"><div class="hud-map"><canvas width="216" height="154" aria-label="Pist haritası"></canvas></div><div class="hud-dials"><div class="item-slot"><span id="h-item-symbol">◇</span><small id="h-item"></small></div><div class="speed-box"><span><b id="h-speed"></b> KM/SA</span><div class="speed-charge"><i></i><i></i><i></i></div><small id="h-charge"></small></div></div></div>'+
    '<div class="mobile-pad"><div><button data-drive="left" aria-label="Sol">'+icon('left')+'</button><button data-drive="right" aria-label="Sağ">'+icon('right')+'</button></div><div><button data-drive="brake">Fren</button><button data-drive="drift">Drift</button><button data-drive="item">Eşya</button><button data-drive="throttle">Gaz</button></div></div><div class="perf-meter" hidden></div>';
    this.els=Object.fromEntries([...root.querySelectorAll('[id]')].map(el=>[el.id.slice(2),el]));
    this.mapEl=root.querySelector('.hud-map');
    this.ctx=this.mapEl.querySelector('canvas').getContext('2d');
    root.querySelector('.track-strip span').textContent=(battle?race.layout.arena:race.layout.track).name;
    root.querySelector('.hud-pause').onclick=onPause;
    this.countEl=root.querySelector('.countdown');this.messageEl=root.querySelector('.race-message');
    this.wrongEl=root.querySelector('.wrong-way');this.perf=root.querySelector('.perf-meter');
    this.bars=[...root.querySelectorAll('.speed-charge i')];
    this.els.field.textContent=battle?'SIRA':'/ '+race.racers.length;
    this.draw(0,60);
  }
  event(event){
    if(event.type==='go'){this.goUntil=1.05;return}
    if(['lap','finalLap','final-lap','boost','notification','hit','item','respawn','charge','token','elimination','shortcut','trick','collision'].includes(event.type)){
      this.messageEl.textContent=event.text||event.message||event.label||'';
      this.messageUntil=this.race.elapsed+1.45;
    }
  }
  draw(dt,fps){
    const r=this.race,p=r.player,s=this.settings, e=this.els,battle=r.layout.kind==='arena';
    e.position.textContent=p.position;e.lap.textContent=battle?p.score:Math.min(p.lap,r.laps)+' / '+r.laps;
    e.time.textContent=raceTime(battle?r.remaining:r.elapsed);e.speed.textContent=Math.round(Math.abs(p.speed)*3.6);
    const item=p.roulette>0?ITEMS[Math.floor(p.roulette*20)%ITEMS.length]:byId[p.item];
    e.item.textContent=item?item.name:'Eşya yuvası';e['item-symbol'].textContent=item?.icon||'◇';
    e['item-symbol'].style.color=item?.color||'#9d96ab';
    this.bars.forEach((bar,i)=>bar.classList.toggle('charged',p.boost>0||i<p.driftLevel));
    e.charge.textContent=p.boost>0?'TURBO':p.drift?'DRİFT '+(p.driftLevel||''):'DRİFT';
    this.countEl.textContent=r.state==='countdown'?String(Math.max(1,Math.ceil(r.countdown))):r.elapsed<this.goUntil?'BAŞLA!':'';
    this.messageEl.hidden=r.elapsed>this.messageUntil||!this.messageEl.textContent;this.wrongEl.hidden=p.wrongWay<1;
    this.perf.hidden=!s.debug;if(s.debug)this.perf.textContent=Math.round(fps)+' FPS';
    this.mapEl.hidden=!s.minimap;
    this.root.style.setProperty('--hud-scale',s.hudScale||1);
    this.root.classList.toggle('contrast',Boolean(s.colorblind));
    if(s.minimap){
      const c=this.ctx;c.clearRect(0,0,216,154);c.lineJoin='round';c.lineWidth=8;c.strokeStyle='#100e1a';c.stroke(this.map.path);
      c.strokeStyle=s.colorblind?'white':'#adabc4';c.lineWidth=3;c.stroke(this.map.path);
      for(const racer of [...r.racers.slice(1),p]){
        const [x,y]=this.map.locate(racer);const player=racer===p;
        c.beginPath();c.arc(x,y,player?5.5:3.4,0,2*Math.PI);c.fillStyle=player?'#ff916f':(s.colorblind?'#ffffff':'#89dfd4');c.fill();c.lineWidth=1.6;c.strokeStyle='#171423';c.stroke();
        if(player){c.beginPath();c.arc(x,y,8,0,Math.PI*2);c.lineWidth=1.4;c.strokeStyle='white';c.stroke();}
      }
    }
  }
}
