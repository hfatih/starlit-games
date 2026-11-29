import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export const stone = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.96, flatShading: true })
export const wood = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.88, flatShading: true })
export const metal = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.61, metalness: 0.38, flatShading: true })
export const grass = new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: T.DoubleSide, flatShading: true })
export const instancedStone = stone.clone()
instancedStone.vertexColors = false
export const instancedGrass = grass.clone()
instancedGrass.vertexColors = false

export function generator(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) | 0
    return (seed >>> 0) / 4294967296
  }
}

export class Scenery {
  private buffers = new Map<T.Material, T.BufferGeometry[]>()
  private instances = new Map<T.BufferGeometry, { material: T.Material; geometry: T.BufferGeometry; entries: { matrix: T.Matrix4; color: T.Color }[] }>()
  private matrix = new T.Matrix4()
  private position = new T.Vector3()
  private rotation = new T.Quaternion()
  private scale = new T.Vector3()
  private euler = new T.Euler()
  private readonly cube = new T.BoxGeometry()
  private readonly peaks = new T.DodecahedronGeometry(1, 0)
  private cylinders = new Map<string, T.CylinderGeometry>()
  constructor(privateGroup: T.Group) {
    this.group = privateGroup
  }

  readonly group: T.Group

  part(material: T.Material, geometry: T.BufferGeometry, tint: T.ColorRepresentation, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) {
    this.position.set(x, y, z)
    this.scale.set(sx, sy, sz)
    this.rotation.setFromEuler(this.euler.set(rx, ry, rz))
    this.matrix.compose(this.position, this.rotation, this.scale)
    const buffer = geometry.index ? geometry.toNonIndexed() : geometry.clone()
    buffer.applyMatrix4(this.matrix)
    buffer.deleteAttribute('uv')
    const count = buffer.getAttribute('position').count
    const rgb = new Float32Array(count * 3)
    const color = new T.Color(tint)
    for (let i = 0; i < count; i++) {
      rgb[i * 3] = color.r
      rgb[i * 3 + 1] = color.g
      rgb[i * 3 + 2] = color.b
    }
    buffer.setAttribute('color', new T.BufferAttribute(rgb, 3))
    const group = this.buffers.get(material) ?? []
    if (group.length === 0) this.buffers.set(material, group)
    group.push(buffer)
  }

  box(mat: T.Material, tint: T.ColorRepresentation, x: number, y: number, z: number, w: number, h: number, d: number, rx = 0, ry = 0, rz = 0) {
    this.part(mat, this.cube, tint, x, y, z, w, h, d, rx, ry, rz)
  }

  rock(tint: T.ColorRepresentation, x: number, y: number, z: number, w: number, h: number, d: number, yaw = 0, pitch = 0.17, roll = 0.13) {
    this.instance(instancedStone, this.peaks, tint, x, y, z, w, h, d, pitch, yaw, roll)
  }

  instance(material: T.Material, geometry: T.BufferGeometry, tint: T.ColorRepresentation, x: number, y: number, z: number, sx: number, sy: number, sz: number, rx = 0, ry = 0, rz = 0) {
    let batch = this.instances.get(geometry)
    if (!batch) {
      batch = { material, geometry: geometry.clone(), entries: [] }
      this.instances.set(geometry, batch)
    }
    this.position.set(x, y, z)
    this.scale.set(sx, sy, sz)
    this.rotation.setFromEuler(this.euler.set(rx, ry, rz))
    batch.entries.push({ matrix: new T.Matrix4().compose(this.position, this.rotation, this.scale), color: new T.Color(tint) })
  }

  cylinder(mat: T.Material, tint: T.ColorRepresentation, x: number, y: number, z: number, rt: number, rb: number, h: number, sides = 12, rx = 0, ry = 0, rz = 0) {
    const key = `${rt}:${rb}:${sides}`
    let model = this.cylinders.get(key)
    if (!model) {
      model = new T.CylinderGeometry(rt, rb, 1, sides)
      this.cylinders.set(key, model)
    }
    this.part(mat, model, tint, x, y, z, 1, h, 1, rx, ry, rz)
  }

  beam(mat: T.Material, tint: T.ColorRepresentation, start: T.Vector3, end: T.Vector3, width: number, depth = width) {
    this.rotation.setFromUnitVectors(this.position.set(0, 1, 0), this.scale.subVectors(end, start).normalize())
    this.euler.setFromQuaternion(this.rotation)
    this.box(mat, tint, (start.x + end.x) * 0.5, (start.y + end.y) * 0.5, (start.z + end.z) * 0.5, width, start.distanceTo(end), depth, this.euler.x, this.euler.y, this.euler.z)
  }

  faces(mat: T.Material, tint: T.ColorRepresentation, vertices: number[]) {
    const geometry = new T.BufferGeometry()
    geometry.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
    geometry.computeVertexNormals()
    this.part(mat, geometry, tint)
    geometry.dispose()
  }

  build(shadows = true) {
    for (const [material, pieces] of this.buffers) {
      const mesh = new T.Mesh(mergeGeometries(pieces), material)
      mesh.receiveShadow = shadows
      mesh.castShadow = shadows && material !== grass
      this.group.add(mesh)
      for (const piece of pieces) piece.dispose()
    }
    this.buffers.clear()
    for (const { material, geometry, entries } of this.instances.values()) {
      const mesh = new T.InstancedMesh(geometry, material, entries.length)
      mesh.castShadow = shadows && material !== instancedGrass
      mesh.receiveShadow = shadows
      entries.forEach(({ matrix, color }, index) => {
        mesh.setMatrixAt(index, matrix)
        mesh.setColorAt(index, color)
      })
      this.group.add(mesh)
    }
    this.instances.clear()
    this.cube.dispose()
    this.peaks.dispose()
    for (const geometry of this.cylinders.values()) geometry.dispose()
    this.cylinders.clear()
  }
}
