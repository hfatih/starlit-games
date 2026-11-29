import * as T from 'three';
import {ViewBase} from './view-base.js';
import {makeEnvironment} from './terrain.js';
import {RaceObjects} from './objects.js';
import {makeKart,animateKart} from './kart.js';
import {forms} from './geometry.js';
export {GarageView} from './GarageView.js';

export class RaceView extends ViewBase {
  constructor(canvas,settings={}) {
    super(canvas,settings);
    this.desired=new T.Vector3();this.target=new T.Vector3();this.look=new T.Vector3();
    this.cameraDir=new T.Vector2(0,1);this.firstFrame=true;this.lookBack=false;
    this.lastBoost=false;this.slowFrames=0;
  }
  setRace(race) {
    this.clearWorld();this.race=race;
    this.env=makeEnvironment(this.world,race);
    const p=this.env.palette;
    this.scene.fog=new T.Fog(p.fog,this.env.night?82:108,this.env.night?325:465);
    this.hemi.color.set(this.env.night?'#c8c5ff':'#fff2dc');this.hemi.groundColor.set(this.env.night?'#b785b1':'#b8bdcf');
    this.hemi.intensity=this.env.night?1.46:1.75;
    this.sun.color.set(this.env.night?'#e4c4e4':'#ffdec4');this.sun.intensity=this.env.night?1.90:2.06;
    this.objects=new RaceObjects(this.world,race);this.models=new Map();
    this.shadows=new T.InstancedMesh(forms.drum,new T.MeshBasicMaterial({color:'#171a23',transparent:true,opacity:.27,depthWrite:false}),race.racers.length);
    this.shadows.frustumCulled=false;this.world.add(this.shadows);this.shadowStamp=new T.Object3D();
    for(const r of race.racers){
      const build=r===race.player?race.config?.build||race.config?.garage||{}:{};
      const model=makeKart({...build,kart:r.kart,character:r.character,color:r.color});
      this.models.set(r.id,model);this.world.add(model.root);
    }
    this.ghost=null;
    this.firstFrame=true;this.clock=0;this.lastMode='';this.slowFrames=0;
  }
  cameraFrame(race,dt,opts) {
    const r=race.player,settings=this.settings;
    const finished=race.state==='finished'||race.state==='results'||r.finished;
    const attract=!!opts.attract;
    const back=!!opts.lookBack && !attract;
    const reduced=!!settings.reducedMotion;
    const mode=attract?'attract':finished?'finish':back?'back':'follow';
    let facing=r.heading;
    if(race.layout.kind==='circuit') {
      const road=race.layout.sample(r.distance/race.layout.length);
      facing=road.heading+(r.yaw||0)*.42;
    }
    let follow=({standard:5.08,close:3.76,wide:7.00})[settings.camera]||5.08;
    const aspect=this.camera.aspect;
    if(aspect<1.08)follow*=1.22;
    const pan=1-Math.exp(-dt*(9.3*(settings.cameraSensitivity||1)));
    const sx=Math.sin(facing),sz=Math.cos(facing);
    if(this.firstFrame||this.lastMode!==mode)this.cameraDir.set(sx,sz);
    this.cameraDir.x+=(sx-this.cameraDir.x)*pan;this.cameraDir.y+=(sz-this.cameraDir.y)*pan;this.cameraDir.normalize();
    const dx=this.cameraDir.x,dz=this.cameraDir.y,speed=Math.min(1,Math.abs(r.speed)/55);
    const y=r.y||0,air=r.air||0;
    if(attract||finished){
      const a=facing+(attract?1.86:2.52)+(!reduced?Math.sin(this.clock*.38)*.40:0);
      this.desired.set(r.x+Math.sin(a)*5.6,y+2.35,-r.z-Math.cos(a)*5.6);
      this.look.set(r.x,y+.72,-r.z);
    } else if(back){
      this.desired.set(r.x+dx*follow,y+2.29,-r.z-dz*follow);
      this.look.set(r.x-dx*3.0,y+1.0,-r.z+dz*3.0);
    } else {
      const offset=follow+(reduced?0:speed*.86);
      this.desired.set(r.x-dx*offset,y+2.54+follow*.06-air*.19,-r.z+dz*offset);
      this.look.set(r.x+dx*4.7,y+1.20+(r.slope||0)*3.7,-r.z-dz*4.7);
      if(r.spin>0&&!reduced){const shake=(settings.shake??.5)*r.spin*.23;this.desired.x+=Math.sin(this.clock*77)*shake;this.desired.y+=Math.cos(this.clock*64)*shake;}
    }
    if(this.firstFrame||this.lastMode!==mode||this.camera.position.distanceToSquared(this.desired)>1200){
      this.camera.position.copy(this.desired);this.target.copy(this.look);
    }else{
      this.camera.position.lerp(this.desired,1-Math.exp(-dt*12));this.target.lerp(this.look,1-Math.exp(-dt*15));
    }
    const tilt=(!reduced&&r.drift&&!back&&!finished?-(r.steer||0)*.039:0);
    this.camera.up.set(tilt,1,0).normalize();this.camera.lookAt(this.target);
    const fov=(aspect<1?70:58)+(reduced||attract||finished?0:speed*4+(r.boost>0?4:0));
    const next=T.MathUtils.damp(this.camera.fov,fov,7,dt);
    if(Math.abs(next-this.camera.fov)>.004){this.camera.fov=next;this.camera.updateProjectionMatrix();}
    this.firstFrame=false;this.lastMode=mode;
    this.sun.position.set(r.x-23,y+36,-r.z+16);this.sun.target.position.set(r.x,y,-r.z);
  }
  render(race=this.race,dt=1/60,opts={}) {
    if(this.disposed||!race)return;
    if(this.race!==race)this.setRace(race);
    this.resize();this.clock+=dt;this.env.animate(this.clock,dt);
    for(const r of race.racers){
      const model=this.models.get(r.id);
      animateKart(model,r,dt,this.clock,r.finished?'results':race.state);
      model.root.visible=!r.eliminated;
    }
    let i=0;
    for(const r of race.racers){
      const s=this.shadowStamp;
      s.position.set(r.x,r.y-(r.air||0)+.095,r.z);s.rotation.set(0,r.heading,0);s.scale.set(r.eliminated?0:1.97,.017,2.55);s.updateMatrix();this.shadows.setMatrixAt(i++,s.matrix);
    }
    this.shadows.instanceMatrix.needsUpdate=true;
    const g=race.ghostPose,p=race.player;
    if(g){
      if(!this.ghost){
        this.ghost=makeKart({character:p.character,kart:p.kart});
        const mat=new T.MeshBasicMaterial({color:'#83e9f4',transparent:true,opacity:.26,depthWrite:false});
        this.ghost.root.traverse(o=>{if(o.isMesh){o.material=mat;o.castShadow=false;}});
        this.world.add(this.ghost.root);
      }
      this.ghost.root.visible=Math.hypot(g.x-p.x,g.z-p.z)>.8;
      animateKart(this.ghost,g,dt,this.clock);
    }else if(this.ghost)this.ghost.root.visible=false;
    this.objects.frame(race,dt,this.clock,this.settings);this.objects.particles.points.material.uniforms.pixels.value=this.height*this.ratio;
    this.cameraFrame(race,dt,opts);
    const boost=!!this.settings.postProcessing&&p.boost>0&&!this.settings.reducedMotion;
    if(boost!==this.lastBoost){this.canvas.style.filter=boost?'saturate(1.22) contrast(1.035)':'';this.lastBoost=boost;}
    if(dt>.045&&dt<.16)this.slowFrames++;else this.slowFrames=Math.max(0,this.slowFrames-2);
    if(this.slowFrames>42&&this.ratio>.66){this.ratio=Math.max(.65,this.ratio*.82);this.width=0;this.slowFrames=0;}
    this.gpu.render(this.scene,this.camera);
  }
}
