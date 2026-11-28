import { defaults, validate, type Options, type Run } from './state';

const SETTINGS='starlit.afterlight.preferences';
const open=()=>new Promise<IDBDatabase>((resolve,reject)=>{
  if(!globalThis.indexedDB){reject(new Error('IndexedDB kapalı'));return;}
  const request=indexedDB.open('starlit-afterlight',2);
  request.onupgradeneeded=()=>{
    const db=request.result;
    if(!db.objectStoreNames.contains('worlds'))db.createObjectStore('worlds',{keyPath:'id'});
    if(!db.objectStoreNames.contains('backups'))db.createObjectStore('backups',{keyPath:'id'});
  };
  request.onerror=()=>reject(request.error);
  request.onblocked=()=>reject(new Error('Kayıt veritabanı başka bir sekmede açık.'));
  request.onsuccess=()=>resolve(request.result);
});
const request=<T>(r:IDBRequest<T>)=>new Promise<T>((resolve,reject)=>{
  r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);
});
const finished=(t:IDBTransaction)=>new Promise<void>((resolve,reject)=>{
  t.oncomplete=()=>resolve();t.onabort=()=>reject(t.error||new Error('Kayıt kesildi'));t.onerror=()=>reject(t.error);
});
export class Saves {
  private db:Promise<IDBDatabase>;
  private queue:Promise<void>=Promise.resolve();
  private ram=new Map<string,Run>();
  persisted=true;
  constructor() {this.db=open();this.db.catch(()=>this.persisted=false);}
  async list() {
    await this.queue.catch(()=>{});
    const found=new Map(this.ram);
    try {
      const db=await this.db;
      const t=db.transaction(['worlds','backups'],'readonly');
      const [worlds,backups]=await Promise.all([request(t.objectStore('worlds').getAll()),request(t.objectStore('backups').getAll())]);
      for(const entry of [...backups,...worlds]){const run=validate(entry);if(run&&(!found.has(run.id)||run.updated>=found.get(run.id)!.updated))found.set(run.id,run);}
    } catch {this.persisted=false;}
    return [...found.values()].sort((a,b)=>b.updated-a.updated);
  }
  write(run:Run) {
    const snapshot=structuredClone(run);
    this.ram.set(snapshot.id,snapshot);
    const write=async()=>{
      try {
        const db=await this.db;
        const t=db.transaction(['worlds','backups'],'readwrite'),worlds=t.objectStore('worlds'),backups=t.objectStore('backups');
        const complete=finished(t);
        const current=worlds.get(snapshot.id);
        current.onsuccess=()=>{
          const original=validate(current.result);
          if(original&&original.updated>snapshot.updated)return;
          if(original)backups.put(original);
          worlds.put(snapshot);
        };
        await complete;
        this.persisted=true;
      } catch {this.persisted=false;}
    };
    this.queue=this.queue.catch(()=>{}).then(write);
    return this.queue;
  }
  async remove(id:string) {
    this.ram.delete(id);
    await this.queue.catch(()=>{});
    try{
      const db=await this.db,t=db.transaction(['worlds','backups'],'readwrite');
      t.objectStore('worlds').delete(id);t.objectStore('backups').delete(id);await finished(t);
    } catch{this.persisted=false;}
  }
  download(run:Run) {
    const blob=new Blob([JSON.stringify(run,null,2)],{type:'application/json'});
    const link=document.createElement('a'), url=URL.createObjectURL(blob);
    link.href=url;link.download='afterlight-'+run.name.replace(/[^\p{L}\p{N}]+/gu,'-')+'.json';link.click();
    setTimeout(()=>URL.revokeObjectURL(url),2500);
  }
  async import(file:File){
    if(file.size>4*1024*1024)throw new Error('Kayıt dosyası 4 MB sınırını aşıyor.');
    let data:unknown;
    try {data=JSON.parse(await file.text());} catch {throw new Error('Dosya okunabilir bir JSON kaydı içermiyor.');}
    const run=validate(data);
    if(!run)throw new Error('Bu dosya geçerli bir Afterlight dünya kaydı değil.');
    run.id=crypto.randomUUID?.()||'import-'+Date.now();run.updated=Date.now();
    await this.write(run);return run;
  }
}
export function loadOptions():Options {
  try {
    const raw=JSON.parse(localStorage.getItem(SETTINGS)||'null');
    if(!raw||typeof raw!=='object')return {...defaults};
    return {
      look:Math.max(.25,Math.min(3,Number(raw.look)||defaults.look)),
      invert:raw.invert===true,bob:raw.bob!==false,quality:[0,1,2,3].includes(raw.quality)?raw.quality:2,
      volume:typeof raw.volume==='number'&&Number.isFinite(raw.volume)?Math.min(1,Math.max(0,raw.volume)):defaults.volume,
      fps:raw.fps===true,
    };
  } catch {return {...defaults};}
}
export function storeOptions(options:Options) {try{localStorage.setItem(SETTINGS,JSON.stringify(options));}catch{}}
