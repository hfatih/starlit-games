import { items, weapons, type Stock, type WeaponId } from './data';
import type { Player } from './state';
export const weight = (s:Stock) => Object.entries(s).reduce((sum,[id,n]) => sum + (items[id]?.weight || 0)*n, 0);
export const capacity = (p:Player) => p.gear['Çanta'] === 'pack' ? 40 : 28;
export const has = (s:Stock, cost:Stock) => Object.entries(cost).every(([id,n]) => (s[id] || 0) >= n);
export function take(s:Stock, id:string, amount:number) {
  const n = Math.min(Math.max(0, Math.floor(amount)),s[id] || 0);
  s[id] = (s[id] || 0) - n;
  if (!s[id]) delete s[id];
  return n;
}
export function pay(s:Stock,cost:Stock) {
  if (!has(s,cost)) return false;
  for (const [id,n] of Object.entries(cost)) take(s,id,n);
  return true;
}
export function put(s:Stock, id:string, amount:number, max = Infinity) {
  const meta = items[id];
  if (!meta || amount <= 0) return 0;
  const n = Math.max(0,Math.min(Math.floor(amount),(meta.cap ?? 5000) - (s[id] || 0),Math.floor((Math.max(0,max - weight(s))+.000001) / meta.weight)));
  if (n) s[id] = (s[id] || 0) + n;
  return n;
}
export function switchWeapon(p:Player,id:WeaponId) {
  if (id !== 'fists' && !p.bag[id]) return false;
  p.active = id;
  if (!p.hotbar.includes(id)) {
    if (p.hotbar.length === 6) p.hotbar[5] = id;
    else p.hotbar.push(id);
  }
  return true;
}
export function addToBag(p:Player,id:string,n:number) {
  const added = put(p.bag,id,n,capacity(p));
  if (added && id in weapons) {
    p.condition[id] ??= 100;
    const spec = weapons[id as WeaponId];
    if (spec.ammo) p.clips[id] ??= 0;
    if (!p.hotbar.includes(id as WeaponId) && p.hotbar.length < 6) p.hotbar.push(id as WeaponId);
  }
  return added;
}
export function takeFromBag(p:Player,id:string,n:number) {
  const count = take(p.bag,id,n);
  if (!p.bag[id]) {
    p.hotbar = p.hotbar.filter(slot => slot !== id);
    if (!p.hotbar.length) p.hotbar.push('fists');
    if (p.active === id) p.active = p.hotbar[0];
    for (const [slot, equipped] of Object.entries(p.gear)) if (equipped === id) delete p.gear[slot];
    const spec = weapons[id as WeaponId];
    if (spec?.ammo && p.clips[id]) {
      const rounds = p.clips[id];
      delete p.clips[id];
      put(p.bag,spec.ammo,rounds);
    }
    if (spec) delete p.condition[id];
  }
  return count;
}
