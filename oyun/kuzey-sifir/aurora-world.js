import * as THREE from './vendor/three.module.js';

const spawn = { x: 0, z: 40 };
const extraction = { x: 0, z: -385 };
const sites = [
  { x: -105, z: -104, name: 'Kırık İstasyon' },
  { x: 101, z: -170, name: 'Prizma Yarığı' },
  { x: -164, z: -250, name: 'Sessiz Röle' },
  { x: 150, z: -330, name: 'Son Sığınak' },
];

const paths = [
  [spawn, { x: -11, z: -4 }, { x: -44, z: -63 }, sites[0], { x: -139, z: -182 }, sites[2], { x: -126, z: -313 }, extraction],
  [spawn, { x: 31, z: -29 }, { x: 67, z: -91 }, sites[1], { x: 121, z: -246 }, sites[3], { x: 73, z: -362 }, extraction],
  [sites[0], { x: -36, z: -116 }, { x: 39, z: -132 }, sites[1]],
  [sites[2], { x: -77, z: -258 }, { x: 15, z: -278 }, { x: 79, z: -303 }, sites[3]],
];
const landmarks = [spawn, extraction, ...sites];
const ridges = [
  [-286, -304, 88, 43, 208, -.32],
  [-237, -141, 61, 29, 153, -.38],
  [260, -238, 99, 42, 210, .31],
  [206, -62, 62, 24, 106, .32],
  [-342, 10, 120, 40, 172, -.28],
  [318, 14, 103, 53, 140, .21],
  [-48, -195, 31, 19, 87, -.55],
  [43, -235, 27, 17, 58, .47],
  [-86, -464, 115, 54, 112, -.97],
  [116, -484, 131, 45, 150, .9],
  [298, -483, 106, 56, 139, -.58],
  [-337, -508, 141, 45, 149, .64],
  [-176, 59, 53, 29, 113, -.54],
  [135, 93, 47, 26, 99, .5],
  [9, 218, 107, 37, 164, 1.32],
].map(([x, z, h, breadth, length, angle]) => ({
  x, z, h, breadth, length, cos: Math.cos(angle), sin: Math.sin(angle),
}));

const clamp = (value, lo, hi) => Math.max(lo, Math.min(hi, value));
const smooth = (lo, hi, value) => {
  const n = clamp((value - lo) / (hi - lo), 0, 1);
  return n * n * (3 - 2 * n);
};

const segments = paths.flatMap(path => path.slice(1).map((point, index) => {
  const origin = path[index];
  const dx = point.x - origin.x;
  const dz = point.z - origin.z;
  return { ...origin, dx, dz, scale: 1 / (dx * dx + dz * dz) };
}));

function trackDistance(x, z) {
  let best = Infinity;
  for (const { x: ox, z: oz, dx, dz, scale } of segments) {
    const p = clamp(((x - ox) * dx + (z - oz) * dz) * scale, 0, 1);
    const sx = x - ox - dx * p;
    const sz = z - oz - dz * p;
    best = Math.min(best, sx * sx + sz * sz);
  }
  return Math.sqrt(best);
}

function plain(x, z) {
  return -2.2 + Math.sin(x * .026 + z * .014) * 3.1
    + Math.cos(x * .015 - z * .027) * 2.2
    + Math.sin(z * .038 + Math.cos(x * .058)) * 1.2;
}

function heightAt(x, z) {
  const base = plain(x, z);
  let relief = 0;
  for (const ridge of ridges) {
    const dx = x - ridge.x;
    const dz = z - ridge.z;
    const along = (dx * ridge.cos - dz * ridge.sin) / ridge.breadth;
    const across = (dx * ridge.sin + dz * ridge.cos) / ridge.length;
    if (Math.abs(along) > 1.36 || Math.abs(across) > 1.5) continue;
    const crest = .91 + .16 * Math.sin(across * 10 + x * .08)
      + .08 * Math.cos(across * 22 - z * .09);
    const face = Math.max(0, 1 - Math.abs(along + Math.sin(across * 6) * .12)) ** 1.34;
    relief += ridge.h * face * Math.max(0, 1 - across * across) ** 1.75 * crest;
  }
  const drift = Math.sin(x * .14 + z * .09) * .52
    + Math.cos(x * .055 - z * .108) * .76
    + Math.sin(z * .196 + x * .12) * .27;
  let height = base + (relief + drift) * (.14 + .86 * smooth(7, 32, trackDistance(x, z)));
  for (const point of landmarks) {
    const distance = Math.hypot(x - point.x, z - point.z);
    if (distance < 36) {
      const flatten = smooth(point === extraction ? 25 : 17, 36, distance);
      height = THREE.MathUtils.lerp(plain(point.x, point.z), height, flatten);
    }
  }
  return height;
}

function randomFrom(seed) {
  return function random() {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

const skyFragment = /* glsl */`
  varying vec3 vWorld;
  uniform float uTime;
  uniform float uStorm;
  uniform float uAurora;

  float hash(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * .1031);
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }

  float noise(vec2 p) {
    vec2 f = fract(p);
    vec2 i = floor(p);
    f = f * f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
      mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
  }

  vec3 aurora(float angle, float height, float offset) {
    float x = angle - offset;
    float drift = uTime * .075;
    float floorHeight = .185 + .046 * sin(x * 4.4 + drift)
      + .026 * sin(x * 9.7 - drift * 1.1) + .028 * cos(x * 2. - 1.6)
      + .007 * sin(x * 23. + drift);
    float y = height - floorHeight;
    float folds = noise(vec2(x * 57. + 1.1 * sin(x * 9. + drift), drift * .5))
      * .54 + noise(vec2(x * 119., drift * .38)) * .26 + .2;
    float spread = .042 + .098 * folds;
    float wing = smoothstep(-.017, .006, y) * exp(-max(0., y) / spread * 2.4);
    float hem = exp(-abs(y) * 96.) * .22;
    float streak = .25 + .75 * folds;
    float sideFade = exp(-pow(abs(x) / .92, 4.));
    vec3 lower = vec3(.032, .77, .57);
    vec3 upper = vec3(.41, .063, .76);
    vec3 tint = mix(lower, upper, smoothstep(.015, .12, y));
    return (tint * wing * streak * .63 + lower * hem) * sideFade;
  }

  void main() {
    vec3 d = normalize(vWorld - cameraPosition);
    float h = d.y;
    float a = atan(d.x, -d.z);
    float horizon = exp(-max(0., h) * 8.5);
    vec3 color = mix(vec3(.004, .006, .022), vec3(.056, .115, .17), horizon);
    color += vec3(.024, .008, .052) * noise(vec2(a * 2.9, h * 3.5)) * (.4 + .6 * horizon);
    color += vec3(.036, .075, .093) * exp(-abs(h + .016) * 29.)
      * (.6 + .4 * sin(a * 2.1 + .3));

    vec2 stars = vec2(a * 330., h * 235.);
    vec2 g = floor(stars);
    float chance = hash(g);
    vec2 point = vec2(hash(g + 17.), hash(g - 5.)) * .7 + .15;
    float star = (1. - smoothstep(.018, .17, length(fract(stars) - point)))
      * step(.973, chance) * smoothstep(.014, .24, h);
    float flicker = .84 + .16 * sin(uTime * (.5 + chance) + chance * 190.);
    color += mix(vec3(.47, .64, .99), vec3(1., .84, .73), hash(g + 51.))
      * star * flicker * (.22 + 18. * pow(chance, 115.)) * (1. - uStorm * .65);
    vec2 dust = vec2(a * 110. + 73., h * 85.);
    float fineStar = (1. - smoothstep(.008, .10, length(fract(dust) - .5)))
      * step(.83, hash(floor(dust))) * smoothstep(.04, .34, h);
    color += vec3(.54, .56, .85) * fineStar * .35;

    vec3 planet = vec3(-3.13, 2.48, -8.);
    vec3 diskNormal = normalize(vec3(.22, .83, -.48));
    float radius = 1.39;
    float tCenter = dot(d, planet);
    float diskDist = length(d * tCenter - planet);
    float tDisk = dot(planet, diskNormal) / min(-.001, -abs(dot(d, diskNormal)));
    if (dot(d, diskNormal) > 0.) tDisk = -tDisk;
    float r = length(d * tDisk - planet);
    float tSurface = tCenter - sqrt(max(0., radius * radius - diskDist * diskDist));
    if (tDisk > 0. && r > 1.49 && r < 2.62 && (diskDist >= radius || tDisk < tSurface)) {
      float granules = noise(vec2(r * 86., 0.));
      float gaps = smoothstep(.18, .35, abs(sin(r * 11.3 + granules * .32)));
      float band = clamp(sin(r * 39.) * .17 + .59 + granules * .36, 0., 1.);
      float edge = smoothstep(1.49, 1.59, r) * (1. - smoothstep(2.4, 2.62, r));
      vec3 ringTint = mix(vec3(.14, .10, .24), vec3(.50, .38, .63), band);
      color = mix(color, ringTint, band * edge * gaps * .67);
    }
    if (tCenter > 0. && diskDist < radius) {
      vec3 n = normalize(d * tSurface - planet);
      vec3 key = normalize(vec3(-.82, .65, .49));
      float lit = pow(max(0., dot(n, key)), .72);
      float latitude = dot(n, normalize(vec3(.14, 1., .28)));
      float turbulence = noise(vec2(n.x * 5., latitude * 16.));
      float band = .48 + .26 * sin(latitude * 24. + turbulence * 1.8)
        + .13 * sin(latitude * 60. + turbulence * 2.2);
      float rim = pow(1. - max(0., dot(n, -d)), 2.1);
      vec3 planetColor = mix(vec3(.031, .036, .074), vec3(.27, .23, .41), band);
      color = planetColor * (.13 + lit * .87) + vec3(.21, .38, .58) * rim * (.13 + lit * .35);
    }
    if (tCenter > 0. && diskDist > radius) {
      color += vec3(.21, .27, .5) * exp(-(diskDist - radius) * 12.) * .075;
    }

    float moon = length(d - normalize(vec3(.64, .51, -1.0)));
    color += vec3(.37, .48, .63) * (1. - smoothstep(.015, .019, moon)) * .72;
    float tau = 6.28318530718;
    float forward = a - tau * floor((a + 3.14159) / tau);
    color += (aurora(forward, h, .26) + aurora(forward, h + .1, -.18) * .42)
      * (1. - uStorm * .55) * uAurora;
    float mist = noise(vec2(a * 4. - uTime * .021, h * 52.))
      * noise(vec2(a * 9. + uTime * .05, h * 81. + 7.));
    color = mix(color, vec3(.17, .23, .32), mist * exp(-abs(h - .035) * 10.) * uStorm * .65);
    gl_FragColor = vec4(color, 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

function makeSky(scene, radius) {
  const uniforms = {
    uTime: { value: 0 },
    uStorm: { value: 0 },
    uAurora: { value: 1 },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.BackSide,
    depthWrite: false,
    vertexShader: /* glsl */`
      varying vec3 vWorld;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.);
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,
    fragmentShader: skyFragment,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(radius, 28, 16), material);
  sky.frustumCulled = false;
  sky.renderOrder = -100;
  scene.add(sky);
  return { sky, uniforms };
}

function makeTerrain(scene, low) {
  const geometry = new THREE.PlaneGeometry(1080, 1040, low ? 136 : 208, low ? 134 : 204);
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, 0, -163);
  const positions = geometry.attributes.position;
  const colors = new Float32Array(positions.count * 3);
  const ice = new THREE.Color('#27475b');
  const snow = new THREE.Color('#9db7d2');
  const stone = new THREE.Color('#233249');
  const route = new THREE.Color('#45677a');
  const tint = new THREE.Color();
  for (let index = 0; index < positions.count; index++) {
    const x = positions.getX(index);
    const z = positions.getZ(index);
    const height = heightAt(x, z);
    positions.setY(index, height);
    const drift = .5 + .19 * Math.cos(x * .045 + z * .048)
      + .17 * Math.sin(x * .078 - z * .037)
      + .10 * Math.sin(x * .232 + z * .106);
    tint.copy(ice).lerp(snow, smooth(.24, .72, drift) * .87);
    const slope = Math.hypot(heightAt(x + 1.7, z) - height, heightAt(x, z + 1.7) - height);
    tint.lerp(stone, smooth(.52, 3.2, slope) * .69);
    const distance = trackDistance(x, z);
    tint.lerp(route, (1 - smooth(3, 13, distance)) * (.27 + .26 * drift));
    tint.toArray(colors, index * 3);
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  const material = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: .77,
    metalness: .09,
  });
  material.onBeforeCompile = shader => {
    shader.vertexShader = 'varying vec3 vIcePosition;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>',
      '#include <begin_vertex>\nvIcePosition = position;',
    );
    shader.fragmentShader = /* glsl */`
      varying vec3 vIcePosition;
      float iceHash(vec2 p) {
        vec3 v = fract(vec3(p.xyx) * .1031);
        v += dot(v, v.yzx + 33.33);
        return fract((v.x + v.y) * v.z);
      }
      float iceNoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3. - 2. * f);
        return mix(mix(iceHash(i), iceHash(i + vec2(1, 0)), f.x),
          mix(iceHash(i + vec2(0, 1)), iceHash(i + 1.), f.x), f.y);
      }
    ` + shader.fragmentShader.replace('#include <color_fragment>', /* glsl */`
      #include <color_fragment>
      vec2 p = vIcePosition.xz;
      float snow = iceNoise(p * .16);
      float powder = iceNoise(p * .72);
      float small = iceNoise(p * 3.6);
      float sinuous = sin(p.x * .17 + p.y * .12 + snow * 4.);
      float fracture = smoothstep(.017, .085, abs(sinuous)) * .87 + .13;
      float ripple = pow(.5 + .5 * sin(p.x * .036 - p.y * .062 + snow * 2.6), 5.);
      diffuseColor.rgb *= (.75 + snow * .28 + powder * .16 + small * .19) * (fracture * .21 + .79);
      diffuseColor.rgb += vec3(.009, .018, .025) * ripple * powder;
    `);
  };
  const terrain = new THREE.Mesh(geometry, material);
  terrain.name = 'Buzul Havzası';
  scene.add(terrain);
}

function makeSnow(scene, low) {
  const count = low ? 430 : 940;
  const random = randomFrom(451);
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < positions.length; i++) positions[i] = random();
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const uniforms = {
    uTime: { value: 0 },
    uStorm: { value: 0 },
    uFocus: { value: new THREE.Vector3() },
  };
  const material = new THREE.ShaderMaterial({
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    uniforms,
    vertexShader: /* glsl */`
      uniform float uTime;
      uniform float uStorm;
      uniform vec3 uFocus;
      varying float opacity;
      varying float streak;
      void main() {
        float fast = 1. + 4. * position.y;
        float wind = .15 + uStorm * .47;
        vec3 box = vec3(151., 49., 151.);
        vec3 flow = vec3(uTime * fast * wind, -uTime * fast * .12, uTime * fast * .1);
        vec3 p = mod(position * box + flow - uFocus, box) + uFocus - box * .5;
        vec4 mv = viewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(73. / max(1., -mv.z) * (.63 + position.z + uStorm * .54), 1.2, 10.);
        opacity = (.20 + position.x * .35) * smoothstep(1.4, 9., -mv.z)
          * (1. - smoothstep(39., 85., -mv.z)) * (.7 + uStorm * .6);
        streak = uStorm;
      }
    `,
    fragmentShader: /* glsl */`
      varying float opacity;
      varying float streak;
      void main() {
        vec2 p = gl_PointCoord - .5;
        p.y += p.x * .35;
        p.y *= 1. + streak * 2.9;
        float a = 1. - smoothstep(.06, .49, length(p));
        gl_FragColor = vec4(.64, .82, 1., opacity * a);
      }
    `,
  });
  const snow = new THREE.Points(geometry, material);
  snow.frustumCulled = false;
  snow.renderOrder = 12;
  scene.add(snow);
  return uniforms;
}

function makeStructures(scene) {
  const random = randomFrom(23019);
  const obstacles = [];
  const upright = new THREE.Vector3(0, 1, 0);
  const matrix = new THREE.Matrix4();
  const rotation = new THREE.Quaternion();
  const euler = new THREE.Euler();
  const position = new THREE.Vector3();
  const dimensions = new THREE.Vector3();
  const box = new THREE.BoxGeometry();
  const cylinder = new THREE.CylinderGeometry(.5, .5, 1, 12);
  const frustum = new THREE.CylinderGeometry(.35, .5, 1, 8);
  const shard = new THREE.CylinderGeometry(.13, .51, 1, 5);
  const rock = new THREE.IcosahedronGeometry(1, 0);
  const stone = new THREE.DodecahedronGeometry(1, 0);
  const loop = new THREE.TorusGeometry(1, .055, 5, 64, Math.PI * 1.53);
  const rail = new THREE.TorusGeometry(1, .025, 4, 48, Math.PI * .43);
  const ring = new THREE.TorusGeometry(1, .045, 5, 48);
  const metal = new THREE.MeshStandardMaterial({
    color: '#7693a9', roughness: .54, metalness: .51,
  });
  const dark = new THREE.MeshStandardMaterial({
    color: '#263246', roughness: .79, metalness: .42,
  });
  const mineral = new THREE.MeshStandardMaterial({
    color: '#9fb2c7', roughness: .89, metalness: .04, flatShading: true,
  });
  const ice = new THREE.MeshStandardMaterial({
    color: '#2f8da6', emissive: '#0d3443', emissiveIntensity: .47,
    roughness: .3, metalness: .38, flatShading: true,
  });
  const prism = new THREE.MeshStandardMaterial({
    color: '#7f66ca', emissive: '#47298d', emissiveIntensity: .59,
    roughness: .3, metalness: .37, flatShading: true,
  });
  const cyan = new THREE.MeshBasicMaterial({
    color: '#86fff1',
  });
  const amber = new THREE.MeshBasicMaterial({
    color: '#ffc581',
  });
  const lilac = new THREE.MeshBasicMaterial({
    color: '#d8b1ff',
  });
  const pools = new Map();

  function write(geometry, material, tint) {
    const key = geometry.id + '/' + material.id;
    if (!pools.has(key)) pools.set(key, { geometry, material, members: [] });
    matrix.compose(position, rotation, dimensions);
    pools.get(key).members.push({ matrix: matrix.clone(), tint });
  }

  function add(geometry, material, x, y, z, sx, sy, sz, yaw = 0, tilt = 0, bank = 0, tint) {
    position.set(x, y, z);
    dimensions.set(sx, sy, sz);
    rotation.setFromEuler(euler.set(tilt, yaw, bank));
    write(geometry, material, tint);
  }

  function at(geometry, material, x, z, lift, w, h, d, yaw = 0, tilt = 0, bank = 0, tint) {
    add(geometry, material, x, heightAt(x, z) + lift, z, w, h, d, yaw, tilt, bank, tint);
  }

  function beam(material, from, to, width, depth = width, geometry = box) {
    const direction = new THREE.Vector3().subVectors(to, from);
    position.copy(from).addScaledVector(direction, .5);
    dimensions.set(width, direction.length(), depth);
    rotation.setFromUnitVectors(upright, direction.normalize());
    write(geometry, material);
  }

  function block(x, z, r) {
    obstacles.push({ x, z, r });
  }

  function cluster(x, z, size, color, collides = true, count = 4) {
    for (let i = 0; i < count; i++) {
      const angle = random() * Math.PI * 2;
      const reach = i === 0 ? 0 : size * (.26 + random() * .28);
      const px = x + Math.cos(angle) * reach;
      const pz = z + Math.sin(angle) * reach;
      const tall = size * (i === 0 ? 1.58 : .53 + random() * .85);
      const wide = tall * (.22 + random() * .14);
      const lean = i === 0 ? .09 : random() * .36;
      at(shard, color, px, pz, tall * .43, wide, tall, wide, angle, lean, -.18);
      if (i < 2) {
        at(rock, color === prism ? lilac : cyan, px + .13, pz,
          tall * .64, wide * .065, tall * .20, wide * .065, angle, lean, -.18);
      }
    }
    if (collides) block(x, z, Math.max(1.2, size * .63));
  }

  function pad(x, z, radius, light, count) {
    const floor = heightAt(x, z);
    add(cylinder, dark, x, floor + .13, z, radius * 2, .42, radius * 2);
    add(cylinder, metal, x, floor + .34, z, radius * 1.83, .10, radius * 1.83);
    add(cylinder, dark, x, floor + .40, z, radius * 1.55, .09, radius * 1.55);
    add(loop, light, x, floor + .53, z, radius * .76, radius * .76, 2.7, 0, -Math.PI / 2, .12);
    add(loop, metal, x, floor + .51, z, radius * .57, radius * .57, 2, 0, -Math.PI / 2);
    for (let i = 0; i < count; i++) {
      const angle = i / count * Math.PI * 2;
      const c = Math.cos(angle);
      const s = Math.sin(angle);
      add(box, metal, x + c * radius * .86, floor + .5, z + s * radius * .86,
        1.7, .19, .50, -angle);
      if (i % 3 === 0) {
        add(box, light, x + c * radius * .91, floor + .54, z + s * radius * .91,
          .75, .20, .28, -angle);
      }
    }
    add(box, metal, x, floor + .5, z, radius * .52, .1, .62);
    for (const direction of [-1, 1]) {
      add(box, metal, x + direction * radius * .26, floor + .5, z, .56, .1, radius * .49);
    }
  }

  function pylon(x, z, size, light, yaw = 0) {
    const base = heightAt(x, z);
    add(box, dark, x, base + .35, z, size * .53, .68, size * .53, yaw);
    add(frustum, metal, x, base + size * .63, z, size * .34, size * 1.31, size * .34, yaw);
    add(box, dark, x, base + size * 1.24, z, size * .48, size * .22, size * .34, yaw);
    add(box, light, x, base + size * 1.26, z, size * .51, .1, size * .37, yaw);
    block(x, z, size * .28);
  }

  function outpost(x, z, w, d, h, light) {
    const floor = heightAt(x, z);
    add(box, dark, x, floor - .26, z, w + 2.1, 1.7, d + 1.9);
    add(box, metal, x, floor + h * .46, z, w, h, d);
    add(box, dark, x, floor + h * .97, z, w + .68, .66, d + .64);
    add(box, metal, x, floor + h + .58, z, w * .71, .61, d * .72);
    for (const side of [-1, 1]) {
      add(box, dark, x + side * w * .46, floor + h * .70, z + side * .11, .76, h * .75, d + .52);
      add(box, light, x + side * w * .26, floor + h * .72, z + d * .501, w * .36, .23, .17);
    }
    add(box, dark, x, floor + .99, z + d * .505, w * .25, 2.46, .31);
    add(box, light, x, floor + 2.26, z + d * .521, w * .23, .15, .14);
    add(box, dark, x, floor + 3.46, z - d * .505, w * .68, .6, .39);
    block(x, z, Math.max(w, d) * .66);
  }

  pad(spawn.x, spawn.z, 12.8, cyan, 24);
  pylon(-16.5, 39, 3.3, cyan);
  pylon(16.5, 39, 3.3, cyan);
  pylon(-15.5, 24, 2.5, amber);
  pylon(15.5, 24, 2.5, amber);
  outpost(-23, 50, 13.3, 7.8, 5.8, cyan);
  outpost(22, 52, 9.8, 8.2, 5.2, cyan);

  pad(extraction.x, extraction.z, 24.6, cyan, 48);
  for (const [dx, dz] of [[-22, -17], [22, -17], [-24, 15], [24, 15]]) {
    pylon(extraction.x + dx, extraction.z + dz, 5.7, cyan, .3);
  }
  for (const side of [-1, 1]) {
    const x = extraction.x + side * 23;
    const z = extraction.z - 28;
    const y = heightAt(x, z);
    outpost(x, z, 12, 8, 7.0, cyan);
    const tip = new THREE.Vector3(x + side * 3, y + 13.4, z);
    beam(metal, new THREE.Vector3(x, y + 6.7, z), tip, .58);
    add(frustum, amber, tip.x, tip.y, tip.z, .49, .69, .49);
    at(rail, cyan, extraction.x, extraction.z, .72, 15.3, 15.3, 1.3, 0, -Math.PI / 2, side * 1.5);
  }

  {
    const { x, z } = sites[0];
    const base = heightAt(x - 19, z - 7);
    outpost(x - 22, z - 14, 13.8, 9.4, 5.2, amber);
    for (let i = 0; i < 3; i++) {
      const rx = x - 19 - i * 2.7;
      const rz = z - 6 + i * 6.4;
      const baseY = heightAt(rx, rz);
      const left = new THREE.Vector3(rx - 4.5, baseY + 1.6, rz);
      const right = new THREE.Vector3(rx + 4.7, baseY + 1.6, rz);
      const crown = new THREE.Vector3(rx - .5, baseY + 8.8 - i * .95, rz - i * .7);
      beam(metal, left, crown, .73, .84);
      beam(dark, right, crown, .77, .95);
      add(box, dark, left.x, baseY + .65, left.z, 1.73, 1.27, 1.64);
      add(box, dark, right.x, baseY + .65, right.z, 1.73, 1.27, 1.64);
      add(box, amber, crown.x, crown.y, crown.z + .38, 1.1, .21, .18);
      block(left.x, left.z, 1.3);
      block(right.x, right.z, 1.3);
    }
    const anchor = new THREE.Vector3(x - 31, base + 2.2, z + 13);
    beam(dark, anchor, new THREE.Vector3(x - 8, base + 1.5, z + 21), .59);
    pylon(x + 12, z + 8, 2.9, amber);
  }

  {
    const { x, z } = sites[1];
    cluster(x + 21, z - 3, 10.4, prism, true, 8);
    cluster(x + 11, z - 18, 7.3, prism, true, 5);
    cluster(x - 12, z + 11, 4.5, prism, true, 5);
    cluster(x + 25, z + 19, 5.9, prism, true, 5);
    cluster(x - 18, z - 16, 5.8, ice, true, 5);
    pylon(x - 11, z + 8, 2.1, lilac, .38);
    const ledge = heightAt(x + 17, z - 1);
    beam(lilac, new THREE.Vector3(x + 15, ledge + .36, z - 7),
      new THREE.Vector3(x + 22, ledge + .59, z + 10), .19);
  }

  {
    const { x, z } = sites[2];
    const tx = x - 19;
    const tz = z - 15;
    const y = heightAt(tx, tz);
    add(box, dark, tx, y + 1.1, tz, 8, 2.2, 8);
    add(box, metal, tx, y + 1.27, tz, 6.4, 1.9, 6.4);
    const towerTop = new THREE.Vector3(tx + 1.9, y + 22.2, tz - .5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = new THREE.Vector3(tx + sx * 3.3, y + 1.2, tz + sz * 3.3);
        beam(metal, foot, towerTop, .58, .59);
        const diagonal = new THREE.Vector3(tx - sx * .42 + 1, y + 13.8, tz + sz * 1.3);
        beam(dark, new THREE.Vector3(tx + sx * 2.4, y + 7.5, tz + sz * 2.4),
          diagonal, .32, .38);
      }
    }
    add(box, dark, tx + 1.6, y + 19.5, tz - .4, 3.0, 2.7, 3.2);
    add(box, amber, tx + 1.6, y + 22.7, tz - .4, 1.0, .75, 1.0);
    add(loop, metal, tx + 3.1, y + 16.7, tz + .9, 4.6, 4.6, 4.6, -.45, .24, -.53);
    add(ring, amber, tx + 3.1, y + 16.7, tz + 1.18, 2.5, 2.5, 2.5, -.45, .24);
    beam(metal, new THREE.Vector3(tx + 3.1, y + 16.7, tz + .9),
      new THREE.Vector3(tx + 1.0, y + 18.5, tz + 4.1), .34);
    outpost(x - 21, z + 11, 11.7, 8.1, 4.4, amber);
    pylon(x + 12.1, z + 9.2, 2.5, amber);
    block(tx, tz, 5.1);
  }

  {
    const { x, z } = sites[3];
    outpost(x + 20, z - 10, 17.2, 13.3, 6.3, cyan);
    outpost(x + 13.8, z - 22.3, 14.1, 8.1, 7.7, cyan);
    for (const side of [-1, 1]) {
      const bx = x + 17 + side * 9;
      const bz = z - 8.4;
      const floor = heightAt(bx, bz);
      beam(dark, new THREE.Vector3(bx, floor + 1.4, bz + 5.4),
        new THREE.Vector3(bx + side * 2.9, floor + 10.1, bz - 4.1), .89);
      add(box, cyan, bx + side * 2.9, floor + 10.1, bz - 4.1, .57, .73, .60);
    }
    pylon(x - 13.9, z - 11.7, 3.7, cyan);
    pylon(x + 3, z + 14.0, 3.1, cyan);
  }

  const count = 488;
  for (let i = 0; i < count; i++) {
    const x = random() * 865 - 432.5;
    const z = random() * 805 - 617;
    const distance = trackDistance(x, z);
    const protectedArea = landmarks.some(point => Math.hypot(x - point.x, z - point.z) < (point === extraction ? 31 : 19));
    const height = heightAt(x, z);
    if (protectedArea || distance < 7 || height > 105) continue;
    const size = i % 5 === 0 ? 3.7 + random() * 5.9 : .59 + random() * 2.8;
    const yaw = random() * Math.PI;
    if (i % 7 === 0 && distance > 15) {
      cluster(x, z, size * 1.07, i % 3 === 0 ? prism : ice, Math.abs(x) < 320 && z > -510, i % 11 === 0 ? 5 : 3);
    } else {
      const tint = new THREE.Color().setHSL(.55 + random() * .12, .09 + random() * .2, .28 + random() * .42);
      at(i % 4 === 0 ? stone : rock, mineral, x, z, size * .12, size, size * (.40 + random() * .53),
        size * (.64 + random() * .65), yaw, random() * .3, random() * .3, tint);
      if (size > 2.3 && Math.abs(x) < 320 && z > -510 && z < 140) block(x, z, size * .82);
    }
  }

  for (const [x, z, size] of [[-41, 17, 8], [53, 16, 7], [55, -52, 6], [-44, -8, 5],
    [-68, -72, 7], [70, -110, 5], [-84, -145, 6], [21, -244, 7], [66, -324, 6]]) {
    cluster(x, z, size, x > 0 ? ice : prism);
  }

  for (const segment of segments) {
    const length = Math.hypot(segment.dx, segment.dz);
    const ux = segment.dx / length;
    const uz = segment.dz / length;
    const yaw = Math.atan2(ux, uz);
    for (let distance = 21; distance < length - 12; distance += 22) {
      const dir = distance % 44 === 21 ? 1 : -1;
      const x = segment.x + ux * distance + uz * 8.6 * dir;
      const z = segment.z + uz * distance - ux * 8.6 * dir;
      if (trackDistance(x, z) < 5) continue;
      at(box, dark, x, z, .74, .5, 1.48, .52, yaw, .09);
      at(box, cyan, x, z, 1.18, .57, .22, .57, yaw);
    }
  }

  for (const { geometry, material, members } of pools.values()) {
    const mesh = new THREE.InstancedMesh(geometry, material, members.length);
    for (let i = 0; i < members.length; i++) {
      mesh.setMatrixAt(i, members[i].matrix);
      if (members[i].tint) mesh.setColorAt(i, members[i].tint);
    }
    mesh.computeBoundingSphere();
    scene.add(mesh);
  }
  return obstacles;
}

export function createWorld(scene, options = {}) {
  const low = options.quality === 'low';
  const calm = new THREE.Color('#314e63');
  const blizzard = new THREE.Color('#858ba1');
  scene.fog = new THREE.FogExp2(calm, .0031);

  const hemisphere = new THREE.HemisphereLight('#badaff', '#4a3e61', 1.78);
  const key = new THREE.DirectionalLight('#b3e7ff', 2.14);
  key.position.set(-104, 122, -72);
  const bounce = new THREE.DirectionalLight('#9c91ff', 1.05);
  bounce.position.set(69, 31, 107);
  scene.add(hemisphere, key, bounce);

  const { sky, uniforms: skyUniforms } = makeSky(scene, 1100);
  makeTerrain(scene, low);
  const obstacles = makeStructures(scene);
  const snowUniforms = makeSnow(scene, low);

  function update(time, dt, focus, storm = 0) {
    const intensity = clamp(storm, 0, 1);
    const x = focus?.x ?? spawn.x;
    const z = focus?.z ?? spawn.z;
    const y = focus?.y ?? heightAt(x, z) + 2;
    sky.position.set(x, y, z);
    skyUniforms.uTime.value = time;
    skyUniforms.uStorm.value = intensity;
    snowUniforms.uTime.value = time;
    snowUniforms.uFocus.value.set(x, y + 5, z);
    snowUniforms.uStorm.value = intensity;
    scene.fog.color.copy(calm).lerp(blizzard, intensity * intensity * .75);
    scene.fog.density = .0031 + intensity * intensity * .0049;
    key.intensity = 2.14 - intensity * .86;
  }

  update(0, 0, spawn, 0);
  return {
    heightAt,
    obstacles,
    sites: sites.map(site => ({ ...site })),
    spawn: { ...spawn },
    extraction: { ...extraction },
    update,
  };
}
