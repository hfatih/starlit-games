import * as T from 'three';
import { buildings, DAY, HAVEN, items, presets, recipes, regions, story, titleFor, vehicleStats, type Difficulty, type Stock, type WeaponId } from './data';
import { Audio } from './audio';
import { Climate } from './climate';
import { Combat, collectReward } from './combat';
import { addToBag, switchWeapon, take, takeFromBag } from './inventory';
import type { Spot } from './locations';
import { loadOptions, Saves, storeOptions } from './persistence';
import { conditions, Controller, heatAt, use } from './player';
import { advanceSettlement, contractFor, craft, craftAllowed, missionAdvance } from './settlement';
import { createRun, type Run } from './state';
import { chunkAt, heightAt, isWater, regionAt } from './terrain';
import { $, HUD, panel } from './ui';
import { isSupply, World } from './world';
import { Screens } from './screens';

type Mode='home'|'menu'|'lock'|'play'|'pause'|'dead'|'error';
type Timed = { time:number; total:number; label:string; done:()=>void; craft?:boolean };
const clamp=T.MathUtils.clamp;
const objects = ['loot','cache','wood','stone','metal','bush','field','truck','animal','water','bed','drop','build','door','radio','note','villager','trade','vehicle'];
const spotLabel:Record<string,string>={wood:'Odun topla',stone:'Taş topla',metal:'Hurdayı al',bush:'Meyve topla',field:'Ürün topla',animal:'Yaban hayvanı',truck:'Aracı ara',cache:'Zulayı aç',loot:'Malzemeleri ara'};
export class Game {
  readonly canvas=$<HTMLCanvasElement>('view');
  readonly scene=new T.Scene();
  readonly renderer:T.WebGLRenderer;
  readonly audio=new Audio();
  readonly saves=new Saves();
  readonly options=loadOptions();
  readonly world:World;
  readonly climate:Climate;
  readonly control:Controller;
  readonly combat:Combat;
  readonly hud=new HUD();
  readonly screens:Screens;
  run=createRun('Söğüt Vadisi','afterlight-panorama',presets[1]);
  mode:Mode='home';
  saved:Run[]=[];
  selected='';
  area:ReturnType<typeof regionAt>=regions[5];
  last=performance.now();
  time=0;
  fps=60;
  unsaved=false;
  current:Spot|null=null;
  task:Timed|null=null;
  build='';
  buildTurn=0;
  grid=true;
  quality=2;
  photo=false;
  private place:ReturnType<World['candidate']>=null;
  private notice='';
  private noticeUntil=0;
  private clock=0;
  private syncClock=0;
  private saveAt=0;
  private saveTimer=0;
  private qualityClock=0;
  private scale=1;
  private lastSave=0;
  private frameRendered=0;
  back:(()=>void)|null=null;
  menuTime=0;
  constructor(){
    this.renderer=new T.WebGLRenderer({canvas:this.canvas,antialias:true, powerPreference:'high-performance'});
    if(!this.renderer.capabilities.isWebGL2)throw new Error('WebGL 2 gerekli');
    this.renderer.autoClear=false;
    this.renderer.outputColorSpace=T.SRGBColorSpace;
    this.renderer.toneMapping=T.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure=1.37;
    this.renderer.shadowMap.type=T.PCFSoftShadowMap;
    this.climate=new Climate(this.scene,this.audio);
    this.world=new World(this.scene,this.run);
    this.control=new Controller(this.scene,this.world,this.audio,(x,z,n)=>this.combat.emit(x,z,n));
    this.combat=new Combat(this.scene,this.world,this.audio,this.control,
      text=>this.tell(text),()=>this.mark(),()=>this.raidFinished());
    this.screens=new Screens(this);
    this.apply();
    this.bind();
    this.home();
    this.renderer.setAnimationLoop(now=>this.frame(now));
  }
  bind(){
    window.addEventListener('resize',()=>this.resize());
    window.addEventListener('pagehide',()=>{if(this.hasWorld&&this.unsaved)this.save();});
    document.addEventListener('visibilitychange',()=>{
      if(document.hidden&&this.hasWorld&&this.unsaved)this.save();
      if(document.hidden&&this.mode==='play')this.pause();
    });
    this.canvas.addEventListener('webglcontextlost',e=>{
      e.preventDefault();if(this.hasWorld)this.save();this.mode='error';this.exit();
      panel('GRAFİK HATASI','3B bağlantısı kesildi','Sayfayı yeniden yükleyip dünyanı aç.',[['Yeniden yükle',()=>location.reload(),true]]);
    });
    document.addEventListener('pointerlockchange',()=>{
      if(document.pointerLockElement===this.canvas)this.activateLock();
      else if(this.mode==='play')this.pause();
    });
    document.addEventListener('pointerlockerror',()=>{
      if(this.mode==='lock')this.pause('Fare kilidi başlatılamadı. Bu sayfayı bir masaüstü sekmesinde açıp Devam Et’e tıkla.');
    });
    window.addEventListener('blur',()=>{if(this.mode==='play')this.pause();});
    document.addEventListener('keydown',e=>this.keydown(e));
    document.addEventListener('keyup',e=>this.control.keys.delete(e.code));
    document.addEventListener('mousemove',e=>{if(this.mode==='play')this.control.mouse(e.movementX,e.movementY,this.options);});
    document.addEventListener('mousedown',e=>{
      if(this.mode!=='play')return;
      e.preventDefault();this.control.buttons.add(e.button);
      if(e.button===0){if(this.build)this.buildNow();else if(!this.task)this.combat.fire();}
    });
    document.addEventListener('mouseup',e=>this.control.buttons.delete(e.button));
    document.addEventListener('contextmenu',e=>{if(this.mode==='play')e.preventDefault();});
    document.addEventListener('wheel',e=>{
      if(this.mode!=='play'||!e.deltaY)return;
      e.preventDefault();
      if(this.build){
        const ids=Object.keys(buildings).filter(id=>!buildings[id].tech||this.run.tech.includes(buildings[id].tech!));
        this.build=ids[(ids.indexOf(this.build)+ids.length+Math.sign(e.deltaY))%ids.length];
        this.updateBuild();
      }else{
        const ids=this.run.player.hotbar;
        this.equip(ids[(ids.indexOf(this.run.player.active)+ids.length+Math.sign(e.deltaY))%ids.length]);
      }
    },{passive:false});
    $('new').onclick=()=>this.screens.newWorld();
    $('continue').onclick=()=>{if(this.saved[0])this.load(this.saved[0]);};
    $('worlds').onclick=()=>this.screens.worlds();
    $('options').onclick=()=>this.screens.settings(()=>this.home());
  }
  get hasWorld(){return this.run.seed!=='afterlight-panorama'||this.run.flags.realWorld;}
  get inHome(){return !$('home').hidden;}
  get buildCandidate(){return this.place;}
  home(){
    if(this.hasWorld&&this.unsaved)this.save();
    this.mode='home';this.exit();this.back=null;this.menuTime=performance.now();
    $('home').hidden=false;$('hud').hidden=true;$('modal').hidden=true;$('scope').hidden=true;$('damage').style.opacity='0';
    this.world.preview(null);this.build='';
    const button=$<HTMLButtonElement>('continue');
    button.disabled=!this.saved[0]||this.saved[0].dead;
    void this.saves.list().then(list=>{
      this.saved=list;
      button.disabled=!list[0]||list[0].dead;
      $('home-message').textContent=this.saves.persisted?'':'Tarayıcı kalıcı kaydı kısıtlıyor. Dünyalar menüsünden JSON yedeği alabilirsin.';
    });
    const demo=createRun('Söğüt Vadisi','afterlight-panorama',presets[1]);
    demo.elapsed=238;
    this.run=demo;
    this.world.reset(this.run);this.world.stream(-49,12,this.quality);
    this.control.reset(demo.player);this.combat.reset();
  }
  newWorld(name:string,seed:string,difficulty:Difficulty){
    const run=createRun(name,seed,difficulty);
    run.flags.realWorld=true;
    this.load(run);
    this.save();
  }
  load(data:Run){
    this.run=structuredClone(data);
    const p=this.run.player;
    this.task=null;this.build='';this.current=null;this.notice='';this.time=0;this.unsaved=false;this.saveAt=0;this.lastSave=0;
    this.world.drivenId='';this.world.reset(this.run);this.world.stream(p.x,p.z,this.quality);
    const base=heightAt(this.run.key,p.x,p.z);
    p.y=this.world.baseY(p.x,p.z,Math.max(p.y,base+.2));
    if(this.world.collides(p.x,p.z,p.y,.31,1.62)){
      this.nudge(p.bed.x,p.bed.z);
    }
    this.control.reset(p);
    this.control.pose(p,.1,0,this.options);
    this.combat.reset();
    this.area=regionAt(p.x,p.z);
    $('home').hidden=true;
    $('hud').hidden=false;
    this.updateHUD();
    if(this.run.dead)this.gameOver();else this.lock();
  }
  exit(){
    this.control.clear();
    this.audio.play(false);
    if(document.pointerLockElement===this.canvas)document.exitPointerLock();
  }
  lock(){
    if(!this.canvas.requestPointerLock){this.pause('Fare kilidi için güncel masaüstü Chrome, Edge veya Firefox kullan.');return;}
    this.mode='lock';this.back=null;this.control.clear();$('home').hidden=true;$('hud').hidden=false;$('modal').hidden=true;
    this.canvas.tabIndex=-1;
    this.canvas.focus({preventScroll:true});
    void this.audio.start().then(()=>this.audio.play(this.mode==='play')).catch(()=>{});
    try{
      const r=this.canvas.requestPointerLock();
      r?.then(()=>this.activateLock()).catch(()=>{if(this.mode==='lock')this.pause('Fare kilidi için Devam Et’e tıkla.');});
    }catch{this.pause('Fare kilidi için Devam Et’e tıkla.');}
  }
  private activateLock(){
    if(this.mode!=='lock'||document.pointerLockElement!==this.canvas)return;
    this.mode='play';$('modal').hidden=true;this.audio.play(true);this.last=performance.now();
  }
  overlay(back:()=>void){
    this.mode='menu';this.back=back;this.exit();
  }
  pause(message='Dünya duraklatıldı. İstersen kaydedip daha sonra dönebilirsin.'){
    this.mode='pause';this.back=null;this.exit();
    if(this.hasWorld&&this.unsaved)this.save();
    this.screens.pause(message);
  }
  apply(){
    this.quality=this.options.quality;
    this.scale=1;
    this.renderer.shadowMap.enabled=this.quality>=2;
    const map=this.climate.sun.shadow;
    if(this.quality>=3){map.mapSize.set(1536,1536);this.renderer.shadowMap.type=T.PCFSoftShadowMap;}else{map.mapSize.set(768,768);}
    map.map?.dispose();map.map=null;
    this.audio.setVolume(this.options.volume);
    if(this.world.chunks.size)this.world.stream(this.run.player.x,this.run.player.z,this.quality,true);
    this.resize();
  }
  optionsChanged(){this.apply();storeOptions(this.options);}
  resize(){
    const w=Math.max(1,innerWidth),h=Math.max(1,innerHeight);
    this.renderer.setPixelRatio(Math.min(devicePixelRatio,[.78,1,1.25,1.6][this.quality])*this.scale);
    this.renderer.setSize(w,h,false);
    this.control.camera.aspect=w/h;this.control.camera.updateProjectionMatrix();
    this.combat.weaponCamera.aspect=w/h;this.combat.weaponCamera.updateProjectionMatrix();
  }
  tell(msg:string,length=4.0){this.notice=msg;this.noticeUntil=this.time+length;}
  mark(){
    if(!this.hasWorld)return;
    this.unsaved=true;
    if(!this.saveAt)this.saveAt=this.time+1.15;
    if(!this.saveTimer)this.saveTimer=window.setTimeout(()=>{this.saveTimer=0;if(this.unsaved)this.save();},1100);
  }
  save(){
    if(!this.hasWorld)return Promise.resolve();
    this.run.updated=Date.now();
    clearTimeout(this.saveTimer);this.saveTimer=0;this.unsaved=false;this.saveAt=0;this.lastSave=this.time;
    return this.saves.write(this.run);
  }
  private keydown(e:KeyboardEvent){
    const code=e.code;
    if(this.mode==='menu'&&code==='Escape'){e.preventDefault();this.back?.();return;}
    if(this.mode==='lock')this.activateLock();
    if(this.mode!=='play')return;
    if(!['F5','F11','F12'].includes(code))e.preventDefault();
    this.control.keys.add(code);
    if(e.repeat)return;
    const p=this.run.player;
    switch(code){
      case 'Escape':this.pause();break;
      case 'Space':this.control.jump(p);break;
      case 'KeyE':if(this.build)this.buildNow();else if(this.control.drive)this.leaveVehicle();else this.interact();break;
      case 'KeyI':this.screens.inventory();break;
      case 'Tab':this.screens.character();break;
      case 'KeyM':this.screens.map();break;
      case 'KeyC':this.screens.craft();break;
      case 'KeyB':if(this.build){this.build='';this.world.preview(null);}else this.screens.build();break;
      case 'KeyN':this.screens.settlement();break;
      case 'KeyJ':this.screens.journal();break;
      case 'KeyR':if(this.build){this.buildTurn=(this.buildTurn+Math.PI*.5)%(Math.PI*2);this.updateBuild();}else this.combat.startReload();break;
      case 'KeyQ':if(this.build)this.grid=!this.grid;break;
      case 'KeyF':
        if(this.control.drive){
          const v=this.run.vehicles[this.control.drive];v.lights=!v.lights;this.world.sync();this.mark();
        }else if(p.flash>0)p.flashlight=!p.flashlight;
        else this.tell('Fener pili tükendi. Envanterden pil kullan.');
        break;
      case 'KeyG':this.drop(this.selected&&p.bag[this.selected]?this.selected:p.active,1);break;
      case 'KeyH':
        if(this.control.drive){this.audio.cue('horn');this.combat.emit(p.x,p.z,49);}
        else this.consume('bandage');
        break;
      case 'KeyZ':
        if(p.bag.binocular){this.control.zoom=!this.control.zoom;if(this.control.zoom)this.scout();}
        else this.tell('Dürbün envanterde yok.');
        break;
      default:
        if(/^Digit[1-6]$/.test(code))this.equip(p.hotbar[Number(code.at(-1))-1]);
    }
  }
  equip(id:WeaponId|undefined){
    if(!id||!switchWeapon(this.run.player,id))return false;
    this.combat.switch();this.mark();return true;
  }
  consume(id:string){
    const label=use(this.run.player,id,this.run.difficulty.infection);
    if(!label)return false;
    if(id==='water'||id==='dirty')this.run.flags.drank=true;
    if(items[id].group==='Yiyecek')this.run.flags.ate=true;
    this.tell(label+' kullanıldı.');this.audio.cue(id==='water'||id==='dirty'?'water':'ui');this.checkPrologue();this.mark();return true;
  }
  drop(id:string,n:number){
    const p=this.run.player;
    if(!items[id]||!p.bag[id]||this.run.drops.length>=500)return false;
    const d=takeFromBag(p,id,n);
    if(p.active!==id)this.combat.switch();
    const dir=this.control.forward();
    const target={x:p.x+dir.x*.80,z:p.z+dir.z*.80};
    const x=this.world.collides(target.x,target.z,p.y,.25,.5)?p.x:target.x;
    const z=x===p.x?p.z:target.z;
    this.run.drops.push({id:'bag_'+Date.now()+'_'+Math.random().toString(36).slice(2,5),x,z,stock:{[id]:d}});
    this.world.sync();this.mark();this.tell(titleFor(id)+' bırakıldı.');return true;
  }
  moveToBag(s:Stock,id:string,n:number){
    const gain=addToBag(this.run.player,id,Math.min(s[id]||0,n));
    if(gain){take(s,id,gain);this.mark();}
    return gain;
  }
  startCraft(i:number){
    if(!recipes[i]||craftAllowed(this.run,recipes[i]))return false;
    const recipe=recipes[i];
    this.task={time:recipe.time,total:recipe.time,label:'Üretiliyor',craft:true,done:()=>{
      if(craft(this.run,i)){
        this.tell('Üretildi · '+titleFor(Object.keys(recipe.out)[0]));this.audio.cue('craft');this.mark();
      }
    }};
    this.lock();return true;
  }
  chooseBuild(type:string){
    if(!buildings[type])return;
    this.build=type;this.buildTurn=0;this.updateBuild();this.lock();
  }
  private updateBuild(){
    if(!this.build){this.world.preview(null);return;}
    const p=this.run.player,d=this.control.forward();
    this.place=this.world.candidate(p.x+d.x*3.1,p.z+d.z*3.1,p.y,this.build,this.buildTurn,this.grid);
    this.world.preview(this.place);
  }
  buildNow(){
    this.updateBuild();
    if(!this.place?.valid){
      this.tell('Buraya yerleştirilemiyor. Zemini, desteği ve malzemeyi kontrol et.');this.audio.cue('click');return false;
    }
    if(!this.world.place(this.place))return false;
    this.combat.emit(this.place.x,this.place.z,15);
    this.audio.cue('build',this.place.x,this.place.z);
    this.tell(buildings[this.build].name+' yerleştirildi.');this.mark();return true;
  }
  private chooseInteraction(){
    if(this.control.drive||this.build||this.task)return null;
    const p=this.run.player,dir=this.control.forward(),eye=this.control.eye();
    let best:Spot|null=null,rank=-9;
    for(const s of this.world.nearby(p.x,p.z,3.5)){
      if(!objects.includes(s.type))continue;
      const y=s.y+(s.type==='door'?1.19:s.type==='villager'?1.44:s.type==='note'?.91:s.type==='radio'||s.type==='trade'?.99:s.type==='build'?Math.min(1.25,(s.size?.[1]||1)*.57):s.type==='wood'?1.09:.51);
      const dx=s.x-eye.x,dy=y-eye.y,dz=s.z-eye.z,d=Math.hypot(dx,dy,dz);
      if(d>3.43||d<.035)continue;
      const dot=(dx*dir.x+dy*dir.y+dz*dir.z)/d;
      if(dot<(d<1.4?.26:.59))continue;
      const hit=this.world.trace(eye,{x:s.x,y,z:s.z},.18);
      if(hit<d-(s.type==='vehicle'||s.type==='build'?1.35:s.type==='truck'?1.05:.63))continue;
      const score=dot*3-d*.23;
      if(score>rank){rank=score;best=s;}
    }
    return best;
  }
  label(s:Spot|null){
    if(!s)return '';
    if(s.type==='door')return this.run.doors[s.id]?'Kapıyı kapat':'Kapıyı aç';
    if(s.type==='vehicle')return s.label+' · Araç';
    return s.label||spotLabel[s.type]||'Etkileşim';
  }
  interact(){
    if(this.task)return;
    const target=this.chooseInteraction();
    if(!target)return;
    const run=this.run,p=run.player;
    if(isSupply(target)){
      const time=['wood','stone','metal','bush','field','animal'].includes(target.type)? .57:.71;
      this.task={time,total:time,label:target.type==='loot'||target.type==='cache'?'Aranıyor':'Toplanıyor',done:()=>{
        const stock=this.world.loot(target);
        if(['wood','stone','metal','bush','field','animal'].includes(target.type)){
          const count=Object.entries(stock).reduce((sum,[id,n])=>sum+addToBag(p,id,n),0);
          if(count){this.world.consume({...target,y:target.y||0});this.tell('Malzeme toplandı.');this.mark();}
          else this.tell('Çanta dolu.');
        }else{
          if(target.id==='starter')run.flags.starter=true;
          this.screens.container(target,stock);
        }
      }};
      this.audio.cue('loot',target.x,target.z);
      this.combat.emit(target.x,target.z,target.type==='wood'?12:7);
      return;
    }
    switch(target.type){
      case 'door':{
        if(run.doors[target.id]&&Math.hypot(p.x-target.x,p.z-target.z)<.65){this.tell('Kapının eşiğinden çekil.');return;}
        this.world.flip(target);this.audio.cue('door',target.x,target.z);this.combat.emit(target.x,target.z,8);this.mark();break;
      }
      case 'bed':this.screens.bed(target.x,target.z);break;
      case 'note':this.screens.note(target);break;
      case 'water':{
        const id=target.variant==='fishing'?'raw':target.variant==='well'?'water':'dirty';
        if(run.elapsed<(run.spent['water_'+target.id]||0)){this.tell('Bu kaynak kısa süre sonra yeniden dolacak.');break;}
        if(addToBag(p,id,id==='raw'?1:2)){
          run.spent['water_'+target.id]=run.elapsed+(id==='water'?34:18);
          this.audio.cue('water');this.tell(titleFor(id)+' alındı.');this.mark();
        }else this.tell('Çanta dolu.');
        break;
      }
      case 'radio':this.screens.radio(target);break;
      case 'villager':this.screens.survivor(target.id.replace(/^resident_/,''));break;
      case 'trade':this.screens.trade(target.id);break;
      case 'build':{
        const b=run.builds.find(b=>b.id===target.id);
        if(b)this.screens.structure(b);
        break;
      }
      case 'vehicle':this.screens.vehicle(target.id);break;
      case 'drop':{
        const drop=run.drops.find(d=>d.id===target.id);
        if(drop)this.screens.container(target,drop.stock,true);
        break;
      }
    }
  }
  checkPrologue(){if(this.run.flags.ate&&this.run.flags.drank&&this.run.flags.starter)this.mission(0);}
  mission(index:number){
    if(!missionAdvance(this.run,index))return false;
    this.audio.cue('radio');this.tell('Görev tamamlandı · '+story[index].name,5);
    this.mark();
    if(index===1&&this.run.survivors.some(s=>s.id==='efe'))this.mission(2);
    return true;
  }
  raidFinished(){
    if(this.run.flags.storyRaid){
      this.run.flags.storyRaid=false;
      this.mission(4);
    } else {
      collectReward(this.run,{round:5,bandage:1});this.run.reputation+=.25;
      if(!this.run.contract)contractFor(this.run);
    }
  }
  sleep(x:number,z:number,hours:number){
    const p=this.run.player;
    if(this.run.raidEnd||this.run.flags.raidWarning||this.combat.enemies.some(e=>e.hp&&Math.hypot(e.x-p.x,e.z-p.z)<9)){
      this.tell('Yakınlarda tehlike var. Şimdi uyuyamazsın.');return false;
    }
    const span=hours*DAY/24;
    this.run.elapsed+=span;p.fatigue=Math.min(100,p.fatigue+hours*16);
    p.hunger=Math.max(4,p.hunger-hours*2);p.thirst=Math.max(4,p.thirst-hours*2.8);p.hp=Math.min(100,p.hp+hours*3.8);
    p.pain=Math.max(0,p.pain-hours*5);
    p.bed={x,z};
    if(this.run.elapsed>=this.run.weatherUntil)this.climate.choose(this.run);
    advanceSettlement(this.run,span);
    this.mark();this.tell('Dinlendin. Doğma noktası kaydedildi.');return true;
  }
  scout(){
    const p=this.run.player,dir=this.control.forward();
    const result=regionAt(p.x+dir.x*66,p.z+dir.z*66);
    if(!this.run.discovered.includes(result[0])){
      this.run.discovered.push(result[0]);this.tell('Harita güncellendi · '+result[1]);this.mark();
    }
  }
  enterVehicle(id:string){
    const v=this.run.vehicles[id];if(!v||v.hp<=0)return false;
    this.control.drive=id;this.world.drivenId=id;this.control.speed=0;this.control.yaw=v.yaw;
    this.run.player.yaw=v.yaw;
    this.world.sync();this.lock();this.mark();return true;
  }
  leaveVehicle(){
    const v=this.run.vehicles[this.control.drive];if(!v)return;
    if(Math.abs(this.control.speed)>1.6){this.tell('İnmek için aracı durdur.');return;}
    const radius=vehicleStats[v.type].r;
    const sides=[1,-1,0];
    for(const side of sides){
      const x=v.x+Math.cos(v.yaw)*side*(radius+.74),z=v.z-Math.sin(v.yaw)*side*(radius+.74)+(side===0?2.44:0);
      const y=this.world.baseY(x,z,this.run.player.y);
      if(this.world.collides(x,z,y,.34,1.66)||isWater(x,z))continue;
      Object.assign(this.run.player,{x,z,y});
      this.control.drive='';this.world.drivenId='';this.control.speed=0;
      this.world.sync();this.mark();return;
    }
    this.tell('Aracın çevresi kapalı.');
  }
  private nudge(x:number,z:number){
    const p=this.run.player;
    for(let i=0;i<16;i++){
      const xx=x+Math.sin(i*2.4)*i*.38,zz=z+Math.cos(i*2.4)*i*.34;
      const yy=this.world.baseY(xx,zz,heightAt(this.run.key,xx,zz)+.21);
      if(!this.world.collides(xx,zz,yy,.31,1.56)){
        Object.assign(p,{x:xx,z:zz,y:yy});return;
      }
    }
    Object.assign(p,{x:HAVEN.x,z:HAVEN.z+5,y:heightAt(this.run.key,HAVEN.x,HAVEN.z+5)});
  }
  gameOver(){
    this.mode='dead';this.exit();this.task=null;
    this.run.dead=true;
    this.save();
    $('hud').hidden=true;$('scope').hidden=true;
    this.screens.gameOver();
  }
  respawn(){
    const run=this.run,p=run.player;
    if(run.difficulty.death==='hardcore')return;
    if(run.difficulty.death==='drop'){
      run.drops.push({id:'grave_'+Date.now(),x:p.x,z:p.z,stock:{...p.bag}});
      p.bag={knife:1,bandage:1};p.active='knife';p.hotbar=['knife','fists'];p.gear={};p.clips={};p.condition={knife:100};
    }
    this.control.drive='';this.world.drivenId='';
    this.world.stream(p.bed.x,p.bed.z,this.quality);
    this.nudge(p.bed.x,p.bed.z);
    Object.assign(p,{hp:100,hunger:65,thirst:65,stamina:100,temp:36.8,infection:0,bleeding:0,pain:0,wet:0,fatigue:80});
    this.control.reset(p);this.combat.reset();
    run.dead=false;run.raidEnd=0;run.raidClock=run.elapsed+138;run.flags.raidWarning=false;run.flags.storyRaid=false;
    this.save();this.lock();
  }
  updateHUD(){
    const v=this.run.vehicles[this.control.drive];
    this.hud.update(this.run,this.options,this.fps,{
      area:this.area[1],prompt:this.label(this.current),notice:this.noticeUntil>this.time?this.notice:'',
      aim:this.control.aim,hit:this.combat.hitMarker>0,damage:this.control.viewDamage,progress:this.task?100*(1-this.task.time/this.task.total):0,
      action:this.task?.label||'',reload:this.combat.reload,driving:v?vehicleStats[v.type].name:'',fuel:v?.fuel||0,speed:this.control.speed,
      building:this.build,chunks:this.world.chunks.size,enemies:this.combat.enemies.filter(e=>e.hp>0).length,zoom:this.control.zoom,
    });
  }
  private step(dt:number){
    const run=this.run,p=run.player;
    this.time+=dt;
    const worldDt=dt*run.difficulty.day;
    run.elapsed+=worldDt;
    this.world.stream(p.x,p.z,this.quality);
    this.control.update(dt,this.time,run,this.options,this.climate.moisture);
    if(p.hp<=0){this.gameOver();return;}
    conditions(run,dt,this.control,this.climate.moisture,heatAt(run));
    const area=regionAt(p.x,p.z),chunk=chunkAt(p.x,p.z);
    if(!run.explored.includes(chunk))run.explored.push(chunk);
    if(!run.discovered.includes(area[0])){
      run.discovered.push(area[0]);this.tell('Keşfedildi · '+area[1]);this.mark();
    }
    this.area=area;
    if(run.contract&&!run.contract.received&&run.contract.region===area[0]){run.contract.received=true;this.tell('Teslimat bölgesine ulaştın. Kamp radyosuna dön.');this.mark();}
    const wet=this.climate.moisture;
    if(advanceSettlement(run,worldDt))this.mark();
    this.climate.update(run,dt,this.time,p.x,p.z,this.quality,this.control.interior,true);
    this.combat.activity=T.MathUtils.damp(this.combat.activity,this.task?1:0,11,dt);
    this.combat.tick(run,dt,this.time,this.quality);
    if(p.hp<=0){this.gameOver();return;}
    if(this.task){
      if(this.control.distance>.09&&!this.task.craft){this.task=null;this.tell('Arama yarıda kaldı.');}
      else{
        this.task.time-=dt;
        if(this.task.time<=0){const done=this.task.done;this.task=null;done();}
      }
    }
    this.syncClock+=dt;
    if(this.syncClock>(this.control.drive?.065:.50)){
      this.syncClock=0;this.world.sync();
    }
    this.world.update(this.time,dt,this.quality,wet);
    this.audio.update(this.time,p.x,this.control.camera.position.y,p.z,p.yaw,this.control.interior,wet,this.climate.wind,this.control.drive?this.control.speed:null);
    if(this.build)this.updateBuild();
    this.clock-=dt;
    if(this.clock<=0){
      this.clock=.095;this.current=this.chooseInteraction();this.updateHUD();
    }
    if(this.saveAt&&this.time>=this.saveAt||this.time-this.lastSave>16)this.save();
  }
  private panorama(now:number,dt:number){
    const t=(now-this.menuTime)/1000;
    const p=this.run.player;
    const low=this.world.baseY(-47,21,heightAt(this.run.key,-47,21));
    const demo={...p,x:-47+Math.sin(t*.09)*.62,z:21.1,y:low+.58,yaw:.17,pitch:-.052};
    this.control.pose(demo,dt,t,this.options);
    this.climate.update(this.run,dt,t,demo.x,demo.z,this.quality,false,false);
    this.world.update(t,dt,this.quality,0);
  }
  frame(now:number){
    const elapsed=(now-this.last)/1000;
    if(this.mode==='error')return;
    if(this.mode!=='play'&&!this.photo&&now-this.frameRendered<(this.inHome?42:180))return;
    this.last=now;this.frameRendered=now;
    const dt=clamp(elapsed,.001,.13);
    if(this.mode==='play'){
      this.fps=T.MathUtils.lerp(this.fps,1/Math.max(.001,elapsed),.09);
      this.qualityClock+=dt;
      if(this.qualityClock>=4){
        this.qualityClock=0;
        const target=clamp(this.scale+(this.fps<37?-.12:this.fps>58?.07:0),.64,1);
        if(Math.abs(target-this.scale)>.015){this.scale=target;this.resize();}
      }
      const steps=Math.ceil(dt/.025);
      for(let i=0;i<steps&&this.mode==='play';i++)this.step(dt/steps);
    }else if(this.inHome&&!this.photo)this.panorama(now,dt);
    this.renderer.clear();
    this.renderer.render(this.scene,this.control.camera);
    if(!this.photo&&!this.inHome&&!this.control.drive&&!this.control.zoom&&this.mode!=='dead'){
      this.renderer.clearDepth();this.renderer.render(this.combat.weaponModel,this.combat.weaponCamera);
    }
  }
}
