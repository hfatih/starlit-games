import * as T from 'three'
import { Architecture, aqua, brass, bronze, canvasArt, mint, seeded } from './architecture.ts'
import type { Lane } from './data.ts'

const anchor = new T.Vector3(9.1,6.16,-.9)
const laneTargets:Record<Lane,T.Vector3> = {A:new T.Vector3(5.0,.12,4.1),B:new T.Vector3(5.08,.12,12.25)}
const laneColors:Record<Lane,T.Color> = {A:new T.Color('#b2e9a5'),B:new T.Color('#91dcef')}
const up = new T.Vector3(0,1,0)
const forward = new T.Vector3(0,0,1)

export function createAtmosphere(group:T.Group, art:Architecture) {
  const backdrop = new T.Mesh(new T.PlaneGeometry(180,180),new T.ShaderMaterial({
    vertexShader:`varying vec3 pos; void main(){pos=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,
    fragmentShader:`
      varying vec3 pos;
      void main(){
        vec2 p=pos.xz-vec2(10.,8.);
        vec2 stretch=p*vec2(0.77,1.0);
        float d=length(stretch);
        vec3 c=vec3(.004,.008,.021);
        c+=vec3(.007,.025,.043)*exp(-pow(d/23.,1.8));
        c+=vec3(.039,.01,.045)*exp(-length((p-vec2(16.,7.))/vec2(11.,18.)))*.56;
        c+=vec3(.008,.053,.054)*exp(-length((p-vec2(-13.,1.))/vec2(11.,12.)))*.34;
        float dark=exp(-pow(abs(p.x)/10.4,5.)-pow(abs(p.y)/8.9,5.));
        c*=1.-dark*.72;
        float rings=pow(max(0.,sin(d*2.4)*.5+.5),6.)*exp(-d/17.)*smoothstep(12.,24.,d);
        c+=vec3(.011,.021,.027)*rings*.35;
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  }))
  backdrop.position.set(10,-2.43,8)
  backdrop.rotation.x=-Math.PI*.5
  group.add(backdrop)

  const mirrorBracket = new T.Group()
  const mirror = new T.Group()
  mirror.position.copy(anchor)
  mirrorBracket.position.copy(anchor)
  group.add(mirrorBracket,mirror)
  const mirrorMaterial = new T.MeshStandardMaterial({color:brass,roughness:.31,metalness:.62})
  const outer = new T.Mesh(new T.TorusGeometry(1.02,.105,8,48),mirrorMaterial)
  const trim = new T.Mesh(new T.TorusGeometry(.874,.047,6,40),mirrorMaterial)
  trim.position.z=.067
  mirror.add(outer,trim)
  const optic = new T.Mesh(new T.CircleGeometry(.88,48),new T.ShaderMaterial({
    side:T.DoubleSide,
    uniforms:{time:{value:0},tint:{value:new T.Color('#a0e7bb')}},
    vertexShader:`varying vec2 tex;void main(){tex=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`
      uniform vec3 tint;uniform float time;varying vec2 tex;
      void main(){
        vec2 p=(tex-.5)*2.;float r=length(p),theta=atan(p.y,p.x);
        float rim=smoothstep(.72,.98,r);
        float sheen=pow(max(0.,sin(p.x*6.+p.y*6.-time*.35)*.50+.5),6.)*.28;
        float stars=pow(max(0.,cos(theta*10.+r*4.)*.50+.5),3.)*rim*.21;
        vec3 base=mix(vec3(.077,.128,.159),tint*.72,.38+sheen+rim*.20);
        base+=tint*(sheen+stars+pow(max(0.,1.-r),5.)*.67);
        gl_FragColor=vec4(base,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  }))
  optic.position.z=.042
  mirror.add(optic)
  const mirrorArt = new Architecture()
  for(let i=0;i<10;i++) {
    const theta=i*Math.PI/5
    mirrorArt.add('round','metal','#e4bd7e',Math.cos(theta)*1.04,Math.sin(theta)*1.04,.095,.101,.12,.101,Math.PI*.5)
  }
  mirrorArt.add('round','metal',brass,0,0,-.055,1.94,.12,1.94,Math.PI*.5)
  mirrorArt.finish(mirror,false)
  const bracket = new T.Mesh(new T.TorusGeometry(1.22,.068,6,40,Math.PI),mirrorMaterial)
  bracket.rotation.z=Math.PI
  bracket.rotation.y=-.24
  mirrorBracket.add(bracket)
  art.add('round','metal',brass,anchor.x,5.07,anchor.z,.48,.78,.48)
  art.add('round','metal',bronze,anchor.x,4.69,anchor.z,.73,.20,.73)
  art.add('round','light',mint,anchor.x,4.8,anchor.z,.52,.038,.52)
  art.strut('metal',brass,new T.Vector3(7.2,4.5,-1.64),new T.Vector3(anchor.x,4.9,anchor.z),.11)
  art.strut('metal',brass,new T.Vector3(11,4.5,-1.64),new T.Vector3(anchor.x,4.9,anchor.z),.11)

  const haloTexture=canvasArt(64,64,ctx=>{
    const gradient=ctx.createRadialGradient(32,32,0,32,32,31)
    gradient.addColorStop(0,'rgba(255,255,255,.89)')
    gradient.addColorStop(.31,'rgba(255,255,255,.28)')
    gradient.addColorStop(.64,'rgba(255,255,255,.10)')
    gradient.addColorStop(1,'rgba(255,255,255,0)')
    ctx.fillStyle=gradient
    ctx.fillRect(0,0,64,64)
  })
  const halo= new T.Sprite(new T.SpriteMaterial({map:haloTexture,color:mint,transparent:true,opacity:.23,blending:T.AdditiveBlending,depthWrite:false}))
  halo.scale.set(4.5,4.5,1)
  halo.position.copy(anchor)
  halo.renderOrder=3
  group.add(halo)

  const beam = new T.Mesh(new T.CylinderGeometry(.47,2.82,1,28,1,true),new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide,
    blending:T.AdditiveBlending,
    uniforms:{time:{value:0},tint:{value:laneColors.A.clone()},strength:{value:.083}},
    vertexShader:`varying vec2 tex;void main(){tex=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`
      uniform float time;uniform vec3 tint;uniform float strength;varying vec2 tex;
      void main(){
        float n=sin(tex.x*132.+tex.y*8.-time*.5)*.19+cos(tex.x*43.-tex.y*11.+time*.35)*.16;
        float taper=smoothstep(.0,.24,tex.y)*(1.-smoothstep(.90,1.,tex.y));
        gl_FragColor=vec4(tint,(.59+n)*taper*strength);
      }
    `,
  }))
  beam.renderOrder=4
  group.add(beam)

  const random=seeded(772196)
  const rainGeometry=new T.BufferGeometry()
  const raindropCoords:number[]=[]
  const dropSeeds:number[]=[]
  const rainCount=455
  for(let i=0;i<rainCount;i++) {
    const x=-17+random()*53,y=random()*20,z=-15+random()*50,seed=random()
    raindropCoords.push(x,y,z,x-.064,y-.43,z+.037)
    dropSeeds.push(seed,seed)
  }
  rainGeometry.setAttribute('position',new T.Float32BufferAttribute(raindropCoords,3))
  rainGeometry.setAttribute('seed',new T.Float32BufferAttribute(dropSeeds,1))
  const rain = new T.LineSegments(rainGeometry,new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    uniforms:{time:{value:0},strength:{value:1}},
    vertexShader:`uniform float time;attribute float seed;varying float a;
      void main(){
        float y=mod(position.y-time*(7.+seed*4.),20.);a=sin(y*.157)*(.1+seed*.13);
        vec3 drift=vec3(position.x+y*.165,y-1.,position.z-y*.108);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(drift,1.);
      }
    `,
    fragmentShader:`uniform float strength;varying float a;void main(){gl_FragColor=vec4(.44,.66,.86,a*strength);}`,
  }))
  rain.frustumCulled=false
  rain.renderOrder=10
  group.add(rain)

  let lane:Lane='A'
  const picked=laneTargets.A.clone()
  const difference=new T.Vector3()
  const unit=new T.Vector3()
  let started=false
  return {
    changeLane(value:Lane) {lane=value},
    update(dt:number,time:number,high:boolean,reduced:boolean,won:boolean) {
      if(!started||reduced) picked.copy(laneTargets[lane]); else picked.lerp(laneTargets[lane],1-Math.exp(-dt*6.1))
      started=true
      difference.subVectors(picked,anchor)
      unit.copy(difference).normalize()
      mirror.quaternion.setFromUnitVectors(forward,unit)
      beam.position.copy(anchor).addScaledVector(difference,.50)
      beam.quaternion.setFromUnitVectors(up,unit.negate())
      beam.scale.set(1,difference.length(),1)
      beam.material.uniforms.time.value=reduced?0:time
      beam.material.uniforms.tint.value.lerp(laneColors[lane],reduced?1:Math.min(1,dt*8))
      beam.material.uniforms.strength.value=won?.055:.083
      optic.material.uniforms.time.value=reduced?0:time
      optic.material.uniforms.tint.value.copy(beam.material.uniforms.tint.value)
      halo.material.color.copy(beam.material.uniforms.tint.value)
      rain.geometry.setDrawRange(0,high?rainCount*2:180)
      rain.material.uniforms.time.value=time
      rain.material.uniforms.strength.value=reduced?.25:high?.82:.58
    },
    dispose() {mirrorArt.dispose();haloTexture.dispose();mirrorMaterial.dispose()},
  }
}

export function makeWinChannels(points:ReadonlyArray<readonly [number,number,number]>) {
  const vertices:number[]=[]
  const thresholds:number[]=[]
  for(const [x,z,at] of points) {
    for(const side of [-1,1]) {
      const dx=side*.64,dz=side*.64
      vertices.push(x+dx,.019,z-.60,x+dx,.019,z+.60,x-.53,.019,z+dz,x+.53,.019,z+dz)
      thresholds.push(at,at,at,at)
    }
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geometry.setAttribute('threshold',new T.Float32BufferAttribute(thresholds,1))
  return new T.LineSegments(geometry,new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    uniforms:{progress:{value:0},color:{value:new T.Color(aqua)}},
    vertexShader:`attribute float threshold;uniform float progress;varying float alpha;
      void main(){alpha=smoothstep(threshold,threshold+.09,progress);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`uniform vec3 color;varying float alpha;void main(){gl_FragColor=vec4(color,alpha*.87);}`,
  }))
}
