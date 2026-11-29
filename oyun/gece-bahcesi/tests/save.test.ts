import assert from 'node:assert/strict'
import test from 'node:test'
import { INITIAL_CORE, INITIAL_SEEDS } from '../src/data.ts'
import { GardenStorage, STORAGE_KEYS, validatePreparation, validateSettings } from '../src/save.ts'
import type { Preparation } from '../src/simulation.ts'

class MemoryStorage implements Storage {
  private items=new Map<string,string>()
  get length(){return this.items.size}
  clear(){this.items.clear()}
  getItem(key:string){return this.items.get(key)??null}
  key(index:number){return [...this.items.keys()][index]??null}
  removeItem(key:string){this.items.delete(key)}
  setItem(key:string,value:string){this.items.set(key,String(value))}
}

const prep:Preparation={wave:3,seeds:91,core:17,mirror:'B',plants:{Y2:{type:'needle',level:2},Y10:{type:'fern',level:1}},stats:{stopped:32,escaped:2}}

test('hazırlık doğrulaması geçerli veriyi saklar ve bozuk alanları reddeder',()=>{
  assert.deepEqual(validatePreparation(prep),prep)
  assert.equal(validatePreparation({...prep,wave:8}),null)
  assert.equal(validatePreparation({...prep,mirror:'C'}),null)
  assert.equal(validatePreparation({...prep,plants:{Y99:{type:'needle',level:1}}}),null)
  assert.equal(validatePreparation({...prep,plants:{Y2:{type:'rose',level:1}}}),null)
})

test('sürümlü hazırlık, ayar ve en iyi zafer ayrı anahtarlarda kalır',()=>{
  const local=new MemoryStorage(),store=new GardenStorage(local)
  assert.equal(store.savePreparation(prep),true)
  assert.deepEqual(store.loadPreparation(),prep)
  store.saveSettings({volume:.3,muted:true,quality:'low',reducedMotion:true})
  assert.deepEqual(store.loadSettings(),{volume:.3,muted:true,quality:'low',reducedMotion:true})
  store.recordVictory({core:13,stopped:91})
  store.recordVictory({core:12,stopped:75})
  assert.deepEqual(store.loadBest(),{core:13,stopped:91})
  assert.equal(JSON.parse(local.getItem(STORAGE_KEYS.preparation)!).version,1)
  assert.equal(JSON.parse(local.getItem(STORAGE_KEYS.settings)!).version,1)
  assert.equal(JSON.parse(local.getItem(STORAGE_KEYS.best)!).version,1)
})

test('sürümü bozuk kayıt atlanır, engelli depolamada oturum belleği çalışır',()=>{
  const local=new MemoryStorage()
  local.setItem(STORAGE_KEYS.preparation,JSON.stringify({version:9,data:prep}))
  const store=new GardenStorage(local)
  assert.equal(store.loadPreparation(),null)
  const blocked:Storage={
    get length(){throw new Error('disabled')},clear(){throw new Error('disabled')},getItem(){throw new Error('disabled')},key(){return null},
    removeItem(){throw new Error('disabled')},setItem(){throw new Error('disabled')},
  }
  const fallback=new GardenStorage(blocked)
  assert.equal(fallback.savePreparation(prep),false)
  assert.equal(fallback.persistent,false)
  assert.deepEqual(fallback.loadPreparation(),prep)
  const fresh=fallback.startNewGame()
  assert.deepEqual([fresh.wave,fresh.seeds,fresh.core,fresh.mirror],[1,INITIAL_SEEDS,INITIAL_CORE,'A'])
  assert.equal(fallback.loadPreparation(),null)
})

test('ayar doğrulaması değerleri aralıklarında tutar',()=>{
  assert.deepEqual(validateSettings({volume:3,muted:false,quality:'ultra',reducedMotion:'no'}),{volume:1,muted:false,quality:'auto',reducedMotion:false})
})
