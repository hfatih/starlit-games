import { ARENAS, TRACKS } from '../data/index.js';

export const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
export const wrap = (x, span = 1) => ((x % span) + span) % span;
export const angle = x => Math.atan2(Math.sin(x), Math.cos(x));
export const near = (a, b, d) => (a.x - b.x) ** 2 + (a.z - b.z) ** 2 < d * d;

export function createLayout(track = TRACKS[0], options = {}) {
  if (typeof track === 'string') track = TRACKS.find(t => t.id === track) || TRACKS[0];
  const arena = typeof options.arena === 'object' ? options.arena :
    ARENAS.find(a => a.id === (options.arenaId || options.arena)) || ARENAS[options.arena || 0] || ARENAS[0];
  const dir = options.reverse ? -1 : 1;
  const flip = options.mirror ? -1 : 1;
  const toT = original => wrap(original * dir);
  const toLane = lane => lane * flip * dir;
  const length = track.length;
  function sample(t, lane = 0) {
    const p = track.sample(wrap(dir * t) * length, toLane(lane));
    return { ...p, x:p.x * flip, tx:p.tx * flip * dir, tz:p.tz * dir, nx:p.nx * dir, nz:p.nz * flip * dir,
      heading:Math.atan2(p.tx * dir * flip, p.tz * dir), curvature:(p.curvature || 0) * dir * flip, slope:(p.slope || 0) * dir };
  }
  function surfaceAt(distance, lane) {
    return track.surfaceAt(wrap(dir * distance, length), toLane(lane));
  }
  return {kind:options.mode === 'battle' ? 'arena' : 'circuit', track, arena, arenaRadius:arena?.radius || 50,
    length, width:track.width / 2, toT, toLane, sample, surfaceAt};
}

export function objectsFor(layout, modifier) {
  let next = 0;
  const pickups = [], hazards = [];
  if (layout.kind === 'arena') {
    const map = layout.arena;
    for (const [kind, arr] of [['box',map.boxes],['coin',map.coins]]) {
      for (const point of arr || []) pickups.push({...point,y:0,heading:0,id:next++,kind,active:true,cooldown:0});
    }
    for (const p of map.obstacles || []) hazards.push({...p,y:0,heading:0,id:next++,kind:p.kind || 'pillar',radius:p.radius || p.r || 2,active:true});
    return {pickups,hazards};
  }
  for (const [kind, arr] of [['box',layout.track.boxes],['coin',layout.track.coins],['pad',layout.track.boosts],
      ['ramp',layout.track.ramps],['token',layout.track.tokens],['hazard',layout.track.hazards]]) {
    for (const raw of arr || []) {
      const t = layout.toT(raw.t), lane = layout.toLane(raw.lane || 0);
      const pose = layout.sample(t, lane);
      const obj = {...raw, ...pose, id:next++, kind:kind === 'hazard' ? raw.kind || 'barrier' : kind, t,lane,
        baseLane:lane, width:raw.width || (kind === 'pad' || kind === 'ramp' ? 4.6 : 2.2),active:true,cooldown:0};
      (kind === 'hazard' ? hazards : pickups).push(obj);
    }
  }
  if (modifier === 'doubleItems' || modifier === 'coins') {
    const kind = modifier === 'coins' ? 'coin' : 'box';
    for (const p of pickups.filter(o => o.kind === kind)) {
      const lane = clamp(p.lane + (p.lane > 0 ? -4 : 4), -layout.width, layout.width);
      const t = wrap(p.t + .016);
      pickups.push({...p,...layout.sample(t,lane),t,lane,id:next++});
    }
  }
  return {pickups,hazards};
}
