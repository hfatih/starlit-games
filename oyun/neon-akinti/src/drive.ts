import type { CarKind } from './cars';
import { Vector3 } from 'three';
import { makeFrame, track } from './track';

export const PHYSICS_VERSION = 2;
export const FIXED_DT = 1 / 60;
export interface DriveInput { steer: number; gas: boolean; brake: boolean; turbo: boolean }
const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const approach = (current: number, target: number, rate: number, dt: number) =>
  current + (target - current) * (1 - Math.exp(-rate * dt));

const setups = {
  rally: {top:52, acceleration:11, steer:1, grip:1},
  hatch: {top:49, acceleration:12.4, steer:1.10, grip:1.05},
  gt: {top:58, acceleration:11.6, steer:.93, grip:.97},
  roadster: {top:55, acceleration:12.2, steer:1.13, grip:1.06},
  pickup: {top:46, acceleration:10.5, steer:.84, grip:1.08},
  muscle: {top:61, acceleration:12.0, steer:.88, grip:.91},
  buggy: {top:50, acceleration:13.0, steer:1.04, grip:.96},
};
const roadGrip = {sahil:1, liman:1, orman:.91, kanyon:.84, kar:.78, bag:.98};

export class Drive {
  kind: CarKind = 'rally';
  readonly position = new Vector3();
  readonly previous = new Vector3();
  readonly velocity = new Vector3();
  readonly frame = makeFrame();
  yaw = 0;
  previousYaw = 0;
  pitch = 0;
  roll = 0;
  s = 0;
  speed = 0;
  energy = 45;
  drift = false;
  turbo = false;
  contact = false;
  impact = false;
  lateral = 0;
  private steering = 0;
  private grip = 0;
  private driftTime = 0;
  private impactCooldown = 0;

  constructor() { this.reset(); }
  reset(distance = 0, speed = 0) {
    this.energy = 45;
    this.place(distance, speed);
  }
  recover(distance: number) { this.place(distance, 12); }
  charge(amount: number) { this.energy = clamp(this.energy + amount, 0, 100); }

  private place(distance: number, speed: number) {
    const frame = track.at(distance, this.frame);
    this.s = frame.s;
    this.speed = speed;
    this.position.copy(frame.center);
    this.position.y += .8;
    this.previous.copy(this.position);
    this.previousYaw = this.yaw = frame.heading;
    this.velocity.set(Math.sin(this.yaw) * speed, 0, Math.cos(this.yaw) * speed);
    this.pitch = -Math.asin(frame.tangent.y);
    this.roll = this.steering = this.grip = this.driftTime = this.impactCooldown = this.lateral = 0;
    this.turbo = this.contact = this.impact = this.drift = false;
  }
  step(dt: number, input: DriveInput) {
    this.previous.copy(this.position);
    this.previousYaw = this.yaw;
    this.impact = this.contact = false;
    this.impactCooldown = Math.max(0, this.impactCooldown - dt);
    this.turbo = input.turbo && this.energy > .0001 && !input.brake;
    if (this.turbo) this.charge(-32 * dt);
    this.steering = approach(this.steering, clamp(input.steer,-1,1), 10, dt);
    const driftRequest = input.brake && Math.abs(input.steer) > .32 && this.speed >= 20;
    this.grip = approach(this.grip, Number(driftRequest), driftRequest ? 5 : 3.5, dt);
    const turnSpeed = clamp(this.speed / 5, .34, 1) * (2.13 - .014 * Math.min(this.speed, 58));
    const setup = setups[this.kind];
    const yawRate = this.steering * setup.steer * turnSpeed * (1 + .32 * this.grip);
    this.yaw -= yawRate * dt;
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
    let forward = this.velocity.x * fx + this.velocity.z * fz;
    let side = -this.velocity.x * fz + this.velocity.z * fx;
    side *= Math.exp(-(7.1 - 5.15 * this.grip) * roadGrip[track.course.id] * setup.grip * dt);
    if (input.brake) {
      forward = Math.sign(forward) * Math.max(0, Math.abs(forward) - (driftRequest ? 13.8 : 22) * dt);
    } else if (input.gas || this.turbo) {
      const cap = this.turbo ? setup.top+20 : setup.top;
      if (forward < cap) {
        const force = setup.acceleration * (1 - .52 * Math.max(0, forward) / setup.top) + (this.turbo ? 13 : 0);
        forward = Math.min(cap, forward + force * dt);
      } else forward = Math.max(cap, forward - 6 * dt);
    } else {
      forward = Math.sign(forward) * Math.max(0, Math.abs(forward) - (1.15 + .00057 * forward * forward) * dt);
    }
    // Lateral thrust under cornering load costs speed. Opening the steering
    // before boosting rewards a straight exit. A slide reduces that load.
    const load = Math.abs(yawRate) * (.66 - .38 * this.grip);
    forward *= Math.exp(-load * dt);
    this.velocity.set(fx * forward - fz * side, 0, fz * forward + fx * side);
    // Sweep in sub-metre movements even at full turbo. The same road frame
    // supplies the visible rail and its physical inside edge.
    const pieces = Math.max(1, Math.ceil(this.velocity.length() * dt / .66));
    const substep = dt / pieces;
    for (let i = 0; i < pieces; i++) this.move(substep);
    const frame = this.frame;
    this.speed = this.velocity.length();
    this.drift = driftRequest && !this.contact && this.velocity.dot(frame.tangent) > 10;
    this.driftTime = this.drift && !this.turbo ? this.driftTime + dt : 0;
    if (this.driftTime > .5) this.charge(14 * dt);
    const along = fx * Math.sin(frame.heading) + fz * Math.cos(frame.heading);
    this.pitch = approach(this.pitch, -Math.asin(frame.tangent.y) * along, 9, dt);
    this.roll = approach(this.roll, this.steering * (.08 + .17 * this.grip) * Math.min(this.speed / 30, 1), 6, dt);
  }
  private move(dt: number) {
    const pos = this.position, vel = this.velocity;
    pos.x += vel.x * dt;
    pos.z += vel.z * dt;
    const frame = track.near(pos.x, pos.z, this.s, this.frame);
    this.s = frame.s;
    pos.y = frame.center.y + .8;
    this.lateral = (pos.x - frame.center.x) * frame.right.x + (pos.z - frame.center.z) * frame.right.z;
    const limit = frame.width * .5 - 1.36;
    if (Math.abs(this.lateral) < limit) return;
    const sign = Math.sign(this.lateral), nx = sign * frame.right.x, nz = sign * frame.right.z;
    const excess = Math.abs(this.lateral) - limit;
    pos.x -= excess * nx; pos.z -= excess * nz;
    this.lateral = sign * limit;
    const inward = vel.x * nx + vel.z * nz;
    if (inward > 0) {
      vel.x -= inward * nx; vel.z -= inward * nz;
      if (this.impactCooldown <= 0 && inward > 2) {
        vel.multiplyScalar(1 - Math.min(.24, .055 + inward / 130));
        this.impact = true;
        this.impactCooldown = .55;
      }
    }
    this.contact = true;
  }
}
