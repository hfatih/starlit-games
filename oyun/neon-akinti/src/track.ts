import { CatmullRomCurve3, Vector3 } from 'three';

export const TRACK_VERSION = 1;
const waypoints = [
  [0, 4, 0], [0, 4, 95], [42, 5, 180], [135, 7, 205],
  [235, 10, 175], [270, 17, 112], [320, 28, 55], [320, 30, -30],
  [278, 25, -98], [186, 18, -117], [120, 11, -84], [60, 6, -135],
  [12, 4, -104], [-4, 4, -52],
];
export const sectors = [
  { start: 0, end: .22, name: 'İskele Düzlüğü', width: 16 },
  { start: .22, end: .41, name: 'Konteyner Geçidi', width: 11.8 },
  { start: .41, end: .66, name: 'Asma Viyadük', width: 14.5 },
  { start: .66, end: .88, name: 'Pompa İstasyonu', width: 11.2 },
  { start: .88, end: 1, name: 'Finiş Koridoru', width: 15.5 },
];
export interface TrackFrame {
  s: number; u: number; width: number; heading: number; curvature: number; sector: number;
  center: Vector3; tangent: Vector3; right: Vector3;
}
export interface Gate {
  s: number; center: Vector3; tangent: Vector3; right: Vector3; halfWidth: number;
}
export interface ChargeStrip {
  id: number; s: number; length: number; offset: number; width: number; gate: Gate;
}
export function makeFrame(): TrackFrame {
  return { s: 0, u: 0, width: 0, heading: 0, curvature: 0, sector: 0,
    center: new Vector3(), tangent: new Vector3(), right: new Vector3() };
}

const curve = new CatmullRomCurve3(waypoints.map(([x, y, z]) => new Vector3(x, y, z)), true, 'centripetal');
curve.arcLengthDivisions = 8192;
curve.updateArcLengths();
const length = curve.getLength();
const count = 1536;
const spacing = length / count;
const samples: TrackFrame[] = [];
const wrap = (s: number) => (s % length + length) % length;
function interpolateWidth(u: number) {
  const index = sectors.findIndex(sector => u < sector.end);
  const sector = sectors[index];
  const blend = .008;
  const mix = (a: number, b: number, t: number) => a + (b - a) * t * t * (3 - 2 * t);
  if (u < sector.start + blend) {
    return mix(sectors[(index + 4) % 5].width, sector.width, (u - sector.start + blend) / (2 * blend));
  }
  if (u > sector.end - blend) {
    return mix(sector.width, sectors[(index + 1) % 5].width, (u - sector.end + blend) / (2 * blend));
  }
  return sector.width;
}
for (let i = 0; i < count; i++) {
  const frame = makeFrame();
  frame.s = i * spacing;
  frame.u = i / count;
  curve.getPointAt(frame.u, frame.center);
  frame.width = interpolateWidth(frame.u);
  frame.sector = sectors.findIndex(sector => frame.u < sector.end);
  samples.push(frame);
}
for (let i = 0; i < count; i++) {
  const frame = samples[i];
  const before = samples[(i + count - 1) % count], after = samples[(i + 1) % count];
  frame.tangent.subVectors(after.center, before.center).normalize();
  frame.heading = Math.atan2(frame.tangent.x, frame.tangent.z);
  frame.right.set(-frame.tangent.z, 0, frame.tangent.x).normalize();
}
export function angleDifference(a: number, b: number) {
  return Math.atan2(Math.sin(a - b), Math.cos(a - b));
}
for (let i = 0; i < count; i++) {
  const before = samples[(i + count - 1) % count], after = samples[(i + 1) % count];
  samples[i].curvature = angleDifference(after.heading, before.heading) / (2 * spacing);
}
function at(distance: number, out: TrackFrame = makeFrame()) {
  const s = wrap(distance), index = Math.min(count - 1, Math.floor(s / spacing));
  const t = s / spacing - index;
  const a = samples[index], b = samples[(index + 1) % count];
  out.s = s; out.u = s / length;
  out.sector = sectors.findIndex(sector => out.u < sector.end);
  out.center.lerpVectors(a.center, b.center, t);
  out.tangent.lerpVectors(a.tangent, b.tangent, t).normalize();
  out.right.set(-out.tangent.z, 0, out.tangent.x).normalize();
  out.width = a.width + (b.width - a.width) * t;
  out.heading = Math.atan2(out.tangent.x, out.tangent.z);
  out.curvature = a.curvature + (b.curvature - a.curvature) * t;
  return out;
}
// Project onto the piecewise-linear arc rather than snapping to a road sample.
// A local search keeps the branch continuous across the start/finish seam.
function near(x: number, z: number, hint?: number, out: TrackFrame = makeFrame()) {
  let bestSquared = Infinity, bestS = 0;
  function search(first: number, n: number) {
    for (let k = 0; k < n; k++) {
      const i = (first + k + count) % count;
      const a = samples[i].center, b = samples[(i + 1) % count].center;
      const dx = b.x - a.x, dz = b.z - a.z;
      const t = Math.max(0, Math.min(1, ((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz)));
      const ex = x - a.x - t * dx, ez = z - a.z - t * dz;
      const squared = ex * ex + ez * ez;
      if (squared < bestSquared) { bestSquared = squared; bestS = (i + t) * spacing; }
    }
  }
  if (hint !== undefined) search(Math.floor(wrap(hint) / spacing) - 18, 37);
  if (bestSquared > 25 * 25) search(0, count);
  return at(bestS, out);
}
function gateAt(s: number, offset = 0, width?: number): Gate {
  const f = at(s);
  return { s:f.s, center:f.center.addScaledVector(f.right, offset),
    tangent:f.tangent, right:f.right, halfWidth:(width ?? f.width) / 2 };
}
// Return the fraction of the forward sweep hitting the finite plane, or null.
// This supports timing a crossing between two physics ticks.
export function gateIntersection(from: Vector3, to: Vector3, gate: Gate): number | null {
  const c = gate.center, n = gate.tangent;
  const ax = from.x - c.x, ay = from.y - c.y, az = from.z - c.z;
  const dx = to.x - from.x, dy = to.y - from.y, dz = to.z - from.z;
  const d0 = ax * n.x + ay * n.y + az * n.z;
  const advance = dx * n.x + dy * n.y + dz * n.z;
  if (advance <= 1e-7 || d0 >= 0 || d0 + advance < 0) return null;
  const fraction = -d0 / advance;
  const lateral = (ax + fraction * dx) * gate.right.x + (az + fraction * dz) * gate.right.z;
  if (Math.abs(lateral) > gate.halfWidth || Math.abs(ay + fraction * dy) > 3.5) return null;
  return fraction;
}
export function crossesGate(from: Vector3, to: Vector3, gate: Gate) {
  return gateIntersection(from, to, gate) !== null;
}
function makeStrip(id: number, u: number, offset: number, width: number, size: number): ChargeStrip {
  const s = u * length;
  return { id, s, length: size, offset, width, gate: gateAt(s, offset, width) };
}
export const track = {
  length, at, near, sectors, finish:gateAt(0),
  gates:[.105,.23,.35,.47,.60,.72,.84,.94].map(u => gateAt(u * length)),
  strips:[makeStrip(0,.628, .9,8.4,13), makeStrip(1,.864,-2.35,3.8,10)],
};
