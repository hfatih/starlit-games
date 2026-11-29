import * as T from 'three';
import {disposeTree} from './geometry.js';

export class ViewBase {
  constructor(canvas,settings={},transparent=false) {
    this.canvas=canvas;this.settings=settings||{};
    this.gpu=new T.WebGLRenderer({canvas,antialias:settings.antialias!==false,alpha:transparent,powerPreference:'high-performance'});
    this.gpu.outputColorSpace=T.SRGBColorSpace;
    this.gpu.shadowMap.type=T.PCFSoftShadowMap;
    this.gpu.setClearColor(0x14232b,transparent?0:1);
    this.scene=new T.Scene();this.camera=new T.PerspectiveCamera(57,1,.12,2700);
    this.world=new T.Group();
    // Simulation forward is +Z, render forward is -Z so steering right travels screen-right.
    this.world.scale.z=-1;this.scene.add(this.world);
    this.hemi=new T.HemisphereLight('#fff2d9','#a9bbd5',1.80);this.scene.add(this.hemi);
    this.sun=new T.DirectionalLight('#ffddbb',2.05);this.sun.position.set(-20,36,18);this.scene.add(this.sun,this.sun.target);
    this.sun.shadow.bias=-.0007;this.sun.shadow.normalBias=.045;
    Object.assign(this.sun.shadow.camera,{near:.5,far:100,left:-19,right:19,top:19,bottom:-19});
    this.sun.shadow.camera.updateProjectionMatrix();
    this.width=0;this.height=0;this.clock=0;this.disposed=false;
    this.setSettings(settings);
  }
  setSettings(settings={}) {
    this.settings={...this.settings,...settings};
    const g=this.settings.graphics||'high',quality=this.settings.shadows||'medium';
    const cap={low:1,medium:1.25,high:1.65,ultra:2.25}[g]||1.5;
    this.ratio=Math.max(.4,Math.min(cap,globalThis.devicePixelRatio||1)*(this.settings.resolution||1));
    this.width=0;
    this.sun.castShadow=quality!=='off'&&g!=='low';
    this.gpu.shadowMap.enabled=this.sun.castShadow;
    const size={off:256,low:512,medium:768,high:1024,ultra:1536}[quality]||768;
    if(this.sun.shadow.mapSize.x!==size){this.sun.shadow.map?.dispose();this.sun.shadow.map=null;this.sun.shadow.mapSize.set(size,size);}
  }
  resize() {
    const w=Math.max(1,this.canvas.clientWidth||this.canvas.parentElement?.clientWidth||1);
    const h=Math.max(1,this.canvas.clientHeight||this.canvas.parentElement?.clientHeight||1);
    if(w!==this.width||h!==this.height){
      this.width=w;this.height=h;this.gpu.setPixelRatio(this.ratio);this.gpu.setSize(w,h,false);
      this.camera.aspect=w/h;this.camera.updateProjectionMatrix();
    }
  }
  clearWorld() {
    disposeTree(this.world);
    this.world.clear();this.gpu.renderLists.dispose();
  }
  dispose() {
    this.disposed=true;this.clearWorld();this.sun.shadow.dispose();this.gpu.dispose();
    this.gpu.forceContextLoss();this.canvas.style.filter='';
  }
}
