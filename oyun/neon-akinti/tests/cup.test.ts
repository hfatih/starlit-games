import { strict as assert } from 'node:assert';
import test from 'node:test';
import { Cup, cupItinerary } from '../src/cup';
import { courses } from '../src/courses';
import { RecordStore, makeGhost } from '../src/records';
import { setCourse } from '../src/track';

test('Kupa üç farklı pistten oluşur ve bir etabı yalnız bir kez puanlar', () => {
  for(const c of courses){
    const path=cupItinerary(c.id);
    assert.equal(path[0],c.id);
    assert.equal(new Set(path).size,3);
  }
  const cup=new Cup();
  const a={name:'Sen',player:true,rank:1,time:65},b={name:'Ece',player:false,rank:2,time:66};
  cup.score('sahil',[a,b]);cup.score('sahil',[a,b]);
  cup.score('orman',[{...b,rank:1,time:60},{...a,rank:2,time:64}]);
  assert.deepEqual(cup.standings().map(x=>[x.name,x.points]),[['Ece',21],['Sen',21]]);
  cup.clear();assert.equal(cup.standings().length,0);
});

test('Her pistin derecesi ve hayaleti ayrı saklanır', () => {
  const values=new Map<string,string>();
  const storage={getItem:(k:string)=>values.get(k)??null,setItem:(k:string,v:string)=>{values.set(k,v);}};
  setCourse('sahil');
  const trackRecord=new RecordStore(storage);
  trackRecord.finish(60,20,makeGhost(20,[[0,0,0,0,0],[20,0,0,0,0]]));
  setCourse('orman');
  const other=new RecordStore(storage);assert.equal(other.bestLap,null);assert.equal(other.ghost,null);
  other.finish(72,24,null);
  setCourse('sahil');
  assert.equal(new RecordStore(storage).bestLap,20);assert.equal(new RecordStore(storage).ghost?.courseId,'sahil');
});
