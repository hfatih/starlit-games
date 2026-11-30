import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { Drive, FIXED_DT } from '../src/drive';
import { angleDifference, courses, coursePreview, setCourse, track } from '../src/track';
import { Race } from '../src/race';
import { RecordStore, validGhost } from '../src/records';

// The fixed reference course protects the original driving and lap regressions.
setCourse('liman');
const straight = { steer: 0, gas: true, brake: false, turbo: false };
test('Ortak pist verisi uzunluğu, dikişi ve bariyer genişliklerini korur', () => {
  assert.ok(track.length > 1100 && track.length < 1200, String(track.length));
  assert.ok(track.at(-.001).center.distanceTo(track.at(.001).center) < .003);
  const a = track.at(0), b = track.at(track.length);
  assert.ok(a.center.distanceTo(b.center) < 1e-7);
  assert.ok(a.right.distanceTo(b.right) < 1e-7);
  let last = a;
  for (let s = .5; s < track.length; s += .5) {
    const f = track.at(s);
    assert.ok(Math.abs(f.width - last.width) < .25);
    assert.ok(Math.abs(f.right.dot(f.tangent)) < 1e-6);
    last = f;
  }
});
test('Girdi yokken araç viraja kendi dönmez', () => {
  const car = new Drive();
  car.reset(track.length * .24, 40);
  const yaw = car.yaw;
  for (let i = 0; i < 90; i++) car.step(FIXED_DT, straight);
  assert.equal(car.yaw, yaw);
});
test('Turbo tükenirken hız yumuşak geçer ve şarj sınırları korunur', () => {
  const car = new Drive();
  car.reset(0, 52);
  car.charge(500); assert.equal(car.energy, 100);
  car.charge(-150); assert.equal(car.energy, 0);
  car.charge(24);
  for (let i=0;i<45;i++) car.step(FIXED_DT,{...straight, turbo:true});
  assert.ok(car.speed > 60);
  assert.ok(car.energy < .001);
  const before = car.speed;
  car.step(FIXED_DT,{...straight,turbo:true});
  assert.equal(car.turbo,false); assert.ok(before-car.speed < .3);
});
test('Düşük hızda sola ve sağa dönüş ile piste dönüş çalışır', () => {
  const car = new Drive();
  car.reset(0, 8);
  const heading = car.yaw;
  for(let i=0;i<20;i++) car.step(FIXED_DT, {...straight,steer:1});
  assert.ok(car.yaw < heading-.15);
  car.recover(track.gates[3].s+3);
  assert.ok(car.previous.distanceTo(car.position) < 1e-8);
  assert.equal(car.speed,12);
  assert.ok(Math.abs(car.s-track.gates[3].s-3)<1e-6);
});
test('Temiz frenli kayış şarj verir, temas ve ters yön şarjı keser', () => {
  const car = new Drive();
  car.reset(track.length*.24,46);
  const s=car.s;
  const steering=Math.sign(-car.frame.curvature);
  let maxEnergy=car.energy;
  for(let i=0; i<42; i++){
    car.step(FIXED_DT, {steer:steering,gas:false,brake:true,turbo:false});
    maxEnergy=Math.max(maxEnergy,car.energy);
  }
  assert.ok(maxEnergy>45, String(s));
  car.reset(0,46);
  car.yaw+=Math.PI; car.velocity.negate();
  for(let i=0; i<42; i++) car.step(FIXED_DT, {steer:1,gas:false,brake:true,turbo:false});
  assert.equal(car.energy,45);
});
for (const course of courses) test(course.name + ': üç tur ve üç şerit', () => {
  setCourse(course.id);
  const preview = coursePreview(course.id);
  assert.equal(preview.length, track.length);
  assert.ok(preview.path.startsWith('M') && preview.path.endsWith('Z'));
  for (let s = 0; s < track.length; s += 5) {
    const f = track.at(s);
    for (const lane of [-1,0,1]) {
      const d = lane * f.width / 3;
      assert.ok(Math.abs(d) + 1.36 < f.width / 2);
      const position = f.center.clone().addScaledVector(f.right, d);
      const delta = Math.abs(track.near(position.x, position.z, s).s - s);
      assert.ok(Math.min(delta, track.length - delta) < .6);
    }
  }
  const car = new Drive();
  car.reset(0,22);
  const records = new RecordStore(null);
  const race = new Race(records);
  race.start(car);
  let ticks=0, contacts=0;
  // A test driver issues the same full-left/full-right key values as a keyboard.
  for (; ticks<150*60 && !race.result; ticks++) {
    const look = track.at(car.s+Math.max(10,car.speed*.38));
    const target = Math.atan2(look.center.x-car.position.x, look.center.z-car.position.z);
    const error = angleDifference(target,car.yaw);
    const steer = Math.abs(error) < .014 ? 0 : -Math.sign(error);
    car.step(FIXED_DT,{...straight,steer});
    if(car.contact) contacts++;
    assert.ok(Math.abs(car.lateral) <= car.frame.width/2-1.36+1e-6);
    race.step(FIXED_DT,car);
  }
  assert.ok(race.result?.valid);
  assert.equal(race.result.laps.length,3);
  assert.ok(race.result.laps.every(lap => lap.valid));
  assert.ok(validGhost(records.ghost, records.bestLap));
  assert.ok(race.result.total >= (course.id === 'liman' ? 85 : 60) && race.result.total <= 150);
  assert.equal(contacts,0);
  console.log(course.name, JSON.stringify({length:track.length,
    finishSeconds:race.result.total, laps:race.result.laps, contactTicks:contacts, ghostSamples:records.ghost.count}));
  setCourse('liman');

});
test('Tam turbo ile duvara çapraz sürüşte bariyerin dışına geçilmez', () => {
  for (const u of [.001,.22,.48,.72,.995]) {
    const car = new Drive();
    car.reset(track.length*u,72);
    car.yaw+=1;
    car.velocity.set(Math.sin(car.yaw)*72,0,Math.cos(car.yaw)*72);
    let impacts=0;
    for(let i=0;i<45;i++) {
      car.step(FIXED_DT,{...straight,turbo:true});
      const f=track.near(car.position.x,car.position.z,car.s);
      const offset=(car.position.x-f.center.x)*f.right.x+(car.position.z-f.center.z)*f.right.z;
      assert.ok(Math.abs(offset)<f.width/2-1.33);
      if(car.impact) impacts++;
    }
    assert.ok(impacts===1 || impacts===2);
  }
});
