import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { Drive, FIXED_DT } from '../src/drive';
import { RaceGrid, type RaceItem } from '../src/grid';
import { Race } from '../src/race';
import { RecordStore } from '../src/records';
import { angleDifference, courses, setCourse, track } from '../src/track';

test('yarış 8 farklı sürücüyle, üç şeritli dolu gridden başlar',()=>{
  setCourse('sahil');
  const grid=new RaceGrid();
  assert.equal(grid.position,8);
  assert.equal(new Set(grid.standings().map(r=>r.name)).size,8);
  assert.deepEqual(new Set(grid.rivals.map(r=>r.lane)),new Set([-1,0,1]));
  assert.equal(grid.pickups.length,12);
  assert.ok(grid.pickups.every(b=>b.ready));
});

test('nitro itişi, kalkan ve dalga tek kullanımlık ve bağımsızdır',()=>{
  const grid=new RaceGrid(),car=new Drive(),race=new Race(new RecordStore(null));
  car.reset(0,22);race.start(car);
  grid.step(FIXED_DT,car,race);
  for(const item of ['nitro','kalkan','dalga'] as RaceItem[]){
    grid.item=item; assert.ok(grid.useItem(car));assert.equal(grid.item,null);
    assert.equal(grid.useItem(car),false);
  }
  assert.ok(grid.shield>0 && grid.pulse>0 && grid.boost>0);
  const speed=car.speed;
  grid.step(FIXED_DT,car,race);
  assert.ok(car.speed>speed);
  assert.ok(grid.rivals.some(r=>r.slow>0));
  grid.reset();
  assert.equal(grid.shield+grid.pulse+grid.boost,0);
  assert.equal(grid.notice,'');
});

test('geri yönde başlangıcı geçmek veya kurtarma, konum ya da eşya kazandırmaz',()=>{
  const grid=new RaceGrid(),car=new Drive(),race=new Race(new RecordStore(null));
  car.reset(0,0);race.start(car);
  car.recover(track.length-1);
  grid.recover(car,race);
  grid.step(FIXED_DT,car,race);
  assert.equal(grid.position,8);
  car.recover(grid.pickups[1].s+1);
  grid.recover(car,race);grid.step(FIXED_DT,car,race);
  assert.equal(grid.item,null);
});

for(const course of courses)test(course.name+' yarışında geçişler, eşyalar ve sekiz finiş derecesi',()=>{
  setCourse(course.id);
  const grid=new RaceGrid(), car=new Drive(), race=new Race(new RecordStore(null));
  car.reset(0,22);race.start(car);
  const ranks=new Set<number>(),used=new Set<RaceItem>();
  let initialOrder=grid.standings().filter(r=>!r.player).map(r=>r.name).join(',');
  let overtake=false;
  for(let i=0;i<60*210 && !race.result;i++){
    const target=track.at(car.s+Math.max(10,car.speed*.38)).center;
    const angle=angleDifference(Math.atan2(target.x-car.position.x,target.z-car.position.z),car.yaw);
    const steer=Math.abs(angle)<.014?0:-Math.sign(angle);
    car.step(FIXED_DT,{steer,gas:true,brake:false,turbo:false});
    race.step(FIXED_DT,car); grid.step(FIXED_DT,car,race);ranks.add(grid.position);
    if(grid.item){used.add(grid.item);grid.useItem(car);}
    if(i%90===0){
      const order=grid.standings().filter(r=>!r.player).map(r=>r.name).join(',');
      overtake ||= order!==initialOrder;
    }
  }
  assert.ok(race.result?.total);
  grid.finalize(car,race);
  const rows=grid.standings();
  assert.ok(rows.every((r,i)=>r.time && r.time>0 && (i===0 || rows[i-1].time!<=r.time)));
  const player=rows.find(r=>r.player)!;
  assert.equal(player.rank,grid.position);
  assert.equal(player.time,race.result.total);
  assert.ok(overtake);
  assert.ok(used.size>0);
  console.log(course.name, 'oyuncu',player.rank,player.time?.toFixed(1),'lider',rows[0].time?.toFixed(1),'son',rows[7].time?.toFixed(1),'sıralar',[...ranks], 'eşyalar',[...used]);
});
