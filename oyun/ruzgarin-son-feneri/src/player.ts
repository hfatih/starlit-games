import {
  DoubleSide, MathUtils, Mesh, PerspectiveCamera, PlaneGeometry, ShaderMaterial, Vector3,
} from 'three'
import { createAvatar } from './avatar.ts'
import type { InputFrame } from './input.ts'

export interface CollisionBounds {
  minX: number
  maxX: number
  minY: number
  maxY: number
  minZ: number
  maxZ: number
}

interface WalkableWorld {
  floorAt(x: number, z: number): number | undefined
  readonly solids: readonly CollisionBounds[]
}

interface CameraSettings {
  sensitivity: number
  reducedMotion: boolean
}

const radius = 0.285
const height = 1.67
const stepHeight = 0.32
const walkSpeed = 3.8
const followDistance = 5.1
const defaultPitch = 0.26

const angleBetween = (a: number, b: number) => Math.atan2(Math.sin(b - a), Math.cos(b - a))

/** Distance along the line, expressed as a fraction, where it first enters the padded box. */
function hitFraction(start: Vector3, end: Vector3, box: CollisionBounds, pad: number) {
  let entry = 0
  let exit = 1
  const dx = end.x - start.x
  const dy = end.y - start.y
  const dz = end.z - start.z
  const lowX = box.minX - pad
  const highX = box.maxX + pad
  const lowY = box.minY - pad
  const highY = box.maxY + pad
  const lowZ = box.minZ - pad
  const highZ = box.maxZ + pad

  if (Math.abs(dx) < 1e-7) {
    if (start.x < lowX || start.x > highX) return 1
  } else {
    const a = (lowX - start.x) / dx
    const b = (highX - start.x) / dx
    entry = Math.max(entry, Math.min(a, b))
    exit = Math.min(exit, Math.max(a, b))
  }
  if (Math.abs(dy) < 1e-7) {
    if (start.y < lowY || start.y > highY) return 1
  } else {
    const a = (lowY - start.y) / dy
    const b = (highY - start.y) / dy
    entry = Math.max(entry, Math.min(a, b))
    exit = Math.min(exit, Math.max(a, b))
  }
  if (Math.abs(dz) < 1e-7) {
    if (start.z < lowZ || start.z > highZ) return 1
  } else {
    const a = (lowZ - start.z) / dz
    const b = (highZ - start.z) / dz
    entry = Math.max(entry, Math.min(a, b))
    exit = Math.min(exit, Math.max(a, b))
  }
  if (entry >= exit) return 1
  if (entry === 0 && pad > 0 && exit < 1) {
    // A contact can begin inside the camera's padded shell. Keep the actual obstacle solid.
    return hitFraction(start, end, box, 0)
  }
  return entry
}

function makeContactShadow() {
  const geometry = new PlaneGeometry(1.41, 1.25)
  geometry.rotateX(-Math.PI / 2)
  const material = new ShaderMaterial({
    uniforms: { opacity: { value: 0.33 } },
    vertexShader: `varying vec2 coord;
      void main() {
        coord = uv * 2.0 - 1.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `uniform float opacity;
      varying vec2 coord;
      void main() {
        float fade = 1.0 - smoothstep(0.0, 1.0, length(coord));
        gl_FragColor = vec4(vec3(0.033, 0.05, 0.043), fade * fade * opacity);
      }`,
    transparent: true,
    depthWrite: false,
    side: DoubleSide,
  })
  const shadow = new Mesh(geometry, material)
  shadow.position.y = 0.025
  return shadow
}

export class Player {
  private readonly avatar = createAvatar()
  private readonly camera: PerspectiveCamera
  private readonly world: WalkableWorld
  readonly model = this.avatar.model
  readonly position = this.model.position
  private readonly shadow = makeContactShadow()
  private readonly velocity = new Vector3()
  private readonly eye = new Vector3()
  private readonly focus = new Vector3()
  private readonly desired = new Vector3()
  private readonly target = new Vector3()
  private readonly aim = new Vector3()
  private focusReady = false
  private cameraDistance = followDistance
  private facing = 0
  private fallTime = 0
  private stepPhase = 0
  private stride = 0
  private idleTime = 0
  private gestureTime = 0
  private gestureAngle = 0
  private pitch = defaultPitch
  yaw = Math.PI
  grounded = true
  fell = false
  speed = 0

  constructor(camera: PerspectiveCamera, world: WalkableWorld) {
    this.camera = camera
    this.world = world
    this.model.add(this.shadow)
  }

  reset(x: number, y: number, z: number, yaw = Math.PI) {
    this.position.set(x, y, z)
    this.yaw = yaw
    this.facing = yaw + Math.PI
    this.avatar.body.rotation.set(0, this.facing, 0)
    this.pitch = defaultPitch
    this.grounded = true
    this.fell = false
    this.fallTime = 0
    this.gestureTime = 0
    this.focusReady = false
    this.cameraDistance = followDistance
    this.avatar.body.visible = true
    this.shadow.visible = true
    this.clearMotion()
    this.animate(0, false, true)
  }

  clearMotion() {
    this.velocity.set(0, 0, 0)
    this.speed = 0
    this.stride = 0
  }

  step(dt: number, input: Pick<InputFrame, 'moveX' | 'moveY'>) {
    if (this.fell || dt <= 0) return
    const moveLength = Math.max(1, Math.hypot(input.moveX, input.moveY))
    const x = input.moveX / moveLength
    const y = input.moveY / moveLength
    const sin = Math.sin(this.yaw)
    const cos = Math.cos(this.yaw)
    const acceleration = x || y ? 12 : 18
    const steer = this.grounded ? acceleration : acceleration * 0.22
    this.velocity.x = MathUtils.damp(this.velocity.x, (x * cos - y * sin) * walkSpeed, steer, dt)
    this.velocity.z = MathUtils.damp(this.velocity.z, (-x * sin - y * cos) * walkSpeed, steer, dt)
    const startX = this.position.x
    const startZ = this.position.z
    this.moveAxis(dt * this.velocity.x, 'x')
    this.moveAxis(dt * this.velocity.z, 'z')
    this.speed = Math.hypot(this.position.x - startX, this.position.z - startZ) / dt
    if (this.speed > 0.04) {
      const facing = Math.atan2(this.position.x - startX, this.position.z - startZ)
      this.facing += angleBetween(this.facing, facing) * (1 - Math.exp(-16 * dt))
    }
    this.updateFloor(dt)
  }

  private moveAxis(distance: number, axis: 'x' | 'z') {
    if (Math.abs(distance) < 1e-6) return
    const x = this.position.x + (axis === 'x' ? distance : 0)
    const z = this.position.z + (axis === 'z' ? distance : 0)
    const newFloor = this.world.floorAt(x, z)
    const feet = this.position.y
    const stepFits = newFloor === undefined || newFloor <= feet + stepHeight
    const collisionY = newFloor === undefined || !stepFits ? feet : Math.max(feet, newFloor)
    if (stepFits && !this.blockedAt(x, collisionY, z)) {
      this.position[axis] += distance
      if (this.grounded && newFloor !== undefined && Math.abs(newFloor - feet) < stepHeight) {
        this.position.y = newFloor
      }
    } else {
      this.velocity[axis] = 0
    }
  }

  private blockedAt(x: number, y: number, z: number) {
    for (const solid of this.world.solids) {
      if (solid.maxY <= y + 0.055 || solid.minY >= y + height) continue
      const dx = x - MathUtils.clamp(x, solid.minX, solid.maxX)
      const dz = z - MathUtils.clamp(z, solid.minZ, solid.maxZ)
      if (dx * dx + dz * dz < radius * radius) return true
    }
    return false
  }

  private updateFloor(dt: number) {
    const floor = this.world.floorAt(this.position.x, this.position.z)
    if (this.grounded && (floor === undefined || this.position.y - floor > stepHeight)) {
      this.grounded = false
    }
    if (this.grounded && floor !== undefined) {
      this.position.y = floor
      return
    }
    this.velocity.y -= 13 * dt
    this.position.y += this.velocity.y * dt
    this.fallTime += dt
    if (floor !== undefined && this.position.y <= floor && this.position.y >= floor - 0.17) {
      this.position.y = floor
      this.velocity.y = 0
      this.fallTime = 0
      this.grounded = true
    } else if (this.position.y < -0.15 || this.fallTime > 0.82) {
      this.fell = true
      this.speed = 0
    }
    this.shadow.visible = this.grounded
  }

  render(dt: number, input: Pick<InputFrame, 'orbitX' | 'orbitY' | 'turn'>, settings: CameraSettings, activeMovement = true, instant = false) {
    const sensitivity = MathUtils.clamp(settings.sensitivity, 0.2, 3)
    this.yaw += input.orbitX * 0.0045 * sensitivity + input.turn * 1.7 * sensitivity * dt
    this.pitch = MathUtils.clamp(this.pitch - input.orbitY * 0.0037 * sensitivity, -0.245, 0.98)
    this.animate(dt, activeMovement, settings.reducedMotion)

    const sin = Math.sin(this.yaw)
    const cos = Math.cos(this.yaw)
    const up = Math.sin(this.pitch)
    const flat = Math.cos(this.pitch)
    const d = followDistance
    const shoulder = 0.39
    this.eye.copy(this.position)
    this.eye.y += 1.28
    this.target.copy(this.eye).add(this.aim.set(cos * shoulder, 0, -sin * shoulder))
    let shoulderClearance = 1
    for (const solid of this.world.solids) {
      shoulderClearance = Math.min(shoulderClearance, hitFraction(this.eye, this.target, solid, 0.1))
    }
    this.target.lerp(this.eye, 1 - shoulderClearance * 0.98)
    if (!this.focusReady || instant || settings.reducedMotion) {
      this.focus.copy(this.target)
      this.focusReady = true
    } else {
      this.focus.lerp(this.target, 1 - Math.exp(-15 * dt))
    }
    this.desired.copy(this.focus).add(this.aim.set(sin * flat * d, up * d, cos * flat * d))
    const reachable = Math.max(0.09, this.cameraFraction() * d - 0.045)
    if (instant || settings.reducedMotion || reachable < this.cameraDistance) {
      this.cameraDistance = reachable
    } else {
      this.cameraDistance = MathUtils.damp(this.cameraDistance, reachable, 7, dt)
    }
    this.camera.position.copy(this.focus).lerp(this.desired, this.cameraDistance / d)
    this.camera.lookAt(this.focus)
    this.avatar.body.visible = this.cameraDistance > 0.86
  }

  private cameraFraction() {
    let nearest = 1
    for (const solid of this.world.solids) {
      nearest = Math.min(nearest, hitFraction(this.focus, this.desired, solid, 0.23))
    }
    for (let i = 1; i < 16 && i / 15 < nearest; i++) {
      this.target.copy(this.focus).lerp(this.desired, i / 15)
      const floor = this.world.floorAt(this.target.x, this.target.z)
      if (floor !== undefined && floor + 0.15 > this.target.y) return (i - 1) / 15
    }
    return nearest
  }

  canSee(target: Vector3) {
    this.eye.copy(this.position)
    this.eye.y += 1.13
    const tolerance = Math.min(0.45, 0.18 / this.eye.distanceTo(target))
    for (const solid of this.world.solids) {
      if (hitFraction(this.eye, target, solid, 0) < 1 - tolerance) return false
    }
    return true
  }

  lookToward(target: Vector3) {
    const worldAngle = Math.atan2(target.x - this.position.x, target.z - this.position.z)
    this.gestureAngle = MathUtils.clamp(angleBetween(this.facing, worldAngle), -0.54, 0.54)
    this.gestureTime = 0.72
  }

  animate(dt: number, activeMovement: boolean, reducedMotion: boolean) {
    const moving = activeMovement && this.grounded ? this.speed / walkSpeed : 0
    this.stride = MathUtils.damp(this.stride, MathUtils.clamp(moving, 0, 1), 15, dt)
    this.idleTime += dt
    this.stepPhase += dt * (1.9 + 9.1 * this.stride)
    this.gestureTime = Math.max(0, this.gestureTime - dt)

    const { body, head, bag, coatTail, leftArm, rightArm, leftLeg, rightLeg } = this.avatar
    const walk = Math.sin(this.stepPhase) * this.stride
    const sway = reducedMotion ? 0 : Math.sin(this.idleTime * 2.24)
    const breathing = reducedMotion ? 0 : Math.sin(this.idleTime * 3.12) * 0.011
    const lift = Math.abs(walk) * 0.027
    body.position.set(sway * 0.009, breathing + lift + 0.009, 0)
    body.rotation.set(this.stride * 0.07, this.facing, walk * 0.049 + sway * 0.009)
    leftLeg.rotation.x = walk * 0.47
    rightLeg.rotation.x = -walk * 0.47
    leftArm.rotation.x = -walk * 0.39
    rightArm.rotation.x = walk * 0.39
    leftArm.rotation.z = -0.19 - sway * 0.016
    rightArm.rotation.z = 0.19 + sway * 0.016
    coatTail.rotation.x = -0.075 - this.stride * 0.2 - sway * 0.038
    coatTail.rotation.z = walk * 0.052 + sway * 0.027
    bag.rotation.x = walk * 0.114
    bag.rotation.z = -0.055 + walk * 0.087 + sway * 0.024
    const glance = reducedMotion ? 0 : Math.sin(Math.PI * this.gestureTime / 0.72)
    head.rotation.y = this.gestureAngle * glance
    head.rotation.z = -walk * 0.049
    if (!activeMovement) body.visible = true
  }

  setHighQuality(high: boolean) {
    this.shadow.material.uniforms.opacity.value = high ? 0.23 : 0.38
  }

  dispose() {
    this.shadow.geometry.dispose()
    this.shadow.material.dispose()
    this.shadow.removeFromParent()
    this.avatar.dispose()
  }
}
