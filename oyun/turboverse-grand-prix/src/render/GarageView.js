import * as T from 'three';
import {ViewBase} from './view-base.js';
import {makeKart,animateKart} from './kart.js';
import {disposeTree} from './geometry.js';

export class GarageView extends ViewBase {
  constructor(canvas,settings={}) {
    super(canvas,settings,true);
    this.gpu.setClearColor('#15282d',0);
    this.camera.fov=34;this.camera.updateProjectionMatrix();
    this.angle=.65;this.model=null;this.dragging=false;this.lastX=0;
    this.hemi.intensity=2.2;this.sun.position.set(-3.5,7,4);this.sun.intensity=2.4;
    const base=new T.Mesh(new T.CylinderGeometry(2.42,2.58,.18,64),new T.MeshStandardMaterial({color:'#395358',roughness:.65}));
    base.position.y=-.10;base.receiveShadow=true;this.world.add(base);
    const rim=new T.Mesh(new T.TorusGeometry(2.39,.019,6,96),new T.MeshBasicMaterial({color:'#82d3c3'}));
    rim.rotation.x=Math.PI/2;rim.position.y=.005;this.world.add(rim);
    this.down=e=>{this.dragging=true;this.lastX=e.clientX;canvas.setPointerCapture?.(e.pointerId);};
    this.move=e=>{if(this.dragging){this.angle-=(e.clientX-this.lastX)*.011;this.lastX=e.clientX;}};
    this.up=()=>{this.dragging=false;};
    canvas.addEventListener('pointerdown',this.down);canvas.addEventListener('pointermove',this.move);
    canvas.addEventListener('pointerup',this.up);canvas.addEventListener('pointercancel',this.up);
    canvas.style.touchAction='pan-y';
  }
  setBuild(build={},pose='garage') {
    if(this.model){this.world.remove(this.model.root);disposeTree(this.model.root);}
    this.model=makeKart(build);this.world.add(this.model.root);this.pose=pose;this.render(0);
  }
  render(dt=0) {
    if(this.disposed)return;
    this.resize();this.clock+=dt;
    if(!this.dragging&&!this.settings.reducedMotion)this.angle+=dt*.18;
    if(this.model)animateKart(this.model,{heading:0,position:1},dt,this.clock,this.pose);
    const distance=Math.max(4.65,4.55/this.camera.aspect);
    this.camera.position.set(Math.sin(this.angle)*distance,1.95+distance*.14,-Math.cos(this.angle)*distance);
    this.camera.lookAt(0,.73,0);
    this.gpu.render(this.scene,this.camera);
  }
  start() {
    if(this.frameId||this.disposed)return;
    let prev=performance.now();
    const step=t=>{if(this.disposed)return;this.render(Math.min((t-prev)/1000,.08));prev=t;this.frameId=requestAnimationFrame(step);};
    this.frameId=requestAnimationFrame(step);
  }
  dispose() {
    if(this.disposed)return;
    if(this.frameId)cancelAnimationFrame(this.frameId);
    for(const [type,fn] of [['pointerdown',this.down],['pointermove',this.move],['pointerup',this.up],['pointercancel',this.up]])this.canvas.removeEventListener(type,fn);
    super.dispose();
  }
}
