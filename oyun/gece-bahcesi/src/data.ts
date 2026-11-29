export const LANES = ['A', 'B'] as const
export type Lane = typeof LANES[number]
export type GridPoint = readonly [x: number, z: number]
export type SlotId = `Y${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12}`
export type PlantLevelNumber = 1 | 2

export const INITIAL_CORE = 20
export const INITIAL_SEEDS = 160
export const WAVE_REWARD = 25
export const SELL_FRACTION = 0.65
export const MIRROR_INTERVAL = 0.8
export const MAP_WIDTH = 11
export const MAP_HEIGHT = 9
export const CELL_SIZE = 2

export const LANE_INFO = {
  A: { name: 'Yaprak', symbol: '🍃' },
  B: { name: 'Damla', symbol: '💧' },
} as const satisfies Record<Lane, { name: string; symbol: string }>

export const MERGE_CELL = [5, 5] as const
export const CORE_CELL = [10, 5] as const

export const PATHS = {
  A: [[0, 2], [3, 2], [3, 4], [5, 4], MERGE_CELL, CORE_CELL],
  B: [[0, 7], [2, 7], [2, 6], [4, 6], [4, 5], MERGE_CELL, CORE_CELL],
} as const satisfies Record<Lane, readonly GridPoint[]>

export function worldPoint([x, z]: GridPoint): GridPoint {
  return [x * CELL_SIZE, z * CELL_SIZE]
}

export interface Slot {
  id: SlotId
  cell: GridPoint
  region: Lane | 'shared'
}

export const SLOTS: readonly Slot[] = [
  { id: 'Y1', cell: [1, 1], region: 'A' },
  { id: 'Y2', cell: [2, 3], region: 'A' },
  { id: 'Y3', cell: [4, 2], region: 'A' },
  { id: 'Y4', cell: [4, 3], region: 'A' },
  { id: 'Y5', cell: [1, 6], region: 'B' },
  { id: 'Y6', cell: [2, 8], region: 'B' },
  { id: 'Y7', cell: [3, 5], region: 'B' },
  { id: 'Y8', cell: [3, 7], region: 'B' },
  { id: 'Y9', cell: [5, 6], region: 'shared' },
  { id: 'Y10', cell: [6, 4], region: 'shared' },
  { id: 'Y11', cell: [7, 6], region: 'shared' },
  { id: 'Y12', cell: [8, 4], region: 'shared' },
]

export const SLOT_BY_ID = Object.fromEntries(SLOTS.map(slot => [slot.id, slot])) as Record<SlotId, Slot>

export const PLANT_TYPES = ['needle', 'fern', 'mushroom'] as const
export type PlantType = typeof PLANT_TYPES[number]

export interface PlantLevel {
  damage: number
  interval: number
  range: number
  radius?: number
  slow?: number
  slowDuration?: number
  maxTargets?: number
}

export interface PlantDefinition {
  name: string
  description: string
  cost: number
  upgradeCost: number
  levels: readonly [PlantLevel, PlantLevel]
}

export const PLANTS: Record<PlantType, PlantDefinition> = {
  needle: {
    name: 'İğne Çiçeği', description: 'Öne geçen robota hızlı ve isabetli iğneler atar.', cost: 60, upgradeCost: 48,
    levels: [{ damage: 14, interval: 0.70, range: 5 }, { damage: 20, interval: 0.64, range: 5.4 }],
  },
  fern: {
    name: 'Sis Eğreltisi', description: 'En fazla dört robotu sisle yavaşlatır.', cost: 45, upgradeCost: 42,
    levels: [
      { damage: 4, interval: 1.15, range: 4.3, slow: 0.32, slowDuration: 1.6, maxTargets: 4 },
      { damage: 6, interval: 1.05, range: 4.9, slow: 0.40, slowDuration: 1.8, maxTargets: 4 },
    ],
  },
  mushroom: {
    name: 'Fener Mantarı', description: 'Hedefin çevresindeki robotlara da sporlarıyla hasar verir.', cost: 85, upgradeCost: 62,
    levels: [{ damage: 24, interval: 1.70, range: 5.8, radius: 1.4 }, { damage: 34, interval: 1.55, range: 6.1, radius: 1.65 }],
  },
}

export const ROBOT_TYPES = ['B', 'K', 'Z', 'H'] as const
export type RobotType = typeof ROBOT_TYPES[number]

export interface RobotDefinition {
  name: string
  hp: number
  speed: number
  reward: number
  coreDamage: number
  needleResistance?: number
  slowFactor?: number
  phaseSpeed?: number
}

export const ROBOTS: Record<RobotType, RobotDefinition> = {
  B: { name: 'Böcek', hp: 48, speed: 2.4, reward: 5, coreDamage: 1 },
  K: { name: 'Kıvılcım', hp: 34, speed: 3.6, reward: 5, coreDamage: 1 },
  Z: { name: 'Zırhlı', hp: 150, speed: 1.65, reward: 12, coreDamage: 2, needleResistance: 0.65 },
  H: { name: 'Hasatçı', hp: 1250, speed: 1.45, reward: 40, coreDamage: 7, slowFactor: 0.5, phaseSpeed: 1.2 },
}

export interface SpawnGroup {
  lane: Lane
  type: RobotType
  count: number
  start: number
  interval: number
}

export interface Wave {
  name: string
  groups: readonly SpawnGroup[]
}

function group(lane: Lane, type: RobotType, count: number, start: number, interval: number): SpawnGroup {
  return { lane, type, count, start, interval }
}

export const WAVES: readonly Wave[] = [
  { name: 'İlk Hareket', groups: [group('A', 'B', 6, 0, 1.8), group('B', 'B', 4, 4, 2.2)] },
  { name: 'Hızlı Giriş', groups: [group('B', 'B', 7, 0, 1.45), group('A', 'K', 7, 2.6, 1.3)] },
  { name: 'Zırhlılar', groups: [group('A', 'B', 8, 0, 1.5), group('B', 'B', 6, 4, 1.4), group('B', 'Z', 3, 8, 3)] },
  { name: 'Çift Baskı', groups: [group('A', 'K', 10, 0, 1.05), group('B', 'K', 6, 2, 1.4), group('B', 'Z', 4, 4, 3), group('A', 'Z', 2, 13, 4)] },
  { name: 'Birleşim', groups: [group('A', 'Z', 5, 0, 2.9), group('B', 'B', 10, 1.5, 1.1), group('B', 'K', 8, 10, 1.05)] },
  { name: 'Son Hazırlık', groups: [group('A', 'K', 10, 0, 0.85), group('B', 'Z', 7, 0.8, 2.25), group('A', 'B', 9, 6, 1.3)] },
  { name: 'Hasatçı', groups: [group('A', 'H', 1, 0, 0), group('B', 'K', 10, 1, 1.15), group('A', 'Z', 6, 3, 2.45), group('B', 'Z', 6, 13, 2.1)] },
]
