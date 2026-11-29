import { MathUtils, PerspectiveCamera, Vector3 } from 'three';
import { angleDifference, makeFrame, track } from './track';

export type CameraMode = 'menu' | 'countdown' | 'race' | 'results';
export interface CameraPose {
  x:number; y:number; z:number; yaw:number; pitch?:number; s?:number; speed?:number; turbo?:boolean;
}

const blend=(rate:number,dt:number)=>1-Math.exp(-rate*dt);
const ease=(a:number)=>a*a*(3-2*a);

export class RaceCamera {
  private initialized=false;
  private mode:CameraMode='menu';
  private yaw=0;
  private gazeYaw=0;
  private menuTime=0;
  private distance=6.5;
  private bankFrame=makeFrame();
  private subject=new Vector3();
  private dest=new Vector3();
  private aim=new Vector3();
  private target=new Vector3();
  private offsetX=0;
  private offsetY=0;
  private lastAspect=0;

  constructor(readonly camera:PerspectiveCamera){}
  reset(){
    this.initialized=false;
    this.menuTime=0;
    this.distance=6.5;
  }

  update(mode:CameraMode,p:CameraPose,dt:number,reduced:boolean,countdownFraction=0){
    dt=MathUtils.clamp(dt,0,.1);
    this.subject.set(p.x,p.y,p.z);
    const speed=Math.abs(p.speed??0);
    const snap=!this.initialized || this.camera.position.distanceToSquared(this.subject)>32*32;
    if(mode==='menu'&&this.mode!=='menu')this.menuTime=0;
    if(mode==='menu'&&!reduced)this.menuTime+=dt;
    const yawDelta=angleDifference(p.yaw,this.yaw);
    if(snap){this.yaw=p.yaw;this.gazeYaw=p.yaw;}
    else {
      this.yaw+=yawDelta*blend(10,dt);
      // Lead the view into a turn while keeping the horizon level through drifts.
      const peek=MathUtils.clamp(yawDelta*.65,-.17,.17)*Math.min(speed/30,1);
      this.gazeYaw+=angleDifference(p.yaw+peek,this.gazeYaw)*blend(8,dt);
    }
    const portrait=this.camera.aspect<.82;
    let menuWeight=0;
    if(mode==='menu'||mode==='results')menuWeight=1;
    if(mode==='countdown')menuWeight=reduced?0:1-ease(MathUtils.clamp(countdownFraction*1.17,0,1));
    const angle=this.yaw, sx=Math.sin(angle), cz=Math.cos(angle);
    const slope=-Math.sin(p.pitch??0);
    let chaseDistance=portrait?7.15:6.5;
    let chaseHeight=portrait?2.8:2.55;

    if(menuWeight<1){
      // Test the short boom against the inside of the road boundary. A side-on
      // collision can put a camera behind a rail even when the car is still inside.
      const safe=(away:number)=>{
        const x=p.x-sx*away, z=p.z-cz*away;
        const f=track.near(x,z,p.s,this.bankFrame);
        const across=(x-f.center.x)*f.right.x+(z-f.center.z)*f.right.z;
        return Math.abs(across)<f.width*.5-.37;
      };
      if(!safe(chaseDistance)){
        let lo=0,hi=chaseDistance;
        for(let i=0;i<6;i++){const mid=(lo+hi)*.5;if(safe(mid))lo=mid;else hi=mid;}
        chaseDistance=Math.max(.65,lo);
      }
      this.distance=snap?chaseDistance:MathUtils.lerp(this.distance,chaseDistance,
        chaseDistance<this.distance?1:blend(5,dt));
      chaseDistance=this.distance;
      chaseHeight+=.12*(6.5-chaseDistance);
    }

    const orbit=reduced?0:Math.sin(this.menuTime*.13)*.25;
    const showSide=portrait?3.7:3.65+orbit;
    const showBack=portrait?9.0:6.25;
    const back=MathUtils.lerp(chaseDistance,showBack,menuWeight);
    const side=showSide*menuWeight;
    const height=MathUtils.lerp(chaseHeight,portrait?2.70:2.13,menuWeight);
    this.dest.set(p.x-sx*back+cz*side,p.y+height-back*slope,p.z-cz*back-sx*side);
    const ahead=MathUtils.lerp(6.4,.45,menuWeight);
    this.aim.set(p.x+Math.sin(this.gazeYaw)*ahead,p.y+.47+slope*ahead,
      p.z+Math.cos(this.gazeYaw)*ahead);
    const hard=snap || (reduced&&this.mode!==mode) || (mode==='menu'&&this.mode!=='menu');
    if(hard){this.camera.position.copy(this.dest);this.target.copy(this.aim);}
    else {
      this.camera.position.lerp(this.dest,blend(mode==='race'?24:7,dt));
      this.target.lerp(this.aim,blend(mode==='race'?22:8,dt));
    }
    if(this.mode==='countdown'&&mode==='race'&&reduced)this.camera.position.copy(this.dest);
    this.camera.up.set(0,1,0);
    this.camera.lookAt(this.target);
    const raceFov=reduced?62:59+Math.min(speed/60,1)*5+(p.turbo?3:0);
    const fovGoal=MathUtils.lerp(raceFov,portrait?49:43.5,menuWeight);
    const fov=hard?fovGoal:MathUtils.lerp(this.camera.fov,fovGoal,blend(5,dt));
    // A shifted frustum leaves room for the menu without turning the vehicle sideways.
    const offsetX=-(portrait?.045:.198)*menuWeight;
    // Portrait controls occupy the lower half; on wide screens the track card
    // sits below the tail. Keep both engines in the unobstructed part of the view.
    const offsetY=(portrait?.155:-.064)*menuWeight;
    if(Math.abs(fov-this.camera.fov)>.005 || Math.abs(offsetX-this.offsetX)>.00015 ||
      Math.abs(offsetY-this.offsetY)>.00015 || this.lastAspect!==this.camera.aspect || !this.initialized) {
      this.camera.fov=fov;
      const aspect=this.camera.aspect;
      if(Math.abs(offsetX)+Math.abs(offsetY)>.0001){
        this.camera.setViewOffset(aspect,1,offsetX*aspect,offsetY,aspect,1);
      }else this.camera.clearViewOffset();
      this.camera.updateProjectionMatrix();
      this.offsetX=offsetX;this.offsetY=offsetY;this.lastAspect=aspect;
    }
    this.initialized=true;
    this.mode=mode;
  }
}
