import * as T from 'three';
import { DAY } from './data';
import { regionAt } from './terrain';
import { randomKey, type Run } from './state';
import type { Audio } from './audio';

const dips=[0,.13,.34,.61,.73,.64,.28,.42];
const rain=[0,0,.54,.95,0,.79,.08,.62];
const winds=[.13,.28,.32,.55,.14,.73,1,.32];
const skyDay=new T.Color(0xb0c2be),skySunset=new T.Color(0xd0986e),skyNight=new T.Color(0x192a38);
const color=new T.Color();
const skyShader=new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,fog:false,
  uniforms:{ hue:{value:new T.Color()}, zenith:{value:new T.Color()}, sun:{value:new T.Vector3()}, cloud:{value:0}, shift:{value:0}, light:{value:0} },
  vertexShader:`
    varying vec3 ray;
    void main() { ray = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,
  fragmentShader:`
    varying vec3 ray;
    uniform vec3 hue;
    uniform vec3 zenith;
    uniform vec3 sun;
    uniform float cloud;
    uniform float shift;
    uniform float light;
    float rand(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float noise(vec2 p) {
      vec2 g = floor(p), t = fract(p);
      t = t * t * (3.0 - 2.0 * t);
      return mix(mix(rand(g), rand(g + vec2(1,0)), t.x),
                 mix(rand(g + vec2(0,1)), rand(g + vec2(1,1)), t.x), t.y);
    }
    void main() {
      vec3 d = normalize(ray);
      float up = smoothstep(-0.035, 0.68, d.y);
      vec3 c = mix(hue, zenith, up);
      vec2 p = d.xz / max(.09, d.y + .14) * 3.9 + vec2(shift, shift * .24);
      float bands = noise(p) * .63 + noise(p * 2.11) * .26 + noise(p * 4.07) * .11;
      float shape = smoothstep(.65 - cloud * .37, .86 - cloud * .22, bands) * smoothstep(.035, .23, d.y);
      c = mix(c, hue * (1.04 - cloud * .33) + .015, shape * (.27 + cloud * .62));
      float solar = max(0.0, dot(d, sun));
      c += vec3(.46, .23, .096) * pow(solar, 12.0) * light * .62;
      c += vec3(1.2, .81, .49) * smoothstep(.9980, .9991, solar) * light;
      gl_FragColor = vec4(c, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `,
});
export const dayPhase=(run:Run)=>(run.elapsed/DAY)%1;
export const darkness=(run:Run)=>Math.max(0,-Math.sin((dayPhase(run)-.24)*Math.PI*2));
export const clockLabel=(run:Run)=>{
  const minutes=Math.floor(dayPhase(run)*1440);
  return String(Math.floor(minutes/60)).padStart(2,'0')+':'+String(minutes%60).padStart(2,'0');
};
export const ambientTemp=(run:Run)=>regionAt(run.player.x,run.player.z)[5]-darkness(run)*5.1-(run.weather===7?9:rain[run.weather]*4);
export class Climate {
  private sky=new T.Color();
  private dome=new T.Mesh(new T.SphereGeometry(117,24,16),skyShader);
  private ambient=new T.HemisphereLight(0xe6e5cb,0x727054,1.96);
  readonly sun=new T.DirectionalLight(0xffedd1,2.3);
  private moon=new T.Mesh(new T.SphereGeometry(2.3,12,10),new T.MeshBasicMaterial({color:0xe5edda,fog:false}));
  private stars:T.Points;
  private precipitation:T.Points;
  private positions:T.BufferAttribute;
  private tint=new T.PointsMaterial({size:.067,color:0xcbdada,transparent:true,opacity:.45,depthWrite:false});
  cloud=0;
  moisture=0;
  wind=.13;
  lightning=0;
  nextThunder=0;
  constructor(readonly scene:T.Scene,readonly audio:Audio) {
    scene.background=this.sky;
    scene.fog=new T.FogExp2(this.sky,.019);
    this.sun.castShadow=true;
    const s=this.sun.shadow; s.mapSize.set(1024,1024);s.normalBias=.027;s.bias=-.00022;
    Object.assign(s.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:110});
    this.dome.frustumCulled=false;this.dome.renderOrder=-100;
    scene.add(this.dome,this.ambient,this.sun,this.sun.target,this.moon);
    const dots=new Float32Array(330*3);
    for(let i=0;i<330;i++){
      const q=(i/330)*Math.PI*2*47, elev=.13+randomKey(8,i,2)*1.44;
      dots.set([100*Math.cos(q)*Math.cos(elev),100*Math.sin(elev),100*Math.sin(q)*Math.cos(elev)],i*3);
    }
    const geom=new T.BufferGeometry();geom.setAttribute('position',new T.BufferAttribute(dots,3));
    this.stars=new T.Points(geom,new T.PointsMaterial({color:0xdce9dd,fog:false,size:.22,transparent:true,depthWrite:false}));
    this.stars.frustumCulled=false;
    scene.add(this.stars);
    const falling=new Float32Array(520*3);
    this.positions=new T.BufferAttribute(falling,3);this.positions.setUsage(T.DynamicDrawUsage);
    const p=new T.BufferGeometry();p.setAttribute('position',this.positions);
    this.precipitation=new T.Points(p,this.tint);this.precipitation.frustumCulled=false;scene.add(this.precipitation);
  }
  choose(run:Run){
    const r=randomKey(run.key,Math.floor(run.elapsed/27),2,19),cold=regionAt(run.player.x,run.player.z)[0]==='mountain';
    run.weather=cold&&r>.59?7:Math.floor(r*7);
    run.weatherUntil=run.elapsed+55+randomKey(run.key,Math.floor(run.elapsed),4,89)*99;
  }
  update(run:Run,dt:number,t:number,x:number,z:number,quality:number,indoor:boolean,advance:boolean){
    if(advance&&run.elapsed>=run.weatherUntil)this.choose(run);
    const phase=dayPhase(run),angle=(phase-.24)*Math.PI*2,sine=Math.sin(angle);
    const day=T.MathUtils.smoothstep(sine,-.18,.36);
    this.cloud=T.MathUtils.damp(this.cloud,dips[run.weather],.67,dt);
    this.moisture=T.MathUtils.damp(this.moisture,rain[run.weather],.65,dt);
    this.wind=T.MathUtils.damp(this.wind,winds[run.weather],.55,dt);
    this.lightning=T.MathUtils.damp(this.lightning,0,8,dt);
    if(advance&&run.weather===5&&t>this.nextThunder){
      this.nextThunder=t+11+Math.random()*12;this.lightning=1.36;this.audio.cue('thunder',x+8,z-11);
    }
    this.sky.copy(skyNight).lerp(skyDay,day).lerp(skySunset,Math.max(0,1-Math.abs(sine)*3.1)*.66).lerp(color.setHex(0x858e87),this.cloud*.72);
    this.sky.lerp(color.setHex(0xabbebb),Math.min(.56,this.lightning*.34));
    const haze=this.scene.fog as T.FogExp2;
    haze.color.copy(this.sky);haze.density=.0105+(1-day)*.010+this.cloud*.019;
    this.sun.intensity=(.03+day*2.21)*(1-this.cloud*.84)+this.lightning*1.6;
    this.sun.color.copy(color.setHex(0xffecd1)).lerp(color.setHex(0xffbb84),Math.max(0,1-Math.abs(sine)*2.8)*.51);
    this.sun.target.position.set(x,0,z);
    this.sun.position.set(x+Math.cos(angle)*42,Math.max(3,sine*47+8),z+23);
    this.ambient.intensity=.31+day*1.39+this.cloud*.36+this.lightning*.33;
    this.ambient.color.setHex(day>.34?0xdce7d0:0x8aa8ce);
    this.dome.position.set(x,2,z);
    skyShader.uniforms.hue.value.copy(this.sky);
    skyShader.uniforms.zenith.value.copy(color.setHex(0x465f77)).lerp(color.setHex(0x081524),1-day).lerp(this.sky,this.cloud*.65);
    skyShader.uniforms.cloud.value=this.cloud;
    skyShader.uniforms.shift.value=t*.008*(.8+this.wind);
    skyShader.uniforms.light.value=day*(1-this.cloud*.83);
    skyShader.uniforms.sun.value.set(Math.cos(angle)*42,Math.max(3,sine*47+8),23).normalize();
    this.moon.position.set(x-Math.cos(angle)*57,Math.max(9,-sine*58+7),z-48);
    this.moon.visible=day<.27;
    this.stars.position.set(x,0,z);this.stars.visible=day<.47;
    (this.stars.material as T.PointsMaterial).opacity=(1-day)*(.8-this.cloud*.72);
    this.precipitation.visible=this.moisture>.10&&(!indoor||quality>1);
    if(!this.precipitation.visible)return;
    const snow=run.weather===7;
    this.tint.size=snow?.103:.047;this.tint.opacity=this.moisture*.61*(indoor?.46:1);
    const count=quality>1?520:quality?290:170;
    this.precipitation.geometry.setDrawRange(0,count);
    for(let i=0;i<count;i++){
      const r=randomKey(18,i,2),rx=randomKey(7,i,4)*42-21,rz=randomKey(94,i,7)*42-21;
      const dy=(((r*20-t*(snow?2.6:14.1))%20)+20)%20;
      this.positions.setXYZ(i,x+rx+dy*this.wind*.29,dy-1,z+rz+dy*this.wind*.16);
    }
    this.positions.needsUpdate=true;
  }
}
