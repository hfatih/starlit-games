import { CatmullRomCurve3, Vector3 } from 'three';
import { courses, getCourse, type Course, type CourseId } from './courses';
export { courses, getCourse, type CourseId, type Course } from './courses';

export const TRACK_VERSION = 2;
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

export function angleDifference(a: number, b: number) {
  return Math.atan2(Math.sin(a - b), Math.cos(a - b));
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

function buildTrack(course: Course) {
  const sectors = course.sectors;
  const curve = new CatmullRomCurve3(course.waypoints.map(([x, y, z]) => new Vector3(x, y, z)), true, 'centripetal');
  curve.arcLengthDivisions = 8192;
  curve.updateArcLengths();
  const length = curve.getLength();
  const count = Math.ceil(length / .74);
  const spacing = length / count;
  const samples: TrackFrame[] = [];
  const wrap = (s: number) => (s % length + length) % length;
  function interpolateWidth(u: number) {
    const index = sectors.findIndex(sector => u < sector.end);
    const sector = sectors[index];
    const blend = .008;
    const mix = (a: number, b: number, t: number) => a + (b - a) * t * t * (3 - 2 * t);
    if (u < sector.start + blend) {
      return mix(sectors[(index + sectors.length - 1) % sectors.length].width, sector.width, (u - sector.start + blend) / (2 * blend));
    }
    if (u > sector.end - blend) {
      return mix(sector.width, sectors[(index + 1) % sectors.length].width, (u - sector.end + blend) / (2 * blend));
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
  function makeStrip(id: number, u: number, offset: number, width: number, size: number): ChargeStrip {
    const s = u * length;
    return { id, s, length: size, offset, width, gate: gateAt(s, offset, width) };
  }
  return {
    course, length, at, near, sectors, finish: gateAt(0),
    gates: [.105,.23,.35,.47,.60,.72,.84,.94].map(u => gateAt(u * length)),
    strips: [makeStrip(0, course.charges[0], 2.0, 8.4, 13), makeStrip(1, course.charges[1], -4.1, 4.3, 10)],
  };
}

type Track = ReturnType<typeof buildTrack>;
const built = new Map<CourseId, Track>();
function loadCourse(id: CourseId): Track {
  const existing = built.get(id);
  if (existing) return existing;
  const result = buildTrack(getCourse(id));
  built.set(id, result);
  return result;
}

export let track = loadCourse(courses[0].id);
export function setCourse(id: CourseId) {
  track = loadCourse(id);
  return track;
}

// Fixed 112 × 80 frame. The start dot is the same point as the physical finish gate.
export function coursePreview(id: CourseId) {
  const route = loadCourse(id);
  const n = 96;
  const points = Array.from({ length: n }, (_, i) => route.at(i / n * route.length).center);
  const xs = points.map(p => p.x), zs = points.map(p => p.z);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minZ = Math.min(...zs), maxZ = Math.max(...zs);
  const scale = Math.min(100 / (maxX - minX), 68 / (maxZ - minZ));
  const centerX = (minX + maxX) / 2, centerZ = (minZ + maxZ) / 2;
  const xy = points.map(p => ({ x: 56 + (p.x - centerX) * scale, y: 40 - (p.z - centerZ) * scale }));
  const path = xy.map((p,i) => (i === 0 ? 'M' : 'L') + p.x.toFixed(1) + ',' + p.y.toFixed(1)).join(' ') + ' Z';
  return { path, start: xy[0], length: route.length };
}
