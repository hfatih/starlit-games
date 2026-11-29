export const WIND_MARKS = ['I', 'II', 'III'] as const
export const WIND_SYMBOLS = [
  { name: 'Boş', glyph: '○' },
  { name: 'Kuş', glyph: '⌁' },
  { name: 'Dalga', glyph: '≈' },
  { name: 'Kabuk', glyph: '◈' },
] as const
export const WIND_SOLUTION = [3, 1, 2] as const

export const PRISM_IDS = ['A', 'B', 'C'] as const
export type PrismId = typeof PRISM_IDS[number]
export type Direction = 'east' | 'north' | 'west' | 'south'
export type Point = readonly [x: number, z: number]

export const DIRECTION_VECTOR = {
  east: [1, 0],
  north: [0, 1],
  west: [-1, 0],
  south: [0, -1],
} as const satisfies Record<Direction, Point>

export const DIRECTION_NAMES = {
  east: 'Doğu',
  north: 'Kuzey',
  west: 'Batı',
  south: 'Güney',
} as const satisfies Record<Direction, string>

export const PRISM_POINTS = {
  source: [-8, 0],
  A: [-4, 0],
  B: [-4, 5],
  C: [3, 5],
  receiver: [3, 2],
} as const satisfies Record<string, Point>

export const PRISM_DIRECTIONS = {
  A: ['east', 'north', 'west', 'south'],
  B: ['north', 'west', 'east', 'south'],
  C: ['east', 'north', 'west', 'south'],
} as const satisfies Record<PrismId, readonly Direction[]>

export const PRISM_SOLUTION = [1, 2, 3] as const
export const CISTERN_WALLS = { west: -8.7, east: 8.7, south: -5.7, north: 8.7 } as const

export const BELL_IDS = ['star', 'shell', 'gull'] as const
export type BellId = typeof BELL_IDS[number]
export const BELL_ORDER: readonly BellId[] = ['shell', 'gull', 'star']
export const BELL_NAMES = { star: 'Yıldız', shell: 'Kabuk', gull: 'Martı' } as const
export const BELL_GLYPHS = { star: '✶', shell: '◈', gull: '⌁' } as const
export const BELL_TONES = { star: 329.63, shell: 174.61, gull: 246.94 } as const

export type Stage = 'wind' | 'light' | 'bells' | 'lighthouse' | 'complete'

export const OBJECTIVES: Record<Stage, string> = {
  wind: 'Rüzgâr terasına çık.',
  light: 'Sarnıçtaki ışığı alıcıya ulaştır.',
  bells: 'Çanları doğru sırada çal.',
  lighthouse: 'Fenerin merceğini çalıştır.',
  complete: 'Fener yeniden yanıyor.',
}

export const HINTS: Record<Stage, readonly [string, string, string]> = {
  wind: [
    'Korkuluk dikmelerindeki işaretler, kaidelerdeki sayılarla eşleşiyor.',
    'Terasın girişindeki üç dikmenin önüne yaklaş. Her dikmede bir Roma rakamı ve kabartma var.',
    'I numarayı Kabuk, II numarayı Kuş, III numarayı Dalga konumuna çevir.',
  ],
  light: [
    'Önce A’nın çıkış ışığını B’ye ulaştır. Aydınlanmayan prizma ışığı ileri gönderemez.',
    'Girişteki zemin planında kaynağı, prizmaları ve alıcıyı bul. Her prizmanın oku ışığın çıkış yönünü gösteriyor.',
    'A’yı 1’e (Kuzey), B’yi 2’ye (Doğu), C’yi 3’e (Güney) çevir.',
  ],
  bells: [
    'Merdivenin en alt basamağından başla. Her basamak bir çanı gösteriyor.',
    'Fener kapısına çıkan merdivenin ön yüzlerine bak. Çanların üzerindeki kabartmalar bu işaretlerle eşleşiyor.',
    'Önce Kabuk, sonra Martı, en son Yıldız çanını çal.',
  ],
  lighthouse: [
    'Fenerin açık kapısından gir ve merceğin yanındaki kumanda koluna yaklaş.',
    'Fener odasında merceğin altında bakır bir kumanda kolu var.',
    'Kumanda koluna yaklaş ve “Feneri yak” etkileşimini kullan.',
  ],
  complete: [
    'Kıyıya dönüp ışığı açık bir yerden izleyebilirsin.',
    'Teras ile sarnıç arasındaki yan patika seyir çıkıntısına gidiyor.',
    'Seyir çıkıntısında eski fener bekçisinin bir notu var.',
  ],
}

export interface Progress {
  wind: boolean
  light: boolean
  bells: boolean
  lighthouse: boolean
}

type Setting = 0 | 1 | 2 | 3
type Triple = readonly [Setting, Setting, Setting]

export interface PuzzleState {
  wind: Triple
  prism: Triple
  bells: number
  progress: Progress
}

interface MoveResult {
  state: PuzzleState
  moved: boolean
  solved: boolean
}

type Optic = keyof typeof PRISM_POINTS

export interface LightSegment {
  from: Point
  to: Point
  fromId: Optic
  hit: Optic | 'wall'
}

export interface LightPath {
  segments: LightSegment[]
  reachedReceiver: boolean
}

const INITIAL_PROGRESS: Readonly<Progress> = { wind: false, light: false, bells: false, lighthouse: false }
const NEUTRAL = [0, 0, 0] as const
const OPTICS = ['source', ...PRISM_IDS, 'receiver'] as const
const CYCLE = [1, 2, 3, 0] as const

export function createPuzzles(progress: Readonly<Progress> = INITIAL_PROGRESS): PuzzleState {
  return {
    wind: progress.wind ? WIND_SOLUTION : NEUTRAL,
    prism: progress.light ? PRISM_SOLUTION : NEUTRAL,
    bells: progress.bells ? BELL_ORDER.length : 0,
    progress: { ...progress },
  }
}

export function stageOf(progress: Readonly<Progress>): Stage {
  if (!progress.wind) return 'wind'
  if (!progress.light) return 'light'
  if (!progress.bells) return 'bells'
  return progress.lighthouse ? 'complete' : 'lighthouse'
}

function rotate(current: Triple, index: number): Triple | null {
  if (index !== 0 && index !== 1 && index !== 2) return null
  const next: [Setting, Setting, Setting] = [...current]
  next[index] = CYCLE[current[index]]
  return next
}

export function turnWind(state: PuzzleState, index: number): MoveResult {
  const wind = state.progress.wind ? null : rotate(state.wind, index)
  if (!wind) return { state, moved: false, solved: false }

  const solved = wind.every((value, position) => value === WIND_SOLUTION[position])
  const progress = solved ? { ...state.progress, wind: true } : state.progress
  return { state: { ...state, wind, progress }, moved: true, solved }
}

function shoot(fromId: PrismId, direction: Direction): LightSegment {
  const from = PRISM_POINTS[fromId]
  const [dx, dz] = DIRECTION_VECTOR[direction]
  const wall = CISTERN_WALLS[direction]
  let to: Point = dx !== 0 ? [wall, from[1]] : [from[0], wall]
  let nearest = Math.abs(dx !== 0 ? wall - from[0] : wall - from[1])
  let hit: LightSegment['hit'] = 'wall'

  for (const id of OPTICS) {
    const point = PRISM_POINTS[id]
    const offsetX = point[0] - from[0]
    const offsetZ = point[1] - from[1]
    const isOnAxis = dx !== 0 ? offsetZ === 0 : offsetX === 0
    const distance = offsetX * dx + offsetZ * dz
    if (isOnAxis && distance > 0 && distance < nearest) {
      hit = id
      to = point
      nearest = distance
    }
  }

  return { from, to, fromId, hit }
}

export function traceLight(prism: readonly number[]): LightPath {
  const segments: LightSegment[] = [
    { from: PRISM_POINTS.source, to: PRISM_POINTS.A, fromId: 'source', hit: 'A' },
  ]
  const visited = new Set<PrismId>()
  let current: PrismId = 'A'

  while (!visited.has(current)) {
    visited.add(current)
    const direction = PRISM_DIRECTIONS[current][prism[PRISM_IDS.indexOf(current)] ?? 0]
    if (!direction) break

    const segment = shoot(current, direction)
    segments.push(segment)
    const hit = segment.hit
    if (hit === 'receiver') return { segments, reachedReceiver: true }
    if (hit === 'source' || hit === 'wall') break
    current = hit
  }

  return { segments, reachedReceiver: false }
}

export function turnPrism(state: PuzzleState, index: number): MoveResult {
  const prism = state.progress.wind && !state.progress.light ? rotate(state.prism, index) : null
  if (!prism) return { state, moved: false, solved: false }

  const solved = traceLight(prism).reachedReceiver
  const progress = solved ? { ...state.progress, light: true } : state.progress
  return { state: { ...state, prism, progress }, moved: true, solved }
}

export function ringBell(state: PuzzleState, bell: BellId): MoveResult & { wrong: boolean } {
  if (!state.progress.light || state.progress.bells) return { state, moved: false, solved: false, wrong: false }

  const wrong = BELL_ORDER[state.bells] !== bell
  const bells = wrong ? 0 : state.bells + 1
  const solved = bells === BELL_ORDER.length
  const progress = solved ? { ...state.progress, bells: true } : state.progress
  return { state: { ...state, bells, progress }, moved: true, solved, wrong }
}

export function lightLighthouse(state: PuzzleState): MoveResult {
  if (!state.progress.bells || state.progress.lighthouse) return { state, moved: false, solved: false }

  return { state: { ...state, progress: { ...state.progress, lighthouse: true } }, moved: true, solved: true }
}
