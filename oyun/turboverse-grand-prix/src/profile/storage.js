const DB = 'turboverse-grand-prix';
const STORE = 'profiles';
const KEY = 'player';
const FALLBACK = DB + '.backup';
const PREFS = DB + '.settings';

function storage() { try { return globalThis.localStorage; } catch { return null; } }
function getJson(key) {
  try { return JSON.parse(storage()?.getItem(key) || 'null'); } catch { return null; }
}
function putJson(key,value) {
  try {
    const target = storage();
    if (!target) return false;
    target.setItem(key,JSON.stringify(value));
    return true;
  } catch { return false; }
}
async function openDatabase() {
  if (!globalThis.indexedDB) return null;
  try {
    return await new Promise((resolve,reject)=>{
      const request = indexedDB.open(DB,1);
      request.onupgradeneeded = ()=>{
        if (!request.result.objectStoreNames.contains(STORE)) request.result.createObjectStore(STORE);
      };
      request.onsuccess = ()=>resolve(request.result);
      request.onerror = ()=>reject(request.error);
      request.onblocked = ()=>resolve(null);
    });
  } catch { return null; }
}

export class Storage {
  constructor() {
    this.db = null;
    this.mode = 'memory';
    this.pending = Promise.resolve();
  }
  async read() {
    this.db = await openDatabase();
    if (this.db) this.db.onversionchange = ()=>{this.db?.close(); this.db=null;};
    let primary = null;
    if (this.db) {
      try {
        primary = await new Promise((resolve,reject)=>{
          const req=this.db.transaction(STORE).objectStore(STORE).get(KEY);
          req.onsuccess=()=>resolve(req.result);
          req.onerror=()=>reject(req.error);
        });
        this.mode = 'indexeddb';
      } catch { this.db.close(); this.db = null; }
    }
    const backup = getJson(FALLBACK);
    if (!this.db && storage()) this.mode='localStorage';
    // A newer fallback may exist after a quota failure on the primary database.
    const candidates=[primary,backup].filter(Boolean).sort((a,b)=>(b.savedAt||0)-(a.savedAt||0));
    return {candidates,settings:getJson(PREFS)};
  }
  write(snapshot) {
    putJson(PREFS,snapshot.settings);
    // Persist newly earned rewards synchronously across an immediate refresh.
    const abbreviated={...snapshot,ghosts:{}};
    const backedUp=putJson(FALLBACK,this.db ? abbreviated : snapshot) || putJson(FALLBACK,abbreviated);
    this.pending = this.pending.catch(()=>{}).then(async()=>{
      if (this.db) {
        try {
          await new Promise((resolve,reject)=>{
            const tx=this.db.transaction(STORE,'readwrite');
            tx.oncomplete=resolve;
            tx.onabort=()=>reject(tx.error);
            tx.onerror=()=>reject(tx.error);
            tx.objectStore(STORE).put(snapshot,KEY);
          });
          this.mode='indexeddb';
          return true;
        } catch { /* The synchronous store can still persist this session. */ }
      }
      const written=this.db ? (putJson(FALLBACK,snapshot) || backedUp) : backedUp;
      this.mode=written ? 'localStorage' : 'memory';
      return written;
    });
    return this.pending;
  }
}
