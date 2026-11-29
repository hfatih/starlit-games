import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const axis = new T.Vector3(0, 1, 0)
const box = new T.BoxGeometry()
const roundedBox = new RoundedBoxGeometry(1, 1, 1, 1, 0.16)
const sphere = new T.SphereGeometry(1, 12, 8)
const gem = new T.OctahedronGeometry(1)
const temp = new T.Vector3()
const endPoint = new T.Vector3()
const rotation = new T.Quaternion()
const color = new T.Color()
const held = new Map<string, T.BufferGeometry>()

export type V3 = readonly [x: number, y: number, z: number]

export class Form {
  private readonly pieces: T.BufferGeometry[] = []

  private add(source: T.BufferGeometry, tint: T.ColorRepresentation, x: number, y: number, z: number, width: number, height: number, depth: number, rotate?: T.Quaternion) {
    const geometry = source.index ? source.toNonIndexed() : source.clone()
    geometry.scale(width, height, depth)
    if (rotate) geometry.applyQuaternion(rotate)
    geometry.translate(x, y, z)
    geometry.deleteAttribute('uv')
    const rgb = new Float32Array(geometry.getAttribute('position').count * 3)
    color.set(tint)
    for (let i = 0; i < rgb.length; i += 3) color.toArray(rgb, i)
    geometry.setAttribute('color', new T.BufferAttribute(rgb, 3))
    this.pieces.push(geometry)
  }

  box(tint: T.ColorRepresentation, x: number, y: number, z: number, width: number, height: number, depth: number, rx = 0, ry = 0, rz = 0, bevel = true) {
    const euler = new T.Euler(rx, ry, rz)
    this.add(bevel ? roundedBox : box, tint, x, y, z, width, height, depth, rotation.setFromEuler(euler))
  }

  ball(tint: T.ColorRepresentation, x: number, y: number, z: number, width: number, height: number, depth: number, ry = 0) {
    this.add(sphere, tint, x, y, z, width, height, depth, rotation.setFromAxisAngle(axis, ry))
  }

  gem(tint: T.ColorRepresentation, x: number, y: number, z: number, width: number, height: number, depth: number, ry = 0) {
    this.add(gem, tint, x, y, z, width, height, depth, rotation.setFromAxisAngle(axis, ry))
  }

  tube(tint: T.ColorRepresentation, start: V3, finish: V3, radiusStart: number, radiusEnd = radiusStart, sides = 8) {
    const key = `${radiusStart}:${radiusEnd}:${sides}`
    let shape = held.get(key)
    if (!shape) {
      shape = new T.CylinderGeometry(radiusEnd, radiusStart, 1, sides)
      held.set(key, shape)
    }
    temp.set(...start)
    endPoint.set(...finish)
    const length = temp.distanceTo(endPoint)
    const x = (temp.x + endPoint.x) / 2, y = (temp.y + endPoint.y) / 2, z = (temp.z + endPoint.z) / 2
    endPoint.sub(temp).normalize()
    this.add(shape, tint, x, y, z, 1, length, 1, rotation.setFromUnitVectors(axis, endPoint))
  }

  lathe(tint: T.ColorRepresentation, x: number, y: number, z: number, profile: readonly (readonly [number, number])[], sx = 1, height = 1, sz = 1, sides = 16) {
    const shape = new T.LatheGeometry(profile.map(([radius, yy]) => new T.Vector2(radius, yy)), sides)
    this.add(shape, tint, x, y, z, sx, height, sz)
    shape.dispose()
  }

  ring(tint: T.ColorRepresentation, x: number, y: number, z: number, radius: number, thickness: number, horizontal = true) {
    const shape = new T.TorusGeometry(radius, thickness, 5, 23)
    if (horizontal) shape.rotateX(-Math.PI / 2)
    this.add(shape, tint, x, y, z, 1, 1, 1)
    shape.dispose()
  }

  blade(tint: T.ColorRepresentation, start: V3, heading: number, length: number, width: number, lift: number, bend: number) {
    const sin = Math.sin(heading), cos = Math.cos(heading)
    const vertices: number[] = []
    const span = 6
    const edge = (i: number, side: number): V3 => {
      const t = i / span
      const reach = t * length
      const radius = Math.max(0.006, Math.sin(Math.PI * t) ** 0.83) * width * side
      const height = start[1] + t * lift + Math.sin(Math.PI * t) * bend - Math.abs(radius) * 0.35
      return [start[0] + reach * sin + radius * cos, height, start[2] + reach * cos - radius * sin]
    }
    for (let row = 0; row < span; row++) {
      const a = edge(row, -1), b = edge(row, 0), c = edge(row, 1)
      const d = edge(row + 1, -1), e = edge(row + 1, 0), f = edge(row + 1, 1)
      vertices.push(...a, ...d, ...e, ...a, ...e, ...b, ...b, ...e, ...f, ...b, ...f, ...c)
    }
    const shape = new T.BufferGeometry()
    shape.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
    shape.computeVertexNormals()
    this.add(shape, tint, 0, 0, 0, 1, 1, 1)
    shape.dispose()
  }

  build() {
    const merged = mergeGeometries(this.pieces)
    for (const piece of this.pieces) piece.dispose()
    if (!merged) throw new Error('Sera modeli hazırlanamadı.')
    return merged
  }
}

export type BotanicalArt = {
  base: T.BufferGeometry
  head: T.BufferGeometry
  glow: T.BufferGeometry
  upgrade: T.BufferGeometry
  lift: number
}
