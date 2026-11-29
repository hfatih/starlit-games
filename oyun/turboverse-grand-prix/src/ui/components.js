const escapeMap = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export function html(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => escapeMap[char]);
}
export function attr(value) { return html(value); }
export function byId(array, id) { return array.find(item => item.id === id) || array[0]; }
export const fmt = n => Number(n || 0).toLocaleString('tr-TR');
export function timer(time) {
  if (!Number.isFinite(time) || time <= 0) return '—';
  const minutes = Math.floor(time / 60);
  return minutes + ':' + String(Math.floor(time % 60)).padStart(2, '0') + '.' + String(Math.floor(time * 100) % 100).padStart(2, '0');
}
export function color(value, fallback = '#81ecd3') {
  return typeof value === 'number' && Number.isFinite(value) ? '#' + Math.round(value).toString(16).padStart(6, '0') : /^#[a-f0-9]{3,8}$/i.test(value || '') ? value : fallback;
}
const icons = {
  close: '<path d="m6 6 12 12m0-12L6 18"/>',
  back: '<path d="m14 5-7 7 7 7"/>',
  next: '<path d="m9 5 7 7-7 7"/>',
  race: '<path d="M5 20V4m0 1c4-4 9 4 14 0v8c-5 4-10-4-14 0"/><path d="M9 5v3m4 1v3m4-6v3"/>',
  coin: '<circle cx="12" cy="12" r="8"/><path d="m12 7-2 6h3l-1 4 3-7h-3z"/>',
  check: '<path d="m4 12 5 5 11-11"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  trophy: '<path d="M7 3h10v5c0 4-2 7-5 7s-5-3-5-7Zm0 2H3v2a4 4 0 0 0 5 4m9-6h4v2a4 4 0 0 1-5 4m-4 4v5m-4 1h8"/>',
  wrench: '<path d="M15 4a5 5 0 0 0-6 6l-6 6a2 2 0 1 0 4 4l6-6a5 5 0 0 0 7-6l-4 3-3-3 3-4z"/>',
  driver: '<path d="M5 13a7 7 0 0 1 14 0v4l-4 3H9l-4-3zm1-1h12v3l-6 2-6-2z"/>',
  rotate: '<path d="M19 7a8 8 0 1 0 1 7m-1-7V3m0 4h-4"/>',
  clock: '<circle cx="12" cy="13" r="8"/><path d="M12 9v5l3 2M9 2h6"/>',
  tune: '<path d="M4 6h8m4 0h4M4 12h3m4 0h9M4 18h10m4 0h2"/><circle cx="14" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="16" cy="18" r="2"/>',
};
export function icon(name, size = 20) {
  return '<svg aria-hidden="true" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">' + (icons[name] || icons.race) + '</svg>';
}
const maps = new WeakMap();
export function trackMap(track, large = false) {
  if (!track || typeof track.sample !== 'function') return '';
  if (!maps.has(track)) {
    const pts = Array.from({ length: 101 }, (_, n) => track.sample(n * track.length / 100));
    const xs = pts.map(p => p.x), zs = pts.map(p => p.z);
    const xmin = Math.min(...xs), zmin = Math.min(...zs);
    const scale = Math.min(162 / (Math.max(...xs) - xmin || 1), 90 / (Math.max(...zs) - zmin || 1));
    const ox = (200 - (Math.max(...xs) - xmin) * scale) / 2, oz = (120 - (Math.max(...zs) - zmin) * scale) / 2;
    const xy = pts.map(p => [(ox + (p.x - xmin) * scale).toFixed(2), (oz + (p.z - zmin) * scale).toFixed(2)]);
    const path = 'M' + xy.map(pair => pair.join(',')).join('L') + 'Z';
    maps.set(track, { path, start: xy[0] });
  }
  const {path,start} = maps.get(track);
  return '<svg class="tv-map ' + (large?'tv-map-large':'') + '" aria-hidden="true" viewBox="0 0 200 120"><path d="' + path + '" fill="none" stroke="currentColor" opacity=".15" stroke-width="12" stroke-linejoin="round"/><path d="' + path + '" fill="none" stroke="currentColor" stroke-width="3.3" stroke-linejoin="round"/><circle cx="' + start[0] + '" cy="' + start[1] + '" r="4.6" fill="#fff5dd" stroke="#151321" stroke-width="2.5"/></svg>';
}
export function statBars(stats = {}, compare = {}) {
  const names = {speed:'Hız',acceleration:'Hızlanma',handling:'Yol tutuş',weight:'Ağırlık',traction:'Çekiş',drift:'Drift',turbo:'Mini turbo',offroad:'Arazide sürüş'};
  return '<dl class="tv-bars">' + Object.entries(names).filter(([key]) => stats[key] != null).map(([key,label]) => {
    const diff = Number(stats[key]) - Number(compare[key] ?? stats[key]);
    return '<div><dt>' + label + '</dt><dd><i style="--fill:' + Math.max(0,Math.min(100,stats[key]*10)) + '%"></i><span>' + fmt(stats[key]) + (diff ? '<em>' + (diff>0?'+':'') + fmt(diff) + '</em>' : '') + '</span></dd></div>';
  }).join('') + '</dl>';
}
export function selectField(title, key, options, current, group = 'race') {
  const normalized = options.map(o => Array.isArray(o)?o:[o,o]);
  return '<label class="tv-field"><span>' + html(title) + '</span><select data-' + group + '="' + attr(key) + '">' + normalized.map(([v,l]) => '<option value="' + attr(v) + '"' + (String(v)===String(current)?' selected':'') + '>' + html(l) + '</option>').join('') + '</select></label>';
}
export function toggleField(title,key,checked,group='setting') {
  return '<label class="tv-field tv-toggle"><span>' + html(title) + '</span><input type="checkbox" data-' + group + '="' + attr(key) + '"' + (checked?' checked':'') + '><i aria-hidden="true"></i></label>';
}
export function rangeField(title,key,min,max,step,current,unit='') {
  const value = Number(current ?? min);
  return '<label class="tv-field tv-range"><span>' + html(title) + '</span><span class="tv-range-control"><input type="range" data-setting="' + attr(key) + '" data-unit="' + attr(unit) + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + value + '"><output>' + rangeLabel(value, unit) + '</output></span></label>';
}
export function rangeLabel(value,unit) { return unit==='%'?Math.round(value*100)+'%':fmt(value)+html(unit); }
export function tiles(entries) {
  return '<div class="tv-metrics">' + entries.map(([label,value])=>'<div><small>'+html(label)+'</small><b>'+html(value)+'</b></div>').join('')+'</div>';
}
export function empty(text) { return '<p class="tv-empty">' + html(text) + '</p>'; }
