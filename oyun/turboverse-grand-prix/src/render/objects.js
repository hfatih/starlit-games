import * as T from 'three';
import {forms, Parts, TAU} from './geometry.js';
import {ITEMS} from '../data/index.js';

const colors=Object.fromEntries(ITEMS.map(i=>[i.id,i.color]));
function itemTexture() {
  const canvas=document.createElement('canvas');canvas.width=128;canvas.height=128;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#399f99';ctx.fillRect(0,0,128,128);ctx.fillStyle='#194b62';ctx.fillRect(7,7,114,114);
  ctx.strokeStyle='#8effde';ctx.lineWidth=5;ctx.strokeRect(7,7,114,114);
  ctx.fillStyle='#ebffe8';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='italic 900 96px sans-serif';ctx.fillText('?',62,70);
  const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=T.RepeatWrapping;tex.repeat.x=-1;return tex;
}
function prop(kind,w=4,r=1){
  const g=new T.Group(), p=new Parts();
  switch(kind) {
    case 'coin': case 'token':{
      const token=kind==='token',c=token?'#ca8eff':'#ef9c40',a=token?'#ffe3ff':'#ffdf7b';
      p.add('drum',c,0,0,0,1.06,.17,1.06,Math.PI/2);
      p.add('ring',a,0,0,.105,.98,.98,.54,0,0,0,true);
      p.add('ring',a,0,0,-.105,.98,.98,.54,0,0,0,true);
      p.add('gem',a,0,0,0,.44,.64,.34,0,0,0,true);break;
    }
    case 'box': case 'decoy':{
      g.add(new T.Mesh(new T.BoxGeometry(1.24,1.24,1.24),new T.MeshStandardMaterial({map:itemTexture(),roughness:.5,metalness:.2})));break;
    }
    case 'pad': case 'ramp':{
      const ramp=kind==='ramp',len=ramp?4.8:3.6,c=ramp?'#e69255':'#44c6ad';
      p.add('box','#263943',0,ramp?.24:.083,0,w,ramp?.50:.10,len,ramp?-.09:0);
      for(let k=-1;k<=1;k++)for(const s of [-1,1]) {
        const a=.42,xx=s*w*.18;
        p.add('box',c,xx,ramp?.55+.09*k:.15,k*1.0,w*.39,.08,.23,ramp?-.09:0,s*a,0,true);
      }
      break;
    }
    case 'rock': p.add('boulder','#776c7f',0,r*.65,0,r*1.7,r*1.8,r*1.75,.35,.65);break;
    case 'lava':
      p.add('rock','#6d3d39',0,.3,0,2.25,.85,2.1);
      for(let k=0;k<3;k++)p.add('cone',k%2?'#ffb462':'#ff774e',(k-1)*.46,.82+k*.12,-.18+k*.15,.84,2.04,.75,.1,0,-.13, true);break;
    case 'ice': case 'water': case 'wind': case 'platform':
      p.add('drum',kind==='ice'?'#b0f2fc':kind==='water'?'#5dd6de':kind==='wind'?'#b1e3d5':'#987feb',0,.13,0,w*.91,.13,w*1.18,0,0,0,true);
      p.add('ring','#dfeced',0,.21,0,w*.65,w*.65,.20,Math.PI/2);break;
    case 'traffic':
      p.add('box','#e99277',0,.54,0,1.6,.65,2.7);
      p.add('box','#486273',0,1.06,-.06,1.28,.60,1.3);
      for(const sign of [-1,1])for(const z of [-.86,.8])p.add('drum','#29283a',sign*.78,.34,z,.58,.23,.58,0,0,Math.PI/2);break;
    case 'spinner':
      p.add('pole','#62577b',0,.43,0,.5,.9,.5);
      p.add('box','#fc968f',0,.74,0,3.8,.30,.33);p.add('box','#e6ca7d',0,.68,0,.33,.31,3.8);break;
    case 'pillar':break; // Fixed geometry belongs to the arena.
    default:
      p.add('box','#ed915f',0,.47,0,w*.84,.8,.62);
      for(let k=-1;k<=1;k++)p.add('box','#f9ddb0',k*w*.22,.49,.326,.27,.70,.045,0,0,-.3);
  }
  p.finish(g);return g;
}
function particlesMaterial(){
  return new T.ShaderMaterial({
    transparent:true,depthWrite:false,vertexColors:true,
    uniforms:{pixels:{value:540}},
    vertexShader:`attribute float radius;attribute float fade;varying vec3 c;varying float opacity;uniform float pixels;
      void main(){c=color;opacity=fade;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(pixels*radius/max(.1,-mv.z),1.,42.);gl_Position=projectionMatrix*mv;}`,
    fragmentShader:`varying vec3 c;varying float opacity;void main(){float r=length(gl_PointCoord-.5);if(r>.5)discard;gl_FragColor=vec4(c,opacity*(1.-smoothstep(.24,.49,r)));
    #include <colorspace_fragment>
    }`
  });
}
class Particles {
  constructor(root) {
    this.limit=384;this.pool=Array.from({length:this.limit},()=>({life:0}));this.next=0;
    const g=new T.BufferGeometry();
    for(const [name,dim] of [['position',3],['color',3],['radius',1],['fade',1]])g.setAttribute(name,new T.BufferAttribute(new Float32Array(this.limit*dim),dim).setUsage(T.DynamicDrawUsage));
    this.points=new T.Points(g,particlesMaterial());this.points.frustumCulled=false;root.add(this.points);
    this.col=new T.Color();this.acc=0;
  }
  spawn(x,y,z,col,vx,vy,vz,size,life) {
    const p=this.pool[this.next++%this.limit];this.col.set(col);
    Object.assign(p,{x,y,z,vx,vy,vz,size,life,total:life,r:this.col.r,g:this.col.g,b:this.col.b});
  }
  frame(race,time,dt,setting) {
    const factor=({off:0,low:.30,medium:.6,high:1,ultra:1.35})[setting]??.8;
    this.acc+=dt*32*factor;
    const ticks=Math.min(3,Math.floor(this.acc));this.acc-=Math.floor(this.acc);
    const r=race.player;
    for(let k=0;k<ticks;k++){
      for(const kart of race.racers){
        if(Math.hypot(kart.x-r.x,kart.z-r.z)>44||Math.abs(kart.speed)<5)continue;
        const drift=kart.drift,boost=kart.boost>0,surf=kart.surface;
        const dust=['mud','sand','water','dirt','grass','ice'].includes(surf);
        if(!boost&&!drift&&!dust)continue;
        const s=Math.random()>.5?1:-1,c=boost?'#83f2e1':drift?['#d9cfc2','#76e9e7','#ffa56a','#d298ff'][kart.driftLevel||0]:surf==='water'?'#85e5ea':'#d3af91';
        const h=kart.heading,x=kart.x-Math.sin(h)*1.0+Math.cos(h)*s*.78,z=kart.z-Math.cos(h)*1.0-Math.sin(h)*s*.78;
        this.spawn(x,kart.y+.27,z,c,s*1.3-Math.sin(h)*1.1,.55+Math.random()*1.4,-Math.cos(h)*1.1,.15+Math.random()*.3,.35+Math.random()*.24);
      }
      if(['ice','volcano'].includes(race.track?.theme)){
        const snow=race.track?.theme==='ice';
        for(let j=0;j<3;j++)this.spawn(r.x+(Math.random()-.5)*34,r.y+Math.random()*11,r.z+(Math.random()-.5)*34,snow?'#ebffff':'#ffa16a',.35,snow?-1.1:1,.3,.095,2.4);
      }
      if(race.state==='finished'||race.state==='results'){
        const ang=Math.random()*TAU,speed=3+Math.random()*2;
        this.spawn(r.x,r.y+2,r.z,Math.random()>.5?'#ffe3a0':'#7bffe1',Math.sin(ang)*speed,3+Math.random()*2,Math.cos(ang)*speed,.17,1.2);
      }
    }
    let i=0;const at=this.points.geometry.attributes;
    for(const p of this.pool)if(p.life>0){
      p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.life-=dt;
      at.position.setXYZ(i,p.x,p.y,p.z);at.color.setXYZ(i,p.r,p.g,p.b);at.radius.setX(i,p.size);at.fade.setX(i,Math.max(0,p.life/p.total));i++;
    }
    this.points.geometry.setDrawRange(0,i);for(const a of Object.values(at))a.needsUpdate=true;
  }
}

export class RaceObjects {
  constructor(root,race) {
    this.props=[];this.root=root;this.particles=new Particles(root);
    for(const ob of [...race.pickups,...race.hazards]){
      if(ob.kind==='pillar')continue;
      const mesh=prop(ob.kind,ob.width,ob.radius);root.add(mesh);
      this.props.push({ob,mesh});
    }
    this.flashes=new T.InstancedMesh(forms.ring,new T.MeshBasicMaterial({transparent:true,opacity:.73,depthWrite:false}),96);
    this.flashes.frustumCulled=false;this.flashes.count=0;root.add(this.flashes);
    this.projectiles=new T.InstancedMesh(forms.gem,new T.MeshStandardMaterial({roughness:.35,metalness:.2}),96);
    this.projectiles.frustumCulled=false;this.projectiles.count=0;root.add(this.projectiles);
    this.stamp=new T.Object3D();this.col=new T.Color();this.seen=new Set();
  }
  frame(race,dt,time,settings) {
    for(const {ob,mesh} of this.props){
      const pick=['coin','token','box'].includes(ob.kind);
      mesh.visible=ob.active!==false;
      if(!mesh.visible)continue;
      mesh.position.set(ob.x,ob.y+(pick?.97+.14*Math.sin(time*2.7+ob.id):0),ob.z);
      mesh.rotation.set(0,ob.heading||0,0);
      if(pick) {
        mesh.rotation.y=time*(ob.kind==='box'?.92:2.35)+ob.id*.4;
        if(ob.kind==='box')mesh.rotation.z=.15;
      }
      if(ob.kind==='spinner')mesh.rotation.y+=time*2;
      if(ob.kind==='rock')mesh.rotation.x=time*.8;
    }
    const stamp=this.stamp,seen=new Set();
    let i=0;
    for(const fx of race.effects||[]){
      if(i>=96)break;seen.add(fx.id);
      const c=colors[fx.kind] || (fx.kind==='impact'?'#ff9377':'#76f7e5');
      if(!this.seen.has(fx.id)&&settings.particles!=='off'){
        for(let j=0;j<12;j++){
          const a=j*TAU/12,s=2.6+Math.random()*4.4;
          this.particles.spawn(fx.x,fx.y+.65,fx.z,c,Math.sin(a)*s,1+Math.random()*2,Math.cos(a)*s,.22,.53);
        }
      }
      const r=(fx.radius||1.5)*(.4+Math.max(0,.55-fx.life)*1.9);
      stamp.position.set(fx.x,fx.y+.20,fx.z);stamp.rotation.set(Math.PI/2,0,0);stamp.scale.set(r*2,r*2,.55);stamp.updateMatrix();
      this.flashes.setMatrixAt(i,stamp.matrix);this.flashes.setColorAt(i++,this.col.set(c));
    }
    this.seen=seen;this.flashes.count=i;this.flashes.instanceMatrix.needsUpdate=true;if(i)this.flashes.instanceColor.needsUpdate=true;
    i=0;
    for(const shot of race.deployables||[]){
      if(i>=96)break;
      const flat=shot.kind==='trail'||shot.kind==='disc',s=shot.kind==='rocket'?.94:1.38;
      stamp.position.set(shot.x,shot.y+.25,shot.z);stamp.rotation.set(0,time*3,flat?0:.12);stamp.scale.set(s,flat?.24:s,s);stamp.updateMatrix();
      this.projectiles.setMatrixAt(i,stamp.matrix);this.projectiles.setColorAt(i++,this.col.set(colors[shot.kind]||'#9adeff'));
    }
    this.projectiles.count=i;this.projectiles.instanceMatrix.needsUpdate=true;if(i)this.projectiles.instanceColor.needsUpdate=true;
    this.particles.frame(race,time,dt,settings.particles);
  }
}
