import {
  CELL_SIZE, CORE_CELL, INITIAL_CORE, INITIAL_SEEDS, MIRROR_INTERVAL, PATHS, PLANTS,
  ROBOTS, SELL_FRACTION, SLOT_BY_ID, SLOTS, WAVES, WAVE_REWARD,
  type GridPoint, type Lane, type PlantType, type RobotType, type SlotId,
} from './data.ts'

export const STEP_SECONDS = 1 / 60

export interface Plant { type: PlantType; level: 1 | 2; cooldown: number; invested: number }
export interface Robot {
  id: number; type: RobotType; lane: Lane; hp: number; distance: number; remaining: number
  x: number; z: number; yaw: number; slow: number; slowTime: number; phaseTwo: boolean
}
export interface GardenState {
  mode: 'preparation' | 'wave' | 'won' | 'lost'; wave: number; seeds: number; core: number
  mirror: Lane; plants: Partial<Record<SlotId, Plant>>; stats: { stopped: number; escaped: number }
  robots: Robot[]; pending: number; waveTime: number
}
export interface Preparation {
  wave: number; seeds: number; core: number; mirror: Lane
  plants: Partial<Record<SlotId, { type: PlantType; level: 1 | 2 }>>
  stats: { stopped: number; escaped: number }
}
export interface HitPoint { id: number; x: number; z: number; type: RobotType }
export type SimulationEvent =
  | { type: 'attack'; slot: SlotId; plant: PlantType; targets: HitPoint[]; radius: number }
  | { type: 'stopped' | 'escaped' | 'phase'; robot: HitPoint }
  | { type: 'wave-started' | 'wave-completed' | 'won' | 'lost'; wave: number }
  | { type: 'mirror'; lane: Lane }

function worldPoint([x, z]: GridPoint): GridPoint { return [x * CELL_SIZE, z * CELL_SIZE] }
const paths = Object.fromEntries(Object.entries(PATHS).map(([lane, cells]) => {
  const points = cells.map(worldPoint)
  const lengths = [0]
  for (let i = 1; i < points.length; i++) lengths.push(lengths[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]))
  return [lane, { points, lengths, total: lengths.at(-1)! }]
})) as Record<Lane, { points: GridPoint[]; lengths: number[]; total: number }>

function pointAt(lane: Lane, distance: number) {
  const path = paths[lane]
  for (let i = 1; i < path.points.length; i++) {
    if (distance > path.lengths[i]) continue
    const [x0, z0] = path.points[i - 1], [x1, z1] = path.points[i]
    const length = path.lengths[i] - path.lengths[i - 1]
    const t = Math.min(1, (distance - path.lengths[i - 1]) / length)
    return { x: x0 + (x1 - x0) * t, z: z0 + (z1 - z0) * t, yaw: Math.atan2(x1 - x0, z1 - z0) }
  }
  const [x, z] = path.points.at(-1)!
  return { x, z, yaw: 0 }
}

function copyPreparation(prep: Preparation): Preparation {
  return { ...prep, plants: Object.fromEntries(Object.entries(prep.plants).map(([id, plant]) => [id, { ...plant }])) as Preparation['plants'], stats: { ...prep.stats } }
}
function validPreparation(prep?: Preparation | null): Preparation {
  if (!prep || !Number.isInteger(prep.wave) || prep.wave < 1 || prep.wave > WAVES.length
    || !Number.isFinite(prep.seeds) || prep.seeds < 0 || !Number.isFinite(prep.core) || prep.core <= 0 || prep.core > INITIAL_CORE
    || (prep.mirror !== 'A' && prep.mirror !== 'B')) {
    return { wave: 1, seeds: INITIAL_SEEDS, core: INITIAL_CORE, mirror: 'A', plants: {}, stats: { stopped: 0, escaped: 0 } }
  }
  const plants: Preparation['plants'] = {}
  for (const slot of SLOTS) {
    const item = prep.plants?.[slot.id]
    if (item && item.type in PLANTS && (item.level === 1 || item.level === 2)) plants[slot.id] = { ...item }
  }
  return {
    wave: prep.wave, seeds: Math.floor(prep.seeds), core: prep.core, mirror: prep.mirror, plants,
    stats: { stopped: Math.max(0, Math.floor(prep.stats?.stopped || 0)), escaped: Math.max(0, Math.floor(prep.stats?.escaped || 0)) },
  }
}

export function attackInterval(type: PlantType, level: 1 | 2, slot: SlotId, mirror: Lane): number {
  const region = SLOT_BY_ID[slot].region
  const base = PLANTS[type].levels[level - 1].interval
  return region === mirror ? base * MIRROR_INTERVAL : base
}
export function sellValue(plant: Pick<Plant, 'invested'>): number { return Math.floor(plant.invested * SELL_FRACTION) }
export function waveName(wave: number): string { return WAVES[wave - 1]?.name ?? 'Bitti' }
export function wavePreview(wave: number) { return WAVES[wave - 1]?.groups.map(({ lane, type, count }) => ({ lane, type, count })) ?? [] }

export class Simulation {
  state: GardenState
  private prep: Preparation
  private spawned: number[] = []
  private nextId = 1
  private events: SimulationEvent[] = []
  private completed = false

  constructor(preparation?: Preparation | null) {
    this.prep = validPreparation(preparation)
    this.state = this.makeState(this.prep)
  }

  plant(slot: SlotId, type: PlantType): boolean {
    if (!this.preparing() || !SLOT_BY_ID[slot] || this.state.plants[slot] || !(type in PLANTS) || this.state.seeds < PLANTS[type].cost) return false
    this.state.seeds -= PLANTS[type].cost
    this.state.plants[slot] = { type, level: 1, cooldown: 0, invested: PLANTS[type].cost }
    this.saveCurrentPreparation()
    return true
  }

  upgrade(slot: SlotId): boolean {
    const plant = this.state.plants[slot]
    if (!this.preparing() || !SLOT_BY_ID[slot] || !plant || plant.level !== 1) return false
    const price = PLANTS[plant.type].upgradeCost
    if (this.state.seeds < price) return false
    this.state.seeds -= price
    plant.level = 2
    plant.invested += price
    this.saveCurrentPreparation()
    return true
  }

  sell(slot: SlotId): boolean {
    const plant = this.state.plants[slot]
    if (!this.preparing() || !SLOT_BY_ID[slot] || !plant) return false
    this.state.seeds += sellValue(plant)
    delete this.state.plants[slot]
    this.saveCurrentPreparation()
    return true
  }

  setMirror(lane: Lane): boolean {
    if (!this.preparing() || (lane !== 'A' && lane !== 'B') || lane === this.state.mirror) return false
    this.state.mirror = lane
    this.events.push({ type: 'mirror', lane })
    this.saveCurrentPreparation()
    return true
  }

  startWave(): boolean {
    if (!this.preparing()) return false
    this.saveCurrentPreparation()
    this.state.mode = 'wave'
    this.state.pending = WAVES[this.state.wave - 1].groups.reduce((sum, group) => sum + group.count, 0)
    this.state.waveTime = 0
    this.state.robots = []
    this.spawned = WAVES[this.state.wave - 1].groups.map(() => 0)
    this.completed = false
    for (const plant of Object.values(this.state.plants)) if (plant) plant.cooldown = 0
    this.events.push({ type: 'wave-started', wave: this.state.wave })
    return true
  }

  step(): void {
    if (this.state.mode !== 'wave') return
    this.state.waveTime += STEP_SECONDS
    this.spawnDue()
    this.moveRobots()
    this.plantAttacks()
    this.resolveArrivals()
    this.completeWave()
  }

  snapshot(): Preparation {
    if (this.state.mode === 'preparation') this.saveCurrentPreparation()
    return copyPreparation(this.prep)
  }
  drainEvents(): SimulationEvent[] { const events = this.events; this.events = []; return events }

  private preparing() { return this.state.mode === 'preparation' && this.state.wave <= WAVES.length }
  private saveCurrentPreparation() {
    if (this.state.mode !== 'preparation') return false
    this.prep = {
      wave: this.state.wave, seeds: this.state.seeds, core: this.state.core, mirror: this.state.mirror,
      plants: Object.fromEntries(Object.entries(this.state.plants).map(([id, plant]) => [id, { type: plant!.type, level: plant!.level }])) as Preparation['plants'],
      stats: { ...this.state.stats },
    }
    return true
  }
  private makeState(prep: Preparation): GardenState {
    const plants: GardenState['plants'] = {}
    for (const [slot, item] of Object.entries(prep.plants) as [SlotId, NonNullable<Preparation['plants'][SlotId]>][]) {
      plants[slot] = { ...item, cooldown: 0, invested: PLANTS[item.type].cost + (item.level === 2 ? PLANTS[item.type].upgradeCost : 0) }
    }
    return { ...prep, mode: 'preparation', plants, stats: { ...prep.stats }, robots: [], pending: 0, waveTime: 0 }
  }
  private spawnDue() {
    const groups = WAVES[this.state.wave - 1].groups
    for (let index = 0; index < groups.length; index++) {
      const group = groups[index]
      let count = this.spawned[index]
      while (count < group.count && group.start + count * group.interval <= this.state.waveTime + 1e-8) {
        const start = pointAt(group.lane, 0)
        this.state.robots.push({
          id: this.nextId++, type: group.type, lane: group.lane, hp: ROBOTS[group.type].hp,
          distance: 0, remaining: paths[group.lane].total, ...start, slow: 0, slowTime: 0, phaseTwo: false,
        })
        count++
        this.state.pending--
      }
      this.spawned[index] = count
    }
  }
  private moveRobots() {
    for (const robot of this.state.robots) {
      if (robot.slowTime > 0) {
        robot.slowTime = Math.max(0, robot.slowTime - STEP_SECONDS)
        if (robot.slowTime === 0) robot.slow = 0
      }
      const enemy = ROBOTS[robot.type]
      const slow = robot.slow * (robot.type === 'H' ? (enemy.slowFactor ?? 1) : 1)
      robot.distance = Math.min(paths[robot.lane].total, robot.distance + enemy.speed * (robot.phaseTwo ? (enemy.phaseSpeed ?? 1) : 1) * (1 - slow) * STEP_SECONDS)
      robot.remaining = paths[robot.lane].total - robot.distance
      Object.assign(robot, pointAt(robot.lane, robot.distance))
    }
  }
  private plantAttacks() {
    for (const slot of SLOTS) {
      const plant = this.state.plants[slot.id]
      if (!plant) continue
      plant.cooldown = Math.max(0, plant.cooldown - STEP_SECONDS)
      if (plant.cooldown > 1e-8) continue
      const info = PLANTS[plant.type].levels[plant.level - 1]
      const [x, z] = worldPoint(slot.cell)
      const inRange = this.state.robots.filter(robot => robot.hp > 0 && Math.hypot(robot.x - x, robot.z - z) <= info.range)
        .sort((a, b) => a.remaining - b.remaining || a.id - b.id)
      const targets = inRange.slice(0, info.maxTargets ?? 1)
      if (!targets.length) continue
      plant.cooldown = attackInterval(plant.type, plant.level, slot.id, this.state.mirror)
      const primary = targets[0]
      const impacted = plant.type === 'mushroom'
        ? this.state.robots.filter(robot => robot.hp > 0 && Math.hypot(robot.x - primary.x, robot.z - primary.z) <= (info.radius ?? 0))
        : targets
      const points = impacted.map(({ id, x: hitX, z: hitZ, type }) => ({ id, x: hitX, z: hitZ, type }))
      for (const robot of impacted) this.damage(robot, plant.type, info.damage)
      if (plant.type === 'fern') for (const robot of targets) this.applySlow(robot, info.slow!, info.slowDuration!)
      this.events.push({ type: 'attack', slot: slot.id, plant: plant.type, targets: plant.type === 'mushroom' ? [{ id: primary.id, x: primary.x, z: primary.z, type: primary.type }] : points, radius: info.radius ?? 0 })
    }
    this.state.robots = this.state.robots.filter(robot => robot.hp > 0)
  }
  private damage(robot: Robot, plant: PlantType, damage: number) {
    robot.hp -= damage * (robot.type === 'Z' && plant === 'needle' ? (ROBOTS.Z.needleResistance ?? 1) : 1)
    if (!robot.phaseTwo && robot.type === 'H' && robot.hp <= ROBOTS.H.hp / 2) {
      robot.phaseTwo = true
      this.events.push({ type: 'phase', robot: this.hitPoint(robot) })
    }
    if (robot.hp <= 0) {
      this.state.seeds += ROBOTS[robot.type].reward
      this.state.stats.stopped++
      this.events.push({ type: 'stopped', robot: this.hitPoint(robot) })
    }
  }
  private hitPoint(robot: Robot): HitPoint { return { id: robot.id, type: robot.type, x: robot.x, z: robot.z } }
  private applySlow(robot: Robot, strength: number, duration: number) {
    if (strength >= robot.slow) {
      robot.slow = strength
      robot.slowTime = duration
    }
  }
  private resolveArrivals() {
    const arrived = this.state.robots.filter(robot => robot.remaining <= 1e-8)
    for (const robot of arrived) {
      this.state.core = Math.max(0, this.state.core - ROBOTS[robot.type].coreDamage)
      this.state.stats.escaped++
      this.events.push({ type: 'escaped', robot: this.hitPoint(robot) })
    }
    if (arrived.length) this.state.robots = this.state.robots.filter(robot => robot.remaining > 1e-8)
    if (this.state.core <= 0) {
      this.state.mode = 'lost'
      this.state.pending = 0
      this.events.push({ type: 'lost', wave: this.state.wave })
    }
  }
  private completeWave() {
    if (this.completed || this.state.mode !== 'wave' || this.state.pending || this.state.robots.length) return
    this.completed = true
    const wave = this.state.wave
    this.events.push({ type: 'wave-completed', wave })
    if (wave === WAVES.length) {
      this.state.mode = 'won'
      this.events.push({ type: 'won', wave })
    } else {
      this.state.seeds += WAVE_REWARD
      this.state.wave++
      this.state.mode = 'preparation'
      this.state.pending = 0
      this.state.waveTime = 0
      this.saveCurrentPreparation()
    }
  }
}
