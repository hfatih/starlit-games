import {
  BoxGeometry, BufferGeometry, Color, CylinderGeometry, Float32BufferAttribute, Group,
  LatheGeometry, Mesh, MeshStandardMaterial, SphereGeometry, Vector2,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const coat = '#e7a936'
const coatLight = '#edb64d'
const coatDark = '#aa672b'
const rubber = '#222c2b'
const soles = '#151e21'
const leather = '#55433b'
const canvas = '#c9ac7e'
const brass = '#d2a265'
const wool = '#455554'

class Parts {
  private geometries: BufferGeometry[] = []
  private readonly material: MeshStandardMaterial

  constructor(material: MeshStandardMaterial) {
    this.material = material
  }

  private add(source: BufferGeometry, color: string, x: number, y: number, z: number) {
    const geometry = source.index ? source.toNonIndexed() : source
    if (geometry !== source) source.dispose()
    geometry.translate(x, y, z)
    const shade = new Color(color)
    const colors = new Float32Array(geometry.attributes.position.count * 3)
    for (let i = 0; i < colors.length; i += 3) shade.toArray(colors, i)
    geometry.setAttribute('color', new Float32BufferAttribute(colors, 3))
    this.geometries.push(geometry)
  }

  box(color: string, x: number, y: number, z: number, width: number, height: number, depth: number, radius = 0.02, angle = 0) {
    const geometry = radius > 0
      ? new RoundedBoxGeometry(width, height, depth, 1, radius)
      : new BoxGeometry(width, height, depth)
    geometry.rotateZ(angle)
    this.add(geometry, color, x, y, z)
  }

  ball(color: string, x: number, y: number, z: number, width: number, height: number, depth: number) {
    const geometry = new SphereGeometry(1, 12, 8).scale(width / 2, height / 2, depth / 2)
    this.add(geometry, color, x, y, z)
  }

  round(color: string, x: number, y: number, z: number, top: number, bottom: number, height: number, depth = 1) {
    const geometry = new CylinderGeometry(top, bottom, height, 12).scale(1, 1, depth)
    this.add(geometry, color, x, y, z)
  }

  lath(color: string, x: number, y: number, z: number, points: [number, number][], depth: number) {
    const geometry = new LatheGeometry(points.map(p => new Vector2(...p)), 16).scale(1, 1, depth)
    this.add(geometry, color, x, y, z)
  }

  attach(parent: Group) {
    const geometry = mergeGeometries(this.geometries)
    for (const part of this.geometries) part.dispose()
    if (!geometry) throw new Error('Karakter geometrisi birleştirilemedi.')
    const mesh = new Mesh(geometry, this.material)
    mesh.castShadow = true
    parent.add(mesh)
  }
}

function pivot(parent: Group, x: number, y: number, z: number) {
  const group = new Group()
  group.position.set(x, y, z)
  parent.add(group)
  return group
}

function sleeve(parent: Group, side: number, material: MeshStandardMaterial) {
  const joint = pivot(parent, 0.287 * side, 1.24, 0)
  joint.rotation.z = side * 0.19
  const parts = new Parts(material)
  parts.round(coatLight, 0, -0.137, 0, 0.103, 0.073, 0.33)
  parts.ball(coat, 0, -0.025, 0, 0.204, 0.19, 0.205)
  parts.round(coatDark, 0, -0.296, 0, 0.082, 0.08, 0.057)
  parts.ball(leather, 0, -0.355, 0.014, 0.135, 0.146, 0.127)
  parts.ball(leather, -0.054 * side, -0.342, 0.047, 0.053, 0.094, 0.06)
  parts.attach(joint)
  return joint
}

function leg(parent: Group, side: number, material: MeshStandardMaterial) {
  const joint = pivot(parent, 0.128 * side, 0.67, 0)
  const parts = new Parts(material)
  parts.round(wool, 0, -0.195, 0, 0.093, 0.076, 0.39)
  parts.round(rubber, 0, -0.442, 0, 0.092, 0.085, 0.245)
  parts.round('#78634c', 0, -0.335, 0, 0.097, 0.097, 0.028)
  parts.box(rubber, 0, -0.565, 0.049, 0.19, 0.159, 0.33, 0.062)
  parts.box(soles, 0, -0.642, 0.058, 0.197, 0.047, 0.337, 0.021)
  parts.box('#46504b', 0, -0.569, -0.121, 0.1, 0.085, 0.021, 0.01)
  parts.attach(joint)
  return joint
}

export function createAvatar() {
  const model = new Group()
  model.name = 'Fener çırağı'
  const material = new MeshStandardMaterial({ vertexColors: true, roughness: 0.86 })
  const body = pivot(model, 0, 0, 0)
  const core = new Parts(material)
  core.lath(coat, 0, 0, 0, [
    [0, 0.632], [0.32, 0.62], [0.334, 0.65], [0.29, 0.85], [0.258, 1.05],
    [0.275, 1.17], [0.286, 1.25], [0.232, 1.34], [0.121, 1.405], [0, 1.41],
  ], 0.68)
  core.lath(coatDark, 0, 0.623, 0, [[0.318, 0], [0.334, 0.025], [0.332, 0.053]], 0.681)
  core.round(coatDark, 0, 1.375, 0, 0.139, 0.16, 0.075, 0.86)
  core.box(coatDark, 0, 0.958, 0.184, 0.033, 0.52, 0.024)
  for (const height of [0.814, 0.982, 1.15]) core.ball(brass, 0, height, 0.21, 0.022, 0.022, 0.018)
  core.box(coatDark, 0.155, 0.82, 0.169, 0.143, 0.148, 0.044, 0.022, -0.12)
  core.box(coatLight, 0.155, 0.879, 0.192, 0.16, 0.065, 0.034, 0.021, -0.12)
  core.box(leather, 0.034, 1.098, -0.175, 0.067, 0.555, 0.05, 0.015, -0.62)
  core.box(leather, 0.042, 1.111, 0.187, 0.058, 0.514, 0.047, 0.015, -0.63)
  core.box(brass, 0.082, 1.177, 0.216, 0.077, 0.05, 0.021, 0.01, -0.63)
  core.attach(body)

  const coatTail = pivot(body, 0, 0.852, -0.14)
  const tail = new Parts(material)
  tail.lath(coatLight, 0, -0.163, 0.023, [[0.245, 0], [0.264, -0.034], [0.281, -0.112], [0, -0.12]], 0.38)
  tail.box(coatDark, -0.019, -0.124, -0.069, 0.019, 0.178, 0.013, 0.006)
  tail.attach(coatTail)

  const head = pivot(body, 0, 1.576, 0)
  const hood = new Parts(material)
  hood.ball(coat, 0, 0.015, -0.036, 0.476, 0.5, 0.456)
  hood.ball(coatDark, 0, -0.025, 0.139, 0.371, 0.318, 0.145)
  hood.ball('#63463a', 0, -0.026, 0.171, 0.296, 0.263, 0.112)
  hood.ball('#d79c79', 0, -0.026, 0.196, 0.259, 0.227, 0.115)
  hood.ball(coatLight, 0, 0.118, 0.105, 0.407, 0.112, 0.316)
  hood.lath(coatDark, 0, 0.024, -0.032, [[0.002, 0.233], [0.017, 0.235], [0.021, 0.22]], 9.95)
  hood.ball('#273032', -0.06, -0.007, 0.246, 0.017, 0.022, 0.009)
  hood.ball('#273032', 0.06, -0.007, 0.246, 0.017, 0.022, 0.009)
  hood.ball('#b77760', 0, -0.044, 0.246, 0.055, 0.063, 0.044)
  hood.attach(head)

  const bag = pivot(body, 0.222, 0.972, -0.201)
  const satchel = new Parts(material)
  satchel.box(leather, 0.012, -0.126, -0.008, 0.258, 0.32, 0.141, 0.041, 0.18)
  satchel.box(canvas, 0.024, -0.135, -0.038, 0.287, 0.296, 0.148, 0.042, 0.18)
  satchel.box('#dbc398', 0.009, -0.043, -0.074, 0.291, 0.133, 0.103, 0.035, 0.18)
  satchel.box(leather, 0.086, -0.121, -0.124, 0.037, 0.112, 0.024, 0.01, 0.18)
  satchel.box(brass, 0.089, -0.137, -0.139, 0.049, 0.032, 0.015, 0.006, 0.18)
  satchel.attach(bag)

  return {
    model, body, head, coatTail, bag,
    leftArm: sleeve(body, -1, material), rightArm: sleeve(body, 1, material),
    leftLeg: leg(body, -1, material), rightLeg: leg(body, 1, material),
    dispose() {
      model.traverse(object => { if (object instanceof Mesh) object.geometry.dispose() })
      material.dispose()
      model.removeFromParent()
    },
  }
}
