// Stroke icons share a 24-unit grid. All labels and actions live on the controls.
const strokes = {
 flag:'<path d="M4 21V4c5-4 10 4 16 0v10c-6 4-11-4-16 0"/><path fill="currentColor" stroke="none" d="M5 4h3v3H5zm3 3h3v3H8zm3-2 3 1v3l-3-1zm3 4 3-1v3l-3 1zm3-4 3-1v3l-3 1zM5 10h3v3H5z"/>',
 wrench:'<path d="M14 5a6 6 0 0 0-7 7L2.8 17a2.7 2.7 0 0 0 4 3.6l5.2-5.2a6 6 0 0 0 7.2-7.7l-4 3.7-3.5-3.5 3.5-3.8Z"/>',
 layers:'<path d="m12 3 9 5-9 5-9-5zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
 coin:'<path fill="#ffc868" stroke="#ffbd55" d="m8 2 8 0 5 5v9l-5 5H8l-5-5V7z"/><path stroke="#9b641f" d="M13 6h-3v11h4"/>',
 volume:'<path d="M3 9h4l5-4v14l-5-4H3zm12-1a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
 muted:'<path d="M3 9h4l5-4v14l-5-4H3zm12 1 6 6m0-6-6 6"/>',
 settings:'<path d="m10 3 4 0 1 3 3-1 2 3-2 3 2 3-2 3-3-1-1 3h-4l-1-3-3 1-2-3 2-3-2-3 2-3 3 1z"/><circle cx="12" cy="11" r="3"/>',
 play:'<path fill="currentColor" stroke="none" d="M6 3 21 12 6 21z"/>',
 gamepad:'<path d="M7 6h10c3 0 4 4 5 10 .6 4-2 5-4 3l-3-3H9l-3 3c-2 2-5 1-4-3C3 9 4 6 7 6Z"/><path d="M5 11h5m-2.5-2.5v5m8-3.5h.1m3 3h.1"/>',
 pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
 camera:'<path d="M3 6h12v12H3zm12 4 6-3v10l-6-3"/>',
 left:'<path d="m14 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',
 keyboard:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M5 9h1m3 0h1m3 0h1m3 0h1M5 12h1m3 0h1m3 0h1m3 0h1M7 15h10"/>',
 cup:'<path d="M7 3h10v5c0 4-2 7-5 7s-5-3-5-7zM7 5H3v3c0 3 2 4 5 4m9-7h4v3c0 3-2 4-5 4m-4 3v4m-5 2h10"/>',
 bolt:'<path fill="currentColor" stroke="none" d="m13 1-10 13h7l-1 9 12-15h-8z"/>',
 clock:'<circle cx="12" cy="13" r="8"/><path d="M12 8v5l3 2M9 2h6m-3 0v3m6 1 2-2"/>',
 target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4"/>',
 road:'<path d="m8 3-5 18m13-18 5 18M12 3v4m0 4v5m0 3v3"/>',
 star:'<path d="m12 2 3 6 7 1-5 5 1.5 7-6.5-3-6.5 3L7 14 2 9l7-1z"/>',
 bars:'<path d="M3 20h18M5 17v-6h3v6m3 0V4h3v13m3 0V8h3v9"/>',
 helmet:'<path d="M3 14c0-7 4-11 10-11s9 4 9 10v5l-7 3-9-3zm5-3h13l-2 5H9z"/>',
 pause:'<path fill="currentColor" stroke="none" d="M5 4h5v16H5zm9 0h5v16h-5z"/>',
 reset:'<path d="M4 10a8 8 0 1 1 2 9m-3-9h6M3 10V4"/>',
 home:'<path d="m2 11 10-8 10 8m-17-2v12h14V9m-9 12v-7h4v7"/>',
};
export function icon(name){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(strokes[name]||strokes.flag)+'</svg>'}
export function applyIcons(root=document){root.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML=icon(el.dataset.icon)})}
