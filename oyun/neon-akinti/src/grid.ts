import { Vector3 } from 'three';
import type { CarKind } from './cars';
import type { Drive } from './drive';
import type { Race } from './race';
import { angleDifference, makeFrame, track } from './track';

export type RaceItem = 'nitro' | 'kalkan' | 'dalga';
export const ITEM_NAMES: Record<RaceItem, string> = { nitro: 'Nitro', kalkan: 'Kalkan', dalga: 'Dalga' };
const items: RaceItem[] = ['nitro', 'kalkan', 'dalga'];
const drivers: [string, CarKind, string, number, number][] = [
  ['Defne', 'roadster', '#dbb448', 17, 40.8],
  ['Mert', 'gt', '#4b88b9', 4, 42.4],
  ['Ece', 'hatch', '#d34c58', 23, 41.4],
  ['Bora', 'pickup', '#7c99ba', 71, 39.2],
  ['Sena', 'muscle', '#46846e', 9, 43.3],
  ['Aras', 'buggy', '#bc7951', 36, 38.4],
  ['Ada', 'rally', '#e7d3b0', 52, 40.1]
];
const clamp = (x:number, lo:number, hi:number) => Math.max(lo, Math.min(hi,x));
const advance = (x:number,to:number,limit:number) => x + clamp(to-x,-limit,limit);
const gap = (a:number,b:number) => {
  const l=track.length;
  return ((b-a+l*.5)%l+l)%l-l*.5;
};
function playerDistance(drive:Drive,race:Race) {
  if (race.result) return track.length*3;
  let s=drive.s;
  // Driving backwards through the start cannot put a driver ahead of the field.
  if(race.nextGate===1 && s>track.length*.65)s-=track.length;
  const limit=race.nextGate===0?track.length:track.gates[race.nextGate-1].s+1;
  return (race.lap-1)*track.length+Math.min(s,limit);
}

class Opponent {
  readonly id:number;
  readonly name:string;
  readonly kind:CarKind;
  readonly color:string;
  readonly number:number;
  readonly pace:number;
  readonly position=new Vector3();
  readonly previous=new Vector3();
  readonly frame=makeFrame();
  readonly look=makeFrame();
  yaw=0; previousYaw=0; pitch=0; roll=0; steer=0; speed=0;
  turbo=false; shield=0; pulse=0; boost=0;
  finishTime:number|null=null;
  distance:number; lane:number; lateral:number;
  decision=0; slow=0; item:RaceItem|null=null; itemHold=0; claimNo=0;
  constructor(index:number) {
    this.id=index;
    [this.name,this.kind,this.color,this.number,this.pace]=drivers[index];
    this.distance=5+Math.floor(index/2)*6;
    this.lane=([-1,1,0,-1,1,0,-1] as const)[index];
    track.at(this.distance,this.frame);
    this.lateral=this.lane*this.frame.width/3;
    this.yaw=this.previousYaw=this.frame.heading;
    this.locate(0);
    this.previous.copy(this.position);
    this.decision=.27+index*.11;
  }
  locate(lateralSpeed:number) {
    const f=track.at(this.distance,this.frame);
    this.position.copy(f.center).addScaledVector(f.right,this.lateral);
    this.position.y+=.8;
    this.yaw=f.heading-Math.atan2(lateralSpeed,Math.max(this.speed,6));
    this.pitch=-Math.asin(f.tangent.y);
    this.steer=clamp(-f.curvature*this.speed*.7+lateralSpeed*.13,-1,1);
    this.roll=.055*this.steer;
  }
}

interface Pickup {id:number;s:number;lane:number;position:Vector3;ready:boolean;cooldown:number;}
export interface Standing {name:string; color:string; player:boolean; rank:number; time:number|null;}
export class RaceGrid {
  rivals:Opponent[]=[];
  pickups:Pickup[]=[];
  item:RaceItem|null=null;
  shield=0; pulse=0; boost=0; nearby=0; position=8; notice=''; bumped=false;
  private clock=0;
  private playerProgress=0;
  private playerTime:number|null=null;
  private playerPrevS=0;
  private cooldown=0;
  private noticeTime=0;
  private claimNo=0;
  private started=false;
  constructor(){this.reset();}
  reset(){
    this.rivals=drivers.map((_,i)=>new Opponent(i));
    this.pickups=[];
    // Rows occupy all three lanes. Staggered boxes allow choosing a line.
    for(const fraction of [.095,.32,.56,.8]) for(const lane of [-1,0,1]) {
      const s=track.length*fraction+lane*1.7;
      const f=track.at(s), p=f.center.addScaledVector(f.right,lane*f.width/3);
      p.y+=1.1;
      this.pickups.push({id:this.pickups.length,s,lane,position:p,ready:true,cooldown:0});
    }
    this.item=this.playerTime=null; this.shield=this.pulse=this.boost=this.nearby=this.clock=0;
    this.cooldown=this.noticeTime=this.claimNo=this.playerPrevS=this.playerProgress=0;
    this.started=this.bumped=false; this.notice=''; this.position=8;
  }
  recover(drive:Drive,race:Race){
    this.playerPrevS=drive.s; this.playerProgress=playerDistance(drive,race);
    this.cooldown=1.0;
  }
  private message(text:string){this.notice=text;this.noticeTime=1.5;}
  useItem(drive:Drive){
    if(!this.item || this.playerTime!==null || !this.started)return false;
    const item=this.item;
    this.item=null;
    if(item==='nitro'){this.boost=1.9;this.message('Nitro devrede');}
    if(item==='kalkan'){this.shield=5;this.message('Kalkan açık');}
    if(item==='dalga'){
      this.pulse=.72; let hits=0;
      for(const rival of this.rivals) if(rival.finishTime===null && rival.position.distanceToSquared(drive.position)<18*18){
        if(rival.shield>0){rival.shield=0;continue;}
        rival.slow=1.7; rival.speed*=.75; hits++;
      }
      this.message(hits?'Dalga · '+hits+' rakip yavaşladı':'Dalga yayıldı');
    }
    return true;
  }
  private chooseLane(r:Opponent, drive:Drive|null) {
    const corner=track.at(r.distance+22,r.look).curvature;
    const inside=Math.abs(corner)>.009?-Math.sign(corner):0;
    let selected=r.lane,best=-Infinity;
    for(const lane of [-1,0,1]){
      if(Math.abs(lane-r.lane)>1)continue;
      const lateral=lane*r.frame.width/3;
      let score=lane===r.lane?5:0;
      score+=lane===inside?10:0;
      for(const rival of this.rivals){
        if(rival===r || rival.finishTime!==null || Math.abs(rival.lateral-lateral)>3.3)continue;
        const d=gap(r.distance,rival.distance);
        if(d>-5 && d<24)score-=(24-d)*(rival.speed<r.speed+1?2.1:1.1);
      }
      if(drive && Math.abs(drive.lateral-lateral)<3.3){
        const d=gap(r.distance,drive.s);
        if(d>-5 && d<25)score-=(25-d)*1.8;
      }
      if(!r.item)for(const box of this.pickups){
        if(box.ready && box.lane===lane){const d=gap(r.distance,box.s);if(d>4 && d<27)score+=7;}
      }
      if(score>best){selected=lane;best=score;}
    }
    r.lane=selected;
    r.decision=.46+r.id*.036;
  }
  private rivalItem(r:Opponent,drive:Drive|null){
    if(!r.item || r.itemHold>0)return;
    const nearPlayer=drive && drive.position.distanceToSquared(r.position)<14*14;
    if(r.item==='nitro'){
      if(Math.abs(r.frame.curvature)>.018 && r.itemHold>-2)return;
      r.boost=1.75;
    }else if(r.item==='kalkan') r.shield=5;
    else{
      const close=this.rivals.filter(other=>other!==r && other.finishTime===null && other.position.distanceToSquared(r.position)<14*14);
      if(!nearPlayer && !close.length)return;
      for(const other of close){
        if(other.shield>0){other.shield=0;continue;}
        other.speed*=.79; other.slow=1.1;
      }
      if(nearPlayer && drive && this.cooldown<=0){
        if(this.shield>0){this.shield=0;this.message('Kalkan darbeyi tuttu');}
        else {drive.velocity.multiplyScalar(.82);drive.speed=drive.velocity.length();this.message('Rakip dalgası');}
        this.cooldown=1;
      }
      r.pulse=.72;
    }
    r.item=null;
  }
  private pickup(before:number,after:number,lateral:number):Pickup|undefined{
    const travel=after-before;
    if(travel<=0 || travel>8)return;
    for(const box of this.pickups){
      if(!box.ready)continue;
      const d=gap(before,box.s);
      if(d<0 || d>travel)continue;
      const f=track.at(box.s,this.sample);
      if(Math.abs(lateral-box.lane*f.width/3)>2.5)continue;
      box.cooldown=1.05;box.ready=false;return box;
    }
  }
  private sample=makeFrame();
  private advanceField(dt:number,drive:Drive|null){
    for(const box of this.pickups){box.cooldown=Math.max(0,box.cooldown-dt);box.ready=box.cooldown===0;}
    for(const r of this.rivals){
      r.previous.copy(r.position);r.previousYaw=r.yaw;
      if(r.finishTime!==null)continue;
      r.shield=Math.max(0,r.shield-dt);r.boost=Math.max(0,r.boost-dt);r.pulse=Math.max(0,r.pulse-dt);
      r.turbo=r.boost>0;r.slow=Math.max(0,r.slow-dt);r.itemHold-=dt;
      r.decision-=dt;
      if(r.decision<=0)this.chooseLane(r,drive);
      this.rivalItem(r,drive);
      const look=track.at(r.distance+Math.min(23,r.speed*.56),r.look);
      const curve=Math.max(Math.abs(r.frame.curvature),Math.abs(look.curvature)*.88);
      const bendSpeed=Math.sqrt((14.8+r.id*.45)/Math.max(.003,curve));
      let target=Math.max(15,Math.min(r.pace+(r.turbo?12:0),bendSpeed))*(r.slow>0?.73:1);
      for(const other of this.rivals){
        if(other===r || other.finishTime!==null || Math.abs(other.lateral-r.lateral)>2.0)continue;
        const d=gap(r.distance,other.distance);
        if(d>0 && d<6.1)target=Math.min(target,Math.max(8,other.speed+(d-4)*2.5));
      }
      if(drive && Math.abs(drive.lateral-r.lateral)<2.1){
        const d=gap(r.distance,drive.s);
        if(d>0 && d<6.2)target=Math.min(target,Math.max(9,drive.speed+(d-4)*2));
      }
      r.speed=advance(r.speed,target,dt*(target<r.speed?20:r.turbo?17:10+r.id*.35));
      const before=r.distance;
      const destLateral=r.lane*r.frame.width/3;
      const sideSpeed=clamp((destLateral-r.lateral)*2,-4.7,4.7);
      r.lateral+=sideSpeed*dt;
      // An outside lane travels farther on the same corner.
      const distanceStep=r.speed*dt/clamp(1+r.lateral*r.frame.curvature,.76,1.24);
      r.distance+=distanceStep;
      r.locate(sideSpeed);
      if(!r.item){
        const box=this.pickup(before,r.distance,r.lateral);
        if(box){r.item=items[(box.id+r.id+r.claimNo++)%3];r.itemHold=.7+.23*r.id;}
      }
      if(r.distance>=3*track.length){
        const t=clamp((3*track.length-before)/distanceStep,0,1);
        r.finishTime=this.clock+dt*t;
      }
    }
    this.clock+=dt;
  }
  step(dt:number,drive:Drive,race:Race){
    if(this.playerTime!==null || !Number.isFinite(dt) || dt<=0)return;
    if(!this.started){this.started=true;for(const r of this.rivals)r.speed=15+r.id*.48;}
    this.bumped=false; this.cooldown=Math.max(0,this.cooldown-dt);
    this.shield=Math.max(0,this.shield-dt);this.pulse=Math.max(0,this.pulse-dt);
    this.noticeTime=Math.max(0,this.noticeTime-dt);if(!this.noticeTime)this.notice='';
    this.playerProgress=playerDistance(drive,race);
    if(!this.item && !race.result){
      const travel=gap(this.playerPrevS,drive.s);
      const box=this.pickup(this.playerPrevS,this.playerPrevS+travel,drive.lateral);
      if(box){this.item=items[(this.claimNo++ + Math.floor(box.id/3))%3];this.message(ITEM_NAMES[this.item]+' alındı');}
    }
    this.playerPrevS=drive.s;
    if(this.boost>0){
      if(drive.velocity.dot(drive.frame.tangent)>0 && drive.speed<66){
        drive.velocity.addScaledVector(drive.frame.tangent,Math.min(66-drive.speed,16*dt));drive.velocity.y=0;
        drive.speed=drive.velocity.length();
      }
      this.boost=Math.max(0,this.boost-dt);
    }
    this.advanceField(dt,drive);
    let nearest=Infinity;
    for(const r of this.rivals){
      if(r.finishTime!==null)continue;
      const ds=gap(drive.s,r.distance), side=drive.lateral-r.lateral;
      nearest=Math.min(nearest,r.position.distanceTo(drive.position));
      if(this.cooldown>0 || Math.abs(ds)>3.6 || Math.abs(side)>1.7)continue;
      // Brief side impulse and loss of speed rather than pinning the player to a rail.
      this.cooldown=.65;this.bumped=true;
      if(this.shield>0){this.shield=0;r.speed*=.86;continue;}
      drive.velocity.multiplyScalar(ds>0?.89:.98).addScaledVector(drive.frame.right,(side>=0?1:-1)*2.6);
      drive.speed=drive.velocity.length();
      r.speed*=ds>0?.98:.86;
      r.lane=clamp(r.lane+(side>=0?-1:1),-1,1);r.decision=.5;
    }
    this.nearby=clamp(1-nearest/30,0,1);
    if(race.result)this.playerTime=race.result.total;
    this.position=1+this.rivals.filter(r=>r.finishTime!==null ?
      this.playerTime===null || r.finishTime<this.playerTime : r.distance>this.playerProgress).length;
  }
  finalize(_drive:Drive,race:Race){
    if(!race.result)return;
    this.playerTime=race.result.total;
    // Run the same cornering, pickups and passing simulation to classify
    // unfinished cars, even when the player's winning margin is several seconds.
    // Keep the visible vehicles at their positions at the instant of the flag.
    const snapshots=this.rivals.map(r=>({p:r.position.clone(),q:r.previous.clone(),y:r.yaw,py:r.previousYaw,pitch:r.pitch,roll:r.roll}));
    for(let i=0;i<2400 && this.rivals.some(r=>r.finishTime===null);i++)this.advanceField(.1,null);
    this.rivals.forEach((r,i)=>{const s=snapshots[i];r.position.copy(s.p);r.previous.copy(s.q);r.yaw=s.y;r.previousYaw=s.py;r.pitch=s.pitch;r.roll=s.roll;});
    this.position=this.standings().find(row=>row.player)!.rank;
  }
  standings():Standing[] {
    const rows=[{name:'Sen',color:'#dd5d3a',player:true,time:this.playerTime,distance:this.playerProgress},
      ...this.rivals.map(r=>({name:r.name,color:r.color,player:false,time:r.finishTime,distance:r.distance}))];
    rows.sort((a,b)=>{
      if(a.time!==null && b.time!==null)return a.time-b.time;
      if(a.time!==null)return -1;
      if(b.time!==null)return 1;
      return b.distance-a.distance;
    });
    return rows.map(({name,color,player,time},i)=>({name,color,player,time,rank:i+1}));
  }
}
