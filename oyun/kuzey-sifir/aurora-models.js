import * as THREE from './vendor/three.module.js'

const PI = Math.PI
const clamp = THREE.MathUtils.clamp
const yAxis = new THREE.Vector3(0, 1, 0)
const unitBox = new THREE.BoxGeometry(1, 1, 1)
const shadowPlane = new THREE.PlaneGeometry(1, 1)
const materials = {
  ceramic: new THREE.MeshStandardMaterial({ color: 0xb7cbd5, roughness: 0.33, metalness: 0.33 }),
  porcelain: new THREE.MeshStandardMaterial({ color: 0xf0f3ed, roughness: 0.49, metalness: 0.17 }),
  seam: new THREE.MeshStandardMaterial({ color: 0x253342, roughness: 0.54, metalness: 0.57 }),
  steel: new THREE.MeshStandardMaterial({ color: 0x647987, roughness: 0.42, metalness: 0.69 }),
  carbon: new THREE.MeshStandardMaterial({ color: 0x102332, roughness: 0.64, metalness: 0.22 }),
  orange: new THREE.MeshStandardMaterial({ color: 0xfa6748, emissive: 0x7c210d, emissiveIntensity: 0.27, roughness: 0.48, metalness: 0.24 }),
  glass: new THREE.MeshPhongMaterial({ color: 0x092b4b, specular: 0x82ecff, shininess: 112, emissive: 0x103f71, emissiveIntensity: 0.54 }),
  cyan: new THREE.MeshBasicMaterial({ color: 0x79f8ff }),
  pale: new THREE.MeshBasicMaterial({ color: 0xc6fdff }),
  indigo: new THREE.MeshBasicMaterial({ color: 0x65a8ff }),
  amber: new THREE.MeshBasicMaterial({ color: 0xffaa69 }),
  red: new THREE.MeshBasicMaterial({ color: 0xff586a }),
  droneArmor: new THREE.MeshStandardMaterial({ color: 0x51445c, roughness: 0.46, metalness: 0.54 }),
  relicArmor: new THREE.MeshStandardMaterial({ color: 0x3f637c, roughness: 0.33, metalness: 0.58 }),
}

function addMesh(parent, geometry, material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(geometry, material)
  mesh.position.set(x, y, z)
  parent.add(mesh)
  return mesh
}

function box(parent, material, x, y, z, width, height, depth) {
  const part = addMesh(parent, unitBox, material, x, y, z)
  part.scale.set(width, height, depth)
  return part
}

function cylinder(parent, material, front, rear, length, x, y, z, radial = 16) {
  const part = addMesh(parent, new THREE.CylinderGeometry(rear, front, length, radial), material, x, y, z)
  part.rotation.x = PI / 2
  return part
}

function torus(parent, material, radius, tube, x, y, z, arc = PI * 2) {
  return addMesh(parent, new THREE.TorusGeometry(radius, tube, 5, 30, arc), material, x, y, z)
}

function strut(parent, material, start, end, width, depth = width) {
  const a = new THREE.Vector3(...start)
  const b = new THREE.Vector3(...end)
  const center = a.clone().lerp(b, 0.5)
  const axis = b.sub(a)
  const part = box(parent, material, center.x, center.y, center.z, width, axis.length(), depth)
  part.quaternion.setFromUnitVectors(yAxis, axis.normalize())
  return part
}

function plate(parent, material, points, y, depth) {
  const shape = new THREE.Shape(points.map(([x, z]) => new THREE.Vector2(x, -z)))
  const part = addMesh(
    parent,
    new THREE.ExtrudeGeometry(shape, {
      depth, bevelEnabled: true, bevelThickness: 0.05,
      bevelSize: 0.065, bevelSegments: 1, steps: 1, curveSegments: 1,
    }),
    material, 0, y, 0,
  )
  part.rotation.x = -PI / 2
  return part
}

function shell(sections, sides = 10) {
  const vertices = []
  const faces = []
  for (const [z, width, height, centerY] of sections) {
    for (let side = 0; side < sides; side++) {
      const angle = (side + 0.5) * 2 * PI / sides
      vertices.push(Math.cos(angle) * width, centerY + Math.sin(angle) * height, z)
    }
  }
  for (let ring = 0; ring < sections.length - 1; ring++) {
    for (let side = 0; side < sides; side++) {
      const a = ring * sides + side
      const b = ring * sides + (side + 1) % sides
      faces.push(a, b, a + sides, b, b + sides, a + sides)
    }
  }
  const end = (sections.length - 1) * sides
  for (let side = 1; side < sides - 1; side++) {
    faces.push(0, side + 1, side, end, end + side, end + side + 1)
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
  geometry.setIndex(faces)
  geometry.computeVertexNormals()
  return geometry
}

function batchStatic(source, target) {
  source.updateMatrixWorld(true)
  const batches = new Map()
  for (const part of source.children) {
    if (!part.isMesh) continue
    let batch = batches.get(part.material)
    if (!batch) {
      batch = { positions: [], normals: [] }
      batches.set(part.material, batch)
    }
    const geometry = part.geometry.index ? part.geometry.toNonIndexed() : part.geometry.clone()
    geometry.applyMatrix4(part.matrixWorld)
    for (const value of geometry.attributes.position.array) batch.positions.push(value)
    for (const value of geometry.attributes.normal.array) batch.normals.push(value)
    geometry.dispose()
    if (part.geometry !== unitBox) part.geometry.dispose()
  }
  for (const [material, { positions, normals }] of batches) {
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3))
    addMesh(target, geometry, material)
  }
}

function radialTexture() {
  const size = 48
  const pixels = new Uint8Array(size * size * 4)
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const r = Math.hypot((x + 0.5) / size * 2 - 1, (y + 0.5) / size * 2 - 1)
      const index = (y * size + x) * 4
      pixels[index] = 255
      pixels[index + 1] = 255
      pixels[index + 2] = 255
      pixels[index + 3] = Math.round(255 * Math.pow(Math.max(0, 1 - r), 2.4))
    }
  }
  const texture = new THREE.DataTexture(pixels, size, size)
  texture.magFilter = THREE.LinearFilter
  texture.minFilter = THREE.LinearFilter
  texture.needsUpdate = true
  return texture
}

const haloTexture = radialTexture()

function glow(parent, color, opacity, x, y, z, width, height = width) {
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
    color, map: haloTexture, transparent: true, opacity,
    depthWrite: false, blending: THREE.AdditiveBlending,
  }))
  sprite.position.set(x, y, z)
  sprite.scale.set(width, height, 1)
  parent.add(sprite)
  return sprite
}

function shadow(parent, width, length, y, strength) {
  const decal = addMesh(parent, shadowPlane, new THREE.MeshBasicMaterial({
    map: haloTexture, transparent: true, color: 0x020715,
    opacity: strength, depthWrite: false, polygonOffset: true,
    polygonOffsetFactor: -1,
  }), 0, y, 0.4)
  decal.rotation.x = -PI / 2
  decal.scale.set(width, length, 1)
  return decal
}

function exhaustRibbon(parent, x, y, z, angle) {
  const geometry = new THREE.PlaneGeometry(1, 1)
  const material = new THREE.ShaderMaterial({
    uniforms: {
      time: { value: 0 },
      power: { value: 0 },
      plumeLength: { value: 1 },
    },
    vertexShader: `
      uniform float plumeLength;
      varying vec2 exhaustUv;

      void main() {
        exhaustUv = uv;
        vec3 p = vec3(position.x * (1.25 + uv.y * 0.4), 0.0, uv.y * plumeLength);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: `
      uniform float time;
      uniform float power;
      varying vec2 exhaustUv;

      void main() {
        float depth = exhaustUv.y;
        float crossSection = abs(exhaustUv.x * 2.0 - 1.0);
        float filament = exp(-crossSection * crossSection * (8.0 + 10.0 * depth));
        float waves = 0.72 + 0.28 * sin(depth * 53.0 - time * 22.0);
        float falloff = pow(1.0 - depth, 2.5);
        vec3 tint = mix(vec3(0.64, 0.98, 1.0), vec3(0.22, 0.46, 1.0), smoothstep(0.03, 0.8, depth));
        gl_FragColor = vec4(tint, filament * waves * falloff * power);
      }
    `,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  })
  const mesh = addMesh(parent, geometry, material, x, y, z)
  mesh.rotation.z = angle
  mesh.frustumCulled = false
  return material.uniforms
}

function buildWing(frame, side) {
  const points = coordinates => coordinates.map(([x, z]) => [x * side, z])
  plate(frame, materials.seam, points([
    [0.6, -1.7], [1.18, -1.61], [3.52, 0.85], [3.65, 2.95],
    [2.9, 2.68], [1.92, 2.13], [0.84, 2.27],
  ]), -0.38, 0.19)
  plate(frame, materials.ceramic, points([
    [0.8, -1.48], [1.23, -1.49], [3.37, 0.89], [3.49, 2.53],
    [2.77, 2.26], [1.9, 1.89], [0.95, 2.03],
  ]), -0.17, 0.15)
  plate(frame, materials.porcelain, points([
    [1.05, -1.19], [2.61, 0.49], [2.69, 1.56], [1.14, 1.38],
  ]), 0.007, 0.06)
  plate(frame, materials.orange, points([
    [2.66, 0.54], [3.37, 0.98], [3.49, 2.48], [2.77, 2.18],
  ]), 0.001, 0.058)
  plate(frame, materials.carbon, points([[2.16, 0.45], [2.62, 0.89], [2.69, 1.50], [2.22, 1.32]]), 0.08, 0.033)
  for (let i = 0; i < 4; i++) {
    box(frame, materials.steel, side * (2.26 + i * 0.095), 0.125, 0.91 + i * 0.05, 0.037, 0.024, 0.34)
  }
  strut(frame, materials.carbon, [side * 1.32, 0.13, -1.1], [side * 2.82, 0.13, 0.61], 0.067, 0.042)
  strut(frame, side < 0 ? materials.red : materials.cyan, [side * 3.47, 0.11, 1.55], [side * 3.55, 0.08, 2.43], 0.075)
  const fin = box(frame, materials.ceramic, side * 2.72, 0.18, 2.2, 0.082, 0.66, 0.88)
  fin.rotation.z = -side * 0.38
  fin.rotation.x = 0.25
  strut(frame, materials.cyan, [side * 2.61, 0.42, 2], [side * 2.58, 0.41, 2.52], 0.05)
  for (let i = 0; i < 3; i++) {
    box(frame, materials.steel, side * (1.08 + i * 0.12), 0.09, 0.6 + i * 0.29, 0.075, 0.045, 0.07)
  }
}

function buildEngine(frame, side) {
  const x = side * 1.65
  const y = -0.07
  cylinder(frame, materials.carbon, 0.38, 0.65, 2.54, x, y, 1.32, 12)
  cylinder(frame, materials.ceramic, 0.53, 0.68, 1.37, x, y, 1.55, 12)
  cylinder(frame, materials.seam, 0.676, 0.57, 0.4, x, y, 2.36, 12)
  cylinder(frame, materials.steel, 0.56, 0.59, 0.38, x, y, 2.735, 12)
  cylinder(frame, materials.carbon, 0.455, 0.455, 0.06, x, y, 2.95)
  torus(frame, materials.indigo, 0.462, 0.045, x, y, 2.99)
  torus(frame, materials.pale, 0.285, 0.029, x, y, 3.006)
  cylinder(frame, materials.cyan, 0.177, 0.177, 0.04, x, y, 3.023, 12)
  for (let i = 0; i < 8; i++) {
    const angle = i * 2 * PI / 8
    const exhaustVane = box(
      frame, materials.steel,
      x + Math.cos(angle) * 0.33, y + Math.sin(angle) * 0.33, 3.002,
      0.17, 0.028, 0.062,
    )
    exhaustVane.rotation.z = angle
  }
  box(frame, materials.orange, x, 0.54, 1.48, 0.38, 0.11, 0.37)
  box(frame, materials.cyan, x, 0.584, 2.04, 0.18, 0.045, 0.35)
  box(frame, materials.carbon, x, 0.443, 0.59, 0.42, 0.19, 0.51)
  for (let row = 0; row < 4; row++) {
    box(frame, materials.steel, x, 0.562, 0.43 + row * 0.113, 0.36, 0.03, 0.026)
  }
}

function buildCanopy(frame) {
  const sections = [
    [-2.7, 0.085, 0.04, 0.33],
    [-2.05, 0.48, 0.22, 0.46],
    [-1.08, 0.68, 0.36, 0.69],
    [-0.29, 0.65, 0.305, 0.74],
    [0.46, 0.4, 0.135, 0.67],
    [0.86, 0.125, 0.042, 0.61],
  ]
  addMesh(frame, shell(sections, 8), materials.glass)
  for (const side of [-1, 1]) {
    strut(frame, materials.steel, [side * 0.37, 0.6, -2.02], [side * 0.61, 0.83, -1.08], 0.073)
    strut(frame, materials.carbon, [side * 0.64, 0.82, -1.08], [side * 0.60, 0.869, -0.29], 0.066)
    strut(frame, materials.cyan, [side * 0.4, 0.52, -1.92], [side * 0.62, 0.68, -1.1], 0.037)
  }
  strut(frame, materials.ceramic, [-0.57, 0.81, -0.25], [-0.24, 1.018, -0.24], 0.055)
  strut(frame, materials.ceramic, [0.24, 1.018, -0.24], [0.57, 0.81, -0.25], 0.055)
  strut(frame, materials.ceramic, [-0.24, 1.018, -0.24], [0.24, 1.018, -0.24], 0.048)
}

export function createShip() {
  const group = new THREE.Group()
  const visual = new THREE.Group()
  const frame = new THREE.Group()
  group.add(visual)

  addMesh(frame, shell([
    [-4.41, 0.045, 0.042, -0.11], [-3.72, 0.44, 0.21, -0.09],
    [-2.2, 0.9, 0.49, -0.02], [-0.63, 1.24, 0.57, -0.023],
    [1.64, 1.18, 0.51, -0.10], [2.7, 0.65, 0.32, -0.17],
    [3.24, 0.37, 0.23, -0.15],
  ]), materials.seam)
  addMesh(frame, shell([
    [-4.25, 0.093, 0.034, -0.017], [-3.55, 0.46, 0.135, 0.011],
    [-2.24, 0.86, 0.355, 0.14], [-0.76, 1.16, 0.385, 0.29],
    [1.53, 1.09, 0.32, 0.205], [2.71, 0.52, 0.14, 0.12],
  ]), materials.porcelain)
  addMesh(frame, shell([
    [-3.77, 0.2, 0.03, 0.067], [-3.29, 0.369, 0.119, 0.068],
    [-2.78, 0.43, 0.192, 0.123], [-2.43, 0.31, 0.2, 0.184],
  ]), materials.orange)

  for (const side of [-1, 1]) {
    buildWing(frame, side)
    buildEngine(frame, side)
    strut(frame, materials.cyan, [side * 0.54, 0.153, -3.05], [side * 0.83, 0.278, -2.16], 0.045)
    strut(frame, materials.steel, [side * 0.48, -0.31, -2.75], [side * 1.04, -0.46, -0.24], 0.18)
    strut(frame, materials.carbon, [side * 0.81, -0.42, -1.44], [side * 0.95, -0.53, 2.19], 0.136)
    strut(frame, materials.steel, [side * 0.77, 0.42, -0.42], [side * 0.97, 0.29, 1.31], 0.063)
    strut(frame, materials.cyan, [side * 0.71, 0.107, 2.36], [side * 0.53, 0.06, 2.84], 0.079)
  }

  box(frame, materials.carbon, 0, 0.514, 1.36, 0.75, 0.2, 0.82)
  box(frame, materials.ceramic, 0, 0.622, 1.27, 0.64, 0.12, 0.53)
  box(frame, materials.orange, 0, 0.695, 1.27, 0.39, 0.035, 0.34)
  for (let fin = 0; fin < 5; fin++) {
    box(frame, materials.steel, 0, 0.455 - fin * 0.021, 1.76 + fin * 0.11, 0.57 - fin * 0.046, 0.033, 0.065)
  }
  cylinder(frame, materials.seam, 0.26, 0.29, 0.44, 0, -0.23, 3.19, 12)
  torus(frame, materials.orange, 0.19, 0.034, 0, -0.23, 3.43)
  buildCanopy(frame)
  batchStatic(frame, visual)

  const thrusters = [-1.65, 1.65].map(x => ({
    halo: glow(visual, 0x63c8ff, 0.84, x, -0.07, 3.13, 2.2),
    ribbons: [
      exhaustRibbon(visual, x, -0.07, 3.07, 0),
      exhaustRibbon(visual, x, -0.07, 3.07, PI / 2),
    ],
  }))
  const warningLight = glow(visual, 0xff284c, 0, 0, 0.64, 1.32, 3.2)
  const belly = glow(visual, 0x78c6ff, 0.15, 0, -0.62, 1.09, 3.5, 2.2)
  const decal = shadow(group, 10.2, 12.5, -1.47, 0.38)
  let enginePower = 0.25

  function update(time, dt, { boost = false, throttle = 0, steer = 0, damage = 0 } = {}) {
    const excess = typeof boost === 'number' ? clamp(boost, 0, 1) : Number(boost)
    const demand = clamp(throttle, 0, 1)
    const blend = 1 - Math.exp(-Math.max(dt, 0) * 8)
    enginePower = THREE.MathUtils.lerp(enginePower, 0.26 + demand * 0.28 + excess * 0.72, blend)
    visual.position.y = Math.sin(time * 3.4) * 0.08 + excess * 0.17
    visual.rotation.z = THREE.MathUtils.lerp(visual.rotation.z, -steer * 0.28, blend)
    visual.rotation.x = THREE.MathUtils.lerp(visual.rotation.x, -demand * 0.08 + excess * 0.16, blend)
    for (const { halo, ribbons } of thrusters) {
      const flicker = Math.sin(time * 39 + halo.position.x) * 0.12
      halo.scale.setScalar(1.54 + enginePower * 2.1 + flicker)
      halo.material.opacity = clamp(0.46 + enginePower * 0.45 + flicker, 0, 1)
      for (const ribbon of ribbons) {
        ribbon.plumeLength.value = 0.62 + 2.5 * enginePower + excess * 5.8
        ribbon.power.value = clamp(enginePower * 0.91 + flicker, 0, 1)
        ribbon.time.value = time
      }
    }
    warningLight.material.opacity = clamp(damage, 0, 1) * (0.4 + Math.sin(time * 29) * 0.3)
    belly.material.opacity = 0.13 + enginePower * 0.19
    decal.material.opacity = 0.37 - excess * 0.05
  }

  return { group, update }
}

function buildDroneFrame(frame) {
  const crown = addMesh(frame, new THREE.CylinderGeometry(1.22, 1.52, 0.34, 8), materials.droneArmor, 0, 0.12)
  crown.rotation.y = PI / 8
  addMesh(frame, new THREE.CylinderGeometry(1.08, 1.39, 0.28, 8), materials.seam, 0, -0.17).rotation.y = PI / 8
  addMesh(frame, new THREE.DodecahedronGeometry(0.71, 0), materials.carbon, 0, 0.26).scale.set(1, 0.61, 1)
  cylinder(frame, materials.steel, 0.35, 0.48, 0.2, 0, -0.055, -1.31)
  cylinder(frame, materials.carbon, 0.269, 0.315, 0.045, 0, -0.055, -1.434)
  torus(frame, materials.amber, 0.196, 0.036, 0, -0.055, -1.468)
  cylinder(frame, materials.red, 0.092, 0.126, 0.04, 0, -0.055, -1.491)
  for (const side of [-1, 1]) {
    strut(frame, materials.steel, [side * 0.92, 0.05, 0.01], [side * 2.03, -0.016, 0.22], 0.24, 0.46)
    addMesh(frame, new THREE.CylinderGeometry(0.69, 0.46, 0.38, 10), materials.droneArmor, side * 1.98, -0.06, 0.24)
    addMesh(frame, new THREE.CylinderGeometry(0.55, 0.54, 0.15, 10), materials.seam, side * 1.98, 0.18, 0.24)
    torus(frame, materials.amber, 0.48, 0.047, side * 1.98, 0.275, 0.24).rotation.x = PI / 2
    torus(frame, materials.red, 0.32, 0.034, side * 1.98, -0.264, 0.24).rotation.x = PI / 2
    strut(frame, materials.amber, [side * 0.63, 0.12, -1.155], [side * 1.13, 0.14, -0.844], 0.086)
    strut(frame, materials.carbon, [side * 0.74, 0.316, 0.44], [side * 0.78, 0.65, 0.76], 0.075)
  }
}

export function createDrone() {
  const group = new THREE.Group()
  const visual = new THREE.Group()
  const frame = new THREE.Group()
  group.add(visual)
  buildDroneFrame(frame)
  batchStatic(frame, visual)

  const eye = glow(visual, 0xff4a47, 0.75, 0, -0.055, -1.52, 1.65)
  const hoverLights = [-1.98, 1.98].map(x => glow(visual, 0xff7448, 0.65, x, -0.46, 0.24, 1.65))
  const rotors = [-1.98, 1.98].map(x => {
    const rotor = new THREE.Group()
    rotor.position.set(x, 0.274, 0.24)
    box(rotor, materials.carbon, 0, 0, 0, 0.8, 0.054, 0.117)
    box(rotor, materials.carbon, 0, 0, 0, 0.117, 0.054, 0.8)
    visual.add(rotor)
    return rotor
  })

  function update(time, threat = 0) {
    const alerts = clamp(threat, 0, 1)
    visual.position.y = 0.21 * Math.sin(time * 2.8)
    visual.rotation.z = Math.sin(time * 1.9) * (0.052 + alerts * 0.067)
    eye.scale.setScalar(1.33 + alerts * 0.85 + Math.sin(time * (7 + alerts * 9)) * 0.15)
    eye.material.opacity = 0.61 + alerts * 0.31
    for (let i = 0; i < rotors.length; i++) {
      rotors[i].rotation.y = time * 22 * (i === 0 ? -1 : 1)
      hoverLights[i].scale.set(1.5 + alerts * 0.6, 2.1 + alerts * 0.85 + Math.sin(time * 19 + i) * 0.25, 1)
    }
  }

  return { group, update }
}

function createGimbal(radius, hue, offset) {
  const group = new THREE.Group()
  const light = new THREE.MeshBasicMaterial({ color: hue, transparent: true, opacity: 0.96, depthWrite: false })
  for (let i = 0; i < 3; i++) {
    const angle = offset + i * PI * 2 / 3
    torus(group, materials.relicArmor, radius, 0.10, 0, 0, 0, 1.62).rotation.z = angle
    torus(group, light, radius + 0.135, 0.034, 0, 0, 0, 1.20).rotation.z = angle + 0.19
  }
  return { group, light }
}

export function createCore() {
  const group = new THREE.Group()
  const relic = new THREE.Group()
  group.add(relic)

  const crystalMaterial = new THREE.MeshStandardMaterial({
    color: 0x50bfe9, emissive: 0x23bdfa, emissiveIntensity: 1.2,
    roughness: 0.22, metalness: 0.25, flatShading: true,
  })
  const crystal = addMesh(relic, new THREE.OctahedronGeometry(1.02), crystalMaterial)
  crystal.scale.set(0.88, 1.37, 0.88)
  const crystalLines = new THREE.LineSegments(
    new THREE.EdgesGeometry(crystal.geometry), new THREE.LineBasicMaterial({ color: 0xceffff }),
  )
  crystal.add(crystalLines)
  const inner = createGimbal(1.37, 0xa2f9ff, 0.3)
  const outer = createGimbal(1.82, 0x7b9bff, 1.03)
  relic.add(inner.group, outer.group)
  const aura = glow(relic, 0x5ce9ff, 0.82, 0, 0, 0.2, 4.7)

  const electronMaterial = new THREE.MeshBasicMaterial({ color: 0xbef8ff })
  const electronGeometry = new THREE.IcosahedronGeometry(0.085, 0)
  const sparks = Array.from({ length: 8 }, () => addMesh(relic, electronGeometry, electronMaterial))

  const foot = addMesh(group, new THREE.CylinderGeometry(0.88, 1.33, 0.23, 8), materials.relicArmor, 0, 0.15)
  foot.rotation.y = PI / 8
  torus(group, materials.indigo, 0.82, 0.032, 0, 0.277, 0).rotation.x = PI / 2
  const footGlow = glow(group, 0x57baed, 0.7, 0, 0.23, 0, 3.6, 1.4)

  function update(time, active = true) {
    relic.position.y = 2.36 + Math.sin(time * 2.75) * 0.23
    crystal.rotation.y = time * 0.69
    crystal.rotation.z = 0.34 + Math.sin(time) * 0.19
    inner.group.rotation.set(time * 0.64, time * 0.27, time * 0.45)
    outer.group.rotation.set(1.04 + time * 0.23, time * 0.48, -time * 0.28)
    const intensity = active ? 1 : 0.3
    const wave = 0.8 + Math.sin(time * 4.1) * 0.18
    inner.light.opacity = intensity * 0.95
    outer.light.opacity = intensity * 0.85
    crystalMaterial.emissiveIntensity = (0.36 + intensity) * wave
    aura.material.opacity = intensity * wave
    aura.scale.setScalar(4.6 + wave * 0.77)
    footGlow.material.opacity = intensity * 0.79
    for (let i = 0; i < sparks.length; i++) {
      const phase = i * PI / 4 + time * 1.91
      const radius = 1.9 + Math.sin(phase * 3) * 0.21
      sparks[i].position.set(Math.cos(phase) * radius, Math.sin(phase * 2) * 0.52, Math.sin(phase) * radius)
      sparks[i].scale.setScalar(intensity * (0.55 + 0.48 * Math.sin(phase * 2.5 + time)))
    }
  }

  return { group, update }
}
