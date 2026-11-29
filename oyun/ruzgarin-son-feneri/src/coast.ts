import * as T from 'three'
import { generator, Scenery, wood } from './scenery.ts'

const sunDirection = new T.Vector3(0.11, 0.108, 0.988).normalize()

export function coast(scene: T.Scene, land: Scenery) {
  scene.fog = new T.FogExp2('#a5b8b7', 0.009)
  const sky = new T.Mesh(new T.SphereGeometry(210, 28, 12), new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    depthTest: false,
    uniforms: { sun: { value: sunDirection }, time: { value: 0 }, glow: { value: 0 } },
    vertexShader: `
      varying vec3 viewDir;
      void main(){ viewDir = position; gl_Position = (projectionMatrix * modelViewMatrix * vec4(position,1.0)).xyww; }
    `,
    fragmentShader: `
      uniform vec3 sun;
      uniform float time;
      uniform float glow;
      varying vec3 viewDir;
      float hash(vec2 p){ return fract(sin(dot(p,vec2(127.17,311.71)))*43758.5453); }
      float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
      void main(){
        vec3 d=normalize(viewDir);
        float h=max(d.y,0.0), a=dot(d,sun);
        vec3 horizon=vec3(0.56,0.66,0.65);
        vec3 zenith=mix(vec3(0.062,0.166,0.212),vec3(0.068,0.157,0.215),glow*0.45);
        vec3 c=mix(horizon,zenith,smoothstep(0.,0.68,pow(h,0.55)));
        c=mix(c,vec3(.90,.47,.255),pow(max(a,0.),13.)*(1.-smoothstep(.05,.46,h))*.84);
        c+=vec3(1.,.62,.30)*(smoothstep(.99965,.99978,a)*1.32+pow(max(a,0.),110.)*.35);
        float az=atan(d.x,d.z), alt=d.y;
        vec2 p=vec2(az*7.+time*.009,alt*34.+sin(az*5.)*.24);
        float warp=noise(p*.67+vec2(4.4,8.2));
        float cloud=smoothstep(.54,.91,noise(p+vec2(0.,warp*1.4))+noise(p*2.08)*.20);
        float cloudMask=smoothstep(.025,.10,h)*(1.-smoothstep(.26,.61,h));
        vec3 cloudColor=mix(vec3(.32,.43,.44),vec3(.87,.56,.42),pow(max(a,0.),9.)*.74);
        c=mix(c,cloudColor,cloud*cloudMask*.32);
        c=mix(c,horizon,smoothstep(-.16,.03,h)*(1.-smoothstep(-.1,.05,d.y))*.60);
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  }))
  sky.frustumCulled = false
  sky.renderOrder = -1000
  scene.add(sky)

  const ocean = new T.Mesh(new T.PlaneGeometry(400, 400), new T.ShaderMaterial({
    uniforms: { time: { value: 0 }, quality: { value: 0 }, sun: { value: sunDirection }, glow: { value: 0 } },
    vertexShader: `
      varying vec3 world;
      void main(){ world=(modelMatrix*vec4(position,1.0)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(world,1.0); }
    `,
    fragmentShader: `
      uniform float time;
      uniform float quality;
      uniform float glow;
      uniform vec3 sun;
      varying vec3 world;
      void main(){
        vec2 p=world.xz;
        vec3 eye=world-cameraPosition;
        float distanceToEye=length(eye);
        vec2 dir=normalize(eye.xz);
        float fade=1.-exp(-distanceToEye*0.0108);
        float n=sin(dot(p,vec2(1.1,1.8))-time*1.05)+.68*sin(dot(p,vec2(2.4,-.67))+time*.63);
        if(quality>.5) n+=.42*sin(dot(p,vec2(-3.6,4.5))-time*1.9)+.18*sin(dot(p,vec2(4.45,7.3))+time*1.8);
        vec3 water=mix(vec3(.012,.053,.081),vec3(.038,.119,.150),clamp(.53+n*.19,0.,1.));
        water+=vec3(.015,.025,.031)*smoothstep(.88,.99,abs(sin(p.y*.28+p.x*.25+n*.36+time*.42)));
        float reflectSun=pow(max(dot(dir,normalize(sun.xz)),0.),29.);
        float glint=sin(p.y*4.+p.x*1.4+n*.92-time*1.8)*.5+.5;
        float glint2=glint*glint, glint4=glint2*glint2;
        float sunWave=glint4*glint4*glint;
        water+=vec3(.35,.23,.12)*reflectSun*(sunWave*.54+.12)*(0.45+fade*.55);
        vec3 horizon=mix(vec3(.31,.43,.43),vec3(.60,.46,.33),reflectSun*.65);
        vec3 color=mix(water,horizon,fade*.88);
        color=mix(color,water*.66,glow*.13);
        gl_FragColor=vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  }))
  ocean.rotation.x = -Math.PI / 2
  ocean.position.y = -0.2
  ocean.position.z = 12
  scene.add(ocean)

  const key = new T.DirectionalLight('#ffcf9d', 2.28)
  key.position.copy(sunDirection).multiplyScalar(50).add(new T.Vector3(0, 23, 16))
  key.target.position.set(0, 2, 17)
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  key.shadow.camera.left = -25
  key.shadow.camera.right = 25
  key.shadow.camera.top = 24
  key.shadow.camera.bottom = -24
  key.shadow.camera.near = 0.5
  key.shadow.camera.far = 95
  key.shadow.normalBias = 0.05
  key.shadow.bias = -0.00007
  key.shadow.radius = 3
  const fill = new T.HemisphereLight('#c9d6cc', '#505b64', 2.25)
  scene.add(key, key.target, fill)

  const random = generator(61048)
  const distant = [
    [-58, 50, 22, 5.0, 14], [56, 84, 25, 5, 16], [28, 120, 40, 9, 24], [-60, 113, 28, 7, 18], [-81, 72, 22, 6, 20], [76, 28, 33, 7, 20],
  ]
  for (const [x, z, w, h, d] of distant) {
    land.rock('#465e60', x, -1.6, z, w, h, d, random())
    land.rock('#596f68', x + w * 0.22, -1.5, z - d * 0.27, w * 0.76, h * 0.8, d * 0.7, random() + 1.4)
    land.rock('#667a6d', x - w * 0.34, -0.22, z + d * 0.27, w * 0.45, h * 0.72, d * 0.61, random() + 1.5)
  }

  const foamMaterial = new T.MeshBasicMaterial({ color: '#a4c8b9', transparent: true, opacity: .26, depthWrite: false, side: T.DoubleSide })
  const foam = new T.Group()
  scene.add(foam)
  const shoreline = [[-18,-23,9,7], [-17,-9,9,10], [-10,5,12,11], [3,9,12,9], [-10,25,11,10], [7,28,9,8], [-8,49,8,10], [7,53,8,11], [1,67,8,10]]
  const data: number[] = []
  for (const [x, z, wx, wz] of shoreline) {
    let angle = random() * 4
    for (let i = 0; i < 12; i++) {
      const start = angle
      const end = start + .13 + random() * .27
      angle = end + random() * .46
      const a = [x+Math.cos(start)*wx,z+Math.sin(start)*wz]
      const b = [x+Math.cos(end)*wx,z+Math.sin(end)*wz]
      const shrink = .96 - random()*.025
      const c = [x+Math.cos(end)*wx*shrink,z+Math.sin(end)*wz*shrink]
      const d = [x+Math.cos(start)*wx*shrink,z+Math.sin(start)*wz*shrink]
      data.push(a[0],-.17,a[1], b[0],-.17,b[1], c[0],-.17,c[1], a[0],-.17,a[1], c[0],-.17,c[1], d[0],-.17,d[1])
    }
  }
  const foamGeometry = new T.BufferGeometry()
  foamGeometry.setAttribute('position', new T.Float32BufferAttribute(data, 3))
  foam.add(new T.Mesh(foamGeometry, foamMaterial))

  const shoreLights = new T.Group()
  scene.add(shoreLights)
  const lightPositions = [[-28, 0.1, -21], [-31, 0.1, -14], [-29.5, 0.2, -9], [-25,.3,1], [-26,.3,8], [-26, .2, 19], [-34,.25,32], [-39,.25,37], [-44,.65,47], [-47,.75,51], [-50,.9,59], [-54,1.1,63], [22,.3,61], [27,.4,69], [31,.6,75]]
  const rawLightGeometry = new T.BufferGeometry()
  const lampPositions: number[] = []
  const lampThresholds: number[] = []
  lightPositions.forEach(([x,y,z], i) => {
    land.rock('#526b64', x, -.54, z, .65 + random() * 1.02, .48, 1.45, random() * 2)
    land.cylinder(wood, '#6a655a', x, y+.45, z, .06, .1, .86, 7)
    lampPositions.push(x, y + .95, z)
    lampThresholds.push((i + 1) / (lightPositions.length + 1))
  })
  rawLightGeometry.setAttribute('position', new T.Float32BufferAttribute(lampPositions, 3))
  rawLightGeometry.setAttribute('threshold', new T.Float32BufferAttribute(lampThresholds, 1))
  const lampMaterial = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { progress: { value: 0 }, time: { value: 0 } },
    vertexShader: `
      uniform float progress;
      uniform float time;
      attribute float threshold;
      varying float opacity;
      void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*mv;
        opacity=smoothstep(threshold,threshold+.035,progress)*(.94+.06*sin(time*2.2+threshold*49.));
        gl_PointSize=clamp(480./max(1.,-mv.z),7.,23.);
      }
    `,
    fragmentShader: `
      varying float opacity;
      void main(){ float d=length(gl_PointCoord-vec2(.5))*2.; float shape=max(0.,1.-d);
        gl_FragColor=vec4(mix(vec3(.95,.39,.08),vec3(1.,.88,.48),pow(shape,4.)),opacity*(pow(shape,2.)*.85+(1.-smoothstep(.11,.26,d))*.55)); }
    `,
  })
  shoreLights.add(new T.Points(rawLightGeometry, lampMaterial))
  let lightTarget = 0

  return {
    setLit(lit: boolean, progress = 1) { lightTarget = lit ? progress : 0 },
    update(time: number, high: boolean, playerPosition?: T.Vector3) {
      sky.material.uniforms.time.value = time
      sky.material.uniforms.glow.value = lightTarget
      if (playerPosition) sky.position.copy(playerPosition)
      ocean.material.uniforms.time.value = time
      ocean.material.uniforms.quality.value = high ? 1 : 0
      ocean.material.uniforms.glow.value = lightTarget
      foamMaterial.opacity = 0.24 + 0.11 * Math.sin(time * 1.12)
      lampMaterial.uniforms.time.value = time
      lampMaterial.uniforms.progress.value = lightTarget
    },
    dispose() {
      scene.remove(sky, ocean, foam, shoreLights, key, key.target, fill)
      sky.geometry.dispose(); sky.material.dispose()
      ocean.geometry.dispose(); ocean.material.dispose()
      foamGeometry.dispose(); foamMaterial.dispose()
      rawLightGeometry.dispose(); lampMaterial.dispose()
      key.shadow.dispose()
    },
  }
}
