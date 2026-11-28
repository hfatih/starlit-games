import * as T from 'three';
import { items, crops, vehicleStats, type V3 } from './data';
import { ambientTemp, darkness } from './climate';
import { isWater } from './terrain';
import { capacity, take, weight } from './inventory';
import type { World } from './world';
import type { Audio } from './audio';
import type { Options, Player, Run } from './state';

export type Noise = (x:number,z:number,strength:number)=>void;
const clamp=(n:number,max=100)=>Math.max(0,Math.min(max,n));
const m=T.MathUtils;
export class Controller {
  readonly camera=new T.PerspectiveCamera(69,1,.05,130);
  readonly flash=new T.SpotLight(0xe4efde,52,26,.38,.62,1.45);
  readonly keys=new Set<string>();
  readonly buttons=new Set<number>();
  yaw=0;pitch=0;vx=0;vz=0;vy=0;ground=true;aim=0;crouch=false;sprint=false;head=1.62;step=0;bob=0;
  drive='';speed=0;distance=0;shake=0;immune=0;viewDamage=0;zoom=false;interior=false;
  private staminaLock=false;
  constructor(readonly scene:T.Scene,readonly world:World,readonly audio:Audio,readonly emit:Noise){
    this.camera.rotation.order='YXZ';
    this.flash.position.set(.12,-.12,0);
    this.flash.target.position.set(0,0,-9);
    this.camera.add(this.flash,this.flash.target);
    scene.add(this.camera);
  }
  reset(p:Player){
    this.yaw=p.yaw;this.pitch=p.pitch;this.vx=0;this.vz=0;this.vy=0;this.ground=true;this.aim=0;this.crouch=false;this.sprint=false;
    this.head=1.62;this.step=0;this.bob=0;this.drive='';this.speed=0;this.shake=0;this.immune=0;this.viewDamage=0;this.zoom=false;
    this.staminaLock=false;this.clear();
  }
  clear(){this.keys.clear();this.buttons.clear();}
  mouse(dx:number,dy:number,options:Options){
    this.yaw-=dx*.00212*options.look*(this.aim>.5?.65:1)*(this.zoom?.40:1);
    this.pitch=m.clamp(this.pitch-dy*.00212*options.look*(options.invert?-1:1)*(this.zoom?.40:1),-1.48,1.48);
  }
  jump(p:Player){
    if(this.ground&&!this.crouch&&!this.drive&&p.stamina>6){
      this.vy=4.9;this.ground=false;p.stamina-=5;this.emit(p.x,p.z,5);
    }
  }
  hit(p:Player,damage:number,infect=0,bleed=0){
    if(this.immune>0||p.hp<=0)return false;
    const armor=Object.values(p.gear).reduce((sum,id)=>sum+(items[id]?.armor||0),0);
    p.hp=clamp(p.hp-damage*(1-armor));
    p.infection=clamp(p.infection+infect*(p.gear.Maske?.46:1));
    p.bleeding=clamp(p.bleeding+bleed*(1-armor));
    p.pain=clamp(p.pain+damage*.52);
    this.immune=.48;
    this.shake=.51;
    this.viewDamage=Math.min(1,.40+damage*.025);
    this.audio.cue('hurt');
    return true;
  }
  walk(dt:number,p:Player,wet:number){
    this.crouch=this.keys.has('ControlLeft')||this.keys.has('ControlRight');
    const f=Number(this.keys.has('KeyW'))-Number(this.keys.has('KeyS'));
    const s=Number(this.keys.has('KeyD'))-Number(this.keys.has('KeyA'));
    if(p.stamina<.5)this.staminaLock=true;if(p.stamina>22)this.staminaLock=false;
    const water=isWater(p.x,p.z);
    this.sprint=f>0&&!this.crouch&&!this.staminaLock&&!this.buttons.has(2)&&(this.keys.has('ShiftLeft')||this.keys.has('ShiftRight'))&&!water;
    const slow=(water?.53:1)*(weight(p.bag)>capacity(p)*.92?.84:1)*(1-p.pain*.0016);
    const speed=(this.sprint?6.7:this.crouch?1.85:this.aim>.55?2.7:4.08)*slow/Math.max(1,Math.hypot(f,s));
    const x=(-Math.sin(p.yaw)*f+Math.cos(p.yaw)*s)*speed;
    const z=(-Math.cos(p.yaw)*f-Math.sin(p.yaw)*s)*speed;
    this.vx=m.damp(this.vx,x,this.ground?12-wet*3:4.5,dt);
    this.vz=m.damp(this.vz,z,this.ground?12-wet*3:4.5,dt);
    const startX=p.x,startZ=p.z;
    const height=this.crouch?1.12:1.68,r=this.crouch?.27:.32;
    const free=(x:number,z:number)=>!this.world.collides(x,z,p.y,r,height);
    if(free(p.x+this.vx*dt,p.z))p.x+=this.vx*dt;else this.vx=0;
    if(free(p.x,p.z+this.vz*dt))p.z+=this.vz*dt;else this.vz=0;
    const surface=this.world.baseY(p.x,p.z,p.y);
    if(this.ground&&surface<p.y-.24)this.ground=false;
    if(!this.ground){
      p.y+=this.vy*dt;this.vy-=15*dt;
      if(this.vy<=0&&p.y<=surface){
        if(this.vy< -10)this.hit(p,(Math.abs(this.vy)-9)*4,0,5);
        this.shake=.21;this.audio.cue('land');this.emit(p.x,p.z,9);
        p.y=surface;this.vy=0;this.ground=true;
      }
    } else p.y=surface;
    this.distance=Math.hypot(p.x-startX,p.z-startZ);
    if(this.ground){
      this.bob+=this.distance*4.86;this.step+=this.distance;
      if(this.step>(this.sprint?1.31:1.16)){
        this.step=0;this.emit(p.x,p.z,this.crouch?3.4:this.sprint?14:7.3);
        this.audio.cue(water||wet>.6?'wet':'foot',undefined,undefined,this.crouch?.43:this.sprint?1:.65);
      }
    }
    const rate=this.sprint?-23:this.crouch?20:15;
    p.stamina=clamp(p.stamina+dt*rate*(rate>0&&p.fatigue<25?.60:1),p.fatigue<22?75:100);
    this.head=m.damp(this.head,this.crouch?.98:1.63,10,dt);
  }
  vehicle(dt:number,run:Run){
    const p=run.player,v=run.vehicles[this.drive],spec=vehicleStats[v.type];
    const forward=Number(this.keys.has('KeyW'))-Number(this.keys.has('KeyS'));
    const steer=Number(this.keys.has('KeyD'))-Number(this.keys.has('KeyA'));
    const brake=this.keys.has('Space')||this.keys.has('ShiftLeft');
    const old=this.speed,ground=this.world.baseY(v.x,v.z,p.y);
    const target=v.fuel>0&&v.hp>0&&!brake?forward*(forward>0?spec.speed:spec.reverse)*(.55+.45*v.tires/100):0;
    this.speed=m.damp(this.speed,target,brake?12:4.5,dt);
    v.yaw-=steer*dt*(1.2+v.tires*.007)*Math.min(1.1,Math.abs(this.speed)/2+.18)*Math.sign(this.speed||1);
    const dx=-Math.sin(v.yaw)*this.speed*dt,dz=-Math.cos(v.yaw)*this.speed*dt;
    if(this.world.collides(v.x+dx,v.z+dz,ground,spec.r,1.12)||isWater(v.x+dx,v.z+dz)){
      if(Math.abs(old)>2.5){
        v.hp=clamp(v.hp-Math.abs(old)*1.17);v.tires=clamp(v.tires-Math.abs(old)*.35);
        this.shake=.36;this.audio.cue('land');this.emit(v.x,v.z,23);
      }
      this.speed=0;
    }else{v.x+=dx;v.z+=dz;}
    if(v.fuel>0&&v.hp>0)v.fuel=Math.max(0,v.fuel-dt*(.045+Math.abs(this.speed)*.031)*spec.burn);
    p.x=v.x;p.z=v.z;p.y=this.world.baseY(p.x,p.z,ground);
    this.head=m.damp(this.head,v.type==='bike'?1.50:1.42,15,dt);
    this.distance=Math.abs(this.speed*dt);this.bob+=this.distance*.2;this.step+=this.distance;
    if(this.step>7){
      this.step=0;this.emit(v.x,v.z,16+Math.abs(this.speed)*1.3);
    }
    this.sprint=false;this.crouch=false;
  }
  update(dt:number,time:number,run:Run,options:Options,wet:number){
    const p=run.player;
    this.immune=Math.max(0,this.immune-dt);
    this.viewDamage=m.damp(this.viewDamage,0,3.2,dt);
    this.shake=m.damp(this.shake,0,10,dt);
    p.yaw=m.damp(p.yaw,this.yaw,22,dt);p.pitch=m.damp(p.pitch,this.pitch,23,dt);
    this.aim=m.damp(this.aim,Number(this.buttons.has(2)&&!this.drive),13,dt);
    if(this.drive)this.vehicle(dt,run);else this.walk(dt,p,wet);
    this.interior=this.world.indoor(p.x,p.z,p.y);
    const shake=options.bob?this.shake*Math.sin(time*74):0;
    this.pose(p,dt,time,options,shake);
  }
  pose(p:Player,dt:number,time:number,options:Options,shake=0){
    const driving=!!this.drive&&!!this.world.run.vehicles[this.drive];
    const bob=options.bob&&(this.ground||driving)?Math.sin(this.bob)*Math.min(.040,this.distance*.46):0;
    const pos=new T.Vector3(p.x,p.y+this.head+Math.abs(bob)+shake*.10,p.z);
    if(driving){
      const v=this.world.run.vehicles[this.drive];pos.x-=Math.sin(v.yaw)*.55;pos.z-=Math.cos(v.yaw)*.55;
    }
    this.camera.position.copy(pos);
    this.camera.rotation.set(p.pitch+shake*.05,p.yaw,bob*.18+shake*.09);
    this.camera.fov=m.damp(this.camera.fov,this.zoom?34:70+Number(this.sprint)*5-this.aim*12,12,dt);
    this.camera.updateProjectionMatrix();this.camera.updateMatrixWorld();
    this.flash.visible=p.flashlight&&p.flash>0&&!driving;
    this.flash.intensity=p.flash<12&&Math.sin(time*61)>0.6?17:59;
  }
  forward(){return this.camera.getWorldDirection(new T.Vector3());}
  eye():V3{return this.camera.position;}
}
export function conditions(run:Run,dt:number,c:Controller,wet:number,heat:boolean){
  const p=run.player,d=run.difficulty,inside=c.interior;
  p.hunger=clamp(p.hunger-dt*d.hunger*(c.sprint?.171:.076));
  p.thirst=clamp(p.thirst-dt*d.thirst*(c.sprint?.215:.103));
  p.fatigue=clamp(p.fatigue-dt*(c.sprint?.073:.032));
  p.wet=clamp(p.wet+dt*(!inside&&wet>.15?wet*1.27:-.67));
  const comfort=Object.values(p.gear).reduce((sum,id)=>sum+(items[id]?.comfort||0),0);
  const air=ambientTemp(run)+comfort+(inside?7.7:0)+(heat?13:0)-p.wet*.055+(c.sprint?3.2:0);
  p.temp=m.damp(p.temp,36.8+Math.min(.8,(air-15)*.24),.027,dt);
  if(p.bleeding>0){
    p.hp=clamp(p.hp-dt*Math.max(.04,p.bleeding*.022));
    p.bleeding=clamp(p.bleeding-dt*.064);
  }
  p.pain=clamp(p.pain-dt*.19);
  if(p.infection>15)p.infection=clamp(p.infection+dt*(p.infection>67?.041:.011)*d.infection);
  if(p.hunger<3||p.thirst<3||p.temp<32.4||p.infection>84){
    p.hp=clamp(p.hp-dt*(p.thirst<3?.77:.30));
  } else if(p.hunger>50&&p.thirst>53&&p.bleeding<=0&&p.infection<20)p.hp=clamp(p.hp+dt*.07);
  if(p.flashlight){
    p.flash=clamp(p.flash-dt*.27);
    if(!p.flash)p.flashlight=false;
  }
}
const food:Record<string,number>={canned:30,fruit:14,ration:47,raw:16,cooked:39,dried:27,...Object.fromEntries(crops.map(c=>[c.id,18]))};
export function use(p:Player,id:string,severity:number):string|null{
  if(!p.bag[id])return null;
  if(food[id]){
    p.hunger=clamp(p.hunger+food[id]);
    if(id==='fruit')p.thirst=clamp(p.thirst+7);
    if(id==='raw')p.infection=clamp(p.infection+12*severity);
  }else switch(id){
    case 'water':p.thirst=clamp(p.thirst+41);break;
    case 'dirty':p.thirst=clamp(p.thirst+36);p.infection=clamp(p.infection+10*severity);break;
    case 'bandage':p.bleeding=0;p.hp=clamp(p.hp+7);break;
    case 'antiseptic':p.infection=clamp(p.infection-18);p.bleeding*=.45;break;
    case 'antibiotics':p.infection=clamp(p.infection-51);break;
    case 'medkit':p.bleeding=0;p.hp=clamp(p.hp+54);p.pain=clamp(p.pain-21);break;
    case 'painkiller':p.pain=clamp(p.pain-40);break;
    case 'battery':p.flash=clamp(p.flash+74);break;
    default:return null;
  }
  take(p.bag,id,1);return items[id].name;
}
export const infectionName=(p:Player)=>p.infection<15?'Temiz':p.infection<42?'Maruziyet':p.infection<72?'Belirti':'İleri enfeksiyon';
export const heatAt=(run:Run)=>run.builds.some(b=>b.type==='fire'&&b.charge&&Math.hypot(b.x-run.player.x,b.z-run.player.z)<6);
export const nightAt=(run:Run)=>darkness(run)>.24;
