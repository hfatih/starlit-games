// Closed Catmull–Rom splines are baked once into equal-distance road frames.
// Sampling and checkpoints therefore share the same physical metre scale.
const SAMPLES_PER_SPAN = 48;
const FRAME_SPACING = 1.2;
const wrap = (n, length) => ((n % length) + length) % length;
const mix = (a, b, t) => a + (b - a) * t;

function interpolate(p0, p1, p2, p3, t) {
  const a = -0.5 * p0 + 1.5 * p1 - 1.5 * p2 + 0.5 * p3;
  const b = p0 - 2.5 * p1 + 2 * p2 - 0.5 * p3;
  const c = (p2 - p0) * 0.5;
  return ((a * t + b) * t + c) * t + p1;
}

function bake(nodes) {
  const curve = [];
  let length = 0;
  for (let i = 0; i < nodes.length; i++) {
    const span = [-1, 0, 1, 2].map(j => nodes[wrap(i + j, nodes.length)]);
    for (let j = 0; j < SAMPLES_PER_SPAN; j++) {
      const t = j / SAMPLES_PER_SPAN;
      const [x,z,y] = [0,1,2].map(k => interpolate(...span.map(p => p[k] ?? 0), t));
      const prev = curve.at(-1);
      if (prev) length += Math.hypot(x - prev.x, y - prev.y, z - prev.z);
      curve.push({x, y, z, length});
    }
  }
  const first = curve[0], last = curve.at(-1);
  length += Math.hypot(first.x - last.x, first.y - last.y, first.z - last.z);
  curve.push({...first, length});
  const count = Math.ceil(length / FRAME_SPACING);
  const step = length / count;
  let j = 1;
  const frames = Array.from({length: count}, (_, i) => {
    const s = i * step;
    while (curve[j].length < s) j++;
    const a = curve[j - 1], b = curve[j];
    const f = (s - a.length) / (b.length - a.length);
    return {x: mix(a.x, b.x, f), y: mix(a.y, b.y, f), z: mix(a.z, b.z, f)};
  });
  for (let i = 0; i < count; i++) {
    const prev = frames[wrap(i-1, count)], next = frames[(i+1) % count], frame = frames[i];
    const dx = next.x - prev.x, dz = next.z - prev.z, horizontal = Math.hypot(dx, dz);
    frame.tx = dx / horizontal;
    frame.tz = dz / horizontal;
    frame.slope = (next.y - prev.y) / horizontal;
  }
  for (let i = 0; i < count; i++) {
    const a = frames[wrap(i-1,count)], b = frames[(i+1)%count];
    frames[i].curvature = Math.atan2(b.tx*a.tz - b.tz*a.tx, a.tx*b.tx + a.tz*b.tz) / (2*step);
  }
  return {length, frames, count, step};
}

function within(t, zone, lane) {
  const along = zone.end < zone.t ? t >= zone.t || t <= zone.end : t >= zone.t && t <= zone.end;
  return along && Math.abs(lane - zone.lane) <= zone.width * 0.5;
}

export function createCircuit(definition) {
  const {nodes, ...circuit} = definition;
  const {length, frames, count, step} = bake(nodes);
  const {width} = circuit;
  circuit.length = length;
  circuit.distanceAt = t => t * length;
  circuit.checkpoints = [0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1];
  circuit.surfaceAt = (distance, lane = 0) => {
    const t = wrap(distance, length) / length;
    if (circuit.boosts.some(z => within(t, z, lane))) return 'boost';
    if (circuit.shortcuts.some(z => within(t, z, lane))) return circuit.shortcutSurface;
    if (Math.abs(lane) > width * 0.5) return circuit.verge;
    return circuit.zones.find(z => within(t, z, lane))?.surface ?? circuit.surface;
  };
  circuit.sample = (distance, lane = 0) => {
    const scaled = wrap(distance, length) / step;
    const i = Math.floor(scaled) % count, f = scaled - Math.floor(scaled);
    const a = frames[i], b = frames[(i + 1) % count];
    const tx0 = mix(a.tx,b.tx,f), tz0 = mix(a.tz,b.tz,f);
    const magnitude = Math.hypot(tx0, tz0), tx = tx0 / magnitude, tz = tz0 / magnitude;
    return {
      x: mix(a.x,b.x,f) + lane * tz, y: mix(a.y,b.y,f), z: mix(a.z,b.z,f) - lane * tx,
      tx, tz, nx: tz, nz: -tx, heading: Math.atan2(tx,tz),
      curvature: mix(a.curvature,b.curvature,f), slope: mix(a.slope,b.slope,f),
      width, surface: circuit.surfaceAt(distance,lane)
    };
  };
  circuit.map = Array.from({length: 128}, (_, i) => {
    const {x,z} = frames[Math.floor(i * count / 128)];
    return {x,z};
  });
  return circuit;
}
