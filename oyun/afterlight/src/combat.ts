import * as T from 'three';
import { infected, weapons, items, type V3, type Vec, type WeaponId } from './data';
import { regionIndex, surfaceAt, isWater } from './terrain';
import { randomKey, type Run } from './state';
import { take, addToBag } from './inventory';
import { darkness } from './climate';
import type { World } from './world';
import type { Audio } from './audio';
import type { Controller } from './player';

const cube=new T.BoxGeometry(1,1,1);
const bulb=new T.IcosahedronGeometry(.50,1);
const cylinder=new T.CylinderGeometry(.42,.5,1,8);
const chin=new T.ConeGeometry(.50,1,5);
const tint=(x:number,roughness=.86,metalness=.05)=>new T.MeshStandardMaterial({color:x,roughness,metalness});
const dark=tint(0x353a36);
const skin=tint(0x9c9a80);
const boots=tint(0x484238);
const bone=tint(0xaea694);
const gore=tint(0x65544a);
const metal=tint(0x6f7870,.57,.32);
const ochre=tint(0x8b6c55);
const glove=tint(0x626e5c);
const light=new T.MeshBasicMaterial({color:0xd3ab83});
const energy=new T.MeshBasicMaterial({color:0x9dbd65});
const limb=(g:T.Object3D,m:T.Material,shape:T.BufferGeometry,x:number,y:number,z:number,w:number,h:number,d:number,rx=0,ry=0,rz=0)=>{
  const item=new T.Mesh(shape,m);item.position.set(x,y,z);item.scale.set(w,h,d);item.rotation.set(rx,ry,rz);g.add(item);return item;
};
type Status='idle'|'wander'|'investigate'|'alert'|'chase'|'attack'|'search'|'return'|'stun'|'dead';
type Foe=Vec&{
  id:string;y:number; kind:number;hp:number;home:Vec; status:Status; target:Vec; memory:number; spawn:number;
  angle:number;group:T.Group; body:T.Group; arms:T.Group[];legs:T.Group[];head:T.Group;
  stun:number; strike:number;cool:number;sound:number;step:number;horde:boolean;death:number;path:Vec[];check:number;stuck:number;
};
type Shot=V3&{vx:number;vy:number;vz:number;life:number;damage:number;enemy:boolean;mesh:T.Mesh;source:WeaponId};
type Hazard=Vec&{life:number; mesh:T.Mesh};
export class Combat {
  readonly enemies:Foe[]=[];
  readonly projectiles:Shot[]=[];
  readonly hazards:Hazard[]=[];
  readonly weaponModel=new T.Scene();
  readonly weaponCamera=new T.PerspectiveCamera(54,1,.04,4);
  readonly firstPerson=new T.Group();
  private models=new Map<string,{root:T.Group; slide:T.Group; flash:T.Mesh}>();
  private lastSpawn=0;
  private serial=0;
  private wave=0;
  private raidAge=0;
  private checkClock=0;
  private recentNoise=0;
  private direction=new T.Vector3();
  reload=0; cooldown=0;kick=0;muzzle=0;hitMarker=0;
  activity=0;
  private blood:T.Mesh[]=[];
  private bloodIndex=0;
  constructor(readonly scene:T.Scene,readonly world:World,readonly audio:Audio,readonly player:Controller,
      readonly tell:(text:string)=>void,readonly dirty:()=>void, readonly raidFinished:()=>void){
    for(let i=0;i<28;i++){
      const mesh=new T.Mesh(bulb,i>=20?energy:light);mesh.visible=false;scene.add(mesh);
      this.projectiles.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,damage:0,enemy:false,mesh,source:'pistol'});
    }
    for(let i=0;i<6;i++){
      const haze=new T.Mesh(new T.CircleGeometry(2.2,24),new T.MeshBasicMaterial({color:0xa3b861,opacity:.24,transparent:true,depthWrite:false}));
      haze.rotation.x=-Math.PI/2;haze.visible=false;scene.add(haze);
      this.hazards.push({x:0,z:0,life:0,mesh:haze});
    }
    for(let i=0;i<12;i++){
      const m=new T.Mesh(bulb,gore);scene.add(m);m.visible=false;this.blood.push(m);
    }
    this.weaponModel.add(this.firstPerson,new T.HemisphereLight(0xf1eee0,0x625b51,2.1));
    const key=new T.DirectionalLight(0xffe8c8,2.1);key.position.set(-1.3,2.4,.7);this.weaponModel.add(key);
    for(const id of Object.keys(weapons) as WeaponId[])this.makeWeapon(id);
  }
  reset(){
    for(const e of this.enemies)this.remove(e);
    this.enemies.length=0;
    for(const shot of this.projectiles){shot.life=0;shot.mesh.visible=false;}
    for(const h of this.hazards){h.life=0;h.mesh.visible=false;}
    for(const b of this.blood)b.visible=false;
    this.wave=0;this.raidAge=0;this.lastSpawn=0;this.serial=0;this.checkClock=0;this.recentNoise=0;
    this.activity=0;this.reload=0;this.cooldown=0;this.kick=0;this.muzzle=0;this.hitMarker=0;
  }
  emit(x:number,z:number,strength:number){
    this.recentNoise=Math.min(1.6,this.recentNoise+strength*.012);
    const rain=this.world.run.weather===5?.69:1;
    for(const e of this.enemies){
      if(!e.hp||e.status==='chase'||e.status==='attack'||e.status==='stun')continue;
      const dist=Math.hypot(e.x-x,e.z-z),spec=infected[e.kind];
      if(dist>Math.min(strength,spec[5]*1.48)*rain)continue;
      e.status='investigate';e.target={x,z};e.memory=6.0;e.check=0;
    }
  }
  spawn(x:number,z:number,kind:number,horde=false,id=''){
    const spec=infected[kind]; if(!spec)return null;
    const group=new T.Group(),body=new T.Group(),head=new T.Group();
    group.add(body);body.add(head);this.scene.add(group);
    group.scale.setScalar(spec[8]);
    const clothing=tint(spec[6]);
    const crawling=spec[7]==='crawl',heavy=spec[7]==='heavy'||spec[7]==='alpha',armor=spec[7]==='armor';
    const spine=limb(body,clothing,bulb,0,1.13,0,heavy?.77:.53,.83,.37,.13);
    spine.castShadow=true;
    limb(body,clothing,cube,0,.94,-.013,heavy?.63:.44,.32,.235);
    limb(body,dark,cube,.018,1.09,.176,.15,.32,.056,.02,0,-.21);
    if(armor){
      limb(body,metal,cube,0,1.16,.176,.51,.47,.11,-.08);
      limb(body,dark,bulb,0,1.68,.012,.338,.21,.31);
    }
    head.position.set(0,1.56,.077);
    limb(head,skin,bulb,0,.027,.022,heavy?.36:.29,.37,.308,-.22,.07,.10);
    limb(head,gore,bulb,0,-.09,.105,.24,.115,.155,.13);
    limb(head,bone,cube,0,-.080,.175,.142,.021,.043);
    for(const side of [-1,1]){
      limb(head,kind===9||kind===11?light:dark,bulb,side*.056,.047,.156,.033,.020,.021);
      if(kind===8||kind===10||kind===5)limb(head,energy,bulb,side*.13,-.06,.075,.12,.125,.10);
      if(heavy)limb(body,gore,chin,side*.28,1.42,-.025,.12,.27,.15,.35,0,side*.34);
    }
    const arms:T.Group[]=[],legs:T.Group[]=[];
    for(const side of [-1,1]){
      const arm=new T.Group();arm.position.set(side*(heavy?.37:.29),1.35,.019);body.add(arm);arms.push(arm);
      limb(arm,clothing,cylinder,side*.026,-.16,0,heavy?.205:.15,.35,.165,0,0,side*.10);
      limb(arm,skin,cylinder,side*.036,-.40,.047,.115,.24,.132,-.34,0,side*.10);
      limb(arm,gore,bulb,side*.050,-.515,.081,.10,.15,.15,.44);
      const leg=new T.Group();leg.position.set(side*.132,.81,-.026);body.add(leg);legs.push(leg);
      limb(leg,boots,cylinder,0,-.27,0,.203,.56,.195,.08,0,side*.055);
      limb(leg,dark,cube,0,-.68,.071,.218,.17,.32);
    }
    if(crawling){body.rotation.x=-1.13;body.position.y=.35;body.position.z=.39;}
    const y=this.world.baseY(x,z,surfaceAt(this.world.run.key,x,z));
    group.position.set(x,y,z);
    const e:Foe={id:id||'infected_'+this.serial++,x,z,y,kind,hp:spec[1],home:{x,z},status:'idle',target:{x,z},
      group,body,arms,legs,head,angle:0,stun:0,strike:0,cool:1.3,sound:1+Math.random()*5,step:0,
      horde,memory:Math.random()*1.9,spawn:0,death:0,path:[],check:0,stuck:0};
    this.enemies.push(e);return e;
  }
  private remove(e:Foe){
    this.scene.remove(e.group);
    const clothing=(e.body.children.find(m=>m instanceof T.Mesh) as T.Mesh|undefined)?.material;
    if(clothing instanceof T.Material)clothing.dispose();
  }
  private safeSpawn(p:Vec,index:number,distance:number){
    const turn=(index*2.399+Math.PI*.4),x=p.x+Math.sin(turn)*distance,z=p.z+Math.cos(turn)*distance;
    const y=surfaceAt(this.world.run.key,x,z),player=this.world.run.player;
    const range=Math.hypot(x-player.x,z-player.z);
    const view=(-Math.sin(player.yaw)*(x-player.x)-Math.cos(player.yaw)*(z-player.z))/Math.max(1,Math.hypot(x-player.x,z-player.z));
    if(range<14||isWater(x,z)||this.world.collides(x,z,y,.52,1.4)||view>.48&&range<51&&
      this.world.trace(this.player.eye(),{x,y:y+1.4,z})===Infinity)return null;
    return {x,z};
  }
  private regionSpawn(run:Run,time:number,quality:number){
    if(time<this.lastSpawn)return;
    this.lastSpawn=time+(run.player.hp>0?3.1:15);
    const p=run.player, biome=regionIndex(p.x,p.z);
    const cap=Math.floor((quality===0?10:16)*run.difficulty.density);
    if(this.enemies.filter(e=>e.hp>0&&!e.horde).length>=cap)return;
    const pools=[[0,0,4,9,6],[0,4,6,6,9],[0,3,4,7,7,8],[1,2,7,8,9],[0,2,3,5,10],[0,0,0,1,4,6],[0,1,1,2,3,4,5,7,8],[1,5,5,7,10,11],[0,0,1,2,6],[0,1,4,6,10],[0,1,3,2,5,8],[3,5,7,8,9,10,11]];
    const entry=pools[biome];
    const night=darkness(run)>.38;
    const range=15+Math.random()*34;
    for(let i=0;i<7;i++){
      const pass=this.serial+i+Math.floor(time*20);
      const here=this.safeSpawn(p,pass,range+i*.78);
      if(!here)continue;
      const id='roam_'+Math.floor(here.x/5)+'_'+Math.floor(here.z/5);
      if(this.enemies.some(e=>e.id===id)||(run.killed[id]??0)>run.elapsed)continue;
      const r=randomKey(run.key,Math.floor(here.x),Math.floor(here.z),21);
      let kind=entry[Math.floor(r*entry.length)];
      if(!night&&kind===9)kind=0;
      if(p.hp>0&&run.elapsed<143&&[3,5,9,11].includes(kind))kind=0;
      this.spawn(here.x,here.z,kind,false,id);
      break;
    }
  }
  prepareRaid(run:Run,story=false){
    if(run.raidEnd||run.flags.raidWarning)return false;
    run.raidClock=run.elapsed+(story?18:24);run.flags.raidWarning=true;
    if(story)run.flags.storyRaid=true;
    this.tell('Radyo: Dış hatta bir sürü görülmüş. Savunmaya hazırlan.');
    this.audio.cue('radio');this.dirty();return true;
  }
  private director(run:Run,dt:number,quality:number){
    const p=run.player,night=darkness(run);
    const due=run.elapsed>=run.raidClock;
    if(!run.raidEnd&&!run.flags.raidWarning&&due&&night>.33) {
      if(Math.hypot(p.x-p.bed.x,p.z-p.bed.z)>33&&this.recentNoise<.70)run.raidClock=run.elapsed+40;
      else this.prepareRaid(run);
    }
    if(!run.raidEnd&&run.flags.raidWarning&&run.elapsed>=run.raidClock){
      run.raidEnd=run.elapsed+((run.flags.storyRaid?50:38)*Math.min(1.7,run.difficulty.raid));
      run.flags.raidWarning=false;this.wave=0;this.raidAge=0;
      this.audio.cue('alarm');this.tell('Sürü yaklaşıyor. Alarm hattını savun.');
    }
    if(!run.raidEnd)return;
    this.raidAge+=dt;
    if(this.wave<(quality===0?8:13)*Math.min(1.3,run.difficulty.density)&&this.raidAge>.9+this.wave*2.12){
      const center=Math.hypot(p.x-p.bed.x,p.z-p.bed.z)<19?p.bed:p;
      const place=this.safeSpawn(center,this.wave*6+Math.floor(run.raidEnd),24+this.wave%3*5)||
        this.safeSpawn(center,this.wave*6+Math.floor(run.raidEnd)+1,31);
      if(place){
        const types=run.flags.storyRaid?[0,1,0,2,3,0,4,1,6,7,9,8,11]:[0,0,1,2,6,0,3,5,8,10,9,1,4];
        const e=this.spawn(place.x,place.z,types[this.wave%types.length],true);
        if(e){e.status='investigate';e.target={...center};e.memory=18;}
      }
      this.wave++;
    }
    if(run.elapsed>=run.raidEnd){
      run.raidEnd=0;run.raidClock=run.elapsed+190/Math.max(.4,run.difficulty.raid);
      for(const e of this.enemies)if(e.horde&&e.hp){e.horde=false;if(e.status!=='chase'){e.status='return';e.memory=6;}}
      this.tell('Sürü dağıldı. Savunma tamamlandı.');
      this.raidFinished();
      this.dirty();
    }
  }
  private path(e:Foe,goal:Vec) {
    const spacing=1.24,startX=Math.round(e.x/spacing),startZ=Math.round(e.z/spacing);
    const tx=Math.round(goal.x/spacing),tz=Math.round(goal.z/spacing);
    const start={x:startX,z:startZ,cost:0,parent:null as string|null};
    const key=(x:number,z:number)=>x+','+z;
    type Node=typeof start;
    const best=new Map<string,Node>([[key(startX,startZ),start]]);
    const open=[start];let closest=start;
    const heuristic=(n:Node)=>Math.abs(tx-n.x)+Math.abs(tz-n.z);
    for(let i=0;i<120&&open.length;i++){
      open.sort((a,b)=>b.cost+heuristic(b)*1.05-(a.cost+heuristic(a)*1.05));
      const node=open.pop()!;
      if(heuristic(node)<heuristic(closest))closest=node;
      if(!heuristic(node))break;
      for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){
        const x=node.x+dx,z=node.z+dz,k=key(x,z);
        if(best.has(k))continue;
        const X=x*spacing,Z=z*spacing,y=this.world.baseY(X,Z,e.y);
        if(this.world.collides(X,Z,y,.35,e.kind===6?.72:1.39)||isWater(X,Z))continue;
        const entry={x,z,cost:node.cost+1,parent:key(node.x,node.z)};
        best.set(k,entry);open.push(entry);
      }
    }
    const path:Vec[]=[];
    for(let current:Node|undefined=closest;current?.parent;current=best.get(current.parent))path.unshift({x:current.x*spacing,z:current.z*spacing});
    return path;
  }
  private updateEnemy(e:Foe,run:Run,dt:number,time:number){
    const spec=infected[e.kind], trait=spec[7],p=run.player,d=Math.hypot(e.x-p.x,e.z-p.z);
    if(!e.hp){e.death+=dt;e.group.rotation.z=T.MathUtils.damp(e.group.rotation.z,-1.44,7.5,dt);e.group.position.y=e.y-Math.min(.12,e.death*.10);return;}
    const night=darkness(run), distance=spec[4]*(this.player.crouch?.49:this.player.sprint?1.14:1)*(1-.34*night)*(p.flashlight?1.38:1)*(run.weather===4?.69:run.weather===3?.85:1);
    const face=((p.x-e.x)*Math.sin(e.angle)+(p.z-e.z)*Math.cos(e.angle))/Math.max(.1,d);
    const visible=(d<distance||(trait==='night'&&night>.31&&d<34))&&(d<4.5||face>-.17||e.status==='chase'||e.status==='attack')&&
      this.world.trace({x:e.x,y:e.y+(trait==='crawl'?.65:1.42)*spec[8],z:e.z},this.player.eye())===Infinity;
    e.cool=Math.max(0,e.cool-dt);e.sound-=dt;e.memory-=dt;e.check-=dt;
    if(e.stun>0){e.stun-=dt;e.status='stun';e.body.rotation.z=Math.sin(time*22)*.14;return;}
    if(e.status==='stun')e.status='investigate';
    if(visible){
      const alerted=e.status!=='chase'&&e.status!=='attack'&&e.status!=='alert';
      if(alerted){e.status='alert';e.memory=.31;this.audio.cue('infected',e.x,e.z);}
      if(e.status!=='alert'||e.memory<=0){e.status=e.strike?'attack':'chase';e.memory=6.5;e.target={x:p.x,z:p.z};}
      if(e.cool<=0&&['call','howl','alpha'].includes(trait)&&d>3.2){
        this.audio.cue('alarm',e.x,e.z,trait==='call'?.70:1);
        this.emit(e.x,e.z,trait==='alpha'?51:trait==='howl'?45:36);
        e.cool=trait==='call'?9:13;
        if(trait==='alpha'&&this.enemies.length<24){
          const backup=this.safeSpawn(e,Math.floor(time*20),12);
          if(backup)this.spawn(backup.x,backup.z,1,e.horde);
        }
      }
    }else if(e.status==='chase'||e.status==='attack')e.status='search';
    if(!visible&&e.memory<=0&&['search','investigate','alert'].includes(e.status)){
      e.status='return';e.target={...e.home};e.memory=9;
    }
    if(e.status==='idle'&&e.memory<=0||e.status==='return'&&e.memory<=0||e.status==='wander'&&e.memory<=0){
      e.status='wander';const turn=e.angle+1.7;const r=3+Math.random()*8;
      e.target={x:e.home.x+Math.sin(turn)*r,z:e.home.z+Math.cos(turn)*r};e.memory=6+Math.random()*6;
    }
    if(e.horde&&!visible&&e.memory<2&&run.raidEnd){
      e.status='investigate';e.target={...run.player.bed};e.memory=12.0;
    }
    const reach=trait==='heavy'||trait==='alpha'?2.06:trait==='crawl'?1.16:1.55;
    const melee=visible&&d<reach&&Math.abs(p.y-e.y)<1.75;
    const spit=trait==='spit'&&visible&&d>3&&d<16;
    if(e.strike>0){
      e.strike-=dt;
      if(e.strike<=0){
        e.strike=0;
        if(spit){
          const from={x:e.x,y:e.y+1.25,z:e.z},dir=new T.Vector3(p.x-e.x,this.player.camera.position.y-from.y,p.z-e.z).normalize();
          this.launch(from,dir,19,spec[3]+9,true,'pistol');
        }else if(melee)this.player.hit(p,spec[3]*(.84+run.difficulty.infection*.16),4.5*run.difficulty.infection,spec[3]*.32);
        e.cool=spit?3.4:trait==='heavy'?1.71:1.05;
      }
    } else if((melee||spit)&&e.cool<=0){
      e.strike=trait==='heavy'||trait==='alpha'?.68:spit?.59:.36;e.status='attack';this.audio.cue('attack',e.x,e.z);
    }
    let speed=0;
    if(!e.strike&&!melee&&!spit&&e.status!=='idle'&&e.status!=='alert'){
      let target=e.target;
      if(trait==='flank'&&visible&&d>4&&face>.15){
        const turn=Math.atan2(p.x-e.x,p.z-e.z)+Math.PI/2;
        target={x:p.x+Math.sin(turn)*2.7,z:p.z+Math.cos(turn)*2.7};
      }
      if(e.check<=0){
        const line=this.world.trace({x:e.x,y:e.y+.69,z:e.z},{x:target.x,y:this.world.baseY(target.x,target.z,e.y)+.69,z:target.z});
        e.path=(line!==Infinity||e.stuck>.22)&&d<34?this.path(e,target):[];
        e.check=.64+Math.random()*.64;
      }
      while(e.path.length&&Math.hypot(e.x-e.path[0].x,e.z-e.path[0].z)<.77)e.path.shift();
      target=e.path[0]||target;
      const dx=target.x-e.x,dz=target.z-e.z;
      if(Math.hypot(dx,dz)>.50){
        const face=Math.atan2(dx,dz);
        const play=e.status==='chase'||e.horde;
        const shy=trait==='night'&&p.flashlight&&d<12;
        const pace=spec[2]*(play?1.0:e.status==='investigate'||e.status==='search'?.72:.39)*(shy?.55:1)*(night>.38?1.15:1);
        for(const turn of [0,.58,-.58,1.12,-1.12,1.60,-1.60]){
          const angle=face+turn,x=e.x+Math.sin(angle)*pace*dt,z=e.z+Math.cos(angle)*pace*dt,y=this.world.baseY(x,z,e.y);
          if(this.world.collides(x,z,y,trait==='heavy'?.49:.33,trait==='crawl'?.72:1.49)||isWater(x,z))continue;
          if(Math.abs(y-e.y)>dt*7+.14)continue;
          e.x=x;e.z=z;e.y=y;e.angle+=Math.atan2(Math.sin(angle-e.angle),Math.cos(angle-e.angle))*Math.min(1,dt*9);
          speed=pace;e.stuck=turn?e.stuck+dt*.11:Math.max(0,e.stuck-dt*1.2);break;
        }
        if(!speed&&e.horde&&e.cool<=0){
          const wall=run.builds.find(b=>b.hp>0&&Math.hypot(b.x-e.x,b.z-e.z)<2.3&&!['floor','plot','bed','fire'].includes(b.type));
          if(wall){wall.hp=Math.max(0,wall.hp-spec[3]*.66);e.cool=.93;this.audio.cue('attack',e.x,e.z);this.world.sync();this.dirty();}
        }
        if(!speed)e.stuck+=dt;
      }
    } else if(visible){
      const a=Math.atan2(p.x-e.x,p.z-e.z);e.angle+=Math.atan2(Math.sin(a-e.angle),Math.cos(a-e.angle))*Math.min(1,dt*10);
    }
    e.step+=dt*(speed?speed*3.63:2);e.group.rotation.y=e.angle;e.group.position.set(e.x,e.y,e.z);
    const gait=Math.sin(e.step)*(speed?Math.min(.84,speed*.24):.05);
    e.body.position.y=(trait==='crawl'?.35:0)+Math.abs(gait)*.07;
    e.body.rotation.z=Math.sin(e.step)*.09;
    e.head.rotation.x=e.strike?-.27:Math.sin(e.step*.6)*.11;
    e.legs[0].rotation.x=gait;e.legs[1].rotation.x=-gait;
    for(let i=0;i<e.arms.length;i++)e.arms[i].rotation.x=(e.strike?-1.23:e.status==='chase'?-.50:-.20)+(i===0?-gait:gait)*.62;
    if(e.sound<=0){e.sound=3.0+Math.random()*6;if(d<26)this.audio.cue('infected',e.x,e.z,trait==='heavy'?.97:.57);}
    if(run.raidEnd&&this.checkClock<=0){
      const spike=run.builds.find(b=>b.type==='spikes'&&b.hp>0&&Math.hypot(b.x-e.x,b.z-e.z)<1.19);
      const guards=run.survivors.filter(s=>s.job==='guard'&&s.morale>24).length;
      if(spike){this.damage(e,16,'spear',false);spike.hp-=4;}
      else if(guards&&d<24&&Math.hypot(e.x-p.bed.x,e.z-p.bed.z)<14){
        this.audio.cue('pistol',p.bed.x,p.bed.z,.50);this.damage(e,7+guards*3,'pistol',false);
      }
    }
  }
  private impact(x:number,y:number,z:number){
    const m=this.blood[this.bloodIndex++%this.blood.length];m.position.set(x,y,z);m.scale.set(.17,.14,.14);m.visible=true;m.userData.life=.30;
  }
  damage(e:Foe,value:number,id:WeaponId,upper:boolean){
    if(e.hp<=0)return;
    const trait=infected[e.kind][7], t=this.world.run;
    const d=trait==='armor'?(upper?value*.91:value*(id==='axe'||id==='crowbar'?.72:.49)):value;
    e.hp=Math.max(0,e.hp-d);
    if(e.hp&&trait!=='heavy'&&trait!=='alpha'){
      const distance=Math.hypot(e.x-t.player.x,e.z-t.player.z);
      const push=Math.min(.27,d*.0055)/Math.max(.4,distance);
      const x=e.x+(e.x-t.player.x)*push,z=e.z+(e.z-t.player.z)*push;
      if(!this.world.collides(x,z,e.y,.34,1.45)){e.x=x;e.z=z;e.group.position.x=x;e.group.position.z=z;}
    }
    e.stun=e.hp?(trait==='heavy'||trait==='alpha'?.08:.19):0;e.strike=0;
    this.impact(e.x,e.y+1.05,e.z);this.hitMarker=.16;
    if(e.hp<=0){
      e.status='dead';t.killed[e.id]=t.elapsed+235;
      t.score++;this.audio.cue('pain',e.x,e.z);
      const rewards:Record<string,number>= trait==='armor'?{scrap:2,round:3}:trait==='alpha'?{antibiotics:1,parts:2,rifleAmmo:8}:
        trait==='toxic'?{chemical:2}:Math.random()<.62?{cloth:1}:{};
      if(Object.keys(rewards).length)t.drops.push({id:'corpse_'+e.id+'_'+Math.floor(t.elapsed),x:e.x,z:e.z,stock:rewards});
      if(trait==='toxic'||trait==='alpha')this.poison(e.x,e.y,e.z);
      this.world.sync();this.dirty();
    }else{e.status='investigate';e.target={x:t.player.x,z:t.player.z};e.memory=6;}
  }
  private poison(x:number,y:number,z:number){
    const h=this.hazards.find(s=>!s.life)||this.hazards[0];h.x=x;h.z=z;h.life=13;h.mesh.position.set(x,y+.06,z);h.mesh.visible=true;
  }
  switch(){this.reload=0;this.cooldown=.14;this.kick=.103;this.audio.cue('reload',undefined,undefined,.44);}
  startReload(){
    const p=this.world.run.player,s=weapons[p.active];
    if(!s.ammo||this.reload||this.player.drive)return;
    if((p.clips[p.active]||0)>=s.size)return;
    if(!p.bag[s.ammo]){this.tell('Yedek mühimmat yok.');return;}
    this.reload=s.reload!;this.audio.cue('reload');this.emit(p.x,p.z,4);
  }
  fire(){
    const p=this.world.run.player,w=weapons[p.active],id=p.active;
    if(this.cooldown>0||this.reload||this.player.drive||this.player.sprint)return;
    if((p.condition[id]??100)<=0){this.tell('Silah hasarlı. Envanterde onar.');this.cooldown=.28;return;}
    if(w.ammo&&!p.clips[id]){this.audio.cue('click');this.tell('Boş. R ile doldur.');this.cooldown=.28;return;}
    if(w.ammo)p.clips[id]--;
    if(id!=='fists')p.condition[id]=Math.max(0,(p.condition[id]??100)-w.wear);
    this.cooldown=w.interval;this.kick=w.kick;this.muzzle=w.ammo&&id!=='bow'&&id!=='crossbow'?.045:0;
    this.player.pitch=Math.min(1.47,this.player.pitch+w.kick*.14);
    this.audio.cue(w.ammo?id==='crossbow'?'bow':id:'melee');
    this.emit(p.x,p.z,w.noise);
    const from=this.player.eye();
    for(let i=0;i<(w.shots||1);i++){
      this.direction.copy(this.player.forward());
      const spread=(w.shots?.105:w.ammo?.014:.034)*(1-this.player.aim*.49);
      this.direction.x+=(Math.random()-.5)*spread;
      this.direction.y+=(Math.random()-.5)*spread;
      this.direction.z+=(Math.random()-.5)*spread;
      this.direction.normalize();
      if(w.speed)this.launch(from,this.direction,w.speed,w.damage,false,id);
      else {
        const to={x:from.x+this.direction.x*w.range,y:from.y+this.direction.y*w.range,z:from.z+this.direction.z*w.range};
        this.segment(from,to,w.damage,id,false);
      }
    }
    if(!w.ammo&&p.stamina>0)p.stamina=Math.max(0,p.stamina-4.7);
    this.dirty();
  }
  private launch(a:V3,dir:T.Vector3,speed:number,damage:number,enemy:boolean,source:WeaponId){
    const pool=this.projectiles.slice(enemy?20:0,enemy?28:20),b=pool.find(value=>value.life<=0)||pool[0];
    Object.assign(b,a,{vx:dir.x*speed,vy:dir.y*speed,vz:dir.z*speed,life:weapons[source].range/speed,enemy,source,damage});
    b.mesh.visible=true;b.mesh.position.set(b.x,b.y,b.z);b.mesh.scale.setScalar(enemy?.42:.15);
  }
  private segment(a:V3,b:V3,damage:number,id:WeaponId,enemy:boolean){
    const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,l=Math.hypot(dx,dy,dz);
    if(l<.001)return false;
    const surface=this.world.trace(a,b),limit=Math.min(surface,l);
    const p=this.world.run.player;
    if(enemy){
      const along=((p.x-a.x)*dx+(p.y+.85-a.y)*dy+(p.z-a.z)*dz)/l;
      if(along<0||along>limit)return surface!==Infinity;
      const t=along/l, sy=a.y+dy*t;
      if(Math.hypot(a.x+dx*t-p.x,a.z+dz*t-p.z)<.58&&sy>p.y&&sy<p.y+1.85){
        this.player.hit(p,damage,8*this.world.run.difficulty.infection,0);
        return true;
      }
      return surface!==Infinity;
    }
    let best:Foe|undefined,depth=limit,upper=false;
    for(const e of this.enemies){
      if(!e.hp)continue;
      const s=infected[e.kind],height=s[7]==='crawl'?.79:1.84*s[8];
      const flat=(dx*dx+dz*dz)/l;
      if(flat<.001)continue;
      const t=((e.x-a.x)*dx+(e.z-a.z)*dz)/l/flat;
      if(t<0||t>1||t*l>=depth)continue;
      const y=a.y+dy*t, padding=weapons[id].ammo?.05:.21;
      if(y<e.y-.08||y>e.y+height+.13||Math.hypot(a.x+dx*t-e.x,a.z+dz*t-e.z)>.31*s[8]+padding)continue;
      best=e;depth=t*l;upper=y>e.y+height*.82;
    }
    if(best){
      const force=weapons[id].ammo? (id==='shotgun'&&depth>12?.67:1):.91;
      this.damage(best,damage*force*(upper?1.48:1),id,upper);return true;
    }
    if(surface!==Infinity&&surface<35)this.impact(a.x+dx/l*Math.max(0,surface-.12),a.y+dy/l*Math.max(0,surface-.12),a.z+dz/l*Math.max(0,surface-.12));
    return surface!==Infinity;
  }
  tick(run:Run,dt:number,time:number,quality:number){
    this.cooldown=Math.max(0,this.cooldown-dt);this.muzzle=Math.max(0,this.muzzle-dt);
    this.kick=T.MathUtils.damp(this.kick,0,9.4,dt);
    this.hitMarker=Math.max(0,this.hitMarker-dt);this.recentNoise=Math.max(0,this.recentNoise-dt*.092);
    this.checkClock-=dt;
    if(this.reload){
      this.reload=Math.max(0,this.reload-dt);
      if(!this.reload){
        const p=run.player,s=weapons[p.active];
        if(s.ammo)p.clips[p.active]=(p.clips[p.active]||0)+take(p.bag,s.ammo,s.size-(p.clips[p.active]||0));
        this.audio.cue('reload',undefined,undefined,.73);this.dirty();
      }
    }
    if(run.player.active==='rifle'&&this.player.buttons.has(0))this.fire();
    this.regionSpawn(run,time,quality);this.director(run,dt,quality);
    for(let i=this.enemies.length-1;i>=0;i--){
      const e=this.enemies[i],dist=Math.hypot(e.x-run.player.x,e.z-run.player.z);
      if((!e.hp&&e.death>16)||dist>86){
        this.remove(e);this.enemies.splice(i,1);continue;
      }
      const detail=dist<35||e.horde||e.status==='chase';
      e.group.visible=dist<72;
      if(detail||Math.floor(time*20)%5===i%5)this.updateEnemy(e,run,detail?dt:dt*3,time);
    }
    if(this.checkClock<=0)this.checkClock=.80;
    for(const h of this.hazards)if(h.life>0){
      h.life=Math.max(0,h.life-dt);h.mesh.visible=h.life>0;
      if(Math.hypot(h.x-run.player.x,h.z-run.player.z)<2.1){
        run.player.infection=Math.min(100,run.player.infection+dt*5*run.difficulty.infection*(run.player.gear.Maske?.42:1));
      }
    }
    for(const b of this.projectiles)if(b.life>0){
      const from={x:b.x,y:b.y,z:b.z};
      b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;
      b.vy-=dt*(b.enemy?2.1:b.source==='rifle'?.44:6.4);
      const hit=this.segment(from,b,b.damage,b.source,b.enemy);
      b.life=hit?0:Math.max(0,b.life-dt);b.mesh.visible=b.life>0;b.mesh.position.set(b.x,b.y,b.z);
      if(hit&&b.enemy)this.poison(b.x,Math.max(b.y-.6,surfaceAt(run.key,b.x,b.z)),b.z);
    }
    for(const v of this.blood)if(v.visible){
      v.userData.life-=dt;v.visible=v.userData.life>0;v.position.y-=dt*.37;v.scale.multiplyScalar(1+dt*2);
    }
    this.renderWeapon(run,time);
  }
  private makeWeapon(id:WeaponId){
    const root=new T.Group(),slide=new T.Group();root.add(slide);this.firstPerson.add(root);
    const hand=(x:number,y:number,z:number,tilt:number)=>{
      limb(root,ochre,cube,x+.036,y-.06,z+.16,.129,.12,.36,.34,.04,tilt);
      limb(root,glove,bulb,x,y,z,.129,.105,.16,.1,.14,tilt);
      for(let i=0;i<4;i++)limb(root,glove,bulb,x-.02+i*.017,y+.012,z-.041,.039,.049,.11);
    };
    hand(.012,-.055,0,.26);
    const type=weapons[id];
    if(type.ammo&&id!=='bow'&&id!=='crossbow'){
      const long=id!=='pistol',l=long?.73:.31;
      limb(root,dark,cube,0,-.048,-.036,.101,.193,.116,-.20);
      limb(root,metal,cube,0,.035,-l*.38,long?.132:.105,.085,l*.73);
      limb(slide,dark,cube,0,.088,-l*.45,.095,.051,l*.85);
      const n=id==='shotgun'?2:1;
      for(let i=0;i<n;i++)limb(root,metal,cylinder,i*.058-(n-1)*.028,.066,-l*.75,.043,l*.59,.042,Math.PI/2);
      if(long){
        limb(root,ochre,cube,0,.019,-l*.62,.143,.092,l*.48);
        limb(root,ochre,cube,0,-.005,.13,.142,.133,.34);
        hand(-.02,-.038,-.37,-.62);
      }
      limb(root,light,cube,0,.126,-l*.96,.028,.018,.023);
      for(let i=0;i<5;i++)limb(slide,metal,cube,0,.119,-.04-i*.034,.100,.009,.01);
    }else if(id==='bow'||id==='crossbow'){
      const arm=id==='bow'?.67:.33;
      for(const side of [-1,1]){
        limb(root,ochre,cube,side*(id==='bow'?0:arm*.55),side*(id==='bow'?arm*.40:0),-.38,.045,arm,.065,side*-.28,0,id==='bow'?0:side*1.29);
        limb(slide,bone,cube,side*(id==='bow'?0:arm*.47),side*(id==='bow'?arm*.37:0),-.274,.012,arm,.015,side*.35,0,id==='bow'?0:side*1.46);
      }
      limb(root,metal,cylinder,0,.023,-.29,.022,.56,.022,Math.PI/2);
      hand(-.041,-.05,-.264,-.58);
    }else if(id==='fists'){hand(-.52,.035,-.12,-.66);}
    else{
      const spear=id==='spear',ax=id==='axe',crow=id==='crowbar';
      const length=spear?.76:ax?.47:crow?.58:.22;
      limb(root,crow?metal:ochre,cylinder,0,.05,-length*.4,spear?.039:.069,length,.047,1.30,0,-.21);
      limb(root,ax?bone:metal,ax?bulb:chin,ax?-.069:0,.115,-length*.86,ax?.22:.069,ax?.145:.216,.047,1.27,0,.18);
      if(id==='knife')limb(root,metal,cube,.003,.068,-.125,.080,.029,.048,.18,0,-.12);
    }
    const flash=limb(root,light,bulb,0,.069,id==='pistol'?-.39:-.80,.198,.19,.37);
    this.models.set(id,{root,slide,flash});
  }
  renderWeapon(run:Run,time:number){
    const id=run.player.active,w=weapons[id],model=this.models.get(id)!;
    for(const [name,m] of this.models)m.root.visible=id===name;
    const aim=this.player.aim, reload=this.reload&&w.reload?Math.sin(Math.PI*this.reload/w.reload):0,swing=w.ammo?0:this.kick;
    const bob=Math.sin(this.player.bob)*Math.min(.022,this.player.distance*.45);
    this.firstPerson.position.set(.255*(1-aim)+bob-swing*.51,-.224+aim*.096-reload*.24-this.activity*.21-(this.player.sprint?.097:0)+Math.sin(time*1.7)*.005,-.55+this.kick*.50);
    this.firstPerson.rotation.set(.018+this.kick*.87-reload*.64-this.activity*.39,aim*.025+this.kick*1.38+Number(this.player.sprint)*.33,reload*.53+this.kick*.31);
    model.slide.position.z=this.kick*.18-reload*.047;
    model.flash.visible=this.muzzle>0;
  }
}

export function collectReward(run:Run,stock:Record<string,number>){
  for(const [id,n] of Object.entries(stock)){
    const gained=addToBag(run.player,id,n);
    if(gained<n)run.supply[id]=(run.supply[id]||0)+n-gained;
  }
}
export const damageLabel=(id:WeaponId)=>items[id]?.name||'Yumruk';
