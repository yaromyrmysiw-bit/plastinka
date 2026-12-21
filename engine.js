/* Plastinka engine: shared audio + UI bindings for all design prototypes.
   Icons: Lucide (ISC license). Demo music is synthesised in the browser, so it is free of rights. */
(() => {
'use strict';
const ICONS = {"Sparkles":[["path",{"d":"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"}],["path",{"d":"M20 3v4"}],["path",{"d":"M22 5h-4"}],["path",{"d":"M4 17v2"}],["path",{"d":"M5 18H3"}]],"Lock":[["rect",{"width":"18","height":"11","x":"3","y":"11","rx":"2","ry":"2"}],["path",{"d":"M7 11V7a5 5 0 0 1 10 0v4"}]],"RotateCcw":[["path",{"d":"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{"d":"M3 3v5h5"}]],"Languages":[["path",{"d":"m5 8 6 6"}],["path",{"d":"m4 14 6-6 2-3"}],["path",{"d":"M2 5h12"}],["path",{"d":"M7 2h1"}],["path",{"d":"m22 22-5-10-5 10"}],["path",{"d":"M14 18h6"}]],"GripHorizontal":[["circle",{"cx":"12","cy":"9","r":"1"}],["circle",{"cx":"19","cy":"9","r":"1"}],["circle",{"cx":"5","cy":"9","r":"1"}],["circle",{"cx":"12","cy":"15","r":"1"}],["circle",{"cx":"19","cy":"15","r":"1"}],["circle",{"cx":"5","cy":"15","r":"1"}]],"Monitor":[["rect",{"width":"20","height":"14","x":"2","y":"3","rx":"2"}],["line",{"x1":"8","x2":"16","y1":"21","y2":"21"}],["line",{"x1":"12","x2":"12","y1":"17","y2":"21"}]],"Sun":[["circle",{"cx":"12","cy":"12","r":"4"}],["path",{"d":"M12 2v2"}],["path",{"d":"M12 20v2"}],["path",{"d":"m4.93 4.93 1.41 1.41"}],["path",{"d":"m17.66 17.66 1.41 1.41"}],["path",{"d":"M2 12h2"}],["path",{"d":"M20 12h2"}],["path",{"d":"m6.34 17.66-1.41 1.41"}],["path",{"d":"m19.07 4.93-1.41 1.41"}]],"Moon":[["path",{"d":"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"}]],"Upload":[["path",{"d":"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{"points":"17 8 12 3 7 8"}],["line",{"x1":"12","x2":"12","y1":"3","y2":"15"}]],"FolderInput":[["path",{"d":"M2 9V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1"}],["path",{"d":"M2 13h10"}],["path",{"d":"m9 16 3-3-3-3"}]],"Settings":[["path",{"d":"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"}],["circle",{"cx":"12","cy":"12","r":"3"}]],"SlidersVertical":[["line",{"x1":"4","x2":"4","y1":"21","y2":"14"}],["line",{"x1":"4","x2":"4","y1":"10","y2":"3"}],["line",{"x1":"12","x2":"12","y1":"21","y2":"12"}],["line",{"x1":"12","x2":"12","y1":"8","y2":"3"}],["line",{"x1":"20","x2":"20","y1":"21","y2":"16"}],["line",{"x1":"20","x2":"20","y1":"12","y2":"3"}],["line",{"x1":"2","x2":"6","y1":"14","y2":"14"}],["line",{"x1":"10","x2":"14","y1":"8","y2":"8"}],["line",{"x1":"18","x2":"22","y1":"16","y2":"16"}]],"Info":[["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"M12 16v-4"}],["path",{"d":"M12 8h.01"}]],"Keyboard":[["path",{"d":"M10 8h.01"}],["path",{"d":"M12 12h.01"}],["path",{"d":"M14 8h.01"}],["path",{"d":"M16 12h.01"}],["path",{"d":"M18 8h.01"}],["path",{"d":"M6 8h.01"}],["path",{"d":"M7 16h10"}],["path",{"d":"M8 12h.01"}],["rect",{"width":"20","height":"16","x":"2","y":"4","rx":"2"}]],"Library":[["path",{"d":"m16 6 4 14"}],["path",{"d":"M12 6v14"}],["path",{"d":"M8 8v12"}],["path",{"d":"M4 4v16"}]],"AudioLines":[["path",{"d":"M2 10v3"}],["path",{"d":"M6 6v11"}],["path",{"d":"M10 3v18"}],["path",{"d":"M14 8v7"}],["path",{"d":"M18 5v13"}],["path",{"d":"M22 10v3"}]],"Speaker":[["rect",{"width":"16","height":"20","x":"4","y":"2","rx":"2"}],["path",{"d":"M12 6h.01"}],["circle",{"cx":"12","cy":"14","r":"4"}],["path",{"d":"M12 14h.01"}]],"Palette":[["circle",{"cx":"13.5","cy":"6.5","r":".5","fill":"currentColor"}],["circle",{"cx":"17.5","cy":"10.5","r":".5","fill":"currentColor"}],["circle",{"cx":"8.5","cy":"7.5","r":".5","fill":"currentColor"}],["circle",{"cx":"6.5","cy":"12.5","r":".5","fill":"currentColor"}],["path",{"d":"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"}]],"ArrowLeft":[["path",{"d":"m12 19-7-7 7-7"}],["path",{"d":"M19 12H5"}]],"Link2":[["path",{"d":"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{"d":"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{"x1":"8","x2":"16","y1":"12","y2":"12"}]],"RectangleHorizontal":[["rect",{"width":"20","height":"12","x":"2","y":"6","rx":"2"}]],"Square":[["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}]],"LayoutTemplate":[["rect",{"width":"18","height":"7","x":"3","y":"3","rx":"1"}],["rect",{"width":"9","height":"7","x":"3","y":"14","rx":"1"}],["rect",{"width":"5","height":"7","x":"16","y":"14","rx":"1"}]],"Heart":[["path",{"d":"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"}]],"Ellipsis":[["circle",{"cx":"12","cy":"12","r":"1"}],["circle",{"cx":"19","cy":"12","r":"1"}],["circle",{"cx":"5","cy":"12","r":"1"}]],"ListStart":[["path",{"d":"M16 12H3"}],["path",{"d":"M16 18H3"}],["path",{"d":"M10 6H3"}],["path",{"d":"M21 18V8a2 2 0 0 0-2-2h-5"}],["path",{"d":"m16 8-2-2 2-2"}]],"ListEnd":[["path",{"d":"M16 12H3"}],["path",{"d":"M16 6H3"}],["path",{"d":"M10 18H3"}],["path",{"d":"M21 6v10a2 2 0 0 1-2 2h-5"}],["path",{"d":"m16 16-2 2 2 2"}]],"ListPlus":[["path",{"d":"M11 12H3"}],["path",{"d":"M16 6H3"}],["path",{"d":"M16 18H3"}],["path",{"d":"M18 9v6"}],["path",{"d":"M21 12h-6"}]],"Trash2":[["path",{"d":"M3 6h18"}],["path",{"d":"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"}],["path",{"d":"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"}],["line",{"x1":"10","x2":"10","y1":"11","y2":"17"}],["line",{"x1":"14","x2":"14","y1":"11","y2":"17"}]],"ArrowUpDown":[["path",{"d":"m21 16-4 4-4-4"}],["path",{"d":"M17 20V4"}],["path",{"d":"m3 8 4-4 4 4"}],["path",{"d":"M7 4v16"}]],"Check":[["path",{"d":"M20 6 9 17l-5-5"}]],"Dot":[["circle",{"cx":"12.1","cy":"12.1","r":"1"}]],"Play":[["polygon",{"points":"6 3 20 12 6 21 6 3"}]],"Pause":[["rect",{"x":"14","y":"4","width":"4","height":"16","rx":"1"}],["rect",{"x":"6","y":"4","width":"4","height":"16","rx":"1"}]],"SkipBack":[["polygon",{"points":"19 20 9 12 19 4 19 20"}],["line",{"x1":"5","x2":"5","y1":"19","y2":"5"}]],"SkipForward":[["polygon",{"points":"5 4 15 12 5 20 5 4"}],["line",{"x1":"19","x2":"19","y1":"5","y2":"19"}]],"Shuffle":[["path",{"d":"M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"}],["path",{"d":"m18 2 4 4-4 4"}],["path",{"d":"M2 6h1.9c1.5 0 2.9.9 3.6 2.2"}],["path",{"d":"M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"}],["path",{"d":"m18 14 4 4-4 4"}]],"Repeat":[["path",{"d":"m17 2 4 4-4 4"}],["path",{"d":"M3 11v-1a4 4 0 0 1 4-4h14"}],["path",{"d":"m7 22-4-4 4-4"}],["path",{"d":"M21 13v1a4 4 0 0 1-4 4H3"}]],"Repeat1":[["path",{"d":"m17 2 4 4-4 4"}],["path",{"d":"M3 11v-1a4 4 0 0 1 4-4h14"}],["path",{"d":"m7 22-4-4 4-4"}],["path",{"d":"M21 13v1a4 4 0 0 1-4 4H3"}],["path",{"d":"M11 10h1v4"}]],"Volume1":[["path",{"d":"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{"d":"M16 9a5 5 0 0 1 0 6"}]],"Volume2":[["path",{"d":"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{"d":"M16 9a5 5 0 0 1 0 6"}],["path",{"d":"M19.364 18.364a9 9 0 0 0 0-12.728"}]],"VolumeX":[["path",{"d":"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{"x1":"22","x2":"16","y1":"9","y2":"15"}],["line",{"x1":"16","x2":"22","y1":"9","y2":"15"}]],"PictureInPicture2":[["path",{"d":"M21 9V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h4"}],["rect",{"width":"10","height":"7","x":"12","y":"13","rx":"2"}]],"Minimize2":[["polyline",{"points":"4 14 10 14 10 20"}],["polyline",{"points":"20 10 14 10 14 4"}],["line",{"x1":"14","x2":"21","y1":"10","y2":"3"}],["line",{"x1":"3","x2":"10","y1":"21","y2":"14"}]],"Maximize2":[["polyline",{"points":"15 3 21 3 21 9"}],["polyline",{"points":"9 21 3 21 3 15"}],["line",{"x1":"21","x2":"14","y1":"3","y2":"10"}],["line",{"x1":"3","x2":"10","y1":"21","y2":"14"}]],"Plus":[["path",{"d":"M5 12h14"}],["path",{"d":"M12 5v14"}]],"ListMusic":[["path",{"d":"M21 15V6"}],["path",{"d":"M18.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"}],["path",{"d":"M12 12H3"}],["path",{"d":"M16 6H3"}],["path",{"d":"M12 18H3"}]],"SlidersHorizontal":[["line",{"x1":"21","x2":"14","y1":"4","y2":"4"}],["line",{"x1":"10","x2":"3","y1":"4","y2":"4"}],["line",{"x1":"21","x2":"12","y1":"12","y2":"12"}],["line",{"x1":"8","x2":"3","y1":"12","y2":"12"}],["line",{"x1":"21","x2":"16","y1":"20","y2":"20"}],["line",{"x1":"12","x2":"3","y1":"20","y2":"20"}],["line",{"x1":"14","x2":"14","y1":"2","y2":"6"}],["line",{"x1":"8","x2":"8","y1":"10","y2":"14"}],["line",{"x1":"16","x2":"16","y1":"18","y2":"22"}]],"AudioWaveform":[["path",{"d":"M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2"}]],"Disc3":[["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"M6 12c0-1.7.7-3.2 1.8-4.2"}],["circle",{"cx":"12","cy":"12","r":"2"}],["path",{"d":"M18 12c0 1.7-.7 3.2-1.8 4.2"}]],"X":[["path",{"d":"M18 6 6 18"}],["path",{"d":"m6 6 12 12"}]],"FolderOpen":[["path",{"d":"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]],"Music2":[["circle",{"cx":"8","cy":"18","r":"4"}],["path",{"d":"M12 18V2l7 4"}]],"Activity":[["path",{"d":"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]],"ChevronDown":[["path",{"d":"m6 9 6 6 6-6"}]],"ChevronUp":[["path",{"d":"m18 15-6-6-6 6"}]],"Waves":[["path",{"d":"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}],["path",{"d":"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}],["path",{"d":"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}]],"Gauge":[["path",{"d":"m12 14 4-4"}],["path",{"d":"M3.34 19a10 10 0 1 1 17.32 0"}]],"Search":[["circle",{"cx":"11","cy":"11","r":"8"}],["path",{"d":"m21 21-4.3-4.3"}]],"Timer":[["line",{"x1":"10","x2":"14","y1":"2","y2":"2"}],["line",{"x1":"12","x2":"15","y1":"14","y2":"11"}],["circle",{"cx":"12","cy":"14","r":"8"}]],"Rewind":[["polygon",{"points":"11 19 2 12 11 5 11 19"}],["polygon",{"points":"22 19 13 12 22 5 22 19"}]],"FastForward":[["polygon",{"points":"13 19 22 12 13 5 13 19"}],["polygon",{"points":"2 19 11 12 2 5 2 19"}]],"Menu":[["line",{"x1":"4","x2":"20","y1":"12","y2":"12"}],["line",{"x1":"4","x2":"20","y1":"6","y2":"6"}],["line",{"x1":"4","x2":"20","y1":"18","y2":"18"}]]};
const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = s => { if (!isFinite(s) || s < 0) s = 0; s = Math.floor(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

function icon(n, size) {
  const c = ICONS[n]; if (!c) return '';
  const z = size || 20;
  return `<svg class="ic" width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${c.map(([t, a]) => `<${t} ${Object.entries(a).filter(([k]) => k !== 'key').map(([k, v]) => `${k}="${v}"`).join(' ')}/>`).join('')}</svg>`;
}

const store = {
  get(k, d) { try { const v = localStorage.getItem('plastinka:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('plastinka:' + k, JSON.stringify(v)); } catch (e) {} }
};

/* 10 accent themes: [id, name, light-mode accent, dark-mode accent, text on accent] */
/* Palette source: HeroUI common colors (v2.heroui.com/docs/customization/colors) */
const THEMES = [
  ['zinc', 'Zinc', null, null, null, null, null],
  ['blue', 'Blue', '#006FEE', '#338EF7', '#fff', '#06B7DB', '#7EE7FC'],
  ['purple', 'Purple', '#7828C8', '#9353D3', '#fff', '#FF4ECD', '#FF71D7'],
  ['green', 'Green', '#12A150', '#17C964', 'light-dark(#fff,#052814)', '#06B7DB', '#7EE7FC'],
  ['yellow', 'Yellow', '#C4841D', '#F5A524', 'light-dark(#fff,#312107)', '#F31260', '#F54180'],
  ['red', 'Red', '#F31260', '#F54180', '#fff', '#7828C8', '#AE7EDE'],
  ['pink', 'Pink', '#CC3EA4', '#FF4ECD', 'light-dark(#fff,#331029)', '#F5A524', '#F9C97C'],
  ['cyan', 'Cyan', '#0E8AAA', '#06B7DB', 'light-dark(#fff,#053B48)', '#006FEE', '#66AAF9'],
  ['navy', 'Navy', '#004493', '#66AAF9', 'light-dark(#fff,#001731)', '#7828C8', '#C9A9E9'],
  ['lavender', 'Lavender', '#6020A0', '#C9A9E9', 'light-dark(#fff,#180828)', '#CC3EA4', '#FF95E1']
];
const EQF = [31, 62, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
const EQP = { Flat: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], 'Bass boost': [6, 5, 4, 2, 0, 0, 0, 0, 0, 0], Loudness: [5, 4, 2, 0, -1, 0, 1, 3, 4, 5], Vocal: [-2, -2, -1, 1, 3, 4, 3, 1, 0, -1], Electronic: [5, 4, 1, 0, -2, 1, 0, 2, 4, 5], 'Hip-hop': [5, 4, 2, 3, -1, -1, 1, -1, 2, 3], Rock: [4, 3, 2, 0, -1, -1, 1, 2, 3, 4], Treble: [0, 0, 0, 0, 0, 1, 2, 4, 5, 6] };

/* ---------- state ---------- */
const E = {
  tracks: [], order: [], curIdx: -1, cur: null, decks: [], act: 0, ctx: null,
  playing: false, masterBpm: null, pip: null, floating: null, ls: {},
  s: Object.assign({ pitch: 0, reverb: 0.12, xfade: 6, repeat: 'all', shuffle: false, sync: false, volume: 0.85, muted: false, wave: 'live', dist: 0, filter: 0, pitchRange: 16, smart: true, smartOrder: true, keylock: false, resume: true, surface: 'default', theme: 'blue', mode: 'system', miniType: 'bar', miniW: {}, accentStyle: 'gradient', art: 'label', normalize: true, balance: 0, eqPreset: 'Flat', eqUser: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], myPresets: {}, keys: {}, lang: (navigator.language || 'en').slice(0, 2).replace(/^(?!uk|ru|ar).*/, 'en'), sink: '' }, store.get('s', {}))
};
E.on = (ev, fn) => { (E.ls[ev] = E.ls[ev] || []).push(fn); if (E._rec) E._rec.push([ev, fn]); };
E.off = (ev, fn) => { E.ls[ev] = (E.ls[ev] || []).filter(f => f !== fn); };
E.scope = () => { E._rec = []; };
E.endScope = () => { const r = E._rec || []; E._rec = null; return r; };
E.unscope = r => (r || []).forEach(([ev, fn]) => E.off(ev, fn));
E.emit = (ev, d) => (E.ls[ev] || []).forEach(f => { try { f(d); } catch (e) { console.error(e); } });
const save = () => store.set('s', E.s);

function setPP(el) { const k = !!(E.s && E.s.keylock); el.preservesPitch = k; el.mozPreservesPitch = k; el.webkitPreservesPitch = k; }
for (let i = 0; i < 2; i++) {
  const el = new Audio(); el.preload = 'auto'; setPP(el);
  const d = { i, el, g: null, track: null, rate: 1, autoNexted: false, stopT: 0 };
  el.addEventListener('ended', () => onEnded(d));
  E.decks.push(d);
}

function impulse(ctx, sec, decay) {
  const n = Math.floor(ctx.sampleRate * sec), b = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const a = b.getChannelData(c); for (let i = 0; i < n; i++) a[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, decay); }
  return b;
}
function initAudio() {
  if (E.ctx) return;
  const ctx = E.ctx = new (window.AudioContext || window.webkitAudioContext)();
  E.master = ctx.createGain(); E.pre = ctx.createGain(); E.dry = ctx.createGain(); E.wet = ctx.createGain();
  E.conv = ctx.createConvolver(); E.conv.buffer = impulse(ctx, 2.8, 2.4);
  E.eq = EQF.map((f, i) => { const q = ctx.createBiquadFilter(); q.type = i === 0 ? 'lowshelf' : i === 9 ? 'highshelf' : 'peaking'; q.frequency.value = f; q.Q.value = 1.1; q.gain.value = eqFinal()[i]; return q; });
  E.pan = ctx.createStereoPanner(); E.pan.pan.value = E.s.balance || 0;
  E.dist = ctx.createWaveShaper(); E.dist.oversample = '4x'; E.distOut = ctx.createGain();
  let node = E.pre; E.eq.forEach(q => { node.connect(q); node = q; }); E.filt = ctx.createBiquadFilter(); node.connect(E.dist).connect(E.distOut).connect(E.filt).connect(E.pan); applyDist(); applyFilter();
  E.pan.connect(E.dry).connect(E.master);
  E.pan.connect(E.conv).connect(E.wet).connect(E.master);
  E.analyser = ctx.createAnalyser(); E.analyser.fftSize = 512; E.analyser.smoothingTimeConstant = 0.78;
  E.master.connect(E.analyser); E.analyser.connect(ctx.destination);
  E.decks.forEach(d => { const src = ctx.createMediaElementSource(d.el); d.ng = ctx.createGain(); d.g = ctx.createGain(); d.g.gain.value = 0; d.cg = ctx.createGain(); d.cg.gain.value = (E.s.ch || [1, 1])[d.i]; src.connect(d.ng).connect(d.cg).connect(d.g).connect(E.pre); applyNorm(d); });
  if (E.s.sink && ctx.setSinkId) ctx.setSinkId(E.s.sink === 'default' ? '' : E.s.sink).catch(() => {});
  applyMix(true);
}
let duck = false;
E.setDuck = on => { duck = on; applyMix(); };
function applyMix(now) {
  if (!E.ctx) return;
  const t = E.ctx.currentTime, k = now ? 0.001 : 0.04, r = E.s.reverb;
  E.dry.gain.setTargetAtTime(1 - r * 0.45, t, k);
  E.wet.gain.setTargetAtTime(r * 0.85, t, k);
  E.master.gain.setTargetAtTime(E.s.muted ? 0 : Math.min(E.s.volume, (E.s.desktop?.cap || 100)/100) ** 2 * (duck ? 0.2 : 1), t, k);
}

/* ---------- tempo ---------- */
function syncFactor(t) {
  if (!E.s.sync || !E.masterBpm || !t || !t.bpm) return 1;
  let r = E.masterBpm / t.bpm;
  while (r > 1.45) r /= 2; while (r < 0.69) r *= 2;
  return (r < 0.8 || r > 1.25) ? 1 : r;
}
const rateFor = t => clamp((1 + E.s.pitch / 100) * syncFactor(t), 0.1, 4);
const PRANGES = [8, 16, 50, 100, 300];
const pitchMin = () => -Math.min(E.s.pitchRange || 16, 90), pitchMax = () => E.s.pitchRange || 16;
const normFor = t => E.s.normalize && t && t.rmsDb != null ? clamp(Math.pow(10, (-18 - t.rmsDb) / 20), 0.35, 2.2) : 1;
function applyNorm(d) { if (d.ng && E.ctx) d.ng.gain.setTargetAtTime(normFor(d.track), E.ctx.currentTime, 0.05); }
function setRate(d) { if (!d.track) return; d.rate = rateFor(d.track); d.el.defaultPlaybackRate = d.rate; d.el.playbackRate = d.rate; }
const updateRates = () => E.decks.forEach(setRate);
E.bpmOf = d => (d && d.track && d.track.bpm) ? d.track.bpm * d.rate : null;

/* ---------- order ---------- */
function shuffled(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
E.uq = []; E.pctx = null; E.pos = -1; E.ctxName = 'All tracks';
function baseList() { const n = E.tracks.length, c = E.pctx ? E.pctx.filter(i => i < n) : null; return c && c.length ? c : E.tracks.map((_, i) => i); }
function rebuildOrder() {
  const all = baseList();
  if (!E.s.shuffle) E.order = all;
  else { const rest = shuffled(all.filter(i => i !== E.curIdx)); E.order = all.includes(E.curIdx) ? [E.curIdx, ...rest] : rest; }
  E.pos = E.order.indexOf(E.curIdx);
}
function nextIndex(auto) {
  if (!E.tracks.length) return null;
  if (auto && E.s.repeat === 'one' && E.curIdx >= 0) return E.curIdx;
  if (E.uq.length) return E.uq[0];
  if (E.pos < E.order.length - 1) { if (E.s.smart && E.s.shuffle && E.s.smartOrder) smartPick(); return E.order[E.pos + 1]; }
  if (E.s.repeat === 'off' && auto) return null;
  return E.order[0];
}
function prevIndex() {
  if (E.pos > 0) return E.order[E.pos - 1];
  return E.s.repeat === 'off' ? E.curIdx : E.order[E.order.length - 1];
}

/* ---------- transport ---------- */
const active = () => E.decks[E.act];
function finishFades() {
  const now = E.ctx ? E.ctx.currentTime : 0;
  E.decks.forEach(d => {
    clearTimeout(d.stopT);
    if (!d.g) return;
    if (d !== active()) { d.el.pause(); fadeTo(d.g.gain, 0, now, 0); } else fadeTo(d.g.gain, 1, now, 0);
  });
  E.fadeUntil = 0;
}
/* equal-power fades built from short linear ramps: they never throw, even when a new fade interrupts a running one */
function fadeTo(param, target, now, dur) {
  try {
    const from = param.value;
    if (param.cancelAndHoldAtTime) param.cancelAndHoldAtTime(now); else param.cancelScheduledValues(now);
    param.setValueAtTime(from, now);
    if (dur <= 0.05) { param.linearRampToValueAtTime(target, now + 0.03); return; }
    const up = target > from, N = 8;
    for (let k = 1; k <= N; k++) { const x = k / N, sh = up ? Math.sin(x * Math.PI / 2) : Math.cos((1 - x) * Math.PI / 2); param.linearRampToValueAtTime(from + (target - from) * (up ? sh : 1 - Math.cos(x * Math.PI / 2)), now + dur * x); }
  } catch (e) { try { param.value = target; } catch (e2) {} }
}
async function playIndex(ti, mode, fadeSec, plan) {
  cancelSleepFade();
  initAudio();
  if (E.ctx.state !== 'running') { try { await E.ctx.resume(); } catch (e) {} }
  const t = E.tracks[ti]; if (!t) return;
  if (t.state === 'pressing') { E.waiting = t; E.emit('state'); await new Promise(r => { const f = () => { if (t.state !== 'pressing') { r(); } else setTimeout(f, 120); }; f(); }); if (E.waiting !== t) return; E.waiting = null; }
  if (!t.url) return;
  if (E.fadeUntil) finishFades();
  const old = active(), hasOld = !!old.track && !old.el.paused;
  const nd = hasOld ? E.decks[1 - E.act] : old;
  E.act = nd.i;
  if (nd.el.src !== t.url) nd.el.src = t.url;
  nd.track = t; nd.autoNexted = false; setRate(nd); applyNorm(nd);
  /* beat sync: start the incoming record on the same beat phase as the outgoing one */
  let startAt = 0;
  if (hasOld && E.s.sync && old.track.bpm && t.bpm) {
    const pOld = 60 / old.track.bpm, pNew = 60 / t.bpm;
    const lead = 0.04 * old.rate; /* small head start for the media element */
    const ph = (((old.el.currentTime + lead - (old.track.offset || 0)) / pOld) % 1 + 1) % 1;
    startAt = (t.offset || 0) + ph * pNew;
    E.lastAlign = { phase: +ph.toFixed(3), startAt: +startAt.toFixed(3) };
  }
  try { nd.el.currentTime = startAt; } catch (e) {}
  const now = E.ctx.currentTime;
  const dur = mode === 'xfade' ? Math.max(0.3, fadeSec || E.s.xfade) : mode === 'quick' ? 0.25 : 0.03;
  E.cur = t; E.curIdx = ti; E.playing = true;
  if (E.uq.length && E.uq[0] === ti) E.uq.shift();
  else { let p = E.order.indexOf(ti); if (p < 0) { rebuildOrder(); p = E.order.indexOf(ti); } if (p >= 0) E.pos = p; if (E.pos === E.order.length - 1 && E.s.shuffle && E.s.repeat === 'all') { const rest = shuffled(E.order.filter(i => i !== ti)); E.order = [ti, ...rest]; E.pos = 0; } }
  pushRecent(t);
  if (E.s.sync && !E.masterBpm && t.bpm) E.masterBpm = t.bpm;
  if (hasOld) {
    try { nd.g.gain.cancelScheduledValues(now); nd.g.gain.setValueAtTime(0, now); } catch (e) {}
    fadeTo(nd.g.gain, 1, now, dur); fadeTo(old.g.gain, 0, now, dur);
    E.fadeFrom = now; E.fadeUntil = now + dur;
    clearTimeout(old.stopT);
    old.stopT = setTimeout(() => { if (active() !== old) old.el.pause(); E.fadeUntil = 0; E.emit('state'); }, dur * 1000 + 120);
  } else fadeTo(nd.g.gain, 1, now, 0);
  if (plan && hasOld) {
    if (plan.match && old.track && old.track.bpm && t.bpm && !E.s.sync) {
      const target = old.rate * old.track.bpm / t.bpm, base = nd.rate, m = clamp(target, base * 0.88, base * 1.12);
      nd.el.playbackRate = m; const steps = 12, back = Math.max(3, dur);
      for (let k = 1; k <= steps; k++) setTimeout(() => { if (nd.track === t) nd.el.playbackRate = m + (rateFor(t) - m) * k / steps; }, dur * 1000 + k * back * 1000 / steps);
    }
    if (plan.echo && E.wet) { const w0 = E.s.reverb * 0.85; E.wet.gain.setTargetAtTime(Math.max(0.9, w0), now, 0.3); E.wet.gain.setTargetAtTime(w0, now + dur, 1.2); }
  }
  E.loadTok = (E.loadTok || 0) + 1; const tok = E.loadTok;
  try { await nd.el.play(); } catch (e) { if (tok === E.loadTok && e.name !== 'AbortError') { console.warn(e); toast('Could not play ' + t.title); } }
  if (tok !== E.loadTok) return;
  if (nd.el.paused && E.playing) E.playing = false;
  mediaSession(); E.emit('track', t); E.emit('state'); E.emit('lib');
}
function pause() {
  cancelSleepFade();
  if (E.fadeUntil) finishFades(); E.playing = false;
  const d = active(); if (d.g && E.ctx) { fadeTo(d.g.gain, 0, E.ctx.currentTime, 0.12); clearTimeout(E.pauseT); E.pauseT = setTimeout(() => { if (!E.playing) E.decks.forEach(x => x.el.pause()); }, 140); } else E.decks.forEach(x => x.el.pause());
  saveResume(); E.emit('state');
}
function saveResume() { const d = active(); if (d.track && E.s.resume !== false) store.set('resume', { key: d.track.key, t: d.el.currentTime || 0 }); }
async function resume() {
  if (!E.cur) { const i = E.order[0]; if (i != null) await playIndex(i, 'cut'); return; }
  initAudio(); if (E.ctx.state !== 'running') await E.ctx.resume();
  const d = active(); clearTimeout(E.pauseT); E.playing = true;
  try { await d.el.play(); } catch (e) { if (d === active() && d.el.paused) { E.playing = false; E.emit('state'); } console.warn(e); return; }
  fadeTo(d.g.gain, 1, E.ctx.currentTime, 0.15); E.emit('state');
}
E.toggle = () => E.playing ? pause() : resume();
E.play = (i, mode) => playIndex(i, mode || (E.playing ? 'quick' : 'cut'));
E.next = () => { const n = nextIndex(false); if (n != null) playIndex(n, E.playing ? 'quick' : 'cut'); };
E.prev = () => {
  const d = active();
  if (d.track && d.el.currentTime > 3) return E.seek(0);
  const n = prevIndex(); if (n != null) playIndex(n, E.playing ? 'quick' : 'cut');
};
E.seek = frac => {
  const d = active(); if (!d.track || !isFinite(d.el.duration)) return;
  d.el.currentTime = clamp(frac, 0, 0.999) * d.el.duration;
  if ((d.el.duration - d.el.currentTime) / d.rate > E.s.xfade + 0.5) d.autoNexted = false;
  E.emit('state');
};
E.seekBy = sec => { const d = active(); if (d.track && isFinite(d.el.duration)) E.seek((d.el.currentTime + sec) / d.el.duration); };
function onEnded(d) {
  if (d !== active() || d.autoNexted) return;
  if (E.stopAfter) { E.stopAfter = false; E.playing = false; toast('Stopped after this track'); E.emit('state'); return; }
  const n = nextIndex(true);
  if (n != null) playIndex(n, 'cut'); else { E.playing = false; E.emit('state'); }
}
E.sleep = null;
setInterval(() => { if (E.playing) saveResume(); }, 4000);
addEventListener('pagehide', saveResume);
let sleepFade;
function cancelSleepFade() {
  if (!sleepFade) return;
  clearTimeout(sleepFade);
  sleepFade = null;
  applyMix();
}
E.setSleep = v => { cancelSleepFade(); E.sleep = v === 'end' ? { end: true } : v ? { at: Date.now() + v * 60000, min: v } : null; E.stopAfter = v === 'end'; toast(v ? (v === 'end' ? 'Will stop after this track' : 'Sleep timer: ' + v + ' min') : 'Sleep timer off'); E.emit('state'); };
setInterval(() => {
  if (E.sleep && E.sleep.at && Date.now() >= E.sleep.at) {
    E.sleep = null;
    if (!E.playing) { E.emit('state'); return; }
    if (E.master) E.master.gain.setTargetAtTime(0, E.ctx.currentTime, 1.5);
    sleepFade = setTimeout(() => { sleepFade = null; pause(); applyMix(); toast('Sleep timer: paused'); }, 6000);
  }
  if (E.sleep && E.sleep.end && !E.stopAfter) E.sleep = null;
  if (!E.playing || E.loop) return;
  const d = active(); if (!d.track || !isFinite(d.el.duration) || d.autoNexted || E.fadeUntil) return;
  const remain = (d.el.duration - d.el.currentTime) / d.rate;
  if (!E.s.xfade && !E.stopAfter && remain <= 0.18) { d.autoNexted = true; const n = nextIndex(true); if (n != null) playIndex(n, 'cut'); return; }
  const nn = nextIndex(true), plan = nn != null && E.s.smart ? planFor(d.track, E.tracks[nn]) : null, lead = plan ? Math.min(plan.sec, d.el.duration / 3) : Math.min(E.s.xfade, d.el.duration / 3);
  if ((plan || E.s.xfade > 0) && !E.stopAfter && remain <= lead) {
    d.autoNexted = true; const n = nextIndex(true);
    if (n != null) { E.curPlan = plan; playIndex(n, 'xfade', Math.max(0.3, remain), plan); }
  }
}, 150);

/* ---------- settings ---------- */
E.set = (k, v) => {
  E.s[k] = v; save();
  if (k === 'pitch') updateRates();
  if (k === 'desktop' || k === 'reverb' || k === 'volume' || k === 'muted') applyMix();
  if (k === 'sync') { E.masterBpm = v ? (E.cur && E.cur.bpm ? E.cur.bpm : null) : null; updateRates(); }
  if (k === 'shuffle') rebuildOrder();
  if (k === 'theme' || k === 'mode' || k === 'accentStyle' || k === 'art') applyTheme();
  if (k === 'pitchRange') { if (E.s.pitch > pitchMax() || E.s.pitch < pitchMin()) { E.s.pitch = clamp(E.s.pitch, pitchMin(), pitchMax()); save(); updateRates(); } }
  if (k === 'dist') applyDist();
  if (k === 'filter') applyFilter();
  if (k === 'eqUser') applyEq();
  if (k === 'ch' && E.ctx) E.decks.forEach(d => d.cg && d.cg.gain.setTargetAtTime((v || [1, 1])[d.i], E.ctx.currentTime, 0.02));
  if (k === 'normalize') E.decks.forEach(applyNorm);
  if (k === 'keylock') E.decks.forEach(d => setPP(d.el));
  if (k === 'surface') applyTheme();
  if (k === 'balance' && E.pan) E.pan.pan.setTargetAtTime(v, E.ctx.currentTime, 0.03);
  if (k === 'eqPreset') applyEq();
  if (k === 'lang') E.emit('lang');
  if (/^eq\d$/.test(k)) { const i = +k.slice(2), u = (E.s.eqUser || [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]).slice(); u[i] = Math.round((v - eqBase()[i]) * 2) / 2; E.s.eqUser = u; delete E.s[k]; save(); applyEq(); }
  if (k === 'eqTweaks0') { E.s.eqUser = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; delete E.s[k]; save(); applyEq(); }
  E.emit('state');
};
E.cycleRepeat = () => E.set('repeat', { off: 'all', all: 'one', one: 'off' }[E.s.repeat]);
function applyDist() {
  if (!E.dist) return; const a = E.s.dist || 0;
  if (a < 0.005) { E.dist.curve = null; E.distOut.gain.setTargetAtTime(1, E.ctx.currentTime, 0.02); return; }
  const k = a * a * 120 + a * 6, n = 2048, c = new Float32Array(n);
  for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1; c[i] = (1 + k) * x / (1 + k * Math.abs(x)); }
  E.dist.curve = c; E.distOut.gain.setTargetAtTime(1 / (1 + a * 1.4), E.ctx.currentTime, 0.02);
}
function applyFilter() {
  if (!E.filt) return; const v = E.s.filter || 0, t = E.ctx.currentTime;
  if (Math.abs(v) < 0.02) { E.filt.type = 'lowpass'; E.filt.frequency.setTargetAtTime(22000, t, 0.02); E.filt.Q.value = 0.7; }
  else if (v < 0) { E.filt.type = 'lowpass'; E.filt.Q.value = 1.2; E.filt.frequency.setTargetAtTime(20000 * Math.pow(0.012, -v), t, 0.02); }
  else { E.filt.type = 'highpass'; E.filt.Q.value = 1.2; E.filt.frequency.setTargetAtTime(20 * Math.pow(400, v), t, 0.02); }
}
E.mixNow = () => { const n = nextIndex(false); if (n == null) return; if (!E.playing) return E.play(n); const p = planFor(E.cur, E.tracks[n]) || {}; const sec = p.sec || Math.max(2, E.s.xfade || 4); E.curPlan = p; playIndex(n, 'xfade', sec, p.type ? p : null); };
E.nextTrack = () => { const n = nextIndex(true); return n == null ? null : E.tracks[n]; };
E.loopToggle = beats => {
  if (E.loop) { E.loop = null; toast('Loop off'); E.emit('state'); return; }
  const d = active(); if (!d.track) return; const b = 60 / (d.track.bpm || 120); beats = beats || 4;
  const st = d.track.offset != null ? d.track.offset + Math.floor((d.el.currentTime - d.track.offset) / b) * b : d.el.currentTime;
  E.loop = { d, start: Math.max(0, st), end: Math.max(0, st) + beats * b, beats }; toast(tr('Loop') + ' ' + beats + ' ' + tr('beats')); E.emit('state');
};
E.brake = () => {
  const d = active(); if (!d.track || !E.playing) return; const r0 = d.rate, t0 = performance.now(), T = 900;
  const step = () => { const k = (performance.now() - t0) / T; if (k >= 1) { pause(); setRate(d); return; } d.rate = r0 * (1 - k) * (1 - k) + 0.02; d.el.playbackRate = Math.max(0.0625, d.rate); requestAnimationFrame(step); };
  step();
};
E.cue = E.cue;
E.hotCue = n => {
  const d = active(); if (!d.track) return; LIB.cues = LIB.cues || {}; const c = (LIB.cues[d.track.key] = LIB.cues[d.track.key] || []);
  if (c[n] == null) { c[n] = +d.el.currentTime.toFixed(2); saveLib(); toast(tr('Cue') + ' ' + (n + 1) + ' · ' + fmt(c[n] / d.rate)); }
  else { d.el.currentTime = c[n]; if (!E.playing) resume(); }
  E.emit('state');
};
E.clearCues = () => { const d = active(); if (d.track && LIB.cues) { delete LIB.cues[d.track.key]; saveLib(); toast('Cues cleared'); E.emit('state'); } };
function applyEq() { if (E.eq) { const f = eqFinal(); E.eq.forEach((q, i) => q.gain.setTargetAtTime(f[i], E.ctx.currentTime, 0.03)); } }
function applyTheme() {
  const th = THEMES.find(x => x[0] === E.s.theme) || THEMES[1];
  const docs = [document]; if (E.pip) docs.push(E.pip.document);
  docs.forEach(doc => {
    const r = doc.documentElement.style;
    r.setProperty('--accent', th[2] ? `light-dark(${th[2]},${th[3]})` : 'var(--ink)');
    r.setProperty('--on-accent', th[4] || 'var(--bg)');
    const g2 = th[5] ? `light-dark(${th[5]},${th[6]})` : 'var(--ink)', grad = E.s.accentStyle === 'gradient';
    r.setProperty('--accent-2', g2); r.setProperty('--accent-end', grad ? g2 : 'var(--accent)');
    r.setProperty('--grad', grad ? 'linear-gradient(135deg,var(--accent),var(--accent-2))' : 'var(--accent)');
    doc.documentElement.classList.toggle('art-disc', E.s.art === 'disc');
    const sv = surfVars(E.s.surface); ['--bg', '--c1', '--c2', '--c3', '--panel'].forEach(k => sv ? r.setProperty(k, sv[k]) : r.removeProperty(k)); doc.documentElement.classList.toggle('accent-grad', grad);
    if (E.s.mode === 'light' || E.s.mode === 'dark') doc.documentElement.dataset.mode = E.s.mode; else delete doc.documentElement.dataset.mode;
  });
}

/* ---------- media session & keys ---------- */
function mediaSession() {
  if (!('mediaSession' in navigator) || !E.cur) return;
  try {
    navigator.mediaSession.metadata = new MediaMetadata({ title: E.cur.title, artist: E.cur.artist, album: E.cur.album || 'Plastinka', artwork: [{ src: E.cur.cover, sizes: '600x600', type: 'image/jpeg' }] });
    const h = { play: resume, pause, previoustrack: E.prev, nexttrack: E.next, seekto: e => { const d = active(); if (d.el.duration) E.seek(e.seekTime / d.el.duration); } };
    Object.entries(h).forEach(([k, f]) => { try { navigator.mediaSession.setActionHandler(k, f); } catch (e) {} });
  } catch (e) {}
}


/* ---------- covers ---------- */
const PALS = [['#f2e8d5', '#e4572e', '#1d3557'], ['#0b132b', '#5bc0be', '#f6ae2d'], ['#ffd6e0', '#3a0ca3', '#ff595e'], ['#e9f5db', '#2d6a4f', '#f4a261'], ['#14213d', '#fca311', '#e5e5e5'], ['#f1faee', '#457b9d', '#e63946'], ['#2b2d42', '#ef233c', '#edf2f4'], ['#fefae0', '#606c38', '#bc6c25'], ['#1b1b1e', '#c5f277', '#7b61ff'], ['#e0fbfc', '#ee6c4d', '#293241']];
function hash(s) { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function genCover(seed, palIdx) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 384; const x = cv.getContext('2d'); x.scale(384 / 600, 384 / 600);
  let s = hash(seed) || 1; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  const pi = Math.floor(rnd() * PALS.length), [bg, a, b] = PALS[palIdx != null ? palIdx % PALS.length : pi], style = Math.floor(rnd() * 4);
  x.fillStyle = bg; x.fillRect(0, 0, 600, 600);
  if (style === 0) {
    x.fillStyle = a; x.beginPath(); x.arc(220 + rnd() * 160, 240, 170, 0, 7); x.fill();
    x.fillStyle = b; x.fillRect(0, 400, 600, 200);
    x.fillStyle = bg; for (let i = 0; i < 6; i++) x.fillRect(0, 410 + i * 30, 600, 10);
  } else if (style === 1) {
    for (let i = 0; i < 9; i++) { x.fillStyle = i % 2 ? a : b; x.beginPath(); x.arc(300, 600, 600 - i * 66, Math.PI, 0); x.fill(); }
  } else if (style === 2) {
    x.strokeStyle = a; x.lineWidth = 9;
    for (let r = 0; r < 14; r++) { x.beginPath(); for (let i = 0; i <= 600; i += 10) x.lineTo(i, 60 + r * 38 + Math.sin(i / 60 + r * 0.6 + rnd()) * 22); x.stroke(); }
    x.fillStyle = b; x.beginPath(); x.arc(440, 160, 80, 0, 7); x.fill();
  } else {
    const n = 4 + Math.floor(rnd() * 3), c = 600 / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const k = rnd(); x.fillStyle = k < .33 ? a : k < .6 ? b : bg;
      if (k < .8) { x.beginPath(); const q = Math.floor(rnd() * 4); x.moveTo(i * c + (q & 1) * c, j * c + (q >> 1) * c); x.arc(i * c + (q & 1) * c, j * c + (q >> 1) * c, c, 0, 7); x.fill(); }
    }
  }
  return cv.toDataURL('image/jpeg', 0.88);
}

/* ---------- window colours (surfaces) ---------- */
const SURF = [['default', 'Style default', null], ['zinc', 'Zinc', 'zinc'], ['slate', 'Slate', [215, 16]], ['midnight', 'Midnight', [228, 36]], ['ocean', 'Ocean', [195, 34]], ['forest', 'Forest', [155, 20]], ['plum', 'Plum', [285, 24]], ['wine', 'Wine', [345, 30]], ['sand', 'Sand', [32, 28]], ['cover', 'Match cover', 'cover']];
function surfVars(id) {
  let def = (SURF.find(x => x[0] === id) || SURF[0])[2];
  if (def === 'cover') def = E.coverHue || [228, 20];
  if (!def) return null;
  if (def === 'zinc') return { '--bg': 'light-dark(#FFFFFF,#000000)', '--c1': 'light-dark(#FFFFFF,#18181B)', '--c2': 'light-dark(#F4F4F5,#27272A)', '--c3': 'light-dark(#E4E4E7,#3F3F46)', '--panel': 'light-dark(#FFFFFF,#18181B)' };
  const [h, sat] = def, S = Math.round(sat), s2 = Math.round(sat * 0.7);
  return { '--bg': `light-dark(hsl(${h} ${S}% 97%),hsl(${h} ${S}% 5%))`, '--c1': `light-dark(hsl(${h} ${s2}% 99.5%),hsl(${h} ${S}% 9%))`, '--c2': `light-dark(hsl(${h} ${S}% 92.5%),hsl(${h} ${s2}% 14.5%))`, '--c3': `light-dark(hsl(${h} ${s2}% 85%),hsl(${h} ${s2}% 23%))`, '--panel': `light-dark(hsl(${h} ${s2}% 99.5%),hsl(${h} ${S}% 9%))` };
}
function coverHue(src) {
  return new Promise(res => {
    if (!src) return res(null);
    const im = new Image();
    im.onload = () => { try {
      const c = document.createElement('canvas'); c.width = c.height = 24; const x = c.getContext('2d'); x.drawImage(im, 0, 0, 24, 24);
      const d = x.getImageData(0, 0, 24, 24).data; let bx = 0, by = 0, ws = 0;
      for (let i = 0; i < d.length; i += 4) { const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, sp = mx - mn; if (sp < 0.12 || l < 0.08 || l > 0.95) continue; let h = mx === r ? ((g - b) / sp) % 6 : mx === g ? (b - r) / sp + 2 : (r - g) / sp + 4; h *= 60; bx += Math.cos(h * Math.PI / 180) * sp; by += Math.sin(h * Math.PI / 180) * sp; ws += sp; }
      if (!ws) return res(null);
      res([Math.round((Math.atan2(by, bx) * 180 / Math.PI + 360) % 360), Math.min(42, 16 + Math.hypot(bx, by) / ws * 30)]);
    } catch (e) { res(null); } };
    im.onerror = () => res(null); im.src = src;
  });
}
E.on('track', t => makeGlow(t && t.cover)); E.on('track', t => coverHue(t && t.cover).then(h => { E.coverHue = h; if (E.s.surface === 'cover') applyTheme(); }));

/* typographic paper label for tracks without artwork */
const LABELS = [['#ECE4D0', '#1D1D1F', '#C8102E'], ['#1F3A5F', '#F4EFE6', '#F2B134'], ['#F2B134', '#1D1D1F', '#1D1D1F'], ['#C8102E', '#FFF4E6', '#FFF4E6'], ['#0E7C66', '#F4EFE6', '#F4EFE6'], ['#2B2D42', '#EDF2F4', '#EF233C'], ['#F7D6E0', '#2B2D42', '#7B2CBF'], ['#121212', '#F5F5F5', '#FF6B35']];
function genLabel(title, sub, seed) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 384; const x = cv.getContext('2d'); x.scale(384 / 600, 384 / 600);
  const [bg, ink, acc] = LABELS[hash(seed || title) % LABELS.length];
  x.fillStyle = bg; x.fillRect(0, 0, 600, 600);
  x.strokeStyle = ink; x.globalAlpha = 0.25; x.lineWidth = 2; [282, 268].forEach(r => { x.beginPath(); x.arc(300, 300, r, 0, 7); x.stroke(); }); x.globalAlpha = 1;
  x.fillStyle = acc; x.fillRect(150, 268, 300, 6);
  x.fillStyle = ink; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
  const fit = (txt, max, size, weight) => { let z = size; x.font = `${weight} ${z}px Inter, system-ui, sans-serif`; while (x.measureText(txt).width > max && z > 22) { z -= 2; x.font = `${weight} ${z}px Inter, system-ui, sans-serif`; } return z; };
  const words = String(title || 'Untitled').split(/\s+/); let l1 = '', l2 = '';
  words.forEach(w => { if (!l2 && (l1 + ' ' + w).trim().length <= 16) l1 = (l1 + ' ' + w).trim(); else l2 = (l2 + ' ' + w).trim(); });
  if (l2.length > 18) l2 = l2.slice(0, 17) + '…';
  fit(l1, 420, 58, 800); x.fillText(l1, 300, l2 ? 190 : 235);
  if (l2) { fit(l2, 400, 52, 800); x.fillText(l2, 300, 248); }
  fit(String(sub || '').toUpperCase(), 380, 26, 600); x.globalAlpha = 0.85; x.fillText(String(sub || '').toUpperCase(), 300, 372);
  x.font = '600 18px Inter, system-ui, sans-serif'; x.globalAlpha = 0.6; x.fillText('33⅓ RPM  ·  SIDE A', 300, 430); x.globalAlpha = 1;
  return cv.toDataURL('image/jpeg', 0.9);
}

/* ---------- tag readers: ID3v2, MP4, FLAC ---------- */
function dec(bytes, enc) {
  try {
    if (enc === 1 || enc === 2) { let le = enc === 1; if (bytes[0] === 0xff && bytes[1] === 0xfe) { le = true; bytes = bytes.subarray(2); } else if (bytes[0] === 0xfe && bytes[1] === 0xff) { le = false; bytes = bytes.subarray(2); } return new TextDecoder(le ? 'utf-16le' : 'utf-16be').decode(bytes).replace(/\0+$/, ''); }
    return new TextDecoder(enc === 3 ? 'utf-8' : 'latin1').decode(bytes).replace(/\0+$/, '');
  } catch (e) { return ''; }
}
function readID3(u) {
  if (!(u[0] === 73 && u[1] === 68 && u[2] === 51)) return null;
  const v = u[3], size = (u[6] << 21) | (u[7] << 14) | (u[8] << 7) | u[9], out = {};
  let p = 10; if (u[5] & 0x40) p += v === 4 ? ((u[10] << 21) | (u[11] << 14) | (u[12] << 7) | u[13]) : (((u[10] << 24) | (u[11] << 16) | (u[12] << 8) | u[13]) + 4);
  while (p + 10 < Math.min(size + 10, u.length)) {
    const id = String.fromCharCode(u[p], u[p + 1], u[p + 2], u[p + 3]);
    if (!/^[A-Z0-9]{4}$/.test(id)) break;
    const fs = v === 4 ? (u[p + 4] << 21) | (u[p + 5] << 14) | (u[p + 6] << 7) | u[p + 7] : ((u[p + 4] << 24) | (u[p + 5] << 16) | (u[p + 6] << 8) | u[p + 7]) >>> 0;
    const b = u.subarray(p + 10, p + 10 + fs); p += 10 + fs;
    if (!fs || p > u.length + 10) break;
    if (id === 'TIT2') out.title = dec(b.subarray(1), b[0]);
    else if (id === 'TPE1') out.artist = dec(b.subarray(1), b[0]);
    else if (id === 'TALB') out.album = dec(b.subarray(1), b[0]);
    else if (id === 'TBPM') out.bpm = parseFloat(dec(b.subarray(1), b[0]));
    else if (id === 'APIC' && !out.pic) {
      const enc = b[0]; let q = 1; while (b[q]) q++; const mime = dec(b.subarray(1, q), 0) || 'image/jpeg'; q += 2;
      if (enc === 1 || enc === 2) { while (q < b.length - 1 && (b[q] || b[q + 1])) q += 2; q += 2; } else { while (b[q]) q++; q++; }
      out.pic = new Blob([b.subarray(q)], { type: mime.includes('/') ? mime : 'image/' + mime.toLowerCase() });
    }
  }
  return out;
}
function readMP4(u) {
  const dv = new DataView(u.buffer, u.byteOffset, u.byteLength), out = {};
  const walk = (s, e, path) => {
    while (s + 8 <= e) {
      let sz = dv.getUint32(s); const t = String.fromCharCode(u[s + 4], u[s + 5], u[s + 6], u[s + 7]);
      if (sz === 1) sz = Number(dv.getBigUint64(s + 8)); if (sz < 8 || s + sz > e) { if (sz < 8) return; sz = e - s; }
      if (['moov', 'udta', 'ilst', 'trak', 'mdia'].includes(t)) walk(s + 8, s + sz, t);
      else if (t === 'meta') walk(s + 12, s + sz, t);
      else if (path === 'ilst') {
        const ds = s + 8; if (String.fromCharCode(u[ds + 4], u[ds + 5], u[ds + 6], u[ds + 7]) === 'data') {
          const dsz = dv.getUint32(ds), body = u.subarray(ds + 16, ds + dsz), type = dv.getUint32(ds + 8) & 0xffffff;
          if (t === 'covr') out.pic = new Blob([body], { type: type === 14 ? 'image/png' : 'image/jpeg' });
          else if (t === '\xa9nam') out.title = dec(body, 3); else if (t === '\xa9ART') out.artist = dec(body, 3); else if (t === '\xa9alb') out.album = dec(body, 3);
        }
      }
      s += sz;
    }
  };
  try { walk(0, u.length, ''); } catch (e) {}
  return out;
}
function readFLAC(u) {
  if (!(u[0] === 0x66 && u[1] === 0x4c && u[2] === 0x61 && u[3] === 0x43)) return null;
  const dv = new DataView(u.buffer, u.byteOffset, u.byteLength), out = {}; let p = 4, last = 0;
  while (!last && p + 4 < u.length) {
    last = u[p] & 0x80; const type = u[p] & 0x7f, len = (u[p + 1] << 16) | (u[p + 2] << 8) | u[p + 3], b = p + 4; p = b + len;
    if (type === 4) {
      let q = b + 4 + dv.getUint32(b, true); const n = dv.getUint32(q, true); q += 4;
      for (let i = 0; i < n && q < p; i++) { const l = dv.getUint32(q, true); const kv = dec(u.subarray(q + 4, q + 4 + l), 3); q += 4 + l; const j = kv.indexOf('='); const k = kv.slice(0, j).toUpperCase(), v = kv.slice(j + 1); if (k === 'TITLE') out.title = v; if (k === 'ARTIST') out.artist = v; if (k === 'ALBUM') out.album = v; if (k === 'BPM') out.bpm = parseFloat(v); }
    } else if (type === 6 && !out.pic) {
      let q = b + 4; const ml = dv.getUint32(q); const mime = dec(u.subarray(q + 4, q + 4 + ml), 0); q += 4 + ml; q += 4 + dv.getUint32(q) + 16; const dl = dv.getUint32(q);
      out.pic = new Blob([u.subarray(q + 4, q + 4 + dl)], { type: mime || 'image/jpeg' });
    }
  }
  return out;
}

/* ---------- analysis: waveform peaks + BPM ---------- */
function peaksOf(buf, n) {
  n = n || 1000; const ch = [...Array(buf.numberOfChannels)].map((_, i) => buf.getChannelData(i)), L = buf.length, step = L / n;
  const max = new Float32Array(n), rms = new Float32Array(n); let top = 1e-6, R2 = 0, RC = 0;
  for (let i = 0; i < n; i++) {
    let m = 0, s = 0, c = 0; const a = Math.floor(i * step), b = Math.floor((i + 1) * step);
    for (let j = a; j < b; j += 3) { let v = 0; for (const d of ch) v += d[j]; v /= ch.length; const av = Math.abs(v); if (av > m) m = av; s += v * v; c++; }
    max[i] = m; rms[i] = Math.sqrt(s / Math.max(1, c)); R2 += s; RC += c; if (m > top) top = m;
  }
  for (let i = 0; i < n; i++) { max[i] /= top; rms[i] = Math.min(1, rms[i] / top * 1.6); }
  return { max, rms, db: 20 * Math.log10(Math.max(1e-6, Math.sqrt(R2 / Math.max(1, RC)))) };
}
function detectBPM(buf) {
  const sr = buf.sampleRate, d = buf.getChannelData(0), fps = 200, hop = Math.floor(sr / fps);
  const start = Math.floor(buf.length * (buf.duration > 90 ? 0.15 : 0.08)), end = Math.min(buf.length, start + sr * 45);
  /* two bands: low (kick, 808) for the downbeat, high (hats, claps) for the pulse */
  const aL = 1 - Math.exp(-2 * Math.PI * 160 / sr), aH = 1 - Math.exp(-2 * Math.PI * 4000 / sr);
  let yl = 0, yh = 0, px = 0; const eL = [], eH = [];
  for (let i = start; i + hop < end; i += hop) {
    let el = 0, eh = 0;
    for (let j = i; j < i + hop; j++) { const x = d[j]; yl += aL * (x - yl); yh += aH * (x - yh); const h = x - yh; el += yl * yl; eh += h * h; px = x; }
    eL.push(Math.log(1e-9 + el)); eH.push(Math.log(1e-9 + eh));
  }
  const diff = e => e.map((v, i) => i ? Math.max(0, v - e[i - 1]) : 0);
  const norm = a => { const m = a.reduce((s, v) => s + v, 0) / a.length || 1; return a.map(v => v / m); };
  const oL = norm(diff(eL)), oH = norm(diff(eH)), on = oL.map((v, i) => v + oH[i]);
  const lagFor = b => 60 * fps / b;
  const ac = (L, arr) => { arr = arr || on; let s = 0; const l0 = Math.floor(L), f = L - l0; for (let i = 0; i + l0 + 1 < arr.length; i++) s += arr[i] * (arr[i + l0] * (1 - f) + arr[i + l0 + 1] * f); return s; };
  let best = 0, bb = 120, sum = 0, cnt = 0;
  for (let b = 85; b <= 180; b += 0.25) {
    const L = lagFor(b), prior = Math.exp(-0.5 * Math.pow(Math.log2(b / 135) / 0.45, 2));
    const s = (ac(L) + 0.5 * ac(L * 2) + 0.5 * ac(L * 4) + 0.25 * ac(L / 2)) * (0.55 + 0.45 * prior);
    sum += s; cnt++; if (s > best) { best = s; bb = b; }
  }
  const conf = best / Math.max(1e-9, sum / cnt);
  /* half-time check: if double tempo is almost as periodic in the hats, prefer it */
  if (bb < 100 && ac(lagFor(bb * 2), oH) > 0.8 * ac(lagFor(bb), oH)) bb *= 2;
  bb = Math.round(bb);
  const P = lagFor(bb); let bp = 0, bph = 0;
  for (let ph = 0; ph < P; ph += 0.5) { let s = 0; for (let k = ph; k < oL.length; k += P) s += oL[Math.round(k)] || 0; if (s > bp) { bp = s; bph = ph; } }
  const per = 60 / bb, off = (start / sr + bph / fps - 0.008) % per;
  return { bpm: conf < 1.18 ? null : bb, conf: +conf.toFixed(2), offset: off < 0 ? off + per : off };
}
let decCtx = null;
async function decode(ab) {
  decCtx = decCtx || new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 1, 22050);
  return await decCtx.decodeAudioData(ab);
}

/* ---------- track understanding: key (Camelot), energy, mood ---------- */
const NOTES = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];
const KMAJ = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88], KMIN = [6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];
const camNum = pc => ((pc * 7) % 12 + 7) % 12 + 1;
function keyInfo(pc, minor) { return { pc, minor, name: NOTES[pc] + (minor ? 'm' : ''), cam: (minor ? camNum((pc + 3) % 12) : camNum(pc)) + (minor ? 'A' : 'B') }; }
function detectKey(buf) {
  const sr = buf.sampleRate, ch = [...Array(buf.numberOfChannels)].map((_, i) => buf.getChannelData(i)), ds = 4, fs = sr / ds, N = 4096;
  const chroma = new Float64Array(12), start = Math.floor(buf.length * 0.1), end = Math.floor(buf.length * 0.9);
  const frames = Math.min(48, Math.floor((end - start) / (N * ds)));
  const step = Math.floor((end - start) / Math.max(1, frames)), x = new Float32Array(N);
  const coefs = []; for (let m = 43; m <= 95; m++) coefs.push([m % 12, 2 * Math.cos(2 * Math.PI * (440 * Math.pow(2, (m - 69) / 12)) / fs)]);
  for (let f = 0; f < frames; f++) {
    const o = start + f * step;
    for (let i = 0; i < N; i++) { let v = 0; for (const c of ch) v += c[o + i * ds] || 0; x[i] = v * (0.5 - 0.5 * Math.cos(2 * Math.PI * i / N)); }
    for (const [pc, k] of coefs) { let s1 = 0, s2 = 0; for (let i = 0; i < N; i++) { const s0 = x[i] + k * s1 - s2; s2 = s1; s1 = s0; } chroma[pc] += Math.sqrt(Math.max(0, s1 * s1 + s2 * s2 - k * s1 * s2)); }
  }
  const mean = a => a.reduce((p, v) => p + v, 0) / a.length, corr = (a, b) => { const ma = mean(a), mb = mean(b); let n = 0, da = 0, db = 0; for (let i = 0; i < 12; i++) { n += (a[i] - ma) * (b[i] - mb); da += (a[i] - ma) ** 2; db += (b[i] - mb) ** 2; } return n / Math.sqrt(da * db || 1); };
  let best = -2, key = null; const c = [...chroma];
  for (let pc = 0; pc < 12; pc++) { const rot = c.slice(pc).concat(c.slice(0, pc)); const a = corr(rot, KMAJ), b = corr(rot, KMIN); if (a > best) { best = a; key = [pc, false]; } if (b > best) { best = b; key = [pc, true]; } }
  return best > 0.35 ? keyInfo(key[0], key[1]) : null;
}
function energyOf(t, buf) {
  const loud = clamp(((t.rmsDb != null ? t.rmsDb : -20) + 30) / 22, 0, 1), tempo = t.bpm ? clamp((t.bpm - 70) / 100, 0, 1) : 0.4;
  let bright = 0.5;
  if (buf) { const d = buf.getChannelData(0); let hp = 0, tot = 0, prev = 0; for (let i = 0; i < d.length; i += 7) { const v = d[i]; hp += Math.abs(v - prev); tot += Math.abs(v); prev = v; } bright = clamp(hp / Math.max(1e-9, tot) / 0.6, 0, 1); }
  return clamp(Math.round((0.45 * loud + 0.35 * tempo + 0.2 * bright) * 10), 1, 10);
}
const moodOf = (e, minor) => e <= 3 ? 'calm' : e <= 5 ? 'chill' : e <= 7 ? 'groovy' : e <= 8 ? 'energetic' : 'intense';
function analyseMore(t, buf) { try { t.musicalKey = detectKey(buf); } catch (e) { t.musicalKey = null; } t.energy = energyOf(t, buf); t.mood = moodOf(t.energy, t.musicalKey && t.musicalKey.minor); }
const camCompat = (a, b) => { if (!a || !b) return null; const na = parseInt(a.cam), nb = parseInt(b.cam), la = a.cam.slice(-1), lb = b.cam.slice(-1), d = Math.min((na - nb + 12) % 12, (nb - na + 12) % 12); return (la === lb && d <= 1) || (na === nb); };
const tempoRatio = (a, b) => { if (!a.bpm || !b.bpm) return null; let r = b.bpm / a.bpm; while (r > 1.45) r /= 2; while (r < 0.69) r *= 2; return r; };

/* ---------- smart transitions ---------- */
function planFor(a, b) {
  const base = { type: E.s.xfade ? 'Blend' : 'Gapless', sec: E.s.xfade, why: '' };
  if (!a || !b || !E.s.smart) return base;
  const r = tempoRatio(a, b), dt = r ? Math.abs(r - 1) : 1, ok = camCompat(a.musicalKey, b.musicalKey), de = (b.energy || 5) - (a.energy || 5), bpm = (a.bpm || 120) * (1 + E.s.pitch / 100), bar = 240 / bpm;
  if (dt <= 0.08) { const bars = ok ? 16 : 8; return { type: ok ? 'Long blend' : 'Blend', sec: clamp(bars * bar, 4, 24), match: true, why: [dt <= 0.02 ? 'tempo match' : '', ok ? 'keys match' : ''].filter(Boolean).join(' · ') || 'tempo match' }; }
  if (de <= -2) return { type: 'Echo out', sec: 4, echo: true, why: 'energy drop' };
  return { type: 'Quick cut', sec: Math.max(0.4, Math.min(2 * bar, 1.2)), why: 'tempo jump' };
}
E.planNext = () => { const n = nextIndex(true); return n == null ? null : planFor(E.cur, E.tracks[n]); };
function smartPick() {
  if (!E.s.smart || !E.s.shuffle || !E.cur || E.uq.length) return;
  const from = E.pos + 1, win = E.order.slice(from, from + 12); if (win.length < 2) return;
  const sc = i => { const t = E.tracks[i], r = tempoRatio(E.cur, t), ok = camCompat(E.cur.musicalKey, t.musicalKey); return (r ? 1 - Math.min(1, Math.abs(r - 1) * 5) : 0.3) * 2 + (ok ? 1.5 : ok === false ? 0 : 0.6) + (1 - Math.abs((t.energy || 5) - (E.cur.energy || 5)) / 9); };
  let bi = 0, bs = -1; win.forEach((i, k) => { const v = sc(i); if (v > bs) { bs = v; bi = k; } });
  if (bi) { const tmp = E.order[from]; E.order[from] = E.order[from + bi]; E.order[from + bi] = tmp; }
}
E.on('track', () => { if (E.s.smart && E.s.shuffle) smartPick(); });

/* ---------- sampler: 8 one-shot sounds made in the browser, rights-free ---------- */
const PADS = [['horn', 'Air horn'], ['scratch', 'Scratch'], ['clap', 'Clap'], ['kick', 'Kick'], ['riser', 'Riser'], ['laser', 'Laser'], ['siren', 'Siren'], ['rewind', 'Rewind']];
let noiseBuf = null;
E.pad = name => {
  initAudio(); if (E.ctx.state !== 'running') E.ctx.resume();
  const c = E.ctx, t = c.currentTime + 0.01;
  if (!E.padBus) { E.padBus = c.createGain(); E.padBus.gain.value = 0.55; E.padBus.connect(E.master); }
  if (!noiseBuf) { noiseBuf = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const g = (at, a, peak, r) => { const n = c.createGain(); n.gain.setValueAtTime(0.0001, at); n.gain.linearRampToValueAtTime(peak, at + a); n.gain.exponentialRampToValueAtTime(0.0001, at + a + r); n.connect(E.padBus); return n; };
  const osc = (type, f, at, dur, out) => { const o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, at); o.connect(out); o.start(at); o.stop(at + dur + 0.05); return o; };
  const noise = (at, dur, out) => { const s = c.createBufferSource(); s.buffer = noiseBuf; s.connect(out); s.start(at, Math.random() * 0.4); s.stop(at + dur); return s; };
  if (name === 'horn') [[0, 0.13], [0.16, 0.13], [0.32, 0.75]].forEach(([o, d]) => { const out = g(t + o, 0.01, 0.5, d); const lp = c.createBiquadFilter(); lp.frequency.value = 2600; lp.connect(out); [466, 471, 932].forEach(f => { const x = osc('sawtooth', f, t + o, d, lp); x.frequency.linearRampToValueAtTime(f * 0.97, t + o + d); }); });
  else if (name === 'scratch') [[0, 1], [0.18, -1], [0.34, 1], [0.46, -1]].forEach(([o, dir]) => { const out = g(t + o, 0.005, 0.6, 0.14); const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 3; bp.frequency.setValueAtTime(dir > 0 ? 500 : 2400, t + o); bp.frequency.exponentialRampToValueAtTime(dir > 0 ? 2400 : 500, t + o + 0.14); bp.connect(out); noise(t + o, 0.16, bp); });
  else if (name === 'clap') [0, 0.012, 0.024].forEach(o => { const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1500; bp.connect(g(t + o, 0.002, 0.7, 0.2)); noise(t + o, 0.25, bp); });
  else if (name === 'kick') { const out = g(t, 0.002, 1, 0.45); const o = osc('sine', 160, t, 0.5, out); o.frequency.exponentialRampToValueAtTime(42, t + 0.14); }
  else if (name === 'riser') { const out = g(t, 1.8, 0.45, 0.25); const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.setValueAtTime(300, t); hp.frequency.exponentialRampToValueAtTime(9000, t + 2); hp.connect(out); noise(t, 2.1, hp); const o = osc('sawtooth', 110, t, 2.05, out); o.frequency.exponentialRampToValueAtTime(880, t + 2); }
  else if (name === 'laser') [0, 0.14, 0.28].forEach(o => { const out = g(t + o, 0.003, 0.35, 0.16); const x = osc('square', 2200, t + o, 0.18, out); x.frequency.exponentialRampToValueAtTime(140, t + o + 0.16); });
  else if (name === 'siren') { const out = g(t, 0.05, 0.35, 1.9); const x = osc('triangle', 700, t, 2, out); for (let k = 0; k < 4; k++) { x.frequency.linearRampToValueAtTime(1250, t + k * 0.5 + 0.25); x.frequency.linearRampToValueAtTime(700, t + k * 0.5 + 0.5); } }
  else if (name === 'rewind') { const out = g(t, 0.02, 0.5, 0.8); const lp = c.createBiquadFilter(); lp.frequency.value = 3000; lp.connect(out); const x = osc('sawtooth', 900, t, 0.85, lp); x.frequency.exponentialRampToValueAtTime(60, t + 0.8); const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.setValueAtTime(3000, t); bp.frequency.exponentialRampToValueAtTime(200, t + 0.8); bp.connect(out); noise(t, 0.85, bp); }
  E.emit('pad', name);
};
E.PADS = PADS;

/* ---------- library ---------- */
let uid = 0;
function addTrack(t) {
  t.id = ++uid; t.peaks = t.peaks || null; t.bpm = t.bpm || null; t.state = t.state || 'ready'; t.key = t.key || ('t' + t.id); t.added = t.added || Date.now();
  E.tracks.push(t); rebuildOrder(); E.emit('list'); return t;
}
const AUDIO_RE = /\.(mp3|m4a|mp4|aac|flac|wav|ogg|oga|opus|webm|aif|aiff|wma|ape|wv|dsf|mka)$/i;
let queue = Promise.resolve();
/* ---------- import: folders, album art files, .lrc lyrics, format checks ---------- */
const IMG_RE = /\.(jpe?g|png|webp|gif)$/i, LRC_RE = /\.lrc$/i, COVER_RE = /(cover|folder|front|album|artwork)/i;
const EXT_MIME = { mp3: 'audio/mpeg', m4a: 'audio/mp4', mp4: 'audio/mp4', aac: 'audio/aac', flac: 'audio/flac', wav: 'audio/wav', ogg: 'audio/ogg', oga: 'audio/ogg', opus: 'audio/ogg; codecs="opus"', webm: 'audio/webm', aif: 'audio/aiff', aiff: 'audio/aiff', wma: 'audio/x-ms-wma', ape: 'audio/ape', wv: 'audio/wavpack', dsf: 'audio/dsf', mka: 'audio/x-matroska' };
const probe = document.createElement('audio');
const canPlay = f => { const ext = (f.name.split('.').pop() || '').toLowerCase(), m = EXT_MIME[ext] || f.type; return !!(m && probe.canPlayType(m)) || (!!f.type && !!probe.canPlayType(f.type)); };
const FORMATS = [['MP3', 'mp3', 'audio/mpeg'], ['AAC / M4A', 'm4a', 'audio/mp4; codecs="mp4a.40.2"'], ['ALAC (Apple Lossless)', 'm4a', 'audio/mp4; codecs="alac"'], ['FLAC', 'flac', 'audio/flac'], ['WAV', 'wav', 'audio/wav'], ['AIFF', 'aif, aiff', 'audio/aiff'], ['OGG Vorbis', 'ogg', 'audio/ogg; codecs="vorbis"'], ['Opus', 'opus', 'audio/ogg; codecs="opus"'], ['WebM audio', 'webm', 'audio/webm'], ['WMA', 'wma', 'audio/x-ms-wma'], ['APE (Monkey’s Audio)', 'ape', 'audio/ape'], ['DSD (DSF)', 'dsf', 'audio/dsf']];
function parseLRC(txt) {
  const out = [];
  txt.split(/\r?\n/).forEach(line => { const tags = [...line.matchAll(/\[(\d+):(\d+(?:\.\d+)?)\]/g)]; if (!tags.length) return; const text = line.replace(/\[[^\]]*\]/g, '').trim(); tags.forEach(m => out.push([+m[1] * 60 + +m[2], text])); });
  return out.sort((a, b) => a[0] - b[0]);
}
async function filesFromDrop(dt) {
  const ents = [...(dt.items || [])].map(i => i.webkitGetAsEntry && i.webkitGetAsEntry()).filter(Boolean);
  if (!ents.length) return [...(dt.files || [])];
  const out = [];
  const walk = async (ent, path) => {
    if (ent.isFile) { const f = await new Promise((r, j) => ent.file(r, j)); try { f._path = path + f.name; } catch (e) {} out.push(f); }
    else if (ent.isDirectory) { const rd = ent.createReader(); let batch; do { batch = await new Promise((r, j) => rd.readEntries(r, j)); for (const e of batch) await walk(e, path + ent.name + '/'); } while (batch.length); }
  };
  for (const e of ents) await walk(e, '');
  return out;
}
E.cue = i => {
  const t = E.tracks[i]; if (!t || !t.url) return; const d = active();
  if (d.el.src !== t.url) d.el.src = t.url; d.track = t; setRate(d); applyNorm(d);
  E.cur = t; E.curIdx = i; const p = E.order.indexOf(i); if (p >= 0) E.pos = p;
  mediaSession(); E.emit('track', t); E.emit('state');
};
E.addFiles = files => {
  const all = [...files], pathOf = f => f._path || f.webkitRelativePath || f.name, dirOf = f => pathOf(f).split('/').slice(0, -1).join('/');
  const imgs = {}, lrcs = {};
  all.forEach(f => {
    if (IMG_RE.test(f.name)) { const d = dirOf(f); if (!imgs[d] || COVER_RE.test(f.name)) imgs[d] = f; }
    if (LRC_RE.test(f.name)) lrcs[pathOf(f).replace(/\.lrc$/i, '').toLowerCase()] = f;
  });
  let audio = all.filter(f => (f.type && f.type.startsWith('audio/')) || AUDIO_RE.test(f.name));
  const bad = audio.filter(f => !canPlay(f)); audio = audio.filter(f => canPlay(f));
  if (bad.length) toast('Skipped ' + bad.length + ' file' + (bad.length > 1 ? 's' : '') + ': ' + [...new Set(bad.map(f => '.' + f.name.split('.').pop().toLowerCase()))].join(', ') + ' can’t play in this browser');
  audio.sort((a, b) => pathOf(a).localeCompare(pathOf(b), undefined, { numeric: true }));
  let dup = 0; const have = new Set(E.tracks.map(t => t.key));
  audio = audio.filter(f => { const k = 'f:' + f.name + ':' + f.size + ':' + f.lastModified; if (have.has(k)) { dup++; return false; } have.add(k); return true; });
  if (dup && !audio.length) toast(dup === 1 ? 'Already in your library' : dup + ' tracks were already in your library');
  const first = E.tracks.length;
  audio.forEach(f => {
    const base = f.name.replace(/\.[^.]+$/, '').replace(/^\d+[\s._-]+/, ''), m = base.split(/\s+[-–]\s+/), dir = dirOf(f), folder = dir.split('/').pop() || '';
    const t = addTrack({ key: 'f:' + f.name + ':' + f.size + ':' + f.lastModified, file: f, url: URL.createObjectURL(f), title: m.length > 1 ? m.slice(1).join(' - ') : base, artist: m.length > 1 ? m[0] : 'Unknown artist', album: folder, folder, dirCover: imgs[dir] || null, lrcFile: lrcs[pathOf(f).replace(/\.[^.]+$/, '').toLowerCase()] || null, cover: genLabel(m.length > 1 ? m.slice(1).join(' - ') : base, m.length > 1 ? m[0] : folder, folder || f.name), state: 'analysing' });
    persist(t);
    queue = queue.then(() => analyse(t));
  });
  if (audio.length) {
    E.emit('added', { count: audio.length, first });
    toast(audio.length === 1 ? 'Added 1 track' : 'Added ' + audio.length + ' tracks' + (Object.keys(imgs).length ? ' with album art' : ''));
    if (!E.playing) E.cue(first);
  }
  return audio.length;
};
async function analyse(t) {
  try {
    if (!E.tracks.includes(t)) return;
    // Streaming playback still works for long mixes. Avoid decoding them entirely into RAM.
    const probe = new Audio();
    probe.preload = 'metadata';
    t.duration = await new Promise(resolve => {
      const finish = () => {
        clearTimeout(timer);
        probe.onloadedmetadata = probe.onerror = null;
        resolve(Number.isFinite(probe.duration) ? probe.duration : 0);
        probe.removeAttribute('src');
        probe.load();
      };
      const timer = setTimeout(finish, 8000);
      probe.onloadedmetadata = probe.onerror = finish;
      probe.src = t.url;
    });
    const skip = !t.duration || t.duration > 600 || t.file.size > 64 * 1024 ** 2;
    const source = skip ? t.file.slice(0, 2 * 1024 ** 2) : t.file;
    const ab = await source.arrayBuffer(), u = new Uint8Array(ab);
    const tags = readID3(u) || readFLAC(u) || (/m4a|mp4|aac/i.test(t.file.name) || t.file.type.includes('mp4') ? readMP4(u) : null) || {};
    if (tags.title) t.title = tags.title; if (tags.artist) t.artist = tags.artist; if (tags.album) t.album = tags.album;
    if (!E.tracks.includes(t)) return;
    if (!(tags.pic && tags.pic.size > 100) && t.dirCover) { t.coverBlob = t.dirCover; t.cover = URL.createObjectURL(t.dirCover); }
    if (!t.coverBlob && !tags.pic && (tags.title || tags.artist || tags.album)) t.cover = genLabel(t.title, t.artist !== 'Unknown artist' ? t.artist : (t.album || ''), (t.album || '') + t.title);
    if (t.lrcFile) { try { t.lyrics = parseLRC(await t.lrcFile.text()); } catch (e) {} }
    if (tags.pic && tags.pic.size > 100) { t.coverBlob = tags.pic; t.cover = URL.createObjectURL(tags.pic); }
    E.emit('list');
    if (!skip) {
      const buf = await decode(ab);
      t.duration = buf.duration; t.peaks = peaksOf(buf); t.rmsDb = t.peaks.db; const det = detectBPM(buf); t.bpm = tags.bpm > 40 && tags.bpm < 250 ? tags.bpm : det.bpm; t.offset = det.offset; analyseMore(t, buf);
    } else t.streamingOnly = !!t.duration;
  } catch (e) { console.warn('analyse failed', t.title, e); }
  t.state = 'ready'; persist(t);
  if (E.cur === t) mediaSession();
  E.emit('list'); E.emit('state');
}
E.remove = i => {
  const t = E.tracks[i]; if (!t) return;
  if (t === E.cur) return toast('Can’t remove the track that is playing');
  const fix = a => a.filter(x => x !== i).map(x => x > i ? x - 1 : x);
  E.tracks.splice(i, 1); if (E.curIdx > i) E.curIdx--; E.uq = fix(E.uq); if (E.pctx) E.pctx = fix(E.pctx);
  E.decks.forEach(d => { if (d.track === t) d.track = null; });
  for (const url of [t.url, t.cover]) {
    if (url?.startsWith('blob:')) URL.revokeObjectURL(url);
  }
  if (t.file) idb.del(t.key).catch(() => {});
  LIB.liked = LIB.liked.filter(k => k !== t.key); LIB.playlists.forEach(p => p.keys = p.keys.filter(k => k !== t.key)); LIB.recent = LIB.recent.filter(k => k !== t.key); saveLib();
  rebuildOrder(); toast('Removed ' + t.title); E.emit('list'); E.emit('lib');
};

/* ---------- demo records: synthesised offline in youth genres, rights-free ---------- */
const DEMOS = [
  { title: 'Drift Mode', album: 'Night Drive', artist: 'Phonk · Demo', bpm: 130, root: 42, minor: true, prog: [0, 0, 5, 4], feel: 'phonk', pal: 6 },
  { title: 'Sugar Rush', album: 'Sugar Club', artist: 'Hyperpop · Demo', bpm: 158, root: 40, minor: false, prog: [0, 4, 5, 3], feel: 'hyper', pal: 2 },
  { title: 'Late Bus', album: 'Night Drive', artist: 'Trap · Demo', bpm: 140, root: 36, minor: true, prog: [0, 5, 3, 6], feel: 'trap', pal: 8 },
  { title: 'Club Gym', album: 'Sugar Club', artist: 'Jersey Club · Demo', bpm: 140, root: 45, minor: true, prog: [0, 3, 5, 4], feel: 'jersey', pal: 9 },
  { title: 'Cold Steps', album: 'Night Drive', artist: 'Drill · Demo', bpm: 142, root: 43, minor: true, prog: [0, 1, 5, 4], feel: 'drill', pal: 4 },
  { title: 'Night Ferry', album: 'Sugar Club', artist: 'House · Demo', bpm: 124, root: 38, minor: true, prog: [0, 0, 5, 6], feel: 'house', pal: 1 }
];
const SCALE = { maj: [0, 2, 4, 5, 7, 9, 11], min: [0, 2, 3, 5, 7, 8, 10] };
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
async function renderDemo(sp, sec) {
  const sr = 44100, oc = new OfflineAudioContext(2, sr * sec, sr);
  const comp = oc.createDynamicsCompressor(); comp.threshold.value = -12; comp.ratio.value = 4; comp.attack.value = 0.004; comp.connect(oc.destination);
  const bus = oc.createGain(); bus.gain.setValueAtTime(0.85, 0); bus.gain.setValueAtTime(0.85, sec - 3); bus.gain.linearRampToValueAtTime(0, sec); bus.connect(comp);
  const music = oc.createGain(); music.connect(bus); /* pumped by the kick */
  const nb = oc.createBuffer(1, sr, sr), nd = nb.getChannelData(0); for (let i = 0; i < sr; i++) nd[i] = Math.random() * 2 - 1;
  const curve = new Float32Array(1024).map((_, i) => Math.tanh((i / 511.5 - 1) * 3.2));
  const dl = oc.createDelay(1); dl.delayTime.value = 60 / sp.bpm * 0.75; const fb = oc.createGain(); fb.gain.value = 0.3; const dlo = oc.createGain(); dlo.gain.value = 0.3; dl.connect(fb).connect(dl); dl.connect(dlo).connect(music);
  const beat = 60 / sp.bpm, bars = Math.ceil(sec / (beat * 4)), sc = sp.minor ? SCALE.min : SCALE.maj;
  const deg = (d, o) => sp.root + 12 * (o || 0) + sc[((d % 7) + 7) % 7] + 12 * Math.floor(d / 7);
  const env = (g, t, a, peak, r) => { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + r); };
  const pump = t => { music.gain.setValueAtTime(0.35, t); music.gain.linearRampToValueAtTime(1, t + beat * 0.45); };
  const kick = (t, pk) => { const o = oc.createOscillator(), g = oc.createGain(); o.frequency.setValueAtTime(pk || 160, t); o.frequency.exponentialRampToValueAtTime(44, t + 0.12); env(g, t, 0.002, 1, 0.32); o.connect(g).connect(bus); o.start(t); o.stop(t + 0.4); pump(t); };
  const noise = (t, f, q, type, a, peak, r, pan) => { const s = oc.createBufferSource(); s.buffer = nb; const fl = oc.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = oc.createGain(); env(g, t, a, peak, r); const p = oc.createStereoPanner(); p.pan.value = pan || 0; s.connect(fl).connect(g).connect(p).connect(bus); s.start(t, Math.random() * 0.5); s.stop(t + a + r + 0.05); };
  const hat = (t, v, pan) => noise(t, 8500, 0.8, 'highpass', 0.001, v || 0.18, 0.04, pan || 0.2);
  const clap = (t, v) => { noise(t, 1500, 0.9, 'bandpass', 0.002, v || 0.5, 0.18); noise(t + 0.012, 1800, 0.9, 'bandpass', 0.001, (v || 0.5) * 0.6, 0.12, -0.1); };
  const b808 = (t, m, len, to) => { const o = oc.createOscillator(); o.frequency.setValueAtTime(hz(m), t); if (to != null) o.frequency.exponentialRampToValueAtTime(hz(to), t + Math.min(len * 0.6, 0.25)); const ws = oc.createWaveShaper(); ws.curve = curve; const g = oc.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.55, t + 0.006); g.gain.setValueAtTime(0.5, t + len * 0.8); g.gain.exponentialRampToValueAtTime(0.0001, t + len); const lp = oc.createBiquadFilter(); lp.frequency.value = 900; o.connect(ws).connect(lp).connect(g).connect(bus); o.start(t); o.stop(t + len + 0.02); };
  const tone = (t, m, len, type, peak, cut, pan, send) => { const o = oc.createOscillator(); o.type = type; o.frequency.value = hz(m); const f = oc.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(cut, t); f.frequency.exponentialRampToValueAtTime(Math.max(120, cut * 0.4), t + len); const g = oc.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + Math.min(0.01, len / 4)); g.gain.exponentialRampToValueAtTime(0.0001, t + len); const p = oc.createStereoPanner(); p.pan.value = pan || 0; o.connect(f).connect(g).connect(p).connect(music); if (send) p.connect(dl); o.start(t); o.stop(t + len + 0.02); };
  const cowbell = (t, m, pan) => { const g = oc.createGain(); env(g, t, 0.002, 0.16, 0.22); const bp = oc.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = hz(m) * 2.2; bp.Q.value = 2; [1, 1.48].forEach(k => { const o = oc.createOscillator(); o.type = 'square'; o.frequency.value = hz(m) * k; o.connect(bp); o.start(t); o.stop(t + 0.3); }); const p = oc.createStereoPanner(); p.pan.value = pan || 0; bp.connect(g).connect(p).connect(music); p.connect(dl); };
  const saws = (t, notes, len, peak, cut) => notes.forEach((m, i) => [-14, -5, 5, 14].forEach((dt, j) => { const o = oc.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(m); o.detune.value = dt; const f = oc.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = cut; const g = oc.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + 0.02); g.gain.setValueAtTime(peak, t + len * 0.85); g.gain.linearRampToValueAtTime(0.0001, t + len); const p = oc.createStereoPanner(); p.pan.value = (j - 1.5) * 0.4; o.connect(f).connect(g).connect(p).connect(music); o.start(t); o.stop(t + len + 0.02); }));
  const pad = (t, notes, len, peak) => saws(t, notes, len, peak || 0.018, 1100);
  const roll = (t, n, step, v) => { for (let k = 0; k < n; k++) hat(t + k * step, (v || 0.14) * (0.6 + k / n * 0.5), (k % 2 ? -0.3 : 0.3)); };
  const doBar = b => {
    const t0 = b * beat * 4, d = sp.prog[b % sp.prog.length], intro = b < 2, s16 = beat / 4, f = sp.feel;
    const chord = [deg(d, 1), deg(d + 2, 1), deg(d + 4, 1)];
    if (f === 'phonk') {
      pad(t0, chord, beat * 4, 0.012);
      const mel = [7, 7, 6, 4, 7, 9, 7, 4]; const hits = [0, 3, 6, 8, 10, 11, 13, 14];
      hits.forEach((st, k) => cowbell(t0 + st * s16, deg(d + mel[(k + b) % mel.length], 2), (k % 2 ? 0.3 : -0.3)));
      if (!intro) { kick(t0); kick(t0 + 10 * s16); clap(t0 + 8 * s16, 0.55); b808(t0, deg(d, -1), beat * 1.6, deg(d, -1) - 2); b808(t0 + 10 * s16, deg(d, -1), beat * 1.2); }
      for (let st = 0; st < 16; st += 2) hat(t0 + st * s16, 0.16);
      if (b % 2) roll(t0 + 14 * s16, 6, s16 / 3, 0.12);
    } else if (f === 'hyper') {
      saws(t0, chord, beat * 4, 0.02, 4200);
      [0, 2, 3, 5, 7, 8, 10, 12, 14, 15].forEach((st, k) => tone(t0 + st * s16, deg(d + [0, 2, 4, 7, 9, 7, 4, 2, 4, 11][k], 3), s16 * 1.4, 'square', 0.04, 6000, (k % 2 ? 0.35 : -0.35), true));
      if (!intro) { [0, 4, 8, 12].forEach(st => kick(t0 + st * s16, 190)); [4, 12].forEach(st => clap(t0 + st * s16, 0.6)); b808(t0, deg(d, -1), beat * 2, deg(d, -1) + 12); b808(t0 + beat * 2, deg(d, -1), beat * 2); }
      for (let st = 0; st < 16; st++) hat(t0 + st * s16, st % 2 ? 0.08 : 0.15, 0.25);
    } else if (f === 'trap') {
      pad(t0, chord, beat * 4, 0.014);
      [0, 3, 6, 10].forEach((st, k) => tone(t0 + st * s16, deg(d + [7, 4, 6, 4][k], 2), beat * 0.9, 'sine', 0.09, 3000, 0.2, true));
      if (!intro) { kick(t0); kick(t0 + 11 * s16); clap(t0 + 8 * s16, 0.6); b808(t0, deg(d, -1), beat * 2.6, b % 2 ? deg(d, -1) + 5 : null); b808(t0 + 11 * s16, deg(d, -1), beat * 1.2); }
      for (let st = 0; st < 16; st += 2) { if (b % 2 && st === 6) roll(t0 + st * s16, 8, s16 / 4, 0.13); else if (st === 12 && b % 4 === 3) roll(t0 + st * s16, 6, s16 / 3, 0.13); else hat(t0 + st * s16, 0.16); }
    } else if (f === 'jersey') {
      pad(t0, chord, beat * 4, 0.016);
      [0, 2, 4, 7, 10, 12, 14].forEach((st, k) => tone(t0 + st * s16, deg(d + [0, 4, 7, 4, 9, 7, 4][k], 2), s16 * 1.2, 'triangle', 0.07, 4000, (k % 2 ? 0.3 : -0.3), true));
      if (!intro) { [0, 6, 12, 14].forEach(st => kick(t0 + st * s16, 170)); [4, 12].forEach(st => clap(t0 + st * s16, 0.55)); b808(t0, deg(d, -1), beat * 1.4); b808(t0 + 6 * s16, deg(d, -1), beat * 1.4); b808(t0 + 12 * s16, deg(d, -1) + 3, beat); }
      for (let st = 0; st < 16; st += 2) hat(t0 + st * s16, 0.14);
    } else if (f === 'drill') {
      pad(t0, [deg(d, 1), deg(d + 2, 1), deg(d + 5, 1)], beat * 4, 0.016);
      [0, 3, 8, 11].forEach((st, k) => tone(t0 + st * s16, deg(d + [4, 5, 4, 2][k], 2), beat * 0.7, 'triangle', 0.08, 2400, -0.2, true));
      if (!intro) { kick(t0); kick(t0 + 10 * s16); clap(t0 + 8 * s16, 0.55); clap(t0 + 15 * s16, 0.3); b808(t0, deg(d, -1), beat * 1.5, deg(d, -1) + 7); b808(t0 + 6 * s16, deg(d, -1) + 7, beat * 1, deg(d, -1)); b808(t0 + 10 * s16, deg(d, -1), beat * 1.4, deg(d, -1) - 2); }
      [0, 3, 6, 8, 11, 14].forEach(st => hat(t0 + st * s16, 0.16)); if (b % 2) roll(t0 + 12 * s16, 6, s16 / 3, 0.12);
    } else {
      pad(t0, [deg(d, 1), deg(d + 2, 1), deg(d + 4, 1), deg(d + 6, 1)], beat * 4, 0.014);
      for (let st = 0; st < 16; st++) {
        const t = t0 + st * s16;
        if (!intro && st % 4 === 0) kick(t);
        if (st % 4 === 2) hat(t, 0.22, 0.3);
        if (!intro && (st === 4 || st === 12)) clap(t, 0.45);
        if (!intro && st % 2 === 1 && st !== 7) tone(t, deg(d, -1) + (st === 11 ? 12 : 0), s16 * 0.95, 'sawtooth', 0.2, 700, 0);
        if (b >= 4 && [0, 3, 6, 10, 13].includes(st)) tone(t, deg(d + [0, 2, 4, 7, 4][[0, 3, 6, 10, 13].indexOf(st)], 2), beat / 3, 'triangle', 0.07, 3500, 0.35, true);
      }
    }
  };
  /* schedule one bar ahead using suspend(), so only a few nodes are alive at a time (much faster render) */
  doBar(0); if (bars > 1) doBar(1);
  const q = 128 / sr;
  for (let b = 2; b < bars; b++) { const at = Math.floor(((b - 1) * beat * 4) / q) * q; if (at < sec) oc.suspend(at).then(() => { doBar(b); oc.resume(); }); }
  return await oc.startRendering();
}
function wav(buf) {
  const ch = buf.numberOfChannels, n = buf.length, ab = new ArrayBuffer(44 + n * ch * 2), v = new DataView(ab);
  const w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  w(0, 'RIFF'); v.setUint32(4, 36 + n * ch * 2, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, ch, true);
  v.setUint32(24, buf.sampleRate, true); v.setUint32(28, buf.sampleRate * ch * 2, true); v.setUint16(32, ch * 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * ch * 2, true);
  const data = [...Array(ch)].map((_, i) => buf.getChannelData(i)); let o = 44;
  for (let i = 0; i < n; i++) for (let c = 0; c < ch; c++) { const s = clamp(data[c][i], -1, 1); v.setInt16(o, s < 0 ? s * 0x8000 : s * 0x7fff, true); o += 2; }
  return new Blob([ab], { type: 'audio/wav' });
}
async function loadDemos(n) {
  const list = DEMOS.slice(0, n || DEMOS.length);
  // Desktop ships the six original recordings. Leave synthesis for the web version.
  const recordings = window.plastinkaDemos;
  if (recordings && list.every((sp, i) => recordings[i]?.title === sp.title)) {
    list.forEach((sp, i) => {
      const knownKey = keyInfo(sp.root % 12, sp.minor);
      addTrack({ ...recordings[i], key: 'demo:' + sp.title, artist: sp.artist, album: sp.album,
        url: new URL('demos/' + i + '.ogg', document.baseURI).href, demo: true,
        cover: genCover(sp.title, sp.pal), bpm: sp.bpm, offset: 0, knownKey, musicalKey: knownKey });
    });
    E.emit('demos');
    restorePosition();
    return;
  }
  const placeholders = list.map(sp => addTrack({ key: 'demo:' + sp.title, title: sp.title, artist: sp.artist, album: sp.album, url: '', cover: genCover(sp.title, sp.pal), demo: true, state: 'pressing' }));
  const pending = list.map((sp, i) => [sp, placeholders[i]]);
  /* one render at a time (offline rendering runs off the main thread); the record someone clicked goes first */
  const worker = async () => {
    while (pending.length) {
      let k = pending.findIndex(([, t]) => t === E.waiting); if (k < 0) k = 0;
      const [sp, t] = pending.splice(k, 1)[0];
      try {
        const buf = await renderDemo(sp, 48);
        t.url = URL.createObjectURL(wav(buf)); t.duration = buf.duration; t.peaks = peaksOf(buf); t.rmsDb = t.peaks.db;
        t.bpm = sp.bpm; t.offset = 0; analyseMore(t, buf); t.knownKey = keyInfo(sp.root % 12, sp.minor); t.musicalKey = t.knownKey;
      } catch (e) { console.warn('demo failed', e); }
      t.state = 'ready'; E.emit('list'); E.emit('state');
    }
  };
  await worker();
  E.emit('demos');
  restorePosition();
}
function restorePosition() {
  const r = store.get('resume', null); if (!r || E.s.resume === false || E.cur) return;
  const i = E.tracks.findIndex(t => t.key === r.key); if (i < 0 || E.tracks[i].state === 'pressing') return;
  E.cue(i); const d = active(); const go = () => { try { d.el.currentTime = Math.min(r.t, (d.el.duration || r.t + 1) - 1); } catch (e) {} E.emit('state'); };
  if (d.el.readyState >= 1) go(); else d.el.addEventListener('loadedmetadata', go, { once: true });
}

/* ---------- library: likes, playlists, queue, recent, persistence ---------- */
const LIB = Object.assign({ liked: [], playlists: [], recent: [] }, store.get('lib', {}));
const saveLib = () => store.set('lib', LIB);
E.lib = LIB;
const idb = (() => {
  let dbp;
  const open = () => dbp || (dbp = new Promise((res, rej) => { try { const r = indexedDB.open('plastinka', 1); r.onupgradeneeded = () => r.result.createObjectStore('tracks', { keyPath: 'key' }); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); } catch (e) { rej(e); } }));
  const tx = async (mode, fn) => { const db = await open(); return new Promise((res, rej) => { const t = db.transaction('tracks', mode); const r = fn(t.objectStore('tracks')); t.onabort = () => rej(t.error); t.oncomplete = () => res(r && r.result); t.onerror = () => rej(t.error); }); };
  return { all: () => tx('readonly', s => s.getAll()), put: v => tx('readwrite', s => s.put(v)), del: k => tx('readwrite', s => s.delete(k)) };
})();
let toastEl, toastT;
function toast(msg) {
  if (!document.body) return;
  if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'pl-toast'; toastEl.setAttribute('role', 'status'); document.body.append(toastEl); }
  toastEl.textContent = tr(msg); toastEl.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('on'), 1900);
}
E.toast = toast;
const keyIdx = () => { const m = new Map(); E.tracks.forEach((t, i) => m.set(t.key, i)); return m; };
E.isLiked = t => !!t && LIB.liked.includes(t.key);
E.like = (t, on) => {
  if (!t) return; if (on == null) on = !E.isLiked(t);
  LIB.liked = LIB.liked.filter(k => k !== t.key); if (on) LIB.liked.unshift(t.key);
  saveLib(); toast(on ? 'Added to Liked Songs' : 'Removed from Liked Songs'); E.emit('lib'); E.emit('state');
};
E.newPlaylist = (name, keys) => {
  let n = LIB.playlists.length + 1; while (LIB.playlists.some(p => p.name === 'My playlist #' + n)) n++;
  const p = { id: 'p' + Date.now().toString(36) + Math.floor(Math.random() * 99), name: name || 'My playlist #' + n, keys: keys || [] };
  LIB.playlists.push(p); saveLib(); E.emit('lib'); return p;
};
E.addToPlaylist = (pid, t) => {
  const p = LIB.playlists.find(x => x.id === pid); if (!p || !t) return;
  if (p.keys.includes(t.key)) return toast('Already in ' + p.name);
  p.keys.push(t.key); saveLib(); toast('Added to ' + p.name); E.emit('lib');
};
E.removeFromPlaylist = (pid, t) => { const p = LIB.playlists.find(x => x.id === pid); if (!p) return; p.keys = p.keys.filter(k => k !== t.key); saveLib(); toast('Removed from ' + p.name); E.emit('lib'); };
E.renamePlaylist = (pid, name) => { const p = LIB.playlists.find(x => x.id === pid); if (!p || !name.trim()) return; p.name = name.trim().slice(0, 60); saveLib(); E.emit('lib'); };
E.deletePlaylist = pid => { const p = LIB.playlists.find(x => x.id === pid); LIB.playlists = LIB.playlists.filter(x => x.id !== pid); saveLib(); if (p) toast('Deleted ' + p.name); E.emit('lib'); };
E.playNext = i => { E.uq = E.uq.filter(x => x !== i); E.uq.unshift(i); toast('Plays next'); E.emit('lib'); E.emit('state'); };
E.addQueue = i => { E.uq.push(i); toast('Added to queue'); E.emit('lib'); E.emit('state'); };
E.unqueue = i => { E.uq = E.uq.filter(x => x !== i); E.emit('lib'); E.emit('state'); };
E.playFrom = (list, i, name) => { E.pctx = list.slice(); E.ctxName = name || 'All tracks'; rebuildOrder(); return E.play(i); };
function pushRecent(t) { LIB.recent = [t.key, ...LIB.recent.filter(k => k !== t.key)].slice(0, 30); saveLib(); }
function persist(t) {
  if (!t.file || !E.tracks.includes(t)) return;
  idb.put({ key: t.key, file: t.file, streamingOnly: t.streamingOnly, name: t.file.name, title: t.title, artist: t.artist, album: t.album || '', cover: t.coverBlob || null, duration: t.duration || 0, bpm: t.bpm || null, offset: t.offset || 0, rmsDb: t.rmsDb, musicalKey: t.musicalKey || null, energy: t.energy || null, mood: t.mood || null, lyrics: t.lyrics || null, max: t.peaks ? t.peaks.max : null, rms: t.peaks ? t.peaks.rms : null, added: t.added || Date.now() }).catch(e => { console.warn('save failed', e); toast('Library save failed. Check free disk space.'); });
}
async function restore() {
  let recs = []; try { recs = await idb.all() || []; } catch (e) { toast('Could not open saved library'); return; }
  recs.sort((a, b) => a.added - b.added).forEach(r => {
    if (E.tracks.some(t => t.key === r.key)) return;
    const t = addTrack({ key: r.key, file: r.file, url: URL.createObjectURL(r.file), title: r.title, artist: r.artist, album: r.album, coverBlob: r.cover, cover: r.cover ? URL.createObjectURL(r.cover) : genLabel(r.title, r.artist !== 'Unknown artist' ? r.artist : r.album, (r.album || '') + r.title), duration: r.duration, bpm: r.bpm, offset: r.offset, added: r.added, rmsDb: r.rmsDb, musicalKey: r.musicalKey, energy: r.energy, mood: r.mood, lyrics: r.lyrics, peaks: r.max ? { max: r.max, rms: r.rms } : null, state: r.max || r.streamingOnly ? 'ready' : 'analysing' });
    if (!r.max && !r.streamingOnly) queue = queue.then(() => analyse(t));
  });
}

/* context menu */
let menuEl = null;
function closeMenu() { if (menuEl) { menuEl.remove(); menuEl = null; } }
function openMenu(x, y, items, doc) {
  closeMenu(); doc = doc || document;
  const m = doc.createElement('div'); m.className = 'pl-menu'; m.setAttribute('role', 'menu');
  m.innerHTML = items.map((it, k) => it === '-' ? '<hr>' : it.label && it.head ? `<div class="pl-mh">${esc(tr(it.label))}</div>` : `<button role="menuitem" data-k="${k}" class="${it.danger ? 'danger' : ''}${it.sub ? ' sub' : ''}">${icon(it.icon || 'Dot', 17)}<span>${esc(tr(it.label))}</span>${it.check ? icon('Check', 15) : ''}</button>`).join('');
  doc.body.append(m); menuEl = m;
  const W = doc.defaultView.innerWidth, H = doc.defaultView.innerHeight, r = m.getBoundingClientRect();
  m.style.left = clamp(x, 8, W - r.width - 8) + 'px'; m.style.top = (y + r.height > H - 8 ? Math.max(8, y - r.height) : y) + 'px';
  m.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; const it = items[+b.dataset.k]; closeMenu(); it.act && it.act(); });
  m.addEventListener('keydown', e => { const bs = [...m.querySelectorAll('button')], k = bs.indexOf(doc.activeElement); if (e.key === 'ArrowDown') { e.preventDefault(); (bs[k + 1] || bs[0]).focus(); } if (e.key === 'ArrowUp') { e.preventDefault(); (bs[k - 1] || bs[bs.length - 1]).focus(); } });
  const first = m.querySelector('button'); if (first) first.focus({ preventScroll: true });
  setTimeout(() => {
    const off = e => { if (menuEl && !menuEl.contains(e.target)) { closeMenu(); doc.removeEventListener('pointerdown', off, true); } };
    doc.addEventListener('pointerdown', off, true);
  });
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
addEventListener('resize', closeMenu);
function trackMenu(i, x, y, view) {
  const t = E.tracks[i]; if (!t) return;
  const liked = E.isLiked(t), items = [
    { label: i === E.curIdx && E.playing ? 'Pause' : 'Play', icon: i === E.curIdx && E.playing ? 'Pause' : 'Play', act: () => i === E.curIdx ? E.toggle() : E.play(i) },
    { label: 'Play next', icon: 'ListStart', act: () => E.playNext(i) },
    { label: 'Add to queue', icon: 'ListEnd', act: () => E.addQueue(i) },
    '-',
    { label: liked ? 'Remove from Liked Songs' : 'Add to Liked Songs', icon: 'Heart', act: () => E.like(t) },
    { label: 'Add to playlist', head: true },
    ...LIB.playlists.map(p => ({ label: p.name, icon: 'ListMusic', check: p.keys.includes(t.key), act: () => E.addToPlaylist(p.id, t) })),
    { label: 'New playlist', icon: 'ListPlus', act: () => { const p = E.newPlaylist(null, [t.key]); toast('Added to ' + p.name); E.emit('openview', { type: 'pl', id: p.id }); } }
  ];
  items.push('-', { label: 'Go to album', icon: 'Disc3', act: () => E.emit('openview', { type: 'album', id: albumKey(t) }) }, { label: 'Track info', icon: 'Info', act: () => E.info(i) });
  if (view && view.type === 'pl') items.push('-', { label: 'Remove from this playlist', icon: 'X', act: () => E.removeFromPlaylist(view.id, t) });
  if (view && view.type === 'queue' && E.uq.includes(i)) items.push('-', { label: 'Remove from queue', icon: 'X', act: () => E.unqueue(i) });
  if (!t.demo) items.push('-', { label: 'Remove from library', icon: 'Trash2', danger: true, act: () => E.remove(i) });
  openMenu(x, y, items);
}
E.trackMenu = trackMenu;

/* library panel: All, Liked, Recent, Queue and playlists, with search and sort */
const albumKey = t => (t.album || 'Singles').trim().toLowerCase();
function albumsOf() { const m = new Map(); E.tracks.forEach((t, i) => { const k = albumKey(t); if (!m.has(k)) m.set(k, { key: k, name: t.album || 'Singles', artists: new Set(), idx: [], cover: null }); const a = m.get(k); a.idx.push(i); a.artists.add(t.artist); if (!a.cover || (t.coverBlob && !a.real)) { a.cover = t.cover; a.real = !!t.coverBlob; } }); return [...m.values()]; }
const SORTS = [['order', 'Default order'], ['title', 'Title'], ['artist', 'Artist'], ['bpm', 'BPM'], ['dur', 'Duration']];
function libRow(t, i) {
  const liked = E.isLiked(t);
  return `<li class="pl-row" data-i="${i}" tabindex="0">
    <span class="pl-thumb"><img src="${esc(t.cover)}" alt=""><span class="pl-eq"><i></i><i></i><i></i></span></span>
    <span class="pl-meta"><b>${esc(t.title)}</b><span>${esc(t.state === 'pressing' ? 'Pressing record…' : t.artist)}</span></span>
    <button class="pl-like${liked ? ' on' : ''}" data-like aria-pressed="${liked}" aria-label="${liked ? 'Remove from' : 'Add to'} Liked Songs">${icon('Heart', 17)}</button>
    <span class="pl-bpm">${t.bpm ? Math.round(t.bpm) + (t.musicalKey ? ' · ' + t.musicalKey.cam : '') : t.state === 'analysing' ? '…' : ''}</span>
    <span class="pl-dur">${t.duration ? fmt(t.duration) : ''}</span>
    <button class="pl-more" data-more aria-label="More options for ${esc(t.title)}">${icon('Ellipsis', 18)}</button>
  </li>`;
}
function library(el, opts) {
  opts = opts || {};
  let view = store.get('view', { type: 'all' }), q = '', sort = 'order';
  el.classList.add('lb'); if (opts.cards) el.classList.add('lb-cards');
  el.innerHTML = `<div class="lb-nav" role="tablist" aria-label="Library views"></div>
    <div class="lb-head"></div>
    <div class="lb-tools"><label class="lb-search">${icon('Search', 16)}<input type="search" placeholder="Search" aria-label="Search tracks"></label><button class="lb-sort" title="Sort">${icon('ArrowUpDown', 15)}<span></span></button></div>
    <ol class="lb-list ${opts.cards ? 'scroller' : 'list'}"></ol><p class="lb-empty" hidden></p>`;
  const nav = el.querySelector('.lb-nav'), head = el.querySelector('.lb-head'), list = el.querySelector('.lb-list'), empty = el.querySelector('.lb-empty'), input = el.querySelector('input'), sortBtn = el.querySelector('.lb-sort');
  const valid = () => { if (view.type === 'pl' && !LIB.playlists.some(p => p.id === view.id)) view = { type: 'all' }; };
  const raw = () => {
    const m = keyIdx(), fromKeys = ks => ks.map(k => m.get(k)).filter(i => i != null);
    if (view.type === 'liked') return fromKeys(LIB.liked);
    if (view.type === 'recent') return fromKeys(LIB.recent);
    if (view.type === 'album') return E.tracks.map((t, i) => albumKey(t) === view.id ? i : -1).filter(i => i >= 0);
    if (view.type === 'albums') return [];
    if (view.type === 'queue') { const up = E.order.slice(E.pos + 1, E.pos + 40).filter(i => !E.uq.includes(i)); return [...E.uq, ...up]; }
    if (view.type === 'pl') { const p = LIB.playlists.find(x => x.id === view.id); return p ? fromKeys(p.keys) : []; }
    return E.tracks.map((_, i) => i);
  };
  const shown = () => {
    let ix = raw(); const s = q.trim().toLowerCase();
    if (s) ix = ix.filter(i => (E.tracks[i].title + ' ' + E.tracks[i].artist + ' ' + (E.tracks[i].album || '')).toLowerCase().includes(s));
    if (sort !== 'order' && view.type !== 'queue') {
      const T = E.tracks, f = { title: i => T[i].title.toLowerCase(), artist: i => T[i].artist.toLowerCase(), bpm: i => T[i].bpm || 0, dur: i => T[i].duration || 0 }[sort];
      ix = ix.slice().sort((a, b) => f(a) < f(b) ? -1 : f(a) > f(b) ? 1 : 0);
    }
    return ix;
  };
  const viewName = () => view.type === 'album' ? ((albumsOf().find(a => a.key === view.id) || {}).name || 'Album') : view.type === 'albums' ? 'Albums' : view.type === 'liked' ? 'Liked Songs' : view.type === 'recent' ? 'Recently played' : view.type === 'queue' ? 'Queue' : view.type === 'pl' ? (LIB.playlists.find(p => p.id === view.id) || {}).name : 'All tracks';
  const setView = v => { view = v; store.set('view', v); q = ''; input.value = ''; draw(); };
  const draw = () => {
    valid();
    const tabs = [['all', 'All', E.tracks.length], ['albums', 'Albums', albumsOf().length], ['liked', 'Liked', LIB.liked.length], ['recent', 'Recent'], ['queue', 'Queue', E.uq.length || '']]
      .map(([k, l, n]) => `<button role="tab" data-v="${k}" aria-selected="${view.type === k || (k === 'albums' && view.type === 'album')}">${k === 'liked' ? icon('Heart', 14) : ''}${l}${n ? `<small>${n}</small>` : ''}</button>`).join('')
      + LIB.playlists.map(p => `<button role="tab" data-v="pl" data-id="${p.id}" aria-selected="${view.type === 'pl' && view.id === p.id}">${icon('ListMusic', 14)}${esc(p.name)}</button>`).join('')
      + `<button class="lb-new" data-new title="New playlist" aria-label="New playlist">${icon('Plus', 15)}<span>Playlist</span></button>`;
    nav.innerHTML = tabs;
    const ix = shown(), isPl = view.type === 'pl', p = isPl && LIB.playlists.find(x => x.id === view.id);
    const alb = view.type === 'album' && albumsOf().find(a => a.key === view.id);
    head.innerHTML = `${view.type === 'album' ? `<button class="lb-back" data-back aria-label="All albums">${icon('ArrowLeft', 16)}</button>${alb ? `<img class="lb-acv" src="${esc(alb.cover)}" alt="">` : ''}` : ''}${isPl ? `<input class="lb-name" value="${esc(p.name)}" aria-label="Playlist name" maxlength="60">` : `<b>${esc(viewName())}</b>`}
      <span class="lb-count">${ix.length} ${ix.length === 1 ? 'track' : 'tracks'}</span>
      <span class="lb-hb">${isPl ? `<button class="lb-del" data-delpl aria-label="Delete playlist" title="Delete playlist">${icon('Trash2', 16)}</button>` : ''}</span>`;
    sortBtn.querySelector('span').textContent = (SORTS.find(s => s[0] === sort) || SORTS[0])[1];
    sortBtn.hidden = view.type === 'queue';
    list.classList.toggle('lb-grid', view.type === 'albums');
    if (view.type === 'albums') { const al = albumsOf().filter(a => !q || (a.name + ' ' + [...a.artists].join(' ')).toLowerCase().includes(q.toLowerCase())); list.innerHTML = al.map(a => `<li class="lb-album" data-album="${esc(a.key)}" tabindex="0" role="button"><img src="${esc(a.cover)}" alt=""><b>${esc(a.name)}</b><span>${esc([...a.artists].slice(0, 2).join(', '))} · ${esc(tr(a.idx.length + (a.idx.length === 1 ? ' track' : ' tracks')))}</span></li>`).join(''); empty.hidden = !!al.length; empty.textContent = 'No albums yet. Import a folder to see albums.'; head.querySelector('.lb-count').textContent = al.length + (al.length === 1 ? ' album' : ' albums'); sortBtn.hidden = true; if (opts.after) opts.after(list); return; }
    list.innerHTML = ix.map(i => (opts.tpl || libRow)(E.tracks[i], i)).join('');
    const msg = q ? `Nothing matches “${q}”.` : view.type === 'liked' ? 'Songs you like appear here. Tap the heart on any track.' : view.type === 'recent' ? 'Tracks you play show up here.' : view.type === 'queue' ? 'Queue is empty. Use ⋯ → Play next or Add to queue.' : isPl ? 'This playlist is empty. Use ⋯ on any track → Add to playlist.' : 'Add music to start your library.';
    empty.hidden = !!ix.length; empty.textContent = msg;
    if (opts.after) opts.after(list);
    mark();
  };
  const mark = () => $$('[data-i]', list).forEach(r => { const i = +r.dataset.i; r.classList.toggle('is-current', i === E.curIdx); r.classList.toggle('is-playing', i === E.curIdx && E.playing); r.classList.toggle('is-queued', E.uq.includes(i)); });
  nav.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.new != null) { const p = E.newPlaylist(); setView({ type: 'pl', id: p.id }); setTimeout(() => { const n = head.querySelector('.lb-name'); if (n) { n.focus(); n.select(); } }, 0); return; }
    setView(b.dataset.v === 'pl' ? { type: 'pl', id: b.dataset.id } : { type: b.dataset.v });
  });
  list.addEventListener('click', e => { const a = e.target.closest('[data-album]'); if (a) setView({ type: 'album', id: a.dataset.album }); });
  list.addEventListener('keydown', e => { const a = e.target.closest('[data-album]'); if (a && e.key === 'Enter') setView({ type: 'album', id: a.dataset.album }); });
  head.addEventListener('click', e => {
    if (e.target.closest('[data-back]')) return setView({ type: 'albums' });
    if (e.target.closest('[data-delpl]')) { const id = view.id; const pp = LIB.playlists.find(x => x.id === id); if (!pp) return; const b = e.target.closest('[data-delpl]'); if (b.dataset.sure) { E.deletePlaylist(id); setView({ type: 'all' }); } else { b.dataset.sure = 1; b.classList.add('sure'); b.innerHTML = '<span>Delete?</span>'; setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.classList.remove('sure'); b.innerHTML = icon('Trash2', 16); } }, 2500); } }
  });
  head.addEventListener('change', e => { if (e.target.classList.contains('lb-name')) E.renamePlaylist(view.id, e.target.value); });
  head.addEventListener('keydown', e => { if (e.target.classList.contains('lb-name') && e.key === 'Enter') e.target.blur(); });
  input.addEventListener('input', () => { q = input.value; const ix = shown(); list.innerHTML = ix.map(i => (opts.tpl || libRow)(E.tracks[i], i)).join(''); empty.hidden = !!ix.length; empty.textContent = `Nothing matches “${q}”.`; if (opts.after) opts.after(list); mark(); });
  sortBtn.addEventListener('click', () => openMenu(sortBtn.getBoundingClientRect().left, sortBtn.getBoundingClientRect().bottom + 6, SORTS.map(([k, l]) => ({ label: l, icon: 'ArrowUpDown', check: k === sort, act: () => { sort = k; draw(); } }))));
  list.addEventListener('click', e => {
    const r = e.target.closest('[data-i]'); if (!r || !list.contains(r)) return; const i = +r.dataset.i, t = E.tracks[i];
    if (e.target.closest('[data-like]')) { e.stopPropagation(); return E.like(t); }
    if (e.target.closest('[data-more]')) { e.stopPropagation(); const b = e.target.closest('[data-more]').getBoundingClientRect(); return trackMenu(i, b.right - 230, b.bottom + 4, view); }
    if (e.target.closest('[data-act]')) return;
    if (i === E.curIdx) return E.toggle();
    if (t.state === 'pressing') return toast('Still pressing this record…');
    if (view.type === 'queue') { if (E.uq.includes(i)) { E.uq = E.uq.filter(x => x !== i); E.uq.unshift(i); } return E.next(); }
    E.playFrom(shown(), i, viewName());
  });
  list.addEventListener('contextmenu', e => { const r = e.target.closest('[data-i]'); if (!r) return; e.preventDefault(); trackMenu(+r.dataset.i, e.clientX, e.clientY, view); });
  list.addEventListener('keydown', e => { const r = e.target.closest('[data-i]'); if (!r || e.target !== r) return; if (e.key === 'Enter') r.click(); if (e.key === 'ContextMenu' || (e.shiftKey && e.key === 'F10')) { e.preventDefault(); const b = r.getBoundingClientRect(); trackMenu(+r.dataset.i, b.left + 40, b.bottom, view); } });
  E.on('list', draw); E.on('lib', draw); E.on('openview', v => setView(v));
  E.on('track', () => (view.type === 'queue' || view.type === 'recent') ? draw() : mark()); E.on('state', mark);
  draw();
  return { setView, draw };
}

/* ---------- output device ---------- */
E.outputs = async () => { try { return (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'audiooutput'); } catch (e) { return []; } };
E.setOutput = async (id, label) => {
  initAudio();
  try {
    if (!E.ctx.setSinkId) throw new Error('unsupported');
    await E.ctx.setSinkId(id === 'default' ? '' : id); E.s.sink = id; E.sinkLabel = label; save(); toast('Output: ' + (label || 'System default'));
  } catch (e) { toast('This browser or page can’t switch the output device'); }
  E.emit('state');
};
async function outputMenu(x, y) {
  const devs = await E.outputs(), named = devs.some(d => d.label);
  const items = [{ label: 'Play sound through', head: true }, ...devs.map((d, k) => ({ label: d.label || (d.deviceId === 'default' ? 'System default' : 'Output ' + (k + 1)), icon: 'Speaker', check: (E.s.sink || 'default') === d.deviceId, act: () => E.setOutput(d.deviceId, d.label) }))];
  if (!devs.length) items.push({ label: 'System default', icon: 'Speaker', check: true, act: () => {} });
  if (!named) items.push('-', { label: 'Show device names', icon: 'Info', act: async () => { try { const st = await navigator.mediaDevices.getUserMedia({ audio: true }); st.getTracks().forEach(t => t.stop()); outputMenu(x, y); } catch (e) { toast('Permission was not given'); } } });
  if (!(window.AudioContext && AudioContext.prototype.setSinkId)) items.push('-', { label: 'Switching needs Chrome or Edge', head: true });
  openMenu(x, y, items);
}

/* ---------- track info ---------- */
function dialog(html, cls) {
  const o = document.createElement('div'); o.className = 'pl-dlg ' + (cls || ''); o.innerHTML = `<div class="pl-dlg-card" role="dialog" aria-modal="true">${html}<button class="pl-ib pl-dlg-x" aria-label="Close">${icon('X', 18)}</button></div>`;
  document.body.append(o);
  const close = () => { o.remove(); document.removeEventListener('keydown', esc1); }, esc1 = e => { if (e.key === 'Escape') close(); };
  o.addEventListener('pointerdown', e => { if (e.target === o) close(); }); o.querySelector('.pl-dlg-x').onclick = close; document.addEventListener('keydown', esc1);
  bindUI(o); return { o, close };
}
E.info = i => {
  const t = E.tracks[i]; if (!t) return;
  const f = t.file, ext = f ? f.name.split('.').pop().toUpperCase() : 'WAV (generated)', kb = f ? f.size / 1024 : 0;
  const rows = [['Title', t.title], ['Artist', t.artist], ['Album', t.album || '—'], ['Format', ext], ['File', f ? (f._path || f.webkitRelativePath || f.name) : 'Generated in the browser'], ['Size', f ? (kb > 1024 ? (kb / 1024).toFixed(1) + ' MB' : Math.round(kb) + ' KB') : '—'], ['Duration', t.duration ? fmt(t.duration) : '—'], ['Bitrate', f && t.duration ? Math.round(f.size * 8 / t.duration / 1000) + ' kbps (average)' : '—'], ['Tempo', t.bpm ? Math.round(t.bpm) + ' BPM' : '—'], ['Key', t.musicalKey ? t.musicalKey.name + ' (' + t.musicalKey.cam + ')' : '—'], ['Energy', t.energy ? t.energy + ' / 10' : '—'], ['Mood', t.mood ? tr(t.mood) : '—'], ['Loudness', t.rmsDb != null ? t.rmsDb.toFixed(1) + ' dB RMS' : '—'], ['Lyrics', t.lyrics ? t.lyrics.length + ' synced lines (.lrc)' : 'None'], ['Liked', E.isLiked(t) ? 'Yes' : 'No']];
  dialog(`<div class="pl-info-h"><img src="${esc(t.cover)}" alt=""><div><b>${esc(t.title)}</b><span>${esc(t.artist)}</span></div></div><table class="pl-info">${rows.map(([k, v]) => `<tr><th>${k}</th><td>${esc(v)}</td></tr>`).join('')}</table>`);
};

/* ---------- settings ---------- */
const SHORTCUTS = [['Right-click a track', 'Track menu'], ['Drag the record', 'Scrub through the song'], ['Drag the tonearm', 'Jump in the song, lift it to pause']];
const WAVES = [['live', 'Live'], ['bars', 'Bars'], ['mirror', 'Mirror'], ['line', 'Line'], ['blocks', 'Blocks'], ['dots', 'Dots'], ['ribbon', 'Ribbon'], ['neon', 'Neon']];
function wavePrev(st) {
  const n = 28, h = k => 0.25 + 0.7 * Math.abs(Math.sin(k * 0.7) * Math.cos(k * 0.23)), W = 120, H = 60, sx = W / n;
  let g = '';
  if (st === 'line' || st === 'neon') { const pts = [...Array(n + 1)].map((_, k) => `${k * sx},${st === 'line' ? H - 6 - h(k) * (H - 12) : H / 2 - h(k) * 24}`).join(' '); g = `<polyline points="${pts}" fill="none" stroke="currentColor" stroke-width="2" ${st === 'neon' ? 'style="filter:drop-shadow(0 0 3px currentColor)"' : ''}/>` + (st === 'neon' ? `<polyline points="${[...Array(n + 1)].map((_, k) => `${k * sx},${H / 2 + h(k) * 24}`).join(' ')}" fill="none" stroke="currentColor" stroke-width="2"/>` : ''); }
  else if (st === 'mirror' || st === 'ribbon') { const top = [...Array(n + 1)].map((_, k) => `${k * sx},${H / 2 - h(k) * 26}`), bot = [...Array(n + 1)].map((_, k) => `${(n - k) * sx},${H / 2 + h(n - k) * (st === 'ribbon' ? 26 : 16)}`); g = `<polygon points="${top.concat(bot).join(' ')}" fill="currentColor" opacity="${st === 'ribbon' ? .8 : 1}"/>`; }
  else for (let k = 0; k < n; k++) { const v = h(k) * (st === 'live' && Math.abs(k - 12) < 4 ? 1.25 : 1), x = k * sx + 1;
    if (st === 'blocks') for (let j = 0; j < Math.round(v * 6); j++) g += `<rect x="${x}" y="${H - 8 - j * 8}" width="${sx - 2}" height="6" rx="1" fill="currentColor"/>`;
    else if (st === 'dots') for (let j = 0; j < Math.max(1, Math.round(v * 5)); j++) g += `<circle cx="${x + 1.5}" cy="${H / 2 + (j - (Math.round(v * 5) - 1) / 2) * 7}" r="2.2" fill="currentColor"/>`;
    else g += `<rect x="${x}" y="${H / 2 - v * 26}" width="${Math.max(1.5, sx - 2.5)}" height="${v * 52}" rx="1" fill="currentColor"/>`; }
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${g}</svg>`;
}
const SKIN_PREV = {
  focus: '<i class="pv-glow"></i><i class="pv-rec" style="left:-18%;top:16%;width:62%"></i><i class="pv-ln" style="left:56%;top:34%;width:32%;height:9%"></i><i class="pv-ln dim" style="left:56%;top:50%;width:24%"></i><i class="pv-ln acc" style="left:56%;top:66%;width:34%"></i>',
  studio: '<i class="pv-col" style="left:0;width:24%"></i><i class="pv-col" style="right:0;width:22%"></i><i class="pv-rec" style="left:35%;top:12%;width:30%"></i><i class="pv-ln acc" style="left:32%;top:74%;width:36%"></i>',
  turntable: '<i class="pv-box" style="left:5%;top:10%;width:58%;height:80%"></i><i class="pv-rec" style="left:12%;top:16%;width:38%"></i><i class="pv-col" style="right:5%;top:10%;width:28%;height:80%;border-radius:6px"></i>',
  crate: '<i class="pv-ln" style="left:6%;top:18%;width:36%;height:12%"></i><i class="pv-sq" style="left:52%;top:10%;width:30%;height:46%"></i><i class="pv-sq s" style="left:6%;top:70%"></i><i class="pv-sq s" style="left:24%;top:70%"></i><i class="pv-sq s" style="left:42%;top:70%"></i><i class="pv-sq s" style="left:60%;top:70%"></i>',
  djdesk: '<i class="pv-box" style="left:4%;top:10%;width:34%;height:56%"></i><i class="pv-box acc" style="left:41%;top:10%;width:18%;height:56%"></i><i class="pv-box" style="left:62%;top:10%;width:34%;height:56%"></i><i class="pv-rec" style="left:9%;top:16%;width:22%"></i><i class="pv-rec" style="left:68%;top:16%;width:22%"></i><i class="pv-box" style="left:4%;top:72%;width:92%;height:20%"></i>',
  bento: '<i class="pv-box" style="left:4%;top:8%;width:44%;height:56%"></i><i class="pv-box acc" style="left:51%;top:8%;width:21%;height:27%"></i><i class="pv-box" style="left:75%;top:8%;width:21%;height:27%"></i><i class="pv-box" style="left:51%;top:38%;width:45%;height:26%"></i><i class="pv-box" style="left:4%;top:68%;width:92%;height:24%"></i><i class="pv-rec" style="left:12%;top:13%;width:26%"></i>'
};
E.openSettings = sec => {
  const sw = (k, label, desc, attr) => `<div class="pl-row2"><div><b>${label}</b>${desc ? `<p>${desc}</p>` : ''}</div><button class="pl-switch" role="switch" ${attr || `data-toggle="${k}"`} aria-label="${label}"><i></i></button></div>`;
  const rng = (k, label, min, max, step, out, cls) => `<label class="pl-sr"><span>${label}</span><input type="range" class="range ${cls || ''}" data-set="${k}" min="${min}" max="${max}" step="${step}"><output ${out}></output></label>`;
  const card = (attr, prev, label, pressed) => `<button class="pl-card" ${attr}><span class="pl-prev">${prev}</span><span>${label}</span></button>`;
  const html = `<div class="pl-set">
    <nav class="pl-set-nav" role="tablist">${[['look', 'Appearance', 'Palette'], ['play', 'Playback', 'Play'], ['sound', 'Sound', 'AudioLines'], ['lib', 'Library & import', 'Library'], ['keys', 'Shortcuts', 'Keyboard'], ...(E.desktop ? [['desktop', E.desktop.title(), 'Monitor']] : [])].map(([k, l, ic]) => `<button role="tab" data-sec="${k}">${icon(ic, 17)}<span>${l}</span></button>`).join('')}</nav>
    <div class="pl-set-body">
      ${E.desktop ? '<section data-pane="desktop" data-notr hidden></section>' : ''}
      <section data-pane="look" hidden><h2>Appearance</h2>
        <h3>Language</h3><div class="seg pl-wide wrap" data-notr>${LANGS.map(([k, n]) => `<button data-opt="lang" data-val="${k}">${n}</button>`).join('')}</div>
        ${E.skinList ? `<h3>App style</h3><div class="pl-cards">${E.skinList.map(([id, n]) => card(`data-skin="${id}"`, SKIN_PREV[id] || '', n)).join('')}</div>` : ''}
        <h3>Theme</h3><div class="pl-cards three">${[['system', 'System', 'pv-sys'], ['light', 'Light', 'pv-light'], ['dark', 'Dark', 'pv-dark']].map(([k, l, c]) => `<button class="pl-card" data-mode-set="${k}"><span class="pl-prev ${c}"><i class="pv-rec" style="left:10%;top:18%;width:42%"></i><i class="pv-ln" style="left:58%;top:34%;width:30%"></i><i class="pv-ln dim" style="left:58%;top:50%;width:22%"></i><i class="pv-ln acc" style="left:58%;top:66%;width:30%"></i></span><span>${l}</span></button>`).join('')}</div>
        <h3>Window colour</h3><div class="pl-surfs">${SURF.map(([id, n]) => { const v = surfVars(id); return `<button class="pl-surf" data-surface="${id}" title="${n}"><span class="pl-sv" style="${v ? `--a:${v['--bg']};--b:${v['--c2']};--c:${v['--c3']}` : ''}" ${id === 'cover' && E.cur ? `data-cv` : ''}>${id === 'cover' && E.cur ? `<img src="${esc(E.cur.cover)}" alt="">` : ''}</span><small>${n}</small></button>`; }).join('')}</div>
        <h3>Accent colour <output data-bind="theme"></output></h3><div class="themes big" data-themes></div>
        ${sw('accentGrad', 'Gradient accent', 'Buttons and the waveform blend two colours')}
        <h3>Record</h3><div class="pl-cards two">${card('data-opt="art" data-val="label"', '<i class="pv-rec big"></i>', 'Cover on the label')}${card('data-opt="art" data-val="disc"', '<i class="pv-rec big disc"></i>', 'Picture disc')}</div>
        <h3>Waveform</h3><div class="pl-cards">${WAVES.map(([v, l]) => `<button class="pl-card" data-wave-style="${v}"><span class="pl-prev pv-wave">${wavePrev(v)}</span><span>${l}</span></button>`).join('')}</div>
        <h3>Mini player</h3><div class="pl-cards three">${card('data-mini="bar"', '<i class="pv-box" style="left:6%;top:34%;width:88%;height:32%"></i><i class="pv-rec" style="left:10%;top:38%;width:18%"></i>', 'Bar')}${card('data-mini="card"', '<i class="pv-box" style="left:28%;top:6%;width:44%;height:88%"></i><i class="pv-rec" style="left:33%;top:12%;width:34%"></i>', 'Card')}${card('data-mini="vinyl"', '<i class="pv-rec" style="left:28%;top:12%;width:44%"></i>', 'Record only')}</div>
      </section>
      <section data-pane="play" hidden><h2>Playback</h2>
        ${rng('xfade', 'Crossfade', 0, 12, 1, 'data-bind="xfade"')}
        <p class="pl-hint">0 s plays tracks back to back with no gap.</p>
        ${sw('smart', 'Smart transitions', 'Picks the transition for each pair of tracks: long blend, quick cut or echo out')}
        <p class="pl-hint">${tr('Next transition')}: <b data-bind="plan"></b></p>
        ${sw('smartOrder', 'Smart order', 'Shuffle picks the next track that fits best by tempo, key and energy')}
        ${sw('sync', 'Beat sync', 'Next tracks match the tempo and land on the beat', 'data-act="sync"')}
        ${sw('keylock', 'Key lock', 'Pitch slider changes speed only, the key stays the same')}
        ${sw('normalize', 'Volume normalization', 'Evens out loudness between tracks (like ReplayGain)')}
        ${sw('resume', 'Resume where I left off', 'Opens with the last track at the same moment')}
        ${sw('stopAfter', 'Stop after this track', 'Finish the current song, then stop')}
        <h3>Sleep timer <output data-bind="sleep"></output></h3><div class="seg pl-wide">${[['0', 'Off'], ['15', '15 min'], ['30', '30 min'], ['60', '1 hour'], ['end', 'End of track']].map(([v, l]) => `<button data-sleep="${v}">${l}</button>`).join('')}</div>
      </section>
      <section data-pane="sound" hidden><h2>Sound</h2>
        <h3>Equalizer <output data-bind="eqPreset"></output></h3>
        <div class="seg pl-wide wrap" data-presets></div>
        <p class="pl-hint">Presets add up with your own slider moves, so switching presets keeps your tweaks.</p>
        <div class="pl-eqg">${EQF.map((f, i) => `<label><span>${f >= 1000 ? f / 1000 + 'k' : f} Hz</span><input type="range" class="range center" data-set="eq${i}" min="-12" max="12" step="0.5"><output data-eqv="${i}"></output></label>`).join('')}</div>
        <div class="chips pl-eqa"><button class="chip" data-opt="eqTweaks0" data-val="0" data-when="tweaks">${icon('RotateCcw', 14)}<span>Reset my tweaks</span></button><button class="chip" data-savepreset>${icon('Plus', 14)}<span>Save as preset</span></button><button class="chip danger" data-delpreset data-when="mypreset">${icon('Trash2', 14)}<span>Delete preset</span></button><span class="pl-newp" hidden><input class="pl-inp" maxlength="24" placeholder="Preset name"><button class="chip tog" aria-pressed="true" data-dosave><span>Save</span></button></span></div>
        <div class="pl-row2"><div><b>Sound for this track</b><p>Remembers equalizer, pitch, reverb and balance for the playing track</p><p class="pl-st" data-bind="trackFx"></p></div><div class="chips"><button class="chip tog" aria-pressed="true" data-fxsave>${icon('Check', 14)}<span>Save for this track</span></button><button class="chip" data-fxforget data-when="fx"><span>Forget</span></button></div></div>
        <h3>Effects</h3>
        ${rng('pitch', 'Pitch', -16, 16, 0.1, 'data-bind="pitch"', 'center')}
        <div class="pl-row2"><div><b>Pitch range</b><p>How far the pitch slider goes</p></div><div class="seg">${PRANGES.map(r => `<button data-opt="pitchRange" data-val="${r}">${r === 300 ? '+300%' : '±' + r + '%'}</button>`).join('')}</div></div>
        ${rng('dist', 'Distortion', 0, 1, 0.01, 'data-bind="dist"')}
        ${rng('reverb', 'Reverb', 0, 1, 0.01, 'data-bind="reverb"')}
        ${rng('balance', 'Balance', -1, 1, 0.01, 'data-bind="balance"', 'center')}
        ${rng('volume', 'Volume', 0, 1, 0.01, 'data-bind="volume"')}
        <div class="pl-row2"><div><b>Output device</b><p data-bind="output"></p></div><button class="chip" data-act="output">${icon('Speaker', 15)}<span>Choose</span></button></div>
      </section>
      <section data-pane="lib" hidden><h2>Library & import</h2>
        ${E.collection ? '<div data-collection></div>' : ''}
        <div class="pl-row2"><div><b>Add music</b><p>Files stay on this device. You can also drag files or whole folders into the window.</p></div><div class="chips"><button class="chip" data-act="add">${icon('Upload', 15)}<span>Files</span></button><button class="chip" data-act="folder">${icon('FolderInput', 15)}<span>Folder</span></button></div></div>
        <ul class="pl-tips"><li>Title, artist, album and cover come from the file’s tags (MP3 ID3, M4A, FLAC).</li><li>No album tag? The folder name becomes the album.</li><li>No embedded cover? cover.jpg, folder.jpg or any image in the folder is used. Otherwise the track gets a paper label with its name.</li><li>Synced lyrics: put a .lrc file with the same name next to the song.</li><li>Tempo (BPM) and loudness are measured automatically.</li></ul>
        <h3>Formats this browser can play</h3>
        <div class="scroll"><table class="pl-fmt"><tr><th>Format</th><th>Extension</th><th>Plays here</th></tr>${FORMATS.map(([n, x, m]) => { const ok = !!probe.canPlayType(m); return `<tr><td>${n}</td><td>.${x}</td><td class="${ok ? 'ok' : 'no'}">${ok ? 'Yes' : 'No'}</td></tr>`; }).join('')}</table></div>
        <div class="pl-row2"><div><b>Remove imported music</b><p>Clears your files from this browser. Demo records stay.</p></div><button class="chip danger" data-clear>${icon('Trash2', 15)}<span>Clear</span></button></div>
      </section>
      <section data-pane="keys" hidden><h2>Shortcuts</h2><p class="pl-hint">Click a key to change it. Backspace clears it, Esc cancels.</p><div class="pl-keys" data-keys></div>${E.native ? `<h3>Global shortcuts</h3><p class="pl-hint">Work everywhere: in games, in other programs and in the mini player.</p><div class="pl-keys">${E.GKEYS.map(([id, acc]) => { const a = KEYACTS.find(x => x[0] === id); const n = id === 'miniLock' ? 'Lock mini player (clicks pass through)' : id === 'mini' ? 'Open / close mini player' : a ? a[1] : id; return `<div class="pl-key"><span>${esc(tr(n))}</span><span class="pl-kb">${esc(acc.replace('Control', 'Ctrl').replace('Right', '→').replace('Left', '←').replace('Up', '↑').replace('Down', '↓'))}</span><span></span></div>`; }).join('')}</div>` : ''}
        <div class="chips"><button class="chip" data-kall>${icon('RotateCcw', 14)}<span>Reset all shortcuts</span></button></div>
        <h3>Mouse</h3><table class="pl-info">${SHORTCUTS.slice(-3).map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</table></section>
    </div></div>`;
  const { o } = dialog(html, 'wide');
  E.collection?.mount(o.querySelector('[data-collection]'));
  E.desktop?.mount(o.querySelector('[data-pane="desktop"]'));
  const show = k => { o.querySelectorAll('[data-pane]').forEach(p => p.hidden = p.dataset.pane !== k); o.querySelectorAll('[data-sec]').forEach(b => b.setAttribute('aria-selected', b.dataset.sec === k)); store.set('setsec', k); o.querySelector('.pl-set-body').scrollTop = 0; };
  o.querySelectorAll('[data-sec]').forEach(b => b.onclick = () => show(b.dataset.sec));
  const skinMark = () => o.querySelectorAll('[data-skin]').forEach(x => x.setAttribute('aria-pressed', x.dataset.skin === E.skinCur));
  o.querySelectorAll('[data-skin]').forEach(b => { b.onclick = () => { E.onSkin(b.dataset.skin); skinMark(); }; }); skinMark();
  renderThemes(o.querySelector('[data-themes]'));
  shortcutsPane(o);
  const pz = o.querySelector('[data-presets]'), drawP = () => { pz.innerHTML = Object.keys(eqPresets()).map(n => `<button data-opt="eqPreset" data-val="${esc(n)}">${esc(n)}</button>`).join(''); bindUI(pz); translateTree(pz); };
  drawP();
  const np = o.querySelector('.pl-newp'), inp = np.querySelector('input');
  o.querySelector('[data-savepreset]').onclick = () => { np.hidden = false; inp.value = ''; inp.focus(); };
  const doSave = () => { if (inp.value.trim()) { E.savePreset(inp.value); drawP(); refresh(o); } np.hidden = true; };
  np.querySelector('[data-dosave]').onclick = doSave; inp.onkeydown = e => { if (e.key === 'Enter') doSave(); if (e.key === 'Escape') { e.stopPropagation(); np.hidden = true; } };
  o.querySelector('[data-delpreset]').onclick = () => { E.deletePreset(E.s.eqPreset); drawP(); refresh(o); };
  o.querySelector('[data-fxsave]').onclick = () => { if (!E.cur) return toast('Nothing playing'); E.saveTrackFx(); };
  o.querySelector('[data-fxforget]').onclick = () => E.forgetTrackFx();
  const cl = o.querySelector('[data-clear]'); cl.onclick = () => { if (!cl.dataset.sure) { cl.dataset.sure = 1; cl.querySelector('span').textContent = 'Click again to clear'; return; } let n = 0; for (let i = E.tracks.length - 1; i >= 0; i--) if (E.tracks[i].file && E.tracks[i] !== E.cur) { E.remove(i); n++; } toast(n ? 'Removed ' + n + ' imported tracks' : 'Nothing to remove'); cl.querySelector('span').textContent = 'Clear'; delete cl.dataset.sure; };
  show(sec || store.get('setsec', 'look'));
};

/* ---------- languages: English, Українська, Русский, العربية ---------- */
const L = {
'Library':['Библиотека','Бібліотека','المكتبة'],'Mixer':['Микшер','Мікшер','المازج'],'Import':['Импорт','Імпорт','استيراد'],'Now playing':['Сейчас играет','Зараз грає','قيد التشغيل'],'Paused':['Пауза','Пауза','متوقف مؤقتًا'],'Pick a record':['Выберите пластинку','Оберіть платівку','اختر أسطوانة'],
'Crate':['Ящик','Ящик','الصندوق'],'Rack':['Пульт','Пульт','لوحة التحكم'],'Tempo':['Темп','Темп','الإيقاع'],'Decks':['Деки','Деки','الأسطوانات'],'Pitch':['Тон','Тон','طبقة الصوت'],'Output':['Выход','Вихід','الإخراج'],'Effects':['Эффекты','Ефекти','المؤثرات'],'Look':['Вид','Вигляд','المظهر'],'Queue':['Очередь','Черга','قائمة الانتظار'],
'Original':['Исходный','Початковий','الأصلي'],'Reset':['Сброс','Скинути','إعادة ضبط'],'Reverb':['Реверб','Реверб','الصدى'],'Crossfade':['Кроссфейд','Кросфейд','التلاشي المتداخل'],'Beat sync':['Синхронизация битов','Синхронізація бітів','مزامنة الإيقاع'],'Match tempo':['Подогнать темп','Підігнати темп','مطابقة الإيقاع'],'Key lock':['Фиксация тона','Фіксація тону','تثبيت المقام'],
'Waveform':['Звуковая дорожка','Звукова доріжка','الموجة الصوتية'],'Live':['Живая','Жива','حية'],'Bars':['Столбцы','Стовпці','أعمدة'],'Mirror':['Зеркало','Дзеркало','مرآة'],'Line':['Линия','Лінія','خط'],'Blocks':['Блоки','Блоки','كتل'],'Equalizer':['Эквалайзер','Еквалайзер','المعادل'],'All settings':['Все настройки','Усі налаштування','كل الإعدادات'],
'Accent':['Акцент','Акцент','اللون المميز'],'Next:':['Далее:','Далі:','التالي:'],'From:':['Из:','З:','من:'],'Deck A':['Дека A','Дека A','الأسطوانة A'],'Deck B':['Дека B','Дека B','الأسطوانة B'],'Waiting':['Ожидание','Очікування','بانتظار'],'Next track loads here':['Сюда загрузится следующий','Сюди завантажиться наступний','يُحمَّل المقطع التالي هنا'],
'Fading in':['Нарастает','Наростає','يتصاعد'],'Fading out':['Затихает','Затихає','يتلاشى'],'Played':['Сыграно','Зіграно','تم تشغيله'],'live':['в эфире','у ефірі','مباشر'],'fading in':['нарастает','наростає','يتصاعد'],'fading out':['затихает','затихає','يتلاشى'],'paused':['пауза','пауза','متوقف'],'done':['сыграно','зіграно','انتهى'],'empty':['пусто','порожньо','فارغ'],
'Pressing record…':['Печатаем пластинку…','Друкуємо платівку…','جارٍ كبس الأسطوانة…'],
'Demo records are generated in your browser. Your own files play locally and never leave your device.':['Демо-пластинки создаются прямо в браузере. Ваши файлы играют локально и никуда не отправляются.','Демо-платівки створюються прямо в браузері. Ваші файли грають локально й нікуди не надсилаються.','تُنشأ الأسطوانات التجريبية داخل المتصفح. تُشغَّل ملفاتك محليًا ولا تغادر جهازك.'],
'Playing in the mini player':['Играет в мини-плеере','Грає в мініплеєрі','يعمل في المشغل المصغر'],'Open full player':['Открыть полный плеер','Відкрити повний плеєр','فتح المشغل الكامل'],'Drop music to add it':['Отпустите, чтобы добавить музыку','Відпустіть, щоб додати музику','أفلت الموسيقى لإضافتها'],'Add music':['Добавить музыку','Додати музику','إضافة موسيقى'],
'Sync off':['Синхр. выкл.','Синхр. вимк.','المزامنة متوقفة'],'Sync on':['Синхр. вкл.','Синхр. увімк.','المزامنة مفعّلة'],'Repeat off':['Повтор выкл.','Повтор вимк.','التكرار متوقف'],'Repeat all':['Повтор всех','Повтор усіх','تكرار الكل'],'Repeat one':['Повтор трека','Повтор треку','تكرار مقطع واحد'],
'Nothing playing':['Ничего не играет','Нічого не грає','لا شيء قيد التشغيل'],'Add music or pick a demo record':['Добавьте музыку или выберите демо','Додайте музику або оберіть демо','أضف موسيقى أو اختر أسطوانة تجريبية'],
'System':['Как в системе','Як у системі','حسب النظام'],'Light':['Светлая','Світла','فاتح'],'Dark':['Тёмная','Темна','داكن'],'Off':['Выкл.','Вимк.','إيقاف'],'Center':['Центр','Центр','الوسط'],'System default':['Системный по умолчанию','Системний за замовчуванням','الافتراضي للنظام'],'After this track':['После этого трека','Після цього треку','بعد هذا المقطع'],
'Flat':['Ровно','Рівно','مسطّح'],'Bass boost':['Больше баса','Більше басу','تعزيز الجهير'],'Loudness':['Громкость','Гучність','ارتفاع الصوت'],'Vocal':['Вокал','Вокал','غناء'],'Electronic':['Электроника','Електроніка','إلكتروني'],'Hip-hop':['Хип-хоп','Хіп-хоп','هيب هوب'],'Rock':['Рок','Рок','روك'],'Treble':['Больше высоких','Більше високих','تعزيز الحدّة'],'Custom':['Свой','Власний','مخصص'],
'Zinc':['Цинк','Цинк','زنك'],'Blue':['Синий','Синій','أزرق'],'Purple':['Фиолетовый','Фіолетовий','بنفسجي'],'Green':['Зелёный','Зелений','أخضر'],'Yellow':['Жёлтый','Жовтий','أصفر'],'Red':['Красный','Червоний','أحمر'],'Pink':['Розовый','Рожевий','وردي'],'Cyan':['Бирюзовый','Бірюзовий','سماوي'],'Navy':['Тёмно-синий','Темно-синій','كحلي'],'Lavender':['Лавандовый','Лавандовий','خزامي'],
'All':['Все','Усі','الكل'],'Albums':['Альбомы','Альбоми','الألبومات'],'Liked':['Любимые','Улюблені','المفضلة'],'Recent':['Недавние','Нещодавні','الأخيرة'],'Playlist':['Плейлист','Плейлист','قائمة تشغيل'],'Search':['Поиск','Пошук','بحث'],'Default order':['Обычный порядок','Звичайний порядок','الترتيب الافتراضي'],
'Title':['Название','Назва','العنوان'],'Artist':['Исполнитель','Виконавець','الفنان'],'Duration':['Длительность','Тривалість','المدة'],'BPM':['BPM','BPM','BPM'],'All tracks':['Все треки','Усі треки','كل المقاطع'],'Liked Songs':['Любимые треки','Улюблені треки','الأغاني المفضلة'],'Recently played':['Недавно играли','Нещодавно грали','تم تشغيلها مؤخرًا'],'Album':['Альбом','Альбом','الألبوم'],'Singles':['Синглы','Сингли','أغانٍ منفردة'],
'Songs you like appear here. Tap the heart on any track.':['Здесь будут любимые треки. Нажмите на сердечко у трека.','Тут будуть улюблені треки. Натисніть на сердечко біля треку.','تظهر هنا الأغاني التي تعجبك. اضغط على القلب بجانب أي مقطع.'],
'Tracks you play show up here.':['Здесь появятся треки, которые вы слушали.','Тут з’являться треки, які ви слухали.','تظهر هنا المقاطع التي شغّلتها.'],
'Queue is empty. Use ⋯ → Play next or Add to queue.':['Очередь пуста. Нажмите ⋯ → «Следующим» или «В очередь».','Черга порожня. Натисніть ⋯ → «Наступним» або «У чергу».','قائمة الانتظار فارغة. استخدم ⋯ ← «التالي» أو «إضافة إلى الانتظار».'],
'This playlist is empty. Use ⋯ on any track → Add to playlist.':['Плейлист пуст. Нажмите ⋯ у трека → «В плейлист».','Плейлист порожній. Натисніть ⋯ біля треку → «До плейлиста».','قائمة التشغيل فارغة. استخدم ⋯ بجانب أي مقطع ← «إضافة إلى قائمة».'],
'Add music to start your library.':['Добавьте музыку, чтобы начать библиотеку.','Додайте музику, щоб почати бібліотеку.','أضف موسيقى لبدء مكتبتك.'],'No albums yet. Import a folder to see albums.':['Альбомов пока нет. Импортируйте папку.','Альбомів поки немає. Імпортуйте теку.','لا توجد ألبومات بعد. استورد مجلدًا.'],
'Delete?':['Удалить?','Видалити?','حذف؟'],'Unknown artist':['Неизвестный исполнитель','Невідомий виконавець','فنان غير معروف'],'Click again to clear':['Нажмите ещё раз','Натисніть ще раз','اضغط مرة أخرى للمسح'],
'Play':['Играть','Грати','تشغيل'],'Pause':['Пауза','Пауза','إيقاف مؤقت'],'Play next':['Следующим','Наступним','التالي'],'Add to queue':['В очередь','У чергу','إضافة إلى الانتظار'],'Add to Liked Songs':['В любимые','До улюблених','إضافة إلى المفضلة'],'Remove from Liked Songs':['Убрать из любимых','Прибрати з улюблених','إزالة من المفضلة'],'Add to playlist':['В плейлист','До плейлиста','إضافة إلى قائمة'],'New playlist':['Новый плейлист','Новий плейлист','قائمة جديدة'],'Go to album':['К альбому','До альбому','الذهاب إلى الألبوم'],'Track info':['О треке','Про трек','معلومات المقطع'],'Remove from this playlist':['Убрать из плейлиста','Прибрати з плейлиста','إزالة من هذه القائمة'],'Remove from queue':['Убрать из очереди','Прибрати з черги','إزالة من الانتظار'],'Remove from library':['Удалить из библиотеки','Видалити з бібліотеки','حذف من المكتبة'],
'App style':['Стиль приложения','Стиль застосунку','نمط التطبيق'],'Appearance':['Оформление','Оформлення','المظهر'],'Play sound through':['Звук через','Звук через','تشغيل الصوت عبر'],'Show device names':['Показать названия устройств','Показати назви пристроїв','إظهار أسماء الأجهزة'],'Switching needs Chrome or Edge':['Нужен Chrome или Edge','Потрібен Chrome або Edge','يتطلب Chrome أو Edge'],
'Shuffle (S)':['Перемешать (S)','Перемішати (S)','عشوائي (S)'],'Previous (Shift + ←)':['Предыдущий (Shift + ←)','Попередній (Shift + ←)','السابق (Shift + ←)'],'Play / Pause (Space)':['Играть / пауза (пробел)','Грати / пауза (пробіл)','تشغيل / إيقاف (مسافة)'],'Next (Shift + →)':['Следующий (Shift + →)','Наступний (Shift + →)','التالي (Shift + →)'],'Repeat (R)':['Повтор (R)','Повтор (R)','تكرار (R)'],'Mute (M)':['Без звука (M)','Без звуку (M)','كتم (M)'],'Volume':['Громкость','Гучність','مستوى الصوت'],
'Import music files (or drag files and folders in)':['Импорт музыки (или перетащите файлы и папки)','Імпорт музики (або перетягніть файли й теки)','استيراد الموسيقى (أو اسحب الملفات والمجلدات)'],'Import a whole folder (albums)':['Импорт папки (альбомы)','Імпорт теки (альбоми)','استيراد مجلد كامل (ألبومات)'],'Import a folder':['Импорт папки','Імпорт теки','استيراد مجلد'],'App style and appearance':['Стиль и оформление','Стиль і оформлення','النمط والمظهر'],'Settings':['Настройки','Налаштування','الإعدادات'],'Mini player on top (P)':['Мини-плеер поверх окон (P)','Мініплеєр поверх вікон (P)','مشغل مصغر في الأعلى (P)'],'Mini player':['Мини-плеер','Мініплеєр','المشغل المصغر'],
'Waveform, click to seek':['Дорожка, нажмите для перемотки','Доріжка, натисніть для перемотки','الموجة، اضغط للانتقال'],'Drag the record to scrub':['Крутите пластинку для перемотки','Крутіть платівку для перемотки','أدر الأسطوانة للتنقل'],'Add to Liked Songs (L)':['В любимые (L)','До улюблених (L)','إضافة إلى المفضلة (L)'],'Remove from Liked Songs (L)':['Убрать из любимых (L)','Прибрати з улюблених (L)','إزالة من المفضلة (L)'],
'Remove':['Удалить','Видалити','حذف'],'Close':['Закрыть','Закрити','إغلاق'],'Bar':['Полоска','Смужка','شريط'],'Card':['Карточка','Картка','بطاقة'],'Record only':['Только пластинка','Лише платівка','الأسطوانة فقط'],'Like':['Нравится','Подобається','إعجاب'],'Back to full player':['К полному плееру','До повного плеєра','العودة إلى المشغل الكامل'],'Global shortcuts':['Глобальные сочетания клавиш','Глобальні сполучення клавіш','اختصارات عامة'],'Work everywhere: in games, in other programs and in the mini player.':['Работают везде: в играх, других программах и в мини-плеере.','Працюють усюди: в іграх, інших програмах і в міні-плеєрі.','تعمل في كل مكان: في الألعاب والبرامج الأخرى والمشغل المصغر.'],'Lock mini player (clicks pass through)':['Заблокировать мини-плеер (клики проходят насквозь)','Заблокувати міні-плеєр (кліки проходять наскрізь)','قفل المشغل المصغر (النقرات تمر عبره)'],'Open / close mini player':['Открыть / закрыть мини-плеер','Відкрити / закрити міні-плеєр','فتح / إغلاق المشغل المصغر'],'Lock: clicks pass through (Ctrl+Alt+K unlocks)':['Замок: клики проходят насквозь (Ctrl+Alt+K — снять)','Замок: кліки проходять наскрізь (Ctrl+Alt+K — зняти)','قفل: النقرات تمر عبره (Ctrl+Alt+K لإلغاء القفل)'],'Mini player locked: clicks pass through':['Мини-плеер заблокирован: клики проходят насквозь','Міні-плеєр заблоковано: кліки проходять наскрізь','تم قفل المشغل المصغر: النقرات تمر عبره'],'Mini player unlocked':['Мини-плеер разблокирован','Міні-плеєр розблоковано','تم إلغاء قفل المشغل المصغر'],'These shortcuts are used by another program':['Эти сочетания уже заняты другой программой','Ці сполучення вже зайняті іншою програмою','هذه الاختصارات مستخدمة من برنامج آخر'],'A new version of Plastinka is available':['Доступна новая версия Plastinka','Доступна нова версія Plastinka','يتوفر إصدار جديد من Plastinka'],'Download':['Скачать','Завантажити','تنزيل'],'Position':['Позиция','Позиція','الموضع'],'Pitch, reverb and tracks':['Тон, реверб и треки','Тон, реверб і треки','الطبقة والصدى والمقاطع'],'Drag to move':['Перетащите, чтобы сдвинуть','Перетягніть, щоб посунути','اسحب للتحريك'],
'Previous':['Предыдущий','Попередній','السابق'],'Next':['Следующий','Наступний','التالي'],'Shuffle':['Перемешать','Перемішати','عشوائي'],'Repeat':['Повтор','Повтор','تكرار'],'Mute':['Без звука','Без звуку','كتم'],'Double-click to reset':['Двойной клик — сброс','Подвійний клік — скинути','انقر مرتين لإعادة الضبط'],'Scroll left':['Влево','Ліворуч','يسار'],'Scroll right':['Вправо','Праворуч','يمين'],'Close mixer':['Закрыть микшер','Закрити мікшер','إغلاق المازج'],'Lift to pause':['Поднять — пауза','Підняти — пауза','ارفع للإيقاف'],
'Library views':['Разделы библиотеки','Розділи бібліотеки','أقسام المكتبة'],'Search tracks':['Поиск треков','Пошук треків','البحث في المقاطع'],'Sort':['Сортировка','Сортування','ترتيب'],'Playlist name':['Название плейлиста','Назва плейлиста','اسم القائمة'],'Delete playlist':['Удалить плейлист','Видалити плейлист','حذف القائمة'],'All albums':['Все альбомы','Усі альбоми','كل الألبومات'],
'Added to Liked Songs':['Добавлено в любимые','Додано до улюблених','أضيفت إلى المفضلة'],'Removed from Liked Songs':['Убрано из любимых','Прибрано з улюблених','أزيلت من المفضلة'],'Plays next':['Сыграет следующим','Заграє наступним','سيُشغَّل تاليًا'],'Added to queue':['Добавлено в очередь','Додано в чергу','أضيف إلى الانتظار'],'Added 1 track':['Добавлен 1 трек','Додано 1 трек','أضيف مقطع واحد'],'Already in your library':['Уже в библиотеке','Вже в бібліотеці','موجود في مكتبتك'],
'Can’t remove the track that is playing':['Нельзя удалить играющий трек','Не можна видалити трек, що грає','لا يمكن حذف المقطع قيد التشغيل'],'Still pressing this record…':['Пластинка ещё печатается…','Платівка ще друкується…','ما زالت الأسطوانة قيد الكبس…'],'Will stop after this track':['Остановится после этого трека','Зупиниться після цього треку','سيتوقف بعد هذا المقطع'],'Keeps playing':['Играет дальше','Грає далі','يستمر التشغيل'],'Sleep timer off':['Таймер сна выключен','Таймер сну вимкнено','مؤقت النوم متوقف'],'Sleep timer: paused':['Таймер сна: пауза','Таймер сну: пауза','مؤقت النوم: إيقاف مؤقت'],'Stopped after this track':['Остановлено после трека','Зупинено після треку','توقف بعد هذا المقطع'],
'This browser or page can’t switch the output device':['Этот браузер или страница не может сменить устройство вывода','Цей браузер або сторінка не може змінити пристрій виводу','لا يمكن لهذا المتصفح أو الصفحة تبديل جهاز الإخراج'],'Permission was not given':['Разрешение не дано','Дозвіл не надано','لم يُمنح الإذن'],'No playable audio in what you dropped':['Среди файлов нет музыки, которую можно сыграть','Серед файлів немає музики, яку можна відтворити','لا يوجد صوت قابل للتشغيل فيما أفلتّه'],'Nothing to remove':['Нечего удалять','Нема чого видаляти','لا شيء للحذف'],
'Playback':['Воспроизведение','Відтворення','التشغيل'],'Sound':['Звук','Звук','الصوت'],'Library & import':['Библиотека и импорт','Бібліотека та імпорт','المكتبة والاستيراد'],'Shortcuts':['Горячие клавиши','Гарячі клавіші','الاختصارات'],'Theme':['Тема','Тема','السمة'],'Window colour':['Цвет окон','Колір вікон','لون النوافذ'],'Accent colour':['Цвет акцента','Колір акценту','اللون المميز'],'Gradient accent':['Градиентный акцент','Градієнтний акцент','لون متدرّج'],'Buttons and the waveform blend two colours':['Кнопки и дорожка смешивают два цвета','Кнопки й доріжка змішують два кольори','تمزج الأزرار والموجة لونين'],
'Record':['Пластинка','Платівка','الأسطوانة'],'Cover on the label':['Обложка на наклейке','Обкладинка на наклейці','الغلاف على الملصق'],'Picture disc':['Обложка на всю пластинку','Обкладинка на всю платівку','أسطوانة مصوّرة'],'0 s plays tracks back to back with no gap.':['0 с — треки идут без пауз.','0 с — треки йдуть без пауз.','0 ث يشغّل المقاطع دون فاصل.'],
'Next tracks match the tempo and land on the beat':['Следующие треки подстраиваются под темп и попадают в долю','Наступні треки підлаштовуються під темп і влучають у долю','تطابق المقاطع التالية الإيقاع وتبدأ مع النبضة'],'Pitch slider changes speed only, the key stays the same':['Тон меняет только скорость, тональность остаётся','Тон змінює лише швидкість, тональність лишається','يغيّر المنزلق السرعة فقط ويبقى المقام كما هو'],
'Volume normalization':['Выравнивание громкости','Вирівнювання гучності','توحيد مستوى الصوت'],'Evens out loudness between tracks (like ReplayGain)':['Выравнивает громкость треков (как ReplayGain)','Вирівнює гучність треків (як ReplayGain)','يوازن ارتفاع الصوت بين المقاطع (مثل ReplayGain)'],'Resume where I left off':['Продолжать с того же места','Продовжувати з того ж місця','المتابعة من حيث توقفت'],'Opens with the last track at the same moment':['Открывается с последним треком на том же моменте','Відкривається з останнім треком на тому ж моменті','يفتح على آخر مقطع عند اللحظة نفسها'],
'Stop after this track':['Стоп после этого трека','Стоп після цього треку','توقف بعد هذا المقطع'],'Finish the current song, then stop':['Доиграть текущий трек и остановиться','Дограти поточний трек і зупинитися','أنهِ الأغنية الحالية ثم توقف'],'Sleep timer':['Таймер сна','Таймер сну','مؤقت النوم'],'15 min':['15 мин','15 хв','15 د'],'30 min':['30 мин','30 хв','30 د'],'1 hour':['1 час','1 год','ساعة'],'End of track':['Конец трека','Кінець треку','نهاية المقطع'],
'Balance':['Баланс','Баланс','التوازن'],'Output device':['Устройство вывода','Пристрій виводу','جهاز الإخراج'],'Choose':['Выбрать','Обрати','اختيار'],'Files stay on this device. You can also drag files or whole folders into the window.':['Файлы остаются на этом устройстве. Можно перетащить файлы или целые папки в окно.','Файли лишаються на цьому пристрої. Можна перетягнути файли або цілі теки у вікно.','تبقى الملفات على هذا الجهاز. يمكنك أيضًا سحب الملفات أو مجلدات كاملة إلى النافذة.'],'Files':['Файлы','Файли','ملفات'],'Folder':['Папка','Тека','مجلد'],
'Title, artist, album and cover come from the file’s tags (MP3 ID3, M4A, FLAC).':['Название, исполнитель, альбом и обложка берутся из тегов файла (MP3 ID3, M4A, FLAC).','Назва, виконавець, альбом і обкладинка беруться з тегів файлу (MP3 ID3, M4A, FLAC).','يؤخذ العنوان والفنان والألبوم والغلاف من وسوم الملف (MP3 ID3 وM4A وFLAC).'],
'No album tag? The folder name becomes the album.':['Нет тега альбома? Альбомом станет название папки.','Немає тегу альбому? Альбомом стане назва теки.','لا يوجد وسم ألبوم؟ يصبح اسم المجلد هو الألبوم.'],
'No embedded cover? cover.jpg, folder.jpg or any image in the folder is used. Otherwise the track gets a paper label with its name.':['Нет обложки в файле? Берётся cover.jpg, folder.jpg или любая картинка из папки. Иначе трек получит бумажную наклейку с названием.','Немає обкладинки у файлі? Береться cover.jpg, folder.jpg або будь-яке зображення з теки. Інакше трек отримає паперову наклейку з назвою.','لا يوجد غلاف مضمّن؟ تُستخدم cover.jpg أو folder.jpg أو أي صورة في المجلد. وإلا يحصل المقطع على ملصق ورقي باسمه.'],
'Synced lyrics: put a .lrc file with the same name next to the song.':['Текст песни: положите рядом .lrc-файл с тем же именем.','Текст пісні: покладіть поруч .lrc-файл з тією ж назвою.','الكلمات المتزامنة: ضع ملف ‎.lrc بالاسم نفسه بجانب الأغنية.'],'Tempo (BPM) and loudness are measured automatically.':['Темп (BPM) и громкость измеряются автоматически.','Темп (BPM) і гучність вимірюються автоматично.','يُقاس الإيقاع (BPM) وارتفاع الصوت تلقائيًا.'],
'Formats this browser can play':['Форматы, которые играет этот браузер','Формати, які відтворює цей браузер','الصيغ التي يشغّلها هذا المتصفح'],'Format':['Формат','Формат','الصيغة'],'Extension':['Расширение','Розширення','الامتداد'],'Plays here':['Играет здесь','Грає тут','يعمل هنا'],'Yes':['Да','Так','نعم'],'No':['Нет','Ні','لا'],'Remove imported music':['Удалить импортированную музыку','Видалити імпортовану музику','حذف الموسيقى المستوردة'],'Clears your files from this browser. Demo records stay.':['Удаляет ваши файлы из браузера. Демо останутся.','Видаляє ваші файли з браузера. Демо лишаться.','يحذف ملفاتك من هذا المتصفح. تبقى الأسطوانات التجريبية.'],'Clear':['Очистить','Очистити','مسح'],
'Style default':['Как в стиле','Як у стилі','افتراضي النمط'],'Slate':['Графит','Графіт','رمادي'],'Midnight':['Полночь','Північ','منتصف الليل'],'Ocean':['Океан','Океан','محيط'],'Forest':['Лес','Ліс','غابة'],'Plum':['Слива','Слива','برقوقي'],'Wine':['Вино','Вино','نبيذي'],'Sand':['Песок','Пісок','رملي'],'Match cover':['Как обложка','Як обкладинка','مثل الغلاف'],'Language':['Язык','Мова','اللغة'],
'Play / pause':['Играть / пауза','Грати / пауза','تشغيل / إيقاف'],'Seek 5 s':['Перемотка на 5 с','Перемотка на 5 с','انتقال 5 ث'],'Previous / next track':['Предыдущий / следующий трек','Попередній / наступний трек','المقطع السابق / التالي'],'Like the playing track':['Лайк играющему треку','Лайк треку, що грає','الإعجاب بالمقطع الحالي'],'Repeat: off / all / one':['Повтор: выкл. / все / один','Повтор: вимк. / усі / один','التكرار: إيقاف / الكل / واحد'],'Right-click a track':['Правый клик по треку','Правий клік по треку','نقر يميني على مقطع'],'Track menu':['Меню трека','Меню треку','قائمة المقطع'],'Drag the record':['Крутить пластинку','Крутити платівку','تدوير الأسطوانة'],'Scrub through the song':['Перемотка по песне','Перемотка пісні','التنقل داخل الأغنية'],'Drag the tonearm':['Тянуть тонарм','Тягнути тонарм','سحب ذراع الإبرة'],'Jump in the song, lift it to pause':['Переход по песне, поднять — пауза','Перехід по пісні, підняти — пауза','انتقل في الأغنية، وارفعه للإيقاف'],
'Size':['Размер','Розмір','الحجم'],'Bitrate':['Битрейт','Бітрейт','معدل البت'],'Lyrics':['Текст','Текст','الكلمات'],'None':['Нет','Немає','لا يوجد'],'Generated in the browser':['Создан в браузере','Створено в браузері','أُنشئ في المتصفح'],'File':['Файл','Файл','الملف'],'Space':['Пробел','Пробіл','مسافة'],'play':['играть','грати','تشغيل'],'next':['далее','далі','التالي'],'mini':['мини','міні','مصغر'],'Match tempo of next tracks':['Подгонять темп следующих','Підганяти темп наступних','مطابقة إيقاع المقاطع التالية'],
"from":["из", "з", "من"],
"Studio":["Студия", "Студія", "الاستوديو"],
"Turntable":["Проигрыватель", "Програвач", "المشغّل الدوّار"],
"Bento":["Бенто", "Бенто", "بينتو"],
"Focus":["Фокус", "Фокус", "تركيز"],
"DJ desk":["DJ-пульт", "DJ-пульт", "منصة DJ"],
"Queue and mixer":["Очередь и микшер", "Черга й мікшер", "الانتظار والمازج"],
"Waveform style":["Вид дорожки", "Вигляд доріжки", "نمط الموجة"],
"Bar style":["Полоска", "Смужка", "شريط"],
"Card style":["Карточка", "Картка", "بطاقة"],
"Next track":["Следующий трек", "Наступний трек", "المقطع التالي"],
"Previous track":["Предыдущий трек", "Попередній трек", "المقطع السابق"],
"Seek forward 5 s":["Вперёд на 5 с", "Вперед на 5 с", "تقديم 5 ث"],
"Seek back 5 s":["Назад на 5 с", "Назад на 5 с", "ترجيع 5 ث"],
"Volume up":["Громче", "Гучніше", "رفع الصوت"],
"Volume down":["Тише", "Тихіше", "خفض الصوت"],
"Pitch up":["Тон выше", "Тон вище", "رفع الطبقة"],
"Pitch down":["Тон ниже", "Тон нижче", "خفض الطبقة"],
"Reset pitch":["Сбросить тон", "Скинути тон", "إعادة ضبط الطبقة"],
"Reset all shortcuts":["Сбросить все клавиши", "Скинути всі клавіші", "إعادة ضبط كل الاختصارات"],
"Mouse":["Мышь", "Миша", "الفأرة"],
"Click a key to change it. Backspace clears it, Esc cancels.":["Нажмите на клавишу, чтобы изменить. Backspace — очистить, Esc — отмена.", "Натисніть на клавішу, щоб змінити. Backspace — очистити, Esc — скасувати.", "انقر على مفتاح لتغييره. Backspace للمسح وEsc للإلغاء."],
"Press a key…":["Нажмите клавишу…", "Натисніть клавішу…", "اضغط مفتاحًا…"],
"Moved from":["Снято с", "Знято з", "نُقل من"],
"Shortcuts reset":["Клавиши сброшены", "Клавіші скинуто", "أُعيد ضبط الاختصارات"],
"Presets add up with your own slider moves, so switching presets keeps your tweaks.":["Пресеты складываются с вашими правками ползунков, поэтому при смене пресета правки сохраняются.", "Пресети додаються до ваших правок повзунків, тож при зміні пресету правки зберігаються.", "تُضاف الإعدادات المسبقة إلى تعديلاتك، لذا يحتفظ التبديل بتعديلاتك."],
"Save as preset":["Сохранить как пресет", "Зберегти як пресет", "حفظ كإعداد مسبق"],
"Delete preset":["Удалить пресет", "Видалити пресет", "حذف الإعداد"],
"Reset my tweaks":["Сбросить мои правки", "Скинути мої правки", "إعادة ضبط تعديلاتي"],
"Sound for this track":["Звук для этого трека", "Звук для цього треку", "صوت هذا المقطع"],
"Remembers equalizer, pitch, reverb and balance for the playing track":["Запоминает эквалайзер, тон, реверб и баланс для играющего трека", "Запам’ятовує еквалайзер, тон, реверб і баланс для треку, що грає", "يحفظ المعادل والطبقة والصدى والتوازن للمقطع الحالي"],
"Not saved":["Не сохранено", "Не збережено", "غير محفوظ"],
"Saved for this track":["Сохранено для этого трека", "Збережено для цього треку", "محفوظ لهذا المقطع"],
"Save for this track":["Сохранить для трека", "Зберегти для треку", "حفظ لهذا المقطع"],
"Forget":["Забыть", "Забути", "نسيان"],
"your tweaks":["ваши правки", "ваші правки", "تعديلاتك"],
"Preset name":["Название пресета", "Назва пресету", "اسم الإعداد"],
"Preset saved":["Пресет сохранён", "Пресет збережено", "حُفظ الإعداد"],
"Sound saved for":["Звук сохранён для", "Звук збережено для", "حُفظ الصوت لـ"],
"Back to your usual sound":["Вернулся обычный звук", "Повернено звичайний звук", "عاد صوتك المعتاد"],
"Save":["Сохранить", "Зберегти", "حفظ"],
"Smart transitions":["Умные переходы", "Розумні переходи", "انتقالات ذكية"],
"Picks the transition for each pair of tracks: long blend, quick cut or echo out":["Подбирает переход для каждой пары треков: длинное сведение, быстрая склейка или эхо", "Підбирає перехід для кожної пари треків: довге зведення, швидка склейка або відлуння", "يختار الانتقال لكل زوج: دمج طويل أو قطع سريع أو صدى"],
"Smart order":["Умный порядок", "Розумний порядок", "ترتيب ذكي"],
"Shuffle picks the next track that fits best by tempo, key and energy":["Перемешивание выбирает следующий трек по темпу, тональности и энергии", "Перемішування обирає наступний трек за темпом, тональністю й енергією", "يختار الخلط المقطع التالي الأنسب حسب الإيقاع والمقام والطاقة"],
"Key":["Тональность", "Тональність", "المقام"],
"Energy":["Энергия", "Енергія", "الطاقة"],
"Mood":["Настроение", "Настрій", "المزاج"],
"Next transition":["Следующий переход", "Наступний перехід", "الانتقال التالي"],
"Long blend":["Длинное сведение", "Довге зведення", "دمج طويل"],
"Blend":["Сведение", "Зведення", "دمج"],
"Quick cut":["Быстрая склейка", "Швидка склейка", "قطع سريع"],
"Echo out":["Уход в эхо", "Вихід у відлуння", "خروج بالصدى"],
"Gapless":["Без паузы", "Без паузи", "بلا فاصل"],
"calm":["спокойный", "спокійний", "هادئ"],
"chill":["расслабленный", "розслаблений", "مسترخٍ"],
"groovy":["грувовый", "грувовий", "حيوي"],
"energetic":["энергичный", "енергійний", "نشيط"],
"intense":["мощный", "потужний", "قوي"],
"keys match":["тональности совпадают", "тональності збігаються", "المقامات متوافقة"],
"tempo match":["темп совпадает", "темп збігається", "الإيقاع متطابق"],
"tempo jump":["скачок темпа", "стрибок темпу", "قفزة إيقاع"],
"energy drop":["спад энергии", "спад енергії", "انخفاض الطاقة"],
"Analysing…":["Анализ…", "Аналіз…", "جارٍ التحليل…"],"Pitch range":["Диапазон тона","Діапазон тону","نطاق الطبقة"],"How far the pitch slider goes":["Насколько далеко ходит ползунок тона","Наскільки далеко ходить повзунок тону","مدى حركة منزلق الطبقة"],"Range":["Диапазон","Діапазон","النطاق"],"Distortion":["Дисторшн","Дисторшн","تشويه"],"Next":["Следующий", "Наступний", "التالي"],"Mix into this track now":["Свести в этот трек сейчас", "Звести в цей трек зараз", "الدمج مع هذا المقطع الآن"],"Loop":["Луп", "Луп", "حلقة"],"beats":["долей", "долі", "نبضات"],"Cue":["Кью", "К’ю", "نقطة"],"Loop off":["Луп выкл.", "Луп вимк.", "إيقاف الحلقة"],"Cues cleared":["Кью очищены", "К’ю очищено", "مُسحت النقاط"],"Filter":["Фильтр", "Фільтр", "المرشّح"],"Loop 4 beats":["Луп 4 доли", "Луп 4 долі", "حلقة 4 نبضات"],"Vinyl brake":["Тормоз пластинки", "Гальмо платівки", "فرملة الأسطوانة"],"Clear hot cues":["Очистить кью", "Очистити к’ю", "مسح النقاط"],"Filter: cut highs":["Фильтр: срезать верха", "Фільтр: зрізати верхи", "المرشّح: قص الحاد"],"Filter: cut lows":["Фильтр: срезать низы", "Фільтр: зрізати низи", "المرشّح: قص الجهير"],"Filter off":["Фильтр выкл.", "Фільтр вимк.", "إيقاف المرشّح"],"More reverb":["Больше реверба", "Більше реверу", "صدى أكثر"],"Less reverb":["Меньше реверба", "Менше реверу", "صدى أقل"],"More distortion":["Больше дисторшна", "Більше дисторшну", "تشويه أكثر"],"Distortion off":["Дисторшн выкл.", "Дисторшн вимк.", "إيقاف التشويه"],"Seek forward 30 s":["Вперёд на 30 с", "Вперед на 30 с", "تقديم 30 ث"],"Dots":["Точки", "Точки", "نقاط"],"Ribbon":["Лента", "Стрічка", "شريط"],"Neon":["Неон", "Неон", "نيون"],"Air horn":["Сирена-горн","Горн","بوق"],"Scratch":["Скретч","Скретч","خدش"],"Clap":["Хлопок","Оплеск","تصفيق"],"Kick":["Бочка","Бочка","طبل"],"Riser":["Подъём","Підйом","تصاعد"],"Laser":["Лазер","Лазер","ليزر"],"Siren":["Сирена","Сирена","صافرة"],"Rewind":["Перемотка","Перемотка","ترجيع"],"Sampler":["Семплер","Семплер","العيّنات"],"Drag to resize":["Потяните, чтобы изменить размер", "Потягніть, щоб змінити розмір", "اسحب لتغيير الحجم"]
};
const LANGS = [['en', 'English'], ['uk', 'Українська'], ['ru', 'Русский'], ['ar', 'العربية']];
const LI = { ru: 0, uk: 1, ar: 2 };
const plural = (n, f) => { n = Math.abs(n) % 100; const n1 = n % 10; return n > 10 && n < 20 ? f[2] : n1 > 1 && n1 < 5 ? f[1] : n1 === 1 ? f[0] : f[2]; };
const PL = { track: { ru: ['трек', 'трека', 'треков'], uk: ['трек', 'треки', 'треків'], ar: 'مقطع' }, album: { ru: ['альбом', 'альбома', 'альбомов'], uk: ['альбом', 'альбоми', 'альбомів'], ar: 'ألبوم' }, song: { ru: ['трек', 'трека', 'треков'], uk: ['трек', 'треки', 'треків'], ar: 'أغنية' } };
const num = (n, w, lg) => lg === 'ar' ? n + ' ' + PL[w].ar : n + ' ' + plural(n, PL[w][lg]);
const PATS = [
  [/^(\d+) (track|album|song)s?$/, (m, lg) => num(+m[1], m[2], lg)],
  [/^Sync (\d+)$/, (m, lg) => ({ ru: 'Синхр. ', uk: 'Синхр. ', ar: 'مزامنة ' })[lg] + m[1]],
  [/^Mixing into (.+)$/, (m, lg) => ({ ru: 'Сведение в ', uk: 'Зведення в ', ar: 'دمج مع ' })[lg] + m[1]],
  [/^Added (\d+) tracks( with album art)?$/, (m, lg) => ({ ru: 'Добавлено: ', uk: 'Додано: ', ar: 'أضيف: ' })[lg] + num(+m[1], 'track', lg) + (m[2] ? ({ ru: ' с обложками', uk: ' з обкладинками', ar: ' مع الأغلفة' })[lg] : '')],
  [/^(\d+) min left$/, (m, lg) => ({ ru: 'Осталось ' + m[1] + ' мин', uk: 'Залишилось ' + m[1] + ' хв', ar: 'متبقٍ ' + m[1] + ' د' })[lg]],
  [/^Sleep timer: (\d+) min$/, (m, lg) => ({ ru: 'Таймер сна: ' + m[1] + ' мин', uk: 'Таймер сну: ' + m[1] + ' хв', ar: 'مؤقت النوم: ' + m[1] + ' د' })[lg]],
  [/^Nothing matches “(.*)”\.$/, (m, lg) => ({ ru: 'Ничего не найдено по «' + m[1] + '».', uk: 'Нічого не знайдено за «' + m[1] + '».', ar: 'لا نتائج لـ «' + m[1] + '».' })[lg]],
  [/^My playlist #(\d+)$/, (m, lg) => ({ ru: 'Мой плейлист №', uk: 'Мій плейлист №', ar: 'قائمتي رقم ' })[lg] + m[1]],
  [/^(Added to|Already in|Removed from|Deleted|Removed|Output:|Could not play) (.+)$/, (m, lg) => ({ 'Added to': { ru: 'Добавлено в', uk: 'Додано до', ar: 'أضيف إلى' }, 'Already in': { ru: 'Уже в', uk: 'Вже в', ar: 'موجود في' }, 'Removed from': { ru: 'Убрано из', uk: 'Прибрано з', ar: 'أزيل من' }, Deleted: { ru: 'Удалён', uk: 'Видалено', ar: 'حُذف' }, Removed: { ru: 'Удалён', uk: 'Видалено', ar: 'حُذف' }, 'Output:': { ru: 'Выход:', uk: 'Вихід:', ar: 'الإخراج:' }, 'Could not play': { ru: 'Не удалось сыграть', uk: 'Не вдалося відтворити', ar: 'تعذّر تشغيل' } })[m[1]][lg] + ' ' + tr(m[2])],
  [/^More options for (.+)$/, (m, lg) => ({ ru: 'Ещё для ', uk: 'Ще для ', ar: 'خيارات إضافية لـ ' })[lg] + m[1]],
  [/^Deck (A|B) · (.+)$/, (m, lg) => tr('Deck ' + m[1]) + ' · ' + tr(m[2])],
  [/^(\d+) tracks were already in your library$/, (m, lg) => ({ ru: 'Уже в библиотеке: ', uk: 'Вже в бібліотеці: ', ar: 'موجود في المكتبة: ' })[lg] + num(+m[1], 'track', lg)],
  [/^Removed (\d+) imported tracks$/, (m, lg) => ({ ru: 'Удалено: ', uk: 'Видалено: ', ar: 'حُذف: ' })[lg] + num(+m[1], 'track', lg)],
  [/^Skipped (\d+) files?: (.+) can’t play in this browser$/, (m, lg) => ({ ru: 'Пропущено ' + m[1] + ': ' + m[2] + ' не играет в этом браузере', uk: 'Пропущено ' + m[1] + ': ' + m[2] + ' не відтворюється в цьому браузері', ar: 'تم تخطي ' + m[1] + ': ' + m[2] + ' غير مدعوم في هذا المتصفح' })[lg]],
  [/^(\w+) theme$/, (m, lg) => tr(m[1])],
  [/^(.+) · (\d+) (tracks?)$/, (m, lg) => m[1] + ' · ' + tr(m[2] + ' ' + m[3])],
  [/^Hot cue (\d)$/, (m, lg) => tr('Cue') + ' ' + m[1]],
  [/^Cue (\d) · (.+)$/, (m, lg) => tr('Cue') + ' ' + m[1] + ' · ' + m[2]],
  [/^Output (\d+)$/, (m, lg) => tr('Output') + ' ' + m[1]],
  [/^(\d+) synced lines \(\.lrc\)$/, (m, lg) => m[1] + ' ' + ({ ru: 'строк (.lrc)', uk: 'рядків (.lrc)', ar: 'سطرًا (.lrc)' })[lg]]
];
function tr(s) {
  const lg = E.s.lang; if (!lg || lg === 'en' || s == null) return s;
  const k = String(s), hit = L[k]; if (hit) return hit[LI[lg]] || k;
  for (const [re, f] of PATS) { const m = re.exec(k); if (m) { try { return f(m, lg); } catch (e) { return k; } } }
  return k;
}
E.tr = tr;
const origT = new WeakMap(), trLast = new WeakMap(), origA = new WeakMap();
const ATTRS = ['aria-label', 'title', 'placeholder'];
function trText(n) {
  const cur = n.nodeValue; let en = origT.get(n);
  if (en == null || (cur !== en && cur !== trLast.get(n))) en = cur;
  origT.set(n, en);
  const t = en.trim(); if (!t || !/[A-Za-z]/.test(t)) return;
  const out = tr(t), nv = out === t ? en : en.replace(t, out);
  trLast.set(n, nv); if (nv !== cur) n.nodeValue = nv;
}
function trEl(el) {
  let m = origA.get(el); if (!m) { m = {}; origA.set(el, m); }
  ATTRS.forEach(a => { if (!el.hasAttribute(a)) return; const cur = el.getAttribute(a); let en = m[a]; if (en == null || (cur !== en && cur !== m[a + '_t'])) en = cur; m[a] = en; const out = tr(en); m[a + '_t'] = out; if (out !== cur) el.setAttribute(a, out); });
}
function translateTree(root) {
  if (!root) return;
  if (root.nodeType === 3) return trText(root);
  if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
  if (root.nodeType === 1) { if (root.closest && root.closest('[data-notr],script,style')) return; trEl(root); }
  const w = (root.ownerDocument || root).createTreeWalker(root, 5, { acceptNode: n => n.nodeType === 1 ? (n.matches('script,style,[data-notr]') ? 2 : 1) : (n.parentElement && n.parentElement.closest('[data-notr]') ? 2 : 1) });
  let n; while ((n = w.nextNode())) n.nodeType === 3 ? trText(n) : trEl(n);
}
function watchLang(doc) {
  const mo = new MutationObserver(list => { if (!E.s.lang || E.s.lang === 'en') { list.forEach(r => r.addedNodes.forEach(n => { if (n.nodeType === 3) { origT.delete(n); } })); return; } list.forEach(r => r.addedNodes.forEach(n => translateTree(n))); });
  mo.observe(doc.body, { childList: true, subtree: true });
}
function applyLang(doc) {
  doc = doc || document; const lg = E.s.lang || 'en', de = doc.documentElement;
  de.lang = lg; de.dir = lg === 'ar' ? 'rtl' : 'ltr';
  de.style.setProperty('--inq', JSON.stringify(lg === 'en' ? 'In queue · ' : ({ ru: 'В очереди · ', uk: 'У черзі · ', ar: 'في الانتظار · ' })[lg]));
  translateTree(doc.body);
}
E.on('lang', () => { applyLang(document); if (E.pip) applyLang(E.pip.document); E.emit('lib'); E.emit('list'); E.emit('state'); });

/* ---------- shortcuts: every action can be re-bound ---------- */
const KEYACTS = [
  ['play', 'Play / pause', 'Space', () => E.toggle()],
  ['next', 'Next track', 'Shift+ArrowRight', () => E.next()],
  ['prev', 'Previous track', 'Shift+ArrowLeft', () => E.prev()],
  ['fwd', 'Seek forward 5 s', 'ArrowRight', () => E.seekBy(5)],
  ['back', 'Seek back 5 s', 'ArrowLeft', () => E.seekBy(-5)],
  ['volUp', 'Volume up', 'ArrowUp', () => { E.set('volume', clamp(Math.round((E.s.volume + 0.05) * 100) / 100, 0, 1)); toast(tr('Volume') + ' ' + Math.round(E.s.volume * 100) + '%'); }],
  ['volDown', 'Volume down', 'ArrowDown', () => { E.set('volume', clamp(Math.round((E.s.volume - 0.05) * 100) / 100, 0, 1)); toast(tr('Volume') + ' ' + Math.round(E.s.volume * 100) + '%'); }],
  ['mute', 'Mute', 'M', () => E.set('muted', !E.s.muted)],
  ['like', 'Like the playing track', 'L', () => { if (E.cur) E.like(E.cur); }],
  ['shuffle', 'Shuffle', 'S', () => E.set('shuffle', !E.s.shuffle)],
  ['repeat', 'Repeat: off / all / one', 'R', () => { E.cycleRepeat(); toast(TEXT.repeat()); }],
  ['pitchUp', 'Pitch up', ']', () => { E.set('pitch', clamp(Math.round((E.s.pitch + (pitchMax() > 50 ? 5 : 0.5)) * 10) / 10, pitchMin(), pitchMax())); toast(tr('Pitch') + ' ' + TEXT.pitch()); }],
  ['pitchDown', 'Pitch down', '[', () => { E.set('pitch', clamp(Math.round((E.s.pitch - (pitchMax() > 50 ? 5 : 0.5)) * 10) / 10, pitchMin(), pitchMax())); toast(tr('Pitch') + ' ' + TEXT.pitch()); }],
  ['pitchReset', 'Reset pitch', '\\', () => E.set('pitch', 0)],
  ['sync', 'Beat sync', 'Y', () => E.set('sync', !E.s.sync)],
  ['mini', 'Mini player', 'P', () => E.openPiP()],
  ['loop', 'Loop 4 beats', 'O', () => E.loopToggle(4)],
  ['brake', 'Vinyl brake', 'B', () => E.brake()],
  ['cue1', 'Hot cue 1', '1', () => E.hotCue(0)], ['cue2', 'Hot cue 2', '2', () => E.hotCue(1)], ['cue3', 'Hot cue 3', '3', () => E.hotCue(2)], ['cue4', 'Hot cue 4', '4', () => E.hotCue(3)],
  ['cueClear', 'Clear hot cues', 'C', () => E.clearCues()],
  ...PADS.map(([id, l], i) => ['pad_' + id, l, ['Z', 'X', 'G', 'H', 'J', 'K', 'U', 'I'][i], () => E.pad(id)]),
  ['filterDown', 'Filter: cut highs', 'Q', () => { E.set('filter', clamp(Math.round(((E.s.filter || 0) - 0.1) * 10) / 10, -1, 1)); toast(tr('Filter') + ' ' + TEXT.filter()); }],
  ['filterUp', 'Filter: cut lows', 'W', () => { E.set('filter', clamp(Math.round(((E.s.filter || 0) + 0.1) * 10) / 10, -1, 1)); toast(tr('Filter') + ' ' + TEXT.filter()); }],
  ['filterOff', 'Filter off', 'E', () => E.set('filter', 0)],
  ['reverbUp', 'More reverb', '=', () => { E.set('reverb', clamp(Math.round((E.s.reverb + 0.05) * 100) / 100, 0, 1)); toast(tr('Reverb') + ' ' + TEXT.reverb()); }],
  ['reverbDown', 'Less reverb', '-', () => { E.set('reverb', clamp(Math.round((E.s.reverb - 0.05) * 100) / 100, 0, 1)); toast(tr('Reverb') + ' ' + TEXT.reverb()); }],
  ['distUp', 'More distortion', 'D', () => { E.set('dist', clamp(Math.round(((E.s.dist || 0) + 0.1) * 10) / 10, 0, 1)); toast(tr('Distortion') + ' ' + TEXT.dist()); }],
  ['distOff', 'Distortion off', 'Shift+D', () => E.set('dist', 0)],
  ['seekFwd30', 'Seek forward 30 s', 'Shift+F', () => E.seekBy(30)],
  ['settings', 'Settings', ',', () => E.openSettings()]
];
const keyOf = a => (E.s.keys || {})[a[0]] != null ? E.s.keys[a[0]] : a[2];
function comboOf(e) {
  let k = e.key; if (k === ' ') k = 'Space'; if (k.length === 1) k = k.toUpperCase();
  if (['Shift', 'Control', 'Alt', 'Meta'].includes(k)) return null;
  return (e.ctrlKey ? 'Ctrl+' : '') + (e.altKey ? 'Alt+' : '') + (e.metaKey ? 'Cmd+' : '') + (e.shiftKey && (k.length > 1 || !/[A-Z0-9]/.test(k) || true) ? 'Shift+' : '') + k;
}
const keyLabel = c => !c ? '—' : c.replace('ArrowRight', '→').replace('ArrowLeft', '←').replace('ArrowUp', '↑').replace('ArrowDown', '↓').replace('Space', tr('Space'));
let capture = null;
function keyHandler(e) {
  if (capture || e.isComposing || e.defaultPrevented) return;
  const t = e.target, tag = t && t.tagName;
  if (tag === 'INPUT' && t.type !== 'range' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
  if (tag === 'INPUT' && t.type === 'range' && /Arrow/.test(e.key)) return;
  const c = comboOf(e); if (!c) return;
  if (c === 'Space' && tag === 'BUTTON') return;
  const a = KEYACTS.find(x => keyOf(x) === c); if (!a) return;
  e.preventDefault();
  if (e.repeat && !['volUp','volDown','fwd','back','pitchUp','pitchDown'].includes(a[0])) return;
  a[3]();
}
document.addEventListener('keydown', keyHandler);
function shortcutsPane(o) {
  const box = o.querySelector('[data-keys]');
  const draw = () => { box.innerHTML = KEYACTS.map(a => `<div class="pl-key"><span>${esc(tr(a[1]))}</span><button class="pl-kb" data-key="${a[0]}">${esc(keyLabel(keyOf(a)))}</button>${keyOf(a) !== a[2] ? `<button class="pl-ib" data-kreset="${a[0]}" title="${esc(tr('Reset'))}">${icon('RotateCcw', 14)}</button>` : '<span></span>'}</div>`).join(''); };
  box.addEventListener('click', e => {
    const r = e.target.closest('[data-kreset]'); if (r) { const k = Object.assign({}, E.s.keys); delete k[r.dataset.kreset]; E.set('keys', k); return draw(); }
    const b = e.target.closest('[data-key]'); if (!b) return;
    b.textContent = tr('Press a key…'); b.classList.add('rec');
    capture = ev => {
      ev.preventDefault(); ev.stopPropagation();
      if (ev.key === 'Escape') { capture = null; document.removeEventListener('keydown', h, true); return draw(); }
      const c = ev.key === 'Backspace' || ev.key === 'Delete' ? '' : comboOf(ev); if (c == null) return;
      const k = Object.assign({}, E.s.keys);
      KEYACTS.forEach(a => { if (c && a[0] !== b.dataset.key && keyOf(a) === c) { k[a[0]] = ''; toast(tr('Moved from') + ': ' + tr(a[1])); } });
      k[b.dataset.key] = c; E.set('keys', k); capture = null; document.removeEventListener('keydown', h, true); draw();
    };
    const h = ev => capture && capture(ev); document.addEventListener('keydown', h, true);
  });
  o.querySelector('[data-kall]').onclick = () => { E.set('keys', {}); draw(); toast(tr('Shortcuts reset')); };
  draw();
}

/* ---------- equalizer: preset + your own tweaks on top, saved presets, sound per track ---------- */
const eqPresets = () => Object.assign({}, EQP, E.s.myPresets || {});
const eqBase = () => (eqPresets()[E.s.eqPreset] || EQP.Flat);
const eqFinal = () => eqBase().map((v, i) => clamp(v + ((E.s.eqUser || [])[i] || 0), -12, 12));
function fxSnap() { return { eqPreset: E.s.eqPreset, eqUser: (E.s.eqUser || []).slice(), pitch: E.s.pitch, reverb: E.s.reverb, balance: E.s.balance, dist: E.s.dist || 0 }; }
function fxApply(f) { if (!f) return; E.s.eqPreset = f.eqPreset; E.s.eqUser = (f.eqUser || []).slice(); save(); applyEq(); E.set('pitch', f.pitch); E.set('reverb', f.reverb); E.set('balance', f.balance || 0); E.set('dist', f.dist || 0); }
E.saveTrackFx = () => { if (!E.cur) return; LIB.trackFx = LIB.trackFx || {}; if (!E.fxOn) E.fxBase = E.trackStartFx || fxSnap(); LIB.trackFx[E.cur.key] = fxSnap(); E.fxOn = E.cur.key; saveLib(); toast(tr('Sound saved for') + ' ' + E.cur.title); E.emit('state'); };
E.forgetTrackFx = () => { if (!E.cur || !LIB.trackFx) return; delete LIB.trackFx[E.cur.key]; saveLib(); if (E.fxBase) fxApply(E.fxBase); E.fxOn = null; E.fxBase = null; toast(tr('Back to your usual sound')); E.emit('state'); };
function trackFx(t) {
  if (!E.fxOn) E.trackStartFx = fxSnap();
  const f = t && LIB.trackFx && LIB.trackFx[t.key];
  if (f) { if (!E.fxOn) E.fxBase = fxSnap(); E.fxOn = t.key; fxApply(f); }
  else if (E.fxOn) { E.fxOn = null; if (E.fxBase) fxApply(E.fxBase); E.fxBase = null; }
}
E.on('track', trackFx);
E.savePreset = name => { name = (name || '').trim().slice(0, 24); if (!name) return; E.s.myPresets = Object.assign({}, E.s.myPresets, { [name]: eqFinal() }); E.s.eqPreset = name; E.s.eqUser = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; save(); applyEq(); toast(tr('Preset saved') + ': ' + name); E.emit('state'); };
E.deletePreset = name => { const p = Object.assign({}, E.s.myPresets); delete p[name]; E.s.myPresets = p; if (E.s.eqPreset === name) E.s.eqPreset = 'Flat'; save(); applyEq(); E.emit('state'); };

/* ---------- UI helpers ---------- */
const binds = new Set(), spinners = new Set(), waves = new Set(), meters = new Set(), arms = new Set(), beats = new Set();
let fileInput, dirInput;
function pickers() {
  if (fileInput) return;
  fileInput = Object.assign(document.createElement('input'), { type: 'file', multiple: true, accept: 'audio/*,.mp3,.m4a,.flac,.wav,.ogg,.opus,.aac' });
  dirInput = Object.assign(document.createElement('input'), { type: 'file', multiple: true }); dirInput.webkitdirectory = true;
  [fileInput, dirInput].forEach(i => { i.hidden = true; i.addEventListener('change', () => { E.addFiles(i.files); i.value = ''; }); document.body.append(i); });
}
const ACTS = {
  play: () => E.toggle(), prev: () => E.prev(), next: () => E.next(),
  shuffle: () => E.set('shuffle', !E.s.shuffle), repeat: () => E.cycleRepeat(), sync: () => E.set('sync', !E.s.sync),
  mute: () => E.set('muted', !E.s.muted), add: () => { pickers(); fileInput.click(); }, folder: () => { pickers(); dirInput.click(); },
  pip: () => E.openPiP(), miniLock: () => E.setMiniLock(!E.s.miniLock), collapse: () => E.collapse(true), expand: () => { if (E.pip) E.pip.close(); E.collapse(false); },
  skin: () => { const b = document.querySelector('[data-act=skin]'), r = b ? b.getBoundingClientRect() : { left: 20, bottom: 60 }; openMenu(r.left - 150, r.bottom + 6, [{ label: 'App style', head: true }, ...E.skinList.map(([id, name]) => ({ label: name, icon: 'LayoutTemplate', check: id === E.skinCur, act: () => E.onSkin(id) })), '-', { label: 'Appearance', head: true }, ...[['system', 'System'], ['light', 'Light'], ['dark', 'Dark']].map(([k, l]) => ({ label: l, icon: k === 'dark' ? 'Moon' : k === 'light' ? 'Sun' : 'Monitor', check: E.s.mode === k, act: () => E.set('mode', k) }))]); },
  settings: () => E.openSettings(), output: () => { const b = document.activeElement && document.activeElement.getBoundingClientRect ? document.activeElement.getBoundingClientRect() : { left: 40, bottom: 80 }; outputMenu(b.left, b.bottom + 6); },
  like: () => E.like(E.cur), pitch0: () => E.set('pitch', 0), loop: () => E.loopToggle(4), brake: () => E.brake(), filter0: () => E.set('filter', 0), cue1: () => E.hotCue(0), cue2: () => E.hotCue(1), cue3: () => E.hotCue(2), cue4: () => E.hotCue(3), cueclear: () => E.clearCues(),
  pitchRange: () => { const r = PRANGES[(PRANGES.indexOf(E.s.pitchRange || 16) + 1) % PRANGES.length]; E.set('pitchRange', r); toast(tr('Pitch range') + ' ' + (r === 300 ? '−90…+300%' : '±' + r + '%')); }, back10: () => E.seekBy(-10), fwd10: () => E.seekBy(10)
};
function setIcon(el, name) { if (el._ic === name) return; el._ic = name; const s = el.querySelector(':scope > svg.ic'); const h = icon(name, +el.dataset.size || 20); if (s) s.outerHTML = h; else el.insertAdjacentHTML('afterbegin', h); }
function bindUI(root) {
  root = root || document;
  $$('[data-icon]', root).forEach(el => setIcon(el, el.dataset.icon));
  $$('[data-act]', root).forEach(el => { if (el._b) return; el._b = 1; el.addEventListener('click', e => { e.stopPropagation(); (ACTS[el.dataset.act] || (() => {}))(); }); });
  $$('[data-set]', root).forEach(el => {
    if (el._b) return; el._b = 1; const k = el.dataset.set;
    el.value = getS(k);
    el.addEventListener('input', () => E.set(k, parseFloat(el.value)));
    if (k === 'pitch') el.addEventListener('dblclick', () => E.set('pitch', 0));
  });
  $$('[data-wave-style]', root).forEach(el => { if (el._b) return; el._b = 1; el.addEventListener('click', () => E.set('wave', el.dataset.waveStyle)); });
  $$('[data-mode-set]', root).forEach(el => { if (el._b) return; el._b = 1; el.addEventListener('click', () => E.set('mode', el.dataset.modeSet)); });
  $$('[data-opt]', root).forEach(el => { if (el._b) return; el._b = 1; el.addEventListener('click', () => { const v = el.dataset.val; E.set(el.dataset.opt, v === 'true' ? true : v === 'false' ? false : isNaN(+v) || v === '' ? v : +v); }); });
  $$('[data-toggle]', root).forEach(el => { if (el._b) return; el._b = 1; el.addEventListener('click', () => { const k = el.dataset.toggle; if (k === 'stopAfter') { E.stopAfter = !E.stopAfter; toast(E.stopAfter ? 'Will stop after this track' : 'Keeps playing'); E.emit('state'); } else if (k === 'accentGrad') E.set('accentStyle', E.s.accentStyle === 'gradient' ? 'solid' : 'gradient'); else E.set(k, !E.s[k]); }); });
  $$('[data-mini]', root).forEach(el => { if (el._b) return; el._b = 1; el.addEventListener('click', e => { e.stopPropagation(); E.setMini(el.dataset.mini); }); });
  $$('[data-surface]', root).forEach(el => { if (el._b) return; el._b = 1; el.addEventListener('click', () => E.set('surface', el.dataset.surface)); });
  $$('[data-sleep]', root).forEach(el => { if (el._b) return; el._b = 1; el.addEventListener('click', () => E.setSleep(el.dataset.sleep === 'end' ? 'end' : +el.dataset.sleep)); });
  $$('[data-progress]', root).forEach(el => {
    if (el._b) return; el._b = 1;
    el.addEventListener('pointerdown', () => el._drag = true);
    el.addEventListener('input', () => { el._drag = true; });
    el.addEventListener('change', () => { E.seek(el.value / 1000); el._drag = false; });
    el.addEventListener('pointerup', () => setTimeout(() => el._drag = false, 50));
  });
  binds.add(root); refresh(root);
  return root;
}
const getS = k => /^eq\d$/.test(k) ? eqFinal()[+k.slice(2)] : E.s[k];
function deckOf(el) { const d = el.closest('[data-deck]'); return d ? E.decks[+d.dataset.deck] : active(); }
const TEXT = {
  title: d => d.track ? d.track.title : 'Nothing playing',
  artist: d => d.track ? d.track.artist : 'Add music or pick a demo record',
  album: d => d.track ? (d.track.album || '') : '',
  bpm: d => { const b = E.bpmOf(d); return b ? b.toFixed(1) : '—'; },
  origBpm: d => d.track && d.track.bpm ? d.track.bpm.toFixed(1) : '—',
  pitch: () => (E.s.pitch > 0 ? '+' : E.s.pitch < 0 ? '−' : '±') + Math.abs(E.s.pitch).toFixed(Math.abs(E.s.pitch) >= 50 ? 0 : 1) + '%',
  prange: () => tr('Range') + ' ' + ((E.s.pitchRange || 16) === 300 ? '+300%' : '±' + (E.s.pitchRange || 16) + '%'),
  key: d => d.track && d.track.musicalKey ? d.track.musicalKey.cam + ' · ' + d.track.musicalKey.name : '—',
  cam: d => d.track && d.track.musicalKey ? d.track.musicalKey.cam : '—',
  energy: d => d.track && d.track.energy ? tr('Energy') + ' ' + d.track.energy + '/10' : '',
  mood: d => d.track && d.track.mood ? tr(d.track.mood) : '',
  plan: () => { const p = E.planNext(); return p ? tr(p.type) + (p.why ? ' · ' + p.why.split(' · ').map(tr).join(' · ') : '') + (p.sec ? ' · ' + Math.round(p.sec) + ' s' : '') : '—'; },
  reverb: () => Math.round(E.s.reverb * 100) + '%',
  filter: () => { const v = E.s.filter || 0; if (Math.abs(v) < 0.02) return tr('Off'); const f = v < 0 ? 20000 * Math.pow(0.012, -v) : 20 * Math.pow(400, v); return (v < 0 ? 'LP ' : 'HP ') + (f >= 1000 ? (f / 1000).toFixed(1) + 'k' : Math.round(f)) + ' Hz'; },
  dist: () => E.s.dist ? Math.round(E.s.dist * 100) + '%' : tr('Off'),
  xfade: () => E.s.xfade ? E.s.xfade + ' s' : 'Off',
  volume: () => Math.round(E.s.volume * 100) + '%',
  eqPreset: () => tr(E.s.eqPreset || 'Flat') + ((E.s.eqUser || []).some(v => v) ? ' + ' + tr('your tweaks') : ''),
  trackFx: () => E.cur && LIB.trackFx && LIB.trackFx[E.cur.key] ? tr('Saved for this track') : tr('Not saved'),
  balance: () => Math.abs(E.s.balance) < 0.02 ? 'Center' : (E.s.balance < 0 ? 'L ' : 'R ') + Math.round(Math.abs(E.s.balance) * 100),
  output: () => E.sinkLabel || 'System default',
  sleep: () => !E.sleep ? 'Off' : E.sleep.end ? 'After this track' : Math.max(1, Math.ceil((E.sleep.at - Date.now()) / 60000)) + ' min left',
  album: d => d.track ? (d.track.album || '') : '',
  ctxName: () => E.uq.length ? 'Queue' : (E.ctxName || 'All tracks'),
  liked: () => LIB.liked.length + (LIB.liked.length === 1 ? ' song' : ' songs'),
  count: () => E.tracks.length + (E.tracks.length === 1 ? ' track' : ' tracks'),
  total: () => fmt(E.tracks.reduce((a, t) => a + (t.duration || 0), 0)),
  next: () => { const n = nextIndex(true); return n != null && E.tracks[n] ? E.tracks[n].title : '—'; },
  nextArtist: () => { const n = nextIndex(true); return n != null && E.tracks[n] ? E.tracks[n].artist : ''; },
  repeat: () => ({ off: 'Repeat off', all: 'Repeat all', one: 'Repeat one' })[E.s.repeat],
  sync: () => E.s.sync ? (E.masterBpm ? 'Sync ' + E.masterBpm.toFixed(0) : 'Sync on') : 'Sync off',
  theme: () => (THEMES.find(x => x[0] === E.s.theme) || THEMES[1])[1],
  mixing: () => E.cur ? 'Mixing into ' + E.cur.title : '',
  mode: () => ({ system: 'System', light: 'Light', dark: 'Dark' })[E.s.mode] || 'System',
  deckState: d => { const live = d === active() && E.playing; return !d.track ? 'Waiting' : live ? (E.fadeUntil ? 'Fading in' : 'Live') : E.fadeUntil && !d.el.paused ? 'Fading out' : d === active() ? 'Paused' : 'Played'; }
};
const LIVE = {
  lyric: d => { const t = d.track; if (!t || !t.lyrics) return ''; const ct = d.el.currentTime + 0.2; let line = ''; for (const [tm, tx] of t.lyrics) { if (tm <= ct) line = tx; else break; } return line; },
  time: d => fmt(d.track ? d.el.currentTime / d.rate : 0),
  remain: d => '−' + fmt(d.track && isFinite(d.el.duration) ? (d.el.duration - d.el.currentTime) / d.rate : 0),
  dur: d => fmt(d.track && isFinite(d.el.duration) ? d.el.duration / d.rate : (d.track && d.track.duration) || 0)
};
function refresh(root) {
  if (root && root.isConnected === false) { binds.delete(root); return; }
  $$('[data-bind]', root).forEach(el => { const f = TEXT[el.dataset.bind]; if (f) { const v = tr(f(deckOf(el))); if (el.textContent !== v) el.textContent = v; } });
  $$('img[data-glow]', root).forEach(el => { if (E.glowSrc) { if (el.getAttribute('src') !== E.glowSrc) el.src = E.glowSrc; el.hidden = false; } else el.hidden = true; });
  $$('img[data-cover]', root).forEach(el => { const d = deckOf(el), src = d.track ? d.track.cover : (el.dataset.empty || ''); if (src && el.getAttribute('src') !== src) el.src = src; el.classList.toggle('is-empty', !d.track); });
  $$('[data-act]', root).forEach(el => {
    const a = el.dataset.act;
    if (a === 'play') { setIcon(el, E.playing ? 'Pause' : 'Play'); el.setAttribute('aria-label', tr(E.playing ? 'Pause' : 'Play')); el.classList.toggle('is-on', E.playing); }
    if (a === 'shuffle') el.setAttribute('aria-pressed', E.s.shuffle);
    if (a === 'sync') el.setAttribute('aria-pressed', E.s.sync);
    if (a === 'repeat') { el.setAttribute('aria-pressed', E.s.repeat !== 'off'); setIcon(el, E.s.repeat === 'one' ? 'Repeat1' : 'Repeat'); el.title = tr(TEXT.repeat()); }
    if (a === 'mute') { setIcon(el, E.s.muted || E.s.volume === 0 ? 'VolumeX' : E.s.volume < 0.5 ? 'Volume1' : 'Volume2'); el.setAttribute('aria-pressed', E.s.muted); }
    if (a === 'pip') el.setAttribute('aria-pressed', !!(E.pip || E.floating));
    if (a === 'loop') el.setAttribute('aria-pressed', !!E.loop);
    if (/^cue\d$/.test(a)) { const d = active(), c = d.track && LIB.cues && LIB.cues[d.track.key]; el.setAttribute('aria-pressed', !!(c && c[+a.slice(3) - 1] != null)); }
    if (a === 'like') { const on = E.isLiked(E.cur); el.classList.toggle('on', on); el.setAttribute('aria-pressed', on); el.setAttribute('aria-label', tr(on ? 'Remove from Liked Songs' : 'Add to Liked Songs')); el.title = tr(on ? 'Remove from Liked Songs (L)' : 'Add to Liked Songs (L)'); el.disabled = !E.cur; }
  });
  $$('[data-set=pitch]', root).forEach(el => { const mn = pitchMin(), mx = pitchMax(); if (+el.min !== mn) el.min = mn; if (+el.max !== mx) el.max = mx; el.step = mx > 50 ? 1 : 0.1; el.style.setProperty('--z', -mn / (mx - mn)); });
  $$('[data-set]', root).forEach(el => { if (el.ownerDocument.activeElement !== el && +el.value !== getS(el.dataset.set)) el.value = getS(el.dataset.set); el.style.setProperty('--v', (el.value - el.min) / (el.max - el.min)); });
  $$('[data-wave-style]', root).forEach(el => el.setAttribute('aria-pressed', el.dataset.waveStyle === E.s.wave));
  $$('[data-eqv]', root).forEach(el => { const v = (E.s.eq || [])[+el.dataset.eqv] || 0; el.textContent = (v > 0 ? '+' : '') + v + ' dB'; });
  $$('[data-theme-id]', root).forEach(el => el.setAttribute('aria-pressed', el.dataset.themeId === E.s.theme));
  $$('[data-mode-set]', root).forEach(el => el.setAttribute('aria-pressed', el.dataset.modeSet === E.s.mode));
  $$('[data-mini]', root).forEach(el => el.setAttribute('aria-pressed', el.dataset.mini === (E.s.miniType || 'bar')));
  $$('[data-opt]', root).forEach(el => el.setAttribute('aria-pressed', String(E.s[el.dataset.opt]) === el.dataset.val));
  $$('[data-toggle]', root).forEach(el => { const k = el.dataset.toggle, on = k === 'stopAfter' ? !!E.stopAfter : k === 'accentGrad' ? E.s.accentStyle === 'gradient' : !!E.s[k]; el.setAttribute('aria-pressed', on); if (el.getAttribute('role') === 'switch') el.setAttribute('aria-checked', on); });
  $$('[data-surface]', root).forEach(el => el.setAttribute('aria-pressed', el.dataset.surface === E.s.surface));
  $$('[data-sleep]', root).forEach(el => { const v = el.dataset.sleep, sl = E.sleep; el.setAttribute('aria-pressed', v === '0' ? !sl : v === 'end' ? !!(sl && sl.end) : !!(sl && sl.min === +v)); });
  $$('[data-act=skin]', root).forEach(el => el.hidden = !E.skinList);
  $$('[data-when]', root).forEach(el => {
    const w = el.dataset.when, d = deckOf(el);
    el.hidden = !({ playing: E.playing, empty: !E.cur, loaded: !!E.cur, paused: !!E.cur && !E.playing, fading: !!E.fadeUntil, waiting: !!E.waiting, fx: !!(E.cur && LIB.trackFx && LIB.trackFx[E.cur.key]), nofx: !(E.cur && LIB.trackFx && LIB.trackFx[E.cur.key]), tweaks: (E.s.eqUser || []).some(v => v), mypreset: !!(E.s.myPresets || {})[E.s.eqPreset], lyrics: !!(d.track && d.track.lyrics), deck: !!d.track, nodeck: !d.track, sync: E.s.sync }[w]);
  });
}
E.on('state', () => binds.forEach(r => refresh(r)));
E.on('track', () => binds.forEach(r => refresh(r)));
E.on('list', () => binds.forEach(r => refresh(r)));
E.on('lib', () => binds.forEach(r => refresh(r)));

function renderList(el, tpl) {
  const draw = () => {
    el.innerHTML = E.tracks.map((t, i) => (tpl || defaultRow)(t, i)).join('') || '';
    $$('[data-i]', el).forEach(r => {
      r.addEventListener('click', e => { const i = +r.dataset.i; if (e.target.closest('[data-remove]')) return E.remove(i); if (i === E.curIdx) E.toggle(); else if (E.tracks[i].state !== 'pressing') E.play(i); });
      r.addEventListener('keydown', e => { if (e.key === 'Enter') r.click(); });
    });
    $$('[data-icon]', el).forEach(x => setIcon(x, x.dataset.icon));
    mark();
  };
  const mark = () => $$('[data-i]', el).forEach(r => { const i = +r.dataset.i; r.classList.toggle('is-current', i === E.curIdx); r.classList.toggle('is-playing', i === E.curIdx && E.playing); r.setAttribute('aria-current', i === E.curIdx); });
  E.on('list', draw); E.on('state', mark); E.on('track', mark); draw();
}
function defaultRow(t, i) {
  return `<li class="pl-row" data-i="${i}" tabindex="0" role="button">
    <span class="pl-thumb"><img src="${esc(t.cover)}" alt=""><span class="pl-eq"><i></i><i></i><i></i></span></span>
    <span class="pl-meta"><b>${esc(t.title)}</b><span>${esc(t.state === 'pressing' ? 'Pressing record…' : t.artist)}</span></span>
    <span class="pl-bpm">${t.bpm ? Math.round(t.bpm) + ' bpm' : t.state === 'analysing' ? '…' : ''}</span>
    <span class="pl-dur">${t.duration ? fmt(t.duration) : ''}</span>
    ${t.demo ? '' : `<button class="pl-x" data-remove aria-label="Remove" data-icon="X" data-size="16"></button>`}
  </li>`;
}
function renderThemes(el) {
  el.innerHTML = THEMES.map(([id, name, a, b, , c, d]) => `<button class="pl-sw" data-theme-id="${id}" title="${name}" aria-label="${name} theme" style="--sw:${a ? `light-dark(${a},${b})` : 'var(--ink)'};--sw2:${c ? `light-dark(${c},${d})` : 'var(--ink)'}"><i></i></button>`).join('');
  $$('[data-theme-id]', el).forEach(b => b.addEventListener('click', () => E.set('theme', b.dataset.themeId)));
  bindUI(el);
}
function vinyl(el, opts) {
  opts = opts || {};
  el.classList.add('pl-vinyl');
  el.innerHTML = `<div class="pl-disc"><div class="pl-grooves"></div><img class="pl-label" alt=""><span class="pl-hole"></span></div><div class="pl-sheen"></div>`;
  const sp = { el, disc: el.firstChild, img: el.querySelector('.pl-label'), deck: opts.deck, trackFn: opts.trackFn, angle: Math.random() * 360, speed: 0, src: null };
  if (opts.interactive) {
    el.classList.add('pl-grab'); el.title = 'Drag the record to scrub';
    let last = 0, acc = 0, lastSeek = 0;
    const ang = e => { const r = el.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI; };
    const flush = () => { if (!acc) return; const d = sp.deck != null ? E.decks[sp.deck] : active(); if (d === active()) E.seekBy(acc / 360 * 1.8); else if (d.track && isFinite(d.el.duration)) d.el.currentTime = clamp(d.el.currentTime + acc / 360 * 1.8, 0, d.el.duration - 0.2); acc = 0; };
    el.addEventListener('pointerdown', e => { const d = sp.deck != null ? E.decks[sp.deck] : active(); if (!d.track || e.button) return; el.setPointerCapture(e.pointerId); last = ang(e); sp.drag = true; E.scrubbing = (E.scrubbing || 0) + 1; el.classList.add('is-grab'); e.stopPropagation(); });
    el.addEventListener('pointermove', e => { if (!sp.drag) return; const a = ang(e); let da = a - last; if (da > 180) da -= 360; if (da < -180) da += 360; last = a; sp.angle = (sp.angle + da + 360) % 360; acc += da; const t = performance.now(); if (t - lastSeek > 40) { lastSeek = t; flush(); } });
    const end = () => { if (!sp.drag) return; sp.drag = false; E.scrubbing = Math.max(0, (E.scrubbing || 1) - 1); flush(); el.classList.remove('is-grab'); };
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  }
  spinners.add(sp); return sp;
}
const ARM_SVG = `<svg class="pl-arm" viewBox="0 0 120 330" aria-hidden="true"><g class="pl-arm-r"><circle class="pl-arm-base" cx="86" cy="34" r="26"/><circle cx="86" cy="34" r="11" fill="var(--c3,#555)"/><path class="pl-arm-hit" d="M86 34 L86 210 Q86 262 54 292"/><path class="pl-arm-rod" d="M86 34 L86 210 Q86 262 54 292"/><rect class="pl-arm-head" x="36" y="284" width="26" height="40" rx="5" transform="rotate(32 49 304)"/><rect x="78" y="0" width="16" height="14" rx="3" fill="var(--ink)" opacity=".5"/></g></svg><span class="pl-arm-tip" hidden></span>`;
const A0 = 3, A1 = 24, AREST = -22;
function tonearm(host, opts) {
  opts = opts || {};
  host.insertAdjacentHTML('beforeend', ARM_SVG);
  const svg = host.querySelector('.pl-arm'), g = svg.querySelector('.pl-arm-r'), tip = host.querySelector('.pl-arm-tip');
  const arm = { host, svg, g, tip, a: AREST, drag: false, deck: opts.deck, trackFn: opts.trackFn };
  const dk = () => arm.deck != null ? E.decks[arm.deck] : active();
  const pivot = () => { const r = svg.getBoundingClientRect(); return [r.left + r.width * 86 / 120, r.top + r.height * 34 / 330]; };
  const base = Math.atan2(292 - 34, 54 - 86) * 180 / Math.PI;
  const angleAt = e => { const [px, py] = pivot(); return Math.atan2(e.clientY - py, e.clientX - px) * 180 / Math.PI - base; };
  g.addEventListener('pointerdown', e => { if (e.button) return; e.stopPropagation(); g.setPointerCapture(e.pointerId); arm.drag = true; E.scrubbing = (E.scrubbing || 0) + 1; arm.off = angleAt(e) - arm.a; svg.classList.add('is-grab'); });
  g.addEventListener('pointermove', e => {
    if (!arm.drag) return; arm.a = clamp(angleAt(e) - arm.off, AREST, A1 + 2);
    const d = dk(), p = clamp((arm.a - A0) / (A1 - A0), 0, 1); if (d !== active()) return;
    tip.hidden = !d.track; tip.textContent = arm.a < A0 - 2 ? 'Lift to pause' : fmt(p * (d.el.duration || 0) / d.rate);
    const t = performance.now(); if (d.track && arm.a >= A0 - 2 && t - (arm.ls || 0) > 70) { arm.ls = t; E.seek(clamp(p, 0, 0.995)); }
  });
  const end = () => {
    if (!arm.drag) return; arm.drag = false; E.scrubbing = Math.max(0, (E.scrubbing || 1) - 1); svg.classList.remove('is-grab'); tip.hidden = true;
    const d = dk(); if (!d.track || d !== active()) return;
    if (arm.a < A0 - 2) { if (E.playing) pause(); return; }
    E.seek(clamp((arm.a - A0) / (A1 - A0), 0, 0.995)); if (!E.playing) resume();
  };
  g.addEventListener('pointerup', end); g.addEventListener('pointercancel', end);
  arms.add(arm); return arm;
}
function wave(canvas, opts) {
  opts = opts || {};
  const w = { c: canvas, deck: opts.deck, style: opts.style, last: '', zoom: opts.zoom || 0 };
  const seekAt = e => { const d = w.deck != null ? E.decks[w.deck] : active(); if (d !== active() || !d.track) return; const r = canvas.getBoundingClientRect(); E.seek((e.clientX - r.left) / r.width); };
  if (!w.zoom && !opts.static) {
    canvas.style.cursor = 'pointer'; canvas.style.touchAction = 'none';
    canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); w.drag = true; seekAt(e); });
    canvas.addEventListener('pointermove', e => { if (w.drag) seekAt(e); });
    canvas.addEventListener('pointerup', () => w.drag = false);
  }
  waves.add(w); return w;
}
function drawWave(w) {
  const c = w.c; if (!c.isConnected) { waves.delete(w); return; }
  const d = w.deck != null ? E.decks[w.deck] : active(), t = d.track, style = w.style || E.s.wave;
  const dpr = c.ownerDocument.defaultView.devicePixelRatio || 1, W = Math.round(c.clientWidth * dpr), H = Math.round(c.clientHeight * dpr);
  if (!W || !H) return;
  const p = t && isFinite(d.el.duration) && d.el.duration ? d.el.currentTime / d.el.duration : 0;
  const cs = getComputedStyle(c), acc = cs.color, rest = cs.borderTopColor && cs.borderTopStyle !== 'none' ? cs.borderTopColor : null;
  const acc2 = cs.outlineColor, live = style === 'live' && E.playing;
  const key = [W, H, t && t.id, t && !!t.peaks, style, acc, acc2, E.s.accentStyle, Math.round(p * (w.zoom ? 4000 : W / 2)), live ? Math.round(E.level * 40) + ':' + Math.round(E.bass * 40) : ''].join('|');
  if (key === w.last) return; w.last = key;
  if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
  const x = c.getContext('2d'); x.clearRect(0, 0, W, H);
  const ink = getComputedStyle(c.parentElement).color;
  if (!t || !t.peaks) { x.fillStyle = ink; x.globalAlpha = 0.2; for (let i = 0; i < W; i += 6 * dpr) x.fillRect(i, H / 2 - dpr / 2, 3 * dpr, dpr); x.globalAlpha = 1; return; }
  const P = t.peaks, N = P.max.length, gap = style === 'line' || style === 'neon' ? 1 : style === 'ribbon' ? 2 : style === 'dots' ? 5 : style === 'blocks' ? 4 : style === 'live' ? 4 : 3, bw = style === 'bars' ? 2 : style === 'blocks' ? 3 : 1;
  const step = Math.max(1, Math.round(gap * dpr));
  let a0 = 0, a1 = N; if (w.zoom) { const span = N * w.zoom; a0 = p * N - span / 2; a1 = a0 + span; }
  const val = (arr, i) => { const k = Math.floor(i); return k < 0 || k >= N ? 0 : arr[k]; };
  const cols = Math.floor(W / step), playX = w.zoom ? W / 2 : p * W;
  const drawPass = played => {
    x.save(); x.beginPath(); if (played) x.rect(0, 0, playX, H); else x.rect(playX, 0, W - playX, H); x.clip();
    let fill = played ? acc : (rest || ink);
    if (played && E.s.accentStyle === 'gradient' && acc2) { fill = x.createLinearGradient(0, 0, Math.max(1, playX), 0); fill.addColorStop(0, acc); fill.addColorStop(1, acc2); }
    x.fillStyle = fill; x.strokeStyle = fill; x.globalAlpha = played ? 1 : (rest ? 1 : 0.26);
    if (style === 'mirror') {
      x.beginPath(); x.moveTo(0, H / 2);
      for (let i = 0; i <= cols; i++) { const k = a0 + (i / cols) * (a1 - a0); x.lineTo(i * step, H / 2 - val(P.max, k) * H * 0.46); }
      for (let i = cols; i >= 0; i--) { const k = a0 + (i / cols) * (a1 - a0); x.lineTo(i * step, H / 2 + val(P.rms, k) * H * 0.46); }
      x.closePath(); x.fill();
    } else if (style === 'line') {
      x.lineWidth = 1.5 * dpr; x.lineJoin = 'round'; x.beginPath();
      for (let i = 0; i <= cols; i++) { const k = a0 + (i / cols) * (a1 - a0); const y = H - 2 * dpr - val(P.rms, k) * (H - 4 * dpr); i ? x.lineTo(i * step, y) : x.moveTo(0, y); }
      x.stroke();
    } else if (style === 'blocks') {
      const rows = Math.max(4, Math.floor(H / (4 * dpr))), bh = H / rows;
      for (let i = 0; i < cols; i++) { const k = a0 + (i / cols) * (a1 - a0); const n = Math.round(val(P.rms, k) * rows); for (let r = 0; r < n; r++) x.fillRect(i * step, H - (r + 1) * bh + 1, bw * dpr, bh - 1.5 * dpr); }
    } else if (style === 'dots') {
      const rr = Math.max(1.2 * dpr, step * 0.35);
      for (let i = 0; i < cols; i += 1) { const k = a0 + (i / cols) * (a1 - a0), v = val(P.max, k), n = Math.max(1, Math.round(v * (H / (rr * 3)))); for (let j = 0; j < n; j++) { x.beginPath(); x.arc(i * step + rr, H / 2 + (j - (n - 1) / 2) * rr * 3, rr, 0, 7); x.fill(); } }
    } else if (style === 'ribbon') {
      x.beginPath(); x.moveTo(0, H / 2);
      for (let i = 0; i <= cols; i++) { const k = a0 + (i / cols) * (a1 - a0), yv = H / 2 - val(P.rms, k) * H * 0.48; const px = (i - 0.5) * step; i ? x.quadraticCurveTo(px, yv, i * step, yv) : x.lineTo(0, yv); }
      for (let i = cols; i >= 0; i--) { const k = a0 + (i / cols) * (a1 - a0); x.lineTo(i * step, H / 2 + val(P.rms, k) * H * 0.48); }
      x.closePath(); x.globalAlpha *= 0.85; x.fill();
    } else if (style === 'neon') {
      x.lineWidth = 2 * dpr; x.lineJoin = 'round'; x.shadowColor = played ? acc : 'transparent'; x.shadowBlur = played ? 10 * dpr : 0;
      [-1, 1].forEach(sg => { x.beginPath(); for (let i = 0; i <= cols; i++) { const k = a0 + (i / cols) * (a1 - a0), yv = H / 2 + sg * val(P.max, k) * H * 0.42; i ? x.lineTo(i * step, yv) : x.moveTo(0, yv); } x.stroke(); });
      x.shadowBlur = 0;
    } else if (style === 'live') {
      const lv = live ? E.level : 0, bs = live ? E.bass : 0;
      for (let i = 0; i < cols; i++) { const k = a0 + (i / cols) * (a1 - a0), xx = i * step, dd = Math.abs(xx - playX) / W; const boost = 1 + lv * 1.5 * Math.exp(-Math.pow(dd * 10, 2)); const h = Math.min(H, Math.max(dpr, val(P.max, k) * H * 0.78 * boost * (0.92 + bs * 0.22))); x.fillRect(xx, (H - h) / 2, 2 * dpr, h); }
    } else {
      for (let i = 0; i < cols; i++) { const k = a0 + (i / cols) * (a1 - a0); const h = Math.max(dpr, val(P.max, k) * H * 0.92); x.fillRect(i * step, (H - h) / 2, bw * dpr, h); }
    }
    x.restore();
  };
  drawPass(false); drawPass(true);
  x.fillStyle = acc; x.globalAlpha = 1; x.fillRect(Math.round(playX) - dpr, 0, Math.max(1, dpr * 1.5), H);
}
function meter(canvas, opts) { meters.add({ c: canvas, bars: (opts && opts.bars) || 24, data: null }); }
function drawMeter(m) {
  const c = m.c; if (!c.isConnected) { meters.delete(m); return; }
  const dpr = devicePixelRatio || 1, W = Math.round(c.clientWidth * dpr), H = Math.round(c.clientHeight * dpr); if (!W || !H) return;
  if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
  const x = c.getContext('2d'); x.clearRect(0, 0, W, H); x.fillStyle = getComputedStyle(c).color;
  if (!E.analyser) return;
  m.data = m.data || new Uint8Array(E.analyser.frequencyBinCount); E.analyser.getByteFrequencyData(m.data);
  const n = m.bars, bw = W / n;
  for (let i = 0; i < n; i++) { const k = Math.floor(Math.pow(i / n, 1.7) * m.data.length * 0.7); const v = m.data[k] / 255; x.fillRect(i * bw + 1, H - v * H, bw - 2 * dpr, v * H); }
}

/* cheap blurred glow: draw the cover at 16x16, the browser upscales it smoothly (no CSS blur filter on big layers) */
E.glowSrc = '';
function makeGlow(src) {
  if (!src) { E.glowSrc = ''; setGlows(); return; }
  const im = new Image(); im.crossOrigin = 'anonymous';
  im.onload = () => { try { const c = document.createElement('canvas'); c.width = c.height = 16; const x = c.getContext('2d'); x.filter = 'saturate(1.5)'; x.drawImage(im, 0, 0, 16, 16); E.glowSrc = c.toDataURL(); } catch (e) { E.glowSrc = src; } setGlows(); };
  im.onerror = () => { E.glowSrc = ''; setGlows(); }; im.src = src;
}
function setGlows() {
  const docs = [document]; if (E.pip) docs.push(E.pip.document);
  docs.forEach(d => d.querySelectorAll('img[data-glow]').forEach(el => { if (E.glowSrc) { if (el.getAttribute('src') !== E.glowSrc) el.src = E.glowSrc; el.hidden = false; } else el.hidden = true; }));
}
E.setGlows = setGlows;
/* frame loop */
let lastT = performance.now(), lastLive = 0;
function frame() {
  const now = performance.now(); if (now - lastT < (E.s.desktop?.eco ? 41 : 7)) return;
  const dt = Math.min(0.1, Math.max(0, (now - lastT) / 1000)); lastT = now;
  spinners.forEach(sp => {
    if (!sp.el.isConnected) return spinners.delete(sp);
    const d = sp.deck != null ? E.decks[sp.deck] : active();
    const tk = sp.trackFn ? sp.trackFn() : d.track, src = tk ? tk.cover : ''; if (src !== sp.src) { sp.src = src; if (src) sp.img.src = src; sp.img.hidden = !src; sp.el.classList.toggle('has-art', !!src); }
    const target = !E.s.desktop?.still && d.track && tk === d.track && !d.el.paused ? 200 * d.rate : 0;
    const tau = target > sp.speed ? 0.45 : 1.1; sp.speed += (target - sp.speed) * (1 - Math.exp(-dt / tau));
    if (Math.abs(sp.speed) < 0.05 && target === 0) sp.speed = 0;
    if (!sp.drag) sp.angle = (sp.angle + sp.speed * dt) % 360;
    sp.disc.style.transform = `rotate(${sp.angle.toFixed(2)}deg)`;
    sp.el.classList.toggle('is-spinning', target > 0);
  });
  if (E.analyser && E.playing) {
    E._td = E._td || new Uint8Array(E.analyser.fftSize); E._fd = E._fd || new Uint8Array(E.analyser.frequencyBinCount);
    E.analyser.getByteTimeDomainData(E._td); let sq = 0; for (let i = 0; i < E._td.length; i++) { const v = (E._td[i] - 128) / 128; sq += v * v; }
    E.analyser.getByteFrequencyData(E._fd); let b = 0; for (let i = 1; i < 6; i++) b += E._fd[i]; b /= 5 * 255;
    E.level = Math.max(Math.min(1, Math.sqrt(sq / E._td.length) * 2.4), (E.level || 0) * 0.86); E.bass = Math.max(Math.pow(b, 2.2), (E.bass || 0) * 0.88);
  } else { E.level = (E.level || 0) * 0.9; E.bass = (E.bass || 0) * 0.9; }
  if (E.loop) { const L = E.loop; if (L.d !== active() || !L.d.track) E.loop = null; else if (L.d.el.currentTime >= L.end - 0.012) L.d.el.currentTime = L.start; }
  beats.forEach(el => { if (!el.isConnected) return beats.delete(el); el.style.setProperty('--beat', (E.bass || 0).toFixed(3)); el.style.setProperty('--level', (E.level || 0).toFixed(3)); });
  arms.forEach(arm => {
    if (!arm.host.isConnected) return arms.delete(arm);
    if (!arm.drag) { const d = arm.deck != null ? E.decks[arm.deck] : active(), on = d.track && (!arm.trackFn || arm.trackFn() === d.track) && (arm.deck == null || !d.el.paused || d === active()), p = d.track && d.el.duration ? d.el.currentTime / d.el.duration : 0, target = on ? A0 + p * (A1 - A0) : AREST; arm.a += (target - arm.a) * (1 - Math.exp(-dt / (E.scrubbing ? 0.04 : 0.25))); }
    arm.g.style.transform = `rotate(${arm.a.toFixed(2)}deg)`;
  });
  waves.forEach(drawWave);
  if (E.playing) meters.forEach(drawMeter);
  if (now - lastLive > (E.scrubbing ? 0 : 200)) {
    lastLive = now;
    binds.forEach(root => {
      if (root.isConnected === false) return binds.delete(root);
      $$('[data-live]', root).forEach(el => { const v = LIVE[el.dataset.live](deckOf(el)); if (el.textContent !== v) el.textContent = v; });
      $$('[data-progress]', root).forEach(el => { if (el._drag) return; const d = deckOf(el); const v = d.track && d.el.duration ? Math.round(d.el.currentTime / d.el.duration * 1000) : 0; if (el.tagName === 'INPUT') el.value = v; el.style.setProperty('--v', v / 1000); });
      $$('[data-xfade-meter]', root).forEach(el => { const f = E.fadeUntil && E.ctx ? clamp((E.ctx.currentTime - E.fadeFrom) / (E.fadeUntil - E.fadeFrom), 0, 1) : 0; el.style.setProperty('--v', E.act === 1 ? (E.fadeUntil ? f : 1) : (E.fadeUntil ? 1 - f : 0)); });
    });
  }
}
function loop(win) { const f = () => { frame(); if (!win.closed) win.requestAnimationFrame(f); }; win.requestAnimationFrame(f); }

function closeMiniPanels(except) {
  const docs = [document]; if (E.pip) docs.push(E.pip.document);
  docs.forEach(d => d.querySelectorAll('.pl-mini').forEach(m => { const pn = m.querySelector('.pl-mini-panel'); if (!pn || pn.hidden || m === except) return; pn.hidden = true; m.classList.remove('panel-open'); const b = m.querySelector('[data-minipanel]'); b && b.setAttribute('aria-pressed', false); if (E.pip && E.pip._native && d === E.pip.document) fitNative(E.pip); }));
}
function outsideCloser(doc) {
  if (doc._plOut) return; doc._plOut = 1;
  doc.addEventListener('pointerdown', e => { const m = e.target.closest && e.target.closest('.pl-mini'); if (m && (e.target.closest('.pl-mini-panel') || e.target.closest('[data-minipanel]'))) return; closeMiniPanels(); }, true);
}
outsideCloser(document);
/* desktop app (Electron): the mini player is its own frameless, transparent, always-on-top window */
const NAT = window.plastinkaNative || null;
E.native = !!NAT;
NAT?.onMiniHover?.((x, y) => {
  const w = E.pip;
  if (w?._native && !w.closed && !E.s.miniLock && w._solid?.(x, y)) w._setIgn(false);
});
function fitNative(w) {
  const d = w.document, f = d.querySelector('.pl-float'); if (!f) return;
  const panel = f.querySelector('.pl-mini-panel'); if (panel) panel.style.top = '';
  const box = () => { let L = 1e9, T = 1e9, R = 0, B = 0; [f, ...f.querySelectorAll('*')].forEach(el => { if (el.closest('[hidden]') || el.closest('.pl-mini-panel')) return; const r = el.getBoundingClientRect(); if (!r.width || !r.height) return; L = Math.min(L, r.left); T = Math.min(T, r.top); R = Math.max(R, r.right); B = Math.max(B, r.bottom); }); return { L, T, R, B }; };
  let b = box(); const fr = f.getBoundingClientRect();
  f.style.left = (fr.left + 12 - b.L) + 'px'; f.style.top = (fr.top + 12 - b.T) + 'px'; b = box();
  if (panel && !panel.hidden) { const mr = f.querySelector('.pl-mini').getBoundingClientRect(); panel.style.top = (b.B - mr.top + 10) + 'px'; const pr = panel.getBoundingClientRect(); b.R = Math.max(b.R, pr.right); b.B = Math.max(b.B, pr.bottom); }
  try { w.resizeTo(Math.ceil(b.R + 12), Math.ceil(b.B + 12)); } catch (e) {}
}
function openNativeMini() {
  const t = E.s.miniType || 'bar', w0 = miniW(t);
  const W = w0 + 60, H = t === 'bar' ? MINI.bar.h + 90 : t === 'vinyl' ? w0 + 120 : Math.round(w0 * 1.45) + 80;
  const sp = E.s.miniPos; const x = sp ? sp.x : Math.max(0, screen.availWidth - W - 40), y = sp ? sp.y : Math.max(0, screen.availHeight - H - 40);
  const w = window.open('about:blank', 'plmini', `width=${W},height=${H},left=${x},top=${y}`);
  if (!w) return null;
  w._native = true;
  const doc = w.document;
  doc.open(); doc.write('<!doctype html><html><head><meta charset="utf-8"><title>Plastinka mini</title></head><body></body></html>'); doc.close();
  [...document.styleSheets].forEach(ss => {
    try { const st = doc.createElement('style'); st.textContent = [...ss.cssRules].map(r => r.cssText).join('\n'); doc.head.append(st); }
    catch (e) { if (ss.href) { const l = doc.createElement('link'); l.rel = 'stylesheet'; l.href = ss.href; doc.head.append(l); } }
  });
  doc.documentElement.className = document.documentElement.className + ' pl-nat';
  ['data-theme', 'data-mode', 'dir', 'lang'].forEach(a => { const v = document.documentElement.getAttribute(a); if (v) doc.documentElement.setAttribute(a, v); });
  doc.body.className = 'pl-native';
  const f = doc.createElement('div'); f.className = 'pl-float'; const m = makeMini(doc); f.append(m); doc.body.append(f);
  f.style.width = w0 + 'px';
  E.pip = w; applyTheme(); bindUI(m); loop(w); watchLang(doc); applyLang(doc);
  m.querySelector('[data-act=expand]').onclick = e => { e.stopPropagation(); w.close(); };
  doc.addEventListener('keydown', keyHandler);
  /* resize from both sides with the round handles; move with the grip (drag region handled by the OS) */
  let rz = null, mv = null, ign = null;
  /* click-through: transparent parts of the window let the mouse pass to whatever is underneath */
  const solid = (x, y) => {
    if (E.s.miniLock) return false;
    if (rz || mv) return true;
    const pn = f.querySelector('.pl-mini-panel'); if (pn && !pn.hidden) return true;
    const el = doc.elementFromPoint(x, y); if (!el || el === doc.body || el === doc.documentElement || el === f) return false;
    if (el.closest('button,input,label,.pl-gripbar,.pl-rz,.pl-mini-panel')) return true;
    const mm = f.querySelector('.pl-mini');
    if ((E.s.miniType || 'bar') === 'vinyl') { const r = f.querySelector('.pl-mini-v').getBoundingClientRect(); const dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height / 2); return dx * dx + dy * dy <= (r.width / 2) * (r.width / 2) + 4; }
    return !!el.closest('.pl-mini') || mm.contains(el);
  };
  const setIgn = v => { if (v === ign) return; ign = v; try { NAT.miniIgnore(v, !E.s.miniLock); } catch (e) {} };
  w._cancelDrag = () => { endMv(); end(); };
  w._solid = solid; w._setIgn = setIgn;
  doc.addEventListener('mousemove', e => setIgn(!solid(e.clientX, e.clientY)));
  doc.addEventListener('mouseleave', () => { if (!rz && !mv) setIgn(true); });
  setIgn(true);
  f.addEventListener('pointerdown', e => {
    if (E.s.desktop?.freeze || E.s.miniLock || e.button !== 0 || e.target.closest('button,input,.pl-rz,.pl-mini-panel,.pl-mini-tools')) return;
    if (!e.target.closest('.pl-gripbar,.pl-mini-v,.pl-mini-meta,.pl-mini[data-type=vinyl]') && !(E.s.miniType === 'bar' && e.target.closest('.pl-mini'))) return;
    e.preventDefault(); e.stopPropagation(); f.setPointerCapture(e.pointerId);
    mv = { id: e.pointerId, x:e.screenX, y:e.screenY };
    f.classList.add('is-drag');
    NAT.miniDrag('start');
  }, true);
  const endMv = () => {
    if (!mv) return;
    mv = null;
    NAT.miniDrag('end');
    f.classList.remove('is-drag');
    setTimeout(() => {
      if (!w.closed && !mv) { E.s.miniPos = { x: w.screenX, y: w.screenY }; save(); }
    }, 50);
  };
  f.addEventListener('pointermove', e => {
    if (!mv || e.pointerId !== mv.id) return;
    e.stopPropagation();
    if (!(e.buttons & 1) || !f.hasPointerCapture(mv.id)) return endMv();
    if (E.s.desktop?.corner && E.s.desktop.corner !== 'free') {
      if (Math.hypot(e.screenX-mv.x,e.screenY-mv.y)<4) return;
      E.desktop.command('free');
    }
    NAT.miniDrag('move');
  }, true);
  f.addEventListener('pointerup', endMv); f.addEventListener('pointercancel', endMv);
  f.addEventListener('pointerdown', e => { const h = e.target.closest('.pl-rz'); if (!h) return; e.preventDefault(); f.setPointerCapture(e.pointerId); rz = { x: e.screenX, w: f.offsetWidth, left: h.classList.contains('l') }; f.classList.add('is-drag'); });
  f.addEventListener('pointermove', e => { if (!rz) return; if (!(e.buttons & 1)) return end(); const t = E.s.miniType || 'bar', dx = (e.screenX - rz.x) * (rz.left ? -1 : 1); f.style.width = clamp(rz.w + dx, MINI[t].min, MINI[t].max) + 'px'; fitNative(w); });
  const end = () => { if (!rz) return; rz = null; f.classList.remove('is-drag'); E.s.miniW = E.s.miniW || {}; E.s.miniW[E.s.miniType || 'bar'] = f.offsetWidth; save(); };
  f.addEventListener('pointerup', end); f.addEventListener('pointercancel', end);
  new w.ResizeObserver(() => fitNative(w)).observe(m);
  requestAnimationFrame(() => fitNative(w)); setTimeout(() => fitNative(w), 300);
  w.addEventListener('pagehide', () => { if (E.pip === w) E.pip = null; document.body.classList.remove('pl-collapsed'); try { NAT.miniClosed(); } catch (e) {} E.emit('state'); });
  f.addEventListener('lostpointercapture', endMv);
  f.addEventListener('lostpointercapture', end);
  w.addEventListener('blur', w._cancelDrag);
  w.addEventListener('pagehide', endMv, { once: true });
  doc.body.classList.toggle('pl-locked', !!E.s.miniLock);
  E.desktop?.sync();
  try { NAT.miniOpened(); } catch (e) {}
  E.emit('state');
  return w;
}
/* lock = the mini player ignores the mouse completely (for games with a hidden, captured cursor) */
E.setMiniLock = on => {
  E.s.miniLock = !!on; save();
  const w = E.pip; if (w && w._native) { w._cancelDrag?.(); w.document.body.classList.toggle('pl-locked', E.s.miniLock); NAT.miniIgnore(true, !E.s.miniLock); w._setIgn(true); }
  toast(E.s.miniLock ? tr('Mini player locked: clicks pass through') : tr('Mini player unlocked'));
  E.emit('state');
};
E.GKEYS = [['play', 'Control+Alt+Space'], ['next', 'Control+Alt+Right'], ['prev', 'Control+Alt+Left'], ['volUp', 'Control+Alt+Up'], ['volDown', 'Control+Alt+Down'], ['like', 'Control+Alt+L'], ['miniLock', 'Control+Alt+K'], ['mini', 'Control+Alt+M']];
if (NAT && NAT.onGlobalKey) {
  NAT.onGlobalKey(id => {
    if (id === 'miniLock') return E.setMiniLock(!E.s.miniLock);
    if (id === 'mini') return E.openPiP();
    const a = KEYACTS.find(x => x[0] === id); if (a) a[3]();
  });
  if (!E.s.desktop?.noKeys && E.s.globalKeys !== false) try { NAT.setGlobalKeys(E.GKEYS); } catch (e) {}
}
if (NAT) {
  let lastP = null; E.on('state', () => { const v = !!E.playing; if (v !== lastP) { lastP = v; try { NAT.setPlaying(v); } catch (e) {} } });
  NAT.onKeysFailed && NAT.onKeysFailed(l => toast(tr('These shortcuts are used by another program') + ': ' + l.join(', ').replace(/Control/g, 'Ctrl')));
  NAT.onUpdate && NAT.onUpdate(() => toast(tr('A new version of Plastinka is available')));
}
if (NAT && NAT.onOpenFiles) {
  let info, parts;
  NAT.onOpenFiles((event, value) => {
    if (event === 'audio-start') { info = value; parts = []; }
    if (event === 'audio-chunk' && parts) parts.push(new Blob([value]));
    if (event === 'audio-error') { parts = null; toast('Could not read audio file'); }
    if (event === 'audio-end' && parts) {
      E.addFiles([new File(parts, info.name, info)]);
      parts = null;
    }
  });
}

/* mini player: Document Picture-in-Picture where supported, floating card otherwise */
function makeMini(doc) {
  outsideCloser(doc);
  const m = doc.createElement('div'); m.className = 'pl-mini'; m.dataset.type = E.s.miniType || 'bar';
  m.innerHTML = `<div class="pl-mini-v"></div>
    <div class="pl-mini-meta"><b data-bind="title"></b><span data-bind="artist"></span>
      <div class="pl-mini-bar"><i data-progress></i></div></div>
    <div class="pl-mini-ctl"><button class="pl-ib" data-act="prev" data-icon="SkipBack" aria-label="Previous"></button><button class="pl-ib pl-play" data-act="play" aria-label="Play"></button><button class="pl-ib" data-act="next" data-icon="SkipForward" aria-label="Next"></button></div>
    <div class="pl-mini-tools">
      <button class="pl-ib" data-mini="bar" data-icon="RectangleHorizontal" data-size="15" aria-label="Bar style" title="Bar"></button>
      <button class="pl-ib" data-mini="card" data-icon="Square" data-size="15" aria-label="Card style" title="Card"></button>
      <button class="pl-ib" data-mini="vinyl" data-icon="Disc3" data-size="15" aria-label="Record only" title="Record only"></button>
      <button class="pl-ib" data-act="like" data-icon="Heart" data-size="15" aria-label="Like"></button>
      <button class="pl-ib" data-minipanel data-icon="Ellipsis" data-size="15" aria-label="Pitch, reverb and tracks" title="Pitch, reverb and tracks"></button>
      <button class="pl-ib pl-nat-only" data-act="miniLock" data-icon="Lock" data-size="15" aria-label="Lock: clicks pass through (Ctrl+Alt+K unlocks)" title="Lock: clicks pass through (Ctrl+Alt+K unlocks)"></button>
      <button class="pl-ib" data-act="expand" data-icon="Maximize2" data-size="15" aria-label="Back to full player" title="Back to full player"></button>
    </div>
    <span class="pl-gripbar" title="Drag to move">${icon('GripHorizontal', 18)}</span>
    <span class="pl-rz r" title="Drag to resize" aria-hidden="true"></span><span class="pl-rz l" title="Drag to resize" aria-hidden="true"></span>
    <div class="pl-mini-panel" hidden>
      <label class="pl-sr"><span>Position</span><input type="range" class="range" data-progress min="0" max="1000" step="1" value="0"><output></output></label>
      <label class="pl-sr"><span>Volume</span><input type="range" class="range" data-set="volume" min="0" max="1" step="0.01"><output></output></label>
      <label class="pl-sr"><span>Pitch</span><input type="range" class="range center" data-set="pitch" min="-16" max="16" step="0.1"><output data-bind="pitch"></output></label>
      <label class="pl-sr"><span>Distortion</span><input type="range" class="range" data-set="dist" min="0" max="1" step="0.01"><output data-bind="dist"></output></label>
      <label class="pl-sr"><span>Reverb</span><input type="range" class="range" data-set="reverb" min="0" max="1" step="0.01"><output data-bind="reverb"></output></label>
      <div class="pl-mp-row"><button class="chip tog" data-act="sync"><span data-bind="sync"></span></button><button class="chip" data-act="pitch0">Reset pitch</button></div>
      <ol class="pl-mp-list"></ol>
    </div>`;
  vinyl(m.querySelector('.pl-mini-v'), { interactive: true });
  const panel = m.querySelector('.pl-mini-panel'), list = m.querySelector('.pl-mp-list');
  const drawList = () => { if (!list.isConnected && m.isConnected === false) return; list.innerHTML = E.tracks.map((t, i) => `<li><button data-mi="${i}" class="${i === E.curIdx ? 'on' : ''}"><img src="${esc(t.cover)}" alt=""><span><b>${esc(t.title)}</b><small>${esc(t.artist)}</small></span></button></li>`).join(''); };
  list.addEventListener('click', e => { const b = e.target.closest('[data-mi]'); if (b) { e.stopPropagation(); E.play(+b.dataset.mi); } });
  m.querySelector('[data-minipanel]').addEventListener('click', e => { e.stopPropagation(); panel.hidden = !panel.hidden; m.classList.toggle('panel-open', !panel.hidden); e.currentTarget.setAttribute('aria-pressed', !panel.hidden); const wr = m.getBoundingClientRect(), vh = m.ownerDocument.defaultView.innerHeight; const below = vh - wr.bottom > 360, above = wr.top > 360; m.classList.toggle('panel-up', !below && above); m.classList.toggle('panel-left', !below && !above && wr.left > 320); if (!panel.hidden) drawList(); if (E.pip && E.pip._native && m.ownerDocument === E.pip.document) { m.classList.remove('panel-up', 'panel-left'); fitNative(E.pip); } else if (E.pip && m.ownerDocument === E.pip.document) { try { E.pip.resizeBy(0, panel.hidden ? -260 : 260); } catch (er) {} } });
  E.on('list', drawList); E.on('track', drawList);
  return m;
}
const MINI = { bar: { w: 400, h: 116, min: 300, max: 720 }, card: { w: 300, h: 420, min: 220, max: 520 }, vinyl: { w: 240, h: 240, min: 140, max: 560 } };
const miniW = t => clamp((E.s.miniW || {})[t] || MINI[t].w, MINI[t].min, MINI[t].max);
E.setMini = type => {
  E.s.miniType = type; save();
  document.querySelectorAll('.pl-mini').forEach(m => m.dataset.type = type);
  if (E.pip && E.pip._native) { const f = E.pip.document.querySelector('.pl-float'); f.querySelector('.pl-mini').dataset.type = type; f.style.width = miniW(type) + 'px'; fitNative(E.pip); }
  else if (E.pip) { E.pip.document.querySelector('.pl-mini').dataset.type = type; try { const w = miniW(type); E.pip.resizeTo(w, type === 'bar' ? MINI.bar.h + 30 : type === 'vinyl' ? w + 30 : Math.round(w * 1.45)); } catch (e) {} }
  if (E.floating) sizeFloat();
  E.emit('state');
};
function sizeFloat() {
  const f = E.floating, t = E.s.miniType || 'bar'; f.dataset.type = t; f.style.width = miniW(t) + 'px';
  const r = f.getBoundingClientRect();
  if (r.right > innerWidth - 8) f.style.left = Math.max(8, innerWidth - r.width - 8) + 'px';
  const room = E.s.miniType === 'vinyl' ? 80 : 44; if (r.bottom > innerHeight - room) f.style.top = Math.max(8, innerHeight - r.height - room) + 'px';
}
E.openPiP = async () => {
  if (E.pip) { E.pip.close(); return; }
  if (E.floating) { E.collapse(false); return; }
  if (NAT) { const w = openNativeMini(); if (w) return; }
  if ('documentPictureInPicture' in window) {
    try {
      const t = E.s.miniType || 'bar', w0 = miniW(t);
      const w = await documentPictureInPicture.requestWindow({ width: w0, height: t === 'bar' ? MINI.bar.h : t === 'vinyl' ? w0 : Math.round(w0 * 1.45) });
      [...document.styleSheets].forEach(ss => {
        try { const s = w.document.createElement('style'); s.textContent = [...ss.cssRules].map(r => r.cssText).join('\n'); w.document.head.append(s); }
        catch (e) { if (ss.href) { const l = w.document.createElement('link'); l.rel = 'stylesheet'; l.href = ss.href; w.document.head.append(l); } }
      });
      w.document.documentElement.className = document.documentElement.className;
      ['data-theme'].forEach(a => { const v = document.documentElement.getAttribute(a); if (v) w.document.documentElement.setAttribute(a, v); });
      w.document.body.className = 'pl-pip';
      const gl = w.document.createElement('img'); gl.className = 'pl-pipglow'; gl.dataset.glow = ''; gl.alt = ''; w.document.body.append(gl);
      const m = makeMini(w.document); w.document.body.append(m);
      E.pip = w; setGlows(); applyTheme(); bindUI(m); loop(w); watchLang(w.document); applyLang(w.document);
      m.querySelector('[data-act=expand]').onclick = e => { e.stopPropagation(); w.close(); };
      w.document.addEventListener('keydown', keyHandler);
      w.addEventListener('pagehide', () => { E.pip = null; document.body.classList.remove('pl-collapsed'); E.emit('state'); });
      document.body.classList.add('pl-collapsed');
      E.emit('state'); return;
    } catch (e) { console.warn('Document PiP unavailable, using floating mini player', e); }
  }
  E.collapse(true);
};
E.collapse = on => {
  document.body.classList.toggle('pl-collapsed', on);
  if (on && !E.floating) {
    const f = document.createElement('div'); f.className = 'pl-float'; f.append(makeMini(document)); document.body.append(f);
    E.floating = f; sizeFloat();
    const r0 = f.getBoundingClientRect(); f.style.left = Math.max(8, innerWidth - r0.width - 24) + 'px'; f.style.top = Math.max(8, innerHeight - r0.height - (E.s.miniType === 'vinyl' ? 90 : 56)) + 'px';
    let mode = null, sx, sy, ox, oy, ow;
    f.addEventListener('pointerdown', e => {
      const rz = e.target.closest('.pl-rz'), grip = e.target.closest('.pl-gripbar');
      if (!rz && !grip) return;
      e.preventDefault(); f.setPointerCapture(e.pointerId); const r = f.getBoundingClientRect(); sx = e.clientX; sy = e.clientY; ox = r.left; oy = r.top; ow = r.width;
      mode = rz ? (rz.classList.contains('l') ? 'sizeL' : 'size') : 'move'; f.classList.add('is-drag');
    });
    f.addEventListener('pointermove', e => {
      if (!mode) return;
      if (mode === 'move') { f.style.left = clamp(ox + e.clientX - sx, 8, innerWidth - f.offsetWidth - 8) + 'px'; f.style.top = clamp(oy + e.clientY - sy, 8, innerHeight - f.offsetHeight - (E.s.miniType === 'vinyl' ? 80 : 44)) + 'px'; }
      else if (mode === 'size') { const t = E.s.miniType || 'bar', w = clamp(ow + Math.max(e.clientX - sx, t === 'bar' ? -9e9 : sy - e.clientY), MINI[t].min, Math.min(MINI[t].max, innerWidth - ox - 8)); f.style.width = w + 'px'; }
      else { const t = E.s.miniType || 'bar', w = clamp(ow + Math.max(sx - e.clientX, t === 'bar' ? -9e9 : sy - e.clientY), MINI[t].min, Math.min(MINI[t].max, ox + ow - 8)); f.style.width = w + 'px'; f.style.left = (ox + ow - w) + 'px'; }
    });
    const end = () => { if (mode === 'size' || mode === 'sizeL') { const t = E.s.miniType || 'bar'; E.s.miniW = Object.assign({}, E.s.miniW, { [t]: Math.round(f.getBoundingClientRect().width) }); save(); } mode = null; f.classList.remove('is-drag'); };
    f.addEventListener('pointerup', end); f.addEventListener('pointercancel', end);
    bindUI(f);
  } else if (!on && E.floating) { E.floating.remove(); E.floating = null; }
  E.emit('state');
};

/* base CSS shared by all designs (variants restyle freely) */
const css = `
.ic{display:block;flex:none}
:root[data-mode=light]:not(#_){color-scheme:light}
:root[data-mode=dark]:not(#_){color-scheme:dark}
.pl-vinyl{position:relative;aspect-ratio:1;border-radius:50%;contain:layout paint}
.pl-disc{position:absolute;inset:0;border-radius:50%;will-change:transform;background:radial-gradient(circle,#0000 0 31%,#0a0a0b 31.4% 33%,#0000 33.2%),repeating-radial-gradient(circle,#141416 0 1.1px,#1d1d20 1.3px 2.4px),#151517;box-shadow:inset 0 0 0 2px #2a2a2e,inset 0 0 0 7px #0d0d0f}
.pl-grooves{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle,#0000 0 52%,#ffffff07 52.3% 53%,#0000 53.4% 72%,#ffffff07 72.3% 73%,#0000 73.4%)}
.pl-vinyl.has-art .pl-disc::before{display:none}
.pl-disc::before{content:"";position:absolute;inset:31.5%;border-radius:50%;background:radial-gradient(circle,#0000 0 30%,#ffffff26 31% 32%,#0000 33%),var(--accent)}
.pl-label{position:absolute;inset:31.5%;width:37%;height:37%;border-radius:50%;object-fit:cover;background:#333;box-shadow:0 0 0 2px #0007,0 0 0 4px #ffffff0d}
.pl-hole{position:absolute;left:50%;top:50%;width:2.6%;height:2.6%;margin:-1.3% 0 0 -1.3%;border-radius:50%;background:var(--bg,#111);box-shadow:0 0 0 1px #0006}
.pl-sheen{position:absolute;inset:0;border-radius:50%;pointer-events:none;background:conic-gradient(from 30deg,#fff0 0deg,#ffffff1c 28deg,#fff0 60deg,#fff0 180deg,#ffffff14 208deg,#fff0 240deg)}
.pl-row{display:grid;grid-template-columns:44px minmax(0,1fr) auto auto auto;align-items:center;gap:12px;padding:8px 10px;border-radius:10px;cursor:pointer;outline-offset:-2px}
.pl-thumb{position:relative;width:44px;height:44px;border-radius:6px;overflow:hidden;background:#8883}
.pl-thumb img{width:100%;height:100%;object-fit:cover;display:block}
.pl-eq{position:absolute;inset:0;display:none;align-items:end;justify-content:center;gap:3px;padding:12px 0;background:#0008}
.pl-eq i{width:3px;height:30%;background:#fff;border-radius:1px;animation:pl-eq .9s ease-in-out infinite alternate}
.pl-eq i:nth-child(2){animation-delay:-.3s}.pl-eq i:nth-child(3){animation-delay:-.6s}
.is-current .pl-eq{display:flex}.is-current:not(.is-playing) .pl-eq i{animation:none;height:30%}
@keyframes pl-eq{to{height:95%}}
.pl-meta{display:flex;flex-direction:column;min-width:0}
.pl-meta b,.pl-meta span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pl-meta b{font-weight:550}.pl-meta span{opacity:.6;font-size:13px}
.pl-bpm,.pl-dur{font-size:13px;opacity:.6;font-variant-numeric:tabular-nums;white-space:nowrap}
.pl-x{opacity:0;border:0;background:none;color:inherit;cursor:pointer;padding:4px;border-radius:6px}
.pl-row:hover .pl-x,.pl-x:focus-visible{opacity:.6}.pl-x:hover{opacity:1}
.pl-sw{width:28px;height:28px;border-radius:50%;border:0;padding:3px;background:none;cursor:pointer;box-shadow:inset 0 0 0 1.5px #0000}
.pl-sw i{display:block;width:100%;height:100%;border-radius:50%;background:var(--sw)}
.pl-sw[aria-pressed=true]{box-shadow:inset 0 0 0 1.5px var(--sw)}
.pl-float{position:fixed;z-index:1000;touch-action:none;animation:pl-pop .28s cubic-bezier(.2,.9,.3,1.2);cursor:grab}
.pl-float.is-drag{cursor:grabbing}
@keyframes pl-pop{from{transform:translateY(16px) scale(.96);opacity:0}}
.pl-mini{position:relative;container-type:inline-size;color:var(--ink);font:14px/1.3 var(--font,system-ui);background:var(--panel,var(--bg));border-radius:18px;box-shadow:0 1px 0 #ffffff10 inset,0 18px 50px -12px #0008,0 0 0 1px color-mix(in srgb,var(--ink) 10%,transparent)}
.pl-mini-meta{display:flex;flex-direction:column;gap:2px;min-width:0}
.pl-mini-meta b,.pl-mini-meta span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pl-mini-meta span{opacity:.6;font-size:12.5px}
.pl-mini-bar{height:3px;border-radius:2px;background:color-mix(in srgb,var(--ink) 15%,transparent);margin-top:8px;overflow:hidden}
.pl-mini-bar i{display:block;height:100%;width:calc(var(--v,0)*100%);background:var(--accent)}
.pl-mini-ctl{display:flex;gap:2px;align-items:center;justify-content:center}
.pl-ib{display:grid;place-items:center;width:36px;height:36px;border:0;border-radius:50%;background:none;color:inherit;cursor:pointer}
.pl-ib:hover{background:color-mix(in srgb,var(--ink) 9%,transparent)}
.pl-mini .pl-play{width:42px;height:42px;background:var(--accent);color:var(--on-accent)}
.pl-mini-tools{position:absolute;top:4px;right:4px;display:flex;gap:0;opacity:0;transition:opacity .15s;background:var(--panel,var(--bg));border-radius:999px;padding:1px}
.pl-mini:hover .pl-mini-tools,.pl-mini:focus-within .pl-mini-tools{opacity:1}
.pl-mini-tools .pl-ib{width:28px;height:28px}
.pl-mini-tools [data-mini][aria-pressed=true]{color:var(--accent)}
.pl-mini-tools [data-act=like].on{color:var(--accent)}
.pl-mini-tools [data-minipanel][aria-pressed=true]{color:var(--on-accent);background:var(--grad,var(--accent))}
.pl-gripbar{position:absolute;left:50%;top:calc(100% + 6px);transform:translateX(-50%);display:grid;place-items:center;width:84px;height:26px;border-radius:13px;background:var(--panel,var(--c1,var(--bg)));color:var(--ink);box-shadow:0 6px 18px -6px #0008,0 0 0 1px color-mix(in srgb,var(--ink) 12%,transparent);cursor:grab;opacity:0;transition:opacity .15s;touch-action:none}
.pl-float:hover .pl-gripbar,.pl-float.is-drag .pl-gripbar{opacity:1}
.pl-float.is-drag .pl-gripbar{cursor:grabbing}
.pl-mini[data-type=vinyl] .pl-gripbar{top:calc(100% + 40px)}
.pl-pip .pl-gripbar{display:none}
.pl-mini .pl-grab{cursor:grab}
.pl-rz{position:absolute;top:-4px;width:26px;height:26px;opacity:0;transition:opacity .15s;touch-action:none;z-index:3;border-radius:8px;background:var(--panel,var(--c1,var(--bg)));box-shadow:0 0 0 1px color-mix(in srgb,var(--ink) 15%,transparent)}
.pl-rz::after{content:"";position:absolute;inset:6px;background:linear-gradient(135deg,#0000 45%,currentColor 45% 55%,#0000 55% 70%,currentColor 70% 80%,#0000 80%)}
.pl-rz.r{right:-4px;cursor:nwse-resize}.pl-rz.l{left:-4px;cursor:nesw-resize}.pl-rz.l::after{transform:scaleX(-1)}
.pl-float:hover .pl-rz,.pl-float.is-drag .pl-rz{opacity:.9}
.pl-pip .pl-rz{display:none}
.pl-mini[data-type=bar]{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:14px;padding:12px 16px 12px 12px}
.pl-mini[data-type=bar] .pl-mini-v{width:76px}
@container (max-width:340px){.pl-mini[data-type=bar] .pl-mini-ctl [data-act=prev],.pl-mini[data-type=bar] .pl-mini-ctl [data-act=next]{display:none}}
.pl-mini[data-type=card]{display:flex;flex-direction:column;gap:14px;padding:18px}
.pl-mini[data-type=card] .pl-mini-v{width:100%}
.pl-mini[data-type=card] .pl-mini-meta b{font-size:16px}
.pl-mini[data-type=card] .pl-play{width:52px;height:52px}
.pl-mini[data-type=card] .pl-mini-tools{opacity:1;top:8px;right:8px}
.pl-mini[data-type=vinyl]{background:none;box-shadow:none;border-radius:50%;aspect-ratio:1}
.pl-mini[data-type=vinyl] .pl-mini-v{width:100%;filter:drop-shadow(0 18px 30px #0009)}
.pl-mini[data-type=vinyl] .pl-mini-meta{display:none}
.pl-mini[data-type=vinyl] .pl-mini-ctl{position:absolute;inset:0;opacity:0;transition:opacity .2s;pointer-events:none}
.pl-mini[data-type=vinyl] .pl-mini-ctl .pl-ib{pointer-events:auto;background:#000a;backdrop-filter:none}
.pl-mini[data-type=vinyl] .pl-mini-ctl .pl-play{background:var(--grad,var(--accent))}
.pl-mini[data-type=vinyl]:hover .pl-mini-ctl,.pl-mini[data-type=vinyl]:focus-within .pl-mini-ctl{opacity:1}
.pl-mini[data-type=vinyl] .pl-mini-ctl .pl-ib{color:#fff}
.pl-mini[data-type=vinyl] .pl-mini-tools{top:auto;bottom:-6px;right:50%;transform:translateX(50%)}
.pl-mini[data-type=vinyl] .pl-rz.r{right:4%;top:4%}.pl-mini[data-type=vinyl] .pl-rz.l{left:4%;top:4%}
.pl-pip{margin:0;background:var(--panel,var(--bg));height:100vh;overflow:hidden}
.pl-pip .pl-mini{border-radius:0;box-shadow:none;min-height:100vh}
.pl-pip .pl-mini[data-type=vinyl]{background:var(--bg);border-radius:0;aspect-ratio:auto;display:grid;place-items:center}
.pl-pip .pl-mini[data-type=vinyl] .pl-mini-v{width:min(92vw,92vh)}

.pl-row{grid-template-columns:44px minmax(0,1fr) auto auto 40px;grid-template-areas:"th m lk bpm end"}
.pl-thumb{grid-area:th}.pl-meta{grid-area:m}.pl-like{grid-area:lk}.pl-bpm{grid-area:bpm}
.pl-dur,.pl-more{grid-area:end;justify-self:end}
.pl-row:hover .pl-dur,.pl-row:focus-within .pl-dur{opacity:0}
.pl-like,.pl-more{display:grid;place-items:center;width:32px;height:32px;border:0;border-radius:50%;background:none;color:inherit;cursor:pointer;opacity:0;transition:opacity .15s,transform .15s}
.pl-row:hover .pl-like,.pl-row:hover .pl-more,.pl-row:focus-within .pl-like,.pl-row:focus-within .pl-more,.pl-like.on{opacity:.75}
.pl-like:hover,.pl-more:hover{opacity:1!important;background:color-mix(in srgb,var(--ink) 9%,transparent)}
.pl-like.on,[data-act=like].on{color:var(--accent);opacity:1}
.pl-like.on svg,[data-act=like].on svg{fill:currentColor}
.pl-like:active,[data-act=like]:active{transform:scale(.85)}
.is-queued .pl-meta span::before{content:var(--inq,"In queue · ");color:var(--accent)}
.lb{display:flex;flex-direction:column;min-height:0;container-type:inline-size}
.lb-nav{display:flex;gap:6px;overflow-x:auto;padding:2px 2px 10px;scrollbar-width:none;flex:none}
.lb-nav::-webkit-scrollbar{display:none}
.lb-nav button{flex:none;display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 12px;border:0;border-radius:999px;background:var(--c2,#8882);color:var(--ink);font:500 13px/1 var(--font,system-ui);cursor:pointer;white-space:nowrap;max-width:200px}
.lb-nav button small{font-size:11px;opacity:.6;font-variant-numeric:tabular-nums}
.lb-nav button[aria-selected=true]{background:var(--ink);color:var(--bg)}
.lb-nav .lb-new{background:none;box-shadow:inset 0 0 0 1px var(--line,#8884);color:var(--mute,inherit)}
.lb-nav .lb-new:hover{color:var(--ink)}
.lb-head{display:flex;align-items:center;gap:10px;padding:4px 2px 8px;min-height:44px;flex:none}
.lb-head b{font-size:15px;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lb-name{font:650 15px var(--font,system-ui);color:var(--ink);background:none;border:0;border-bottom:1px dashed var(--line,#8886);padding:4px 0;min-width:0;flex:1 1 auto;width:8ch;border-radius:0}
.lb-name:focus{outline:none;border-bottom:1px solid var(--accent)}
.lb-count{font-size:12.5px;color:var(--mute,inherit);white-space:nowrap}
.lb-hb{margin-left:auto;display:flex;gap:4px;flex:none}
.lb-play{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;border:0;background:var(--accent);color:var(--on-accent);cursor:pointer}
.lb-play:hover{transform:scale(1.06)}
.lb-del{display:grid;place-items:center;min-width:36px;height:36px;padding:0 8px;border-radius:999px;border:0;background:none;color:var(--mute,inherit);cursor:pointer;font:600 12.5px var(--font,system-ui)}
.lb-del:hover,.lb-del.sure{color:#F31260;background:#F3126014}
.lb-tools{display:flex;gap:8px;align-items:center;padding:0 2px 8px;flex:none}
.lb-search{flex:1;display:flex;align-items:center;gap:8px;height:36px;padding:0 12px;border-radius:10px;background:var(--c2,#8882);color:var(--mute,inherit);cursor:text}
.lb-search input{flex:1;min-width:0;border:0;background:none;color:var(--ink);font:16px var(--font,system-ui);outline:none;padding:0}
.lb-search:focus-within{box-shadow:0 0 0 2px var(--accent)}
.lb-sort{display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 10px;border:0;border-radius:10px;background:none;color:var(--mute,inherit);font:500 12.5px var(--font,system-ui);cursor:pointer;white-space:nowrap}
.lb-sort:hover{background:var(--c2,#8882);color:var(--ink)}
.lb-list{flex:1;min-height:0;overflow:auto}
.lb-empty{color:var(--mute,inherit);font-size:13.5px;padding:24px 8px;margin:0;text-align:center}
@container (max-width:380px){.pl-bpm{display:none}.lb-sort span{display:none}.pl-like:not(.on){display:none}.pl-row{gap:10px;padding:8px 6px}}
.pl-menu{position:fixed;z-index:3000;min-width:230px;max-width:300px;max-height:min(420px,80vh);overflow:auto;padding:6px;border-radius:14px;background:var(--c1,var(--bg));color:var(--ink);box-shadow:0 16px 48px -8px #0007,0 0 0 1px var(--line,#8884);font:14px/1.2 var(--font,system-ui);animation:pl-pop .14s ease-out}
.pl-menu button{display:flex;align-items:center;gap:10px;width:100%;padding:9px 10px;border:0;border-radius:9px;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
.pl-menu button span{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pl-menu button:hover,.pl-menu button:focus-visible{background:var(--c2,#8882);outline:none}
.pl-menu button .ic:last-child:not(:first-child){color:var(--accent)}
.pl-menu .danger{color:#F31260}
.pl-menu hr{border:0;border-top:1px solid var(--line,#8884);margin:5px 4px}
.pl-mh{font-size:12px;color:var(--mute,inherit);padding:8px 10px 4px}
.pl-toast{position:fixed;left:50%;bottom:calc(120px + env(safe-area-inset-bottom,0px));transform:translate(-50%,20px);opacity:0;pointer-events:none;z-index:3001;padding:10px 16px;border-radius:12px;background:var(--ink);color:var(--bg);font:600 13.5px var(--font,system-ui);box-shadow:0 10px 30px #0005;transition:opacity .2s,transform .2s;white-space:nowrap}
.pl-toast.on{opacity:1;transform:translate(-50%,0)}
.pl-grab{cursor:grab;touch-action:none}
.pl-grab.is-grab{cursor:grabbing}
.pl-arm{position:absolute;top:-4%;right:-12%;width:30%;aspect-ratio:120/330;height:auto;pointer-events:none;overflow:visible;filter:drop-shadow(0 8px 6px #0005);z-index:2}
.pl-arm-r{transform-origin:86px 34px;transform-box:view-box;pointer-events:auto;cursor:grab}
.pl-arm.is-grab .pl-arm-r{cursor:grabbing}
.pl-arm-base{fill:var(--c1,#222);stroke:color-mix(in srgb,var(--ink) 15%,transparent)}
.pl-arm-rod{fill:none;stroke:var(--ink);stroke-width:5;stroke-linecap:round;opacity:.88}
.pl-arm-hit{fill:none;stroke:transparent;stroke-width:26;stroke-linecap:round}
.pl-arm-head{fill:var(--ink)}
.pl-arm-r:hover .pl-arm-rod,.pl-arm.is-grab .pl-arm-rod{stroke:var(--accent);opacity:1}
.pl-arm-r:hover .pl-arm-head,.pl-arm.is-grab .pl-arm-head{fill:var(--accent)}
.pl-arm-tip{position:absolute;right:-6%;top:-2%;transform:translateY(-110%);padding:5px 9px;border-radius:8px;background:var(--ink);color:var(--bg);font:600 12.5px var(--font,system-ui);font-variant-numeric:tabular-nums;z-index:3;pointer-events:none}
.art-disc .pl-label{inset:1.5%;width:97%;height:97%}
.art-disc .pl-disc::after{content:"";position:absolute;inset:0;border-radius:50%;pointer-events:none;background:radial-gradient(circle,#0000 0 2%,#000a 2.2% 3.2%,#0000 3.4% 14%,#00000059 14.4% 15.2%,#0000 15.6%),repeating-radial-gradient(circle,#0000 0 1.6px,#0000001c 1.9px 2.8px)}
.art-disc .pl-grooves{display:none}
.pl-disc::before{background:radial-gradient(circle,#0000 0 30%,#ffffff26 31% 32%,#0000 33%),var(--grad,var(--accent))}
.pl-sw i{background:var(--sw)}
.accent-grad .pl-sw i{background:linear-gradient(135deg,var(--sw),var(--sw2,var(--sw)))}
.lb-grid{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(128px,1fr));gap:14px;align-content:start;padding:2px}
.lb-album{cursor:pointer;border-radius:12px;padding:6px;outline-offset:2px;min-width:0}
.lb-album:hover{background:var(--c2,#8882)}
.lb-album img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:8px;display:block;box-shadow:0 10px 24px -12px #0008}
.lb-album b{display:block;margin-top:8px;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lb-album span{display:block;font-size:12px;color:var(--mute,inherit);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lb-back{display:grid;place-items:center;width:32px;height:32px;border:0;border-radius:50%;background:var(--c2,#8882);color:var(--ink);cursor:pointer;flex:none}
.lb-acv{width:40px;height:40px;border-radius:6px;object-fit:cover;flex:none}
.pl-dlg{position:fixed;inset:0;z-index:2500;display:grid;place-items:center;padding:16px;background:#0007;animation:pl-fade .15s}
@keyframes pl-fade{from{opacity:0}}
.pl-dlg-card{position:relative;width:min(440px,100%);max-height:calc(100vh - 32px);overflow:auto;background:var(--c1,var(--bg));color:var(--ink);border-radius:22px;padding:22px;box-shadow:0 30px 80px #000a,0 0 0 1px var(--line,#8884);font:14px/1.45 var(--font,system-ui)}
.pl-dlg.wide .pl-dlg-card{width:min(860px,100%);height:min(640px,calc(100vh - 32px));padding:0;overflow:hidden}
.pl-dlg-x{position:absolute;top:10px;right:10px;color:var(--ink)}
.pl-info-h{display:flex;gap:14px;align-items:center;margin-bottom:14px;padding-right:30px}
.pl-info-h img{width:64px;height:64px;border-radius:8px;object-fit:cover}
.pl-info-h b{display:block;font-size:17px}.pl-info-h span{color:var(--mute,inherit)}
.pl-info{width:100%;border-collapse:collapse;font-size:13.5px}
.pl-info th{text-align:left;font-weight:500;color:var(--mute,inherit);padding:7px 12px 7px 0;white-space:nowrap;vertical-align:top}
.pl-info td{padding:7px 0;overflow-wrap:anywhere}
.pl-info tr+tr{border-top:1px solid var(--line,#8883)}
.pl-info kbd{font:600 12px ui-monospace,monospace;padding:2px 7px;border-radius:6px;background:var(--c2,#8882)}
.pl-set{display:grid;grid-template-columns:210px minmax(0,1fr);height:100%}
.pl-set-nav{display:flex;flex-direction:column;gap:2px;padding:18px 10px;background:var(--c2,#8881);border-right:1px solid var(--line,#8883)}
.pl-set-nav button{display:flex;align-items:center;gap:10px;padding:10px 12px;border:0;border-radius:10px;background:none;color:var(--mute,inherit);font:500 14px var(--font,system-ui);text-align:left;cursor:pointer}
.pl-set-nav button:hover{color:var(--ink)}
.pl-set-nav button[aria-selected=true]{background:var(--c1,var(--bg));color:var(--ink);box-shadow:0 1px 2px #0002}
.pl-set-body{overflow:auto;padding:22px 26px 30px}
.pl-set-body h2{margin:0 0 16px;font-size:20px;letter-spacing:-.02em}
.pl-set-body h3{margin:22px 0 8px;font-size:14px}
.pl-set-body section{display:flex;flex-direction:column;gap:16px}
.pl-sg{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:14px 0;border-top:1px solid var(--line,#8883)}
.pl-sg.col{flex-direction:column;align-items:stretch}
.pl-sg b{font-size:14px}.pl-sg p{margin:2px 0 0;font-size:12.5px;color:var(--mute,inherit)}
.pl-sg .seg{align-self:flex-start;flex-wrap:wrap}
.chips{display:flex;flex-wrap:wrap;gap:6px}
.chip.danger{color:#F31260}
.pl-sr{display:grid;grid-template-columns:110px minmax(0,1fr) 64px;align-items:center;gap:12px;font-size:13.5px;font-weight:500}
.pl-sr output{text-align:right;color:var(--mute,inherit);font-variant-numeric:tabular-nums;font-size:12.5px}
.pl-eqg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 24px;padding:8px 0 0}
.pl-eqg label{display:grid;grid-template-columns:58px minmax(0,1fr) 44px;align-items:center;gap:10px;font-size:12px;color:var(--mute,inherit);font-variant-numeric:tabular-nums}
.pl-eqg output{text-align:right}
@media (max-width:640px){.pl-eqg{grid-template-columns:minmax(0,1fr)}}
.pl-tips{margin:0;padding-left:18px;color:var(--mute,inherit);font-size:13px;display:grid;gap:4px}
.pl-fmt{border-collapse:collapse;font-size:13px;width:100%}
.pl-fmt th,.pl-fmt td{text-align:left;padding:6px 10px 6px 0;border-bottom:1px solid var(--line,#8883)}
.pl-fmt th{font-weight:500;color:var(--mute,inherit)}
.pl-fmt .ok{color:#17C964;font-weight:600}.pl-fmt .no{color:var(--mute,inherit)}
.pl-mini-panel{position:absolute;left:0;right:0;top:calc(100% + 8px);display:flex;flex-direction:column;gap:10px;padding:14px;border-radius:16px;background:var(--panel,var(--c1,var(--bg)));box-shadow:0 18px 50px -12px #0008,0 0 0 1px color-mix(in srgb,var(--ink) 10%,transparent);max-height:340px;cursor:default}
.pl-mini.panel-up .pl-mini-panel{top:auto;bottom:calc(100% + 8px)}
.pl-mini.panel-left .pl-mini-panel{top:0;bottom:auto;left:auto;right:calc(100% + 10px);width:300px;max-height:min(420px,90vh)}
.pl-mini[data-type=vinyl] .pl-mini-panel{left:-30px;right:-30px;top:calc(100% + 16px);min-width:280px}
.pl-mini-panel .pl-sr{grid-template-columns:56px minmax(0,1fr) 54px;font-size:12.5px}
.pl-mp-row{display:flex;gap:6px}
.pl-mp-list{list-style:none;margin:0;padding:0;overflow:auto;min-height:60px;flex:1}
.pl-mp-list button{display:flex;align-items:center;gap:10px;width:100%;padding:6px;border:0;border-radius:9px;background:none;color:var(--ink);text-align:left;cursor:pointer;font:inherit}
.pl-mp-list button:hover{background:var(--c2,#8882)}
.pl-mp-list button.on b{color:var(--accent)}
.pl-mp-list img{width:32px;height:32px;border-radius:5px;object-fit:cover}
.pl-mp-list span{display:flex;flex-direction:column;min-width:0}
.pl-mp-list b,.pl-mp-list small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pl-mp-list b{font-size:13px;font-weight:550}.pl-mp-list small{font-size:11.5px;color:var(--mute,inherit)}
.pl-pip .pl-mini .pl-mini-panel{position:fixed!important;inset:0!important;top:0!important;bottom:0!important;left:0!important;right:0!important;width:auto!important;transform:none!important;margin:0!important;border-radius:0;max-height:none!important;z-index:50;padding-top:42px;overflow:auto}
.pl-pip{background:#0b0b0d;overflow:hidden}
.pl-native *,.pl-native *::before,.pl-native *::after{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
.pl-native .pl-mini[data-type=vinyl] .pl-mini-v{filter:none!important;border-radius:50%;box-shadow:0 10px 24px rgba(0,0,0,.45)}
.pl-native .pl-mini[data-type=vinyl] .pl-mini-ctl .pl-ib{background:rgba(0,0,0,.72)}
.pl-native.pl-locked .pl-mini-tools,.pl-native.pl-locked .pl-gripbar,.pl-native.pl-locked .pl-rz,.pl-native.pl-locked .pl-mini-ctl{display:none!important}
.pl-native.pl-locked .pl-mini{opacity:.9}
.pl-prev{width:100%}
.pl-mini,.pl-mini *{-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
.pl-native.private-mini .pl-mini img,.pl-native.private-mini .pl-mini-meta b,.pl-native.private-mini .pl-mini-meta span,.pl-native.private-mini .pl-mp-list{visibility:hidden!important}
.pl-set .desk-row{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
.pl-set .desk-row .chip[aria-pressed=true]{background:var(--accent);color:var(--on-accent)}
.pl-set .desk-row .chip:disabled{opacity:.45}
.pl-mini img{-webkit-user-drag:none;pointer-events:none}
.pl-mini .pl-mini-v:focus,.pl-mini .pl-vinyl:focus,.pl-mini .pl-mini-v *:focus{outline:none}
.pl-mini ::selection{background:transparent}
.pl-float .pl-mini:not([data-type=vinyl]){padding-bottom:44px}
.pl-float .pl-mini:not([data-type=vinyl]) .pl-mini-tools{top:auto;bottom:5px;right:50%;transform:translateX(50%)}
.pl-float .pl-rz.r{cursor:nesw-resize}
.pl-float .pl-rz.l{cursor:nwse-resize}
.pl-native .pl-gripbar{display:none!important}
.pl-native .pl-mini-v,.pl-native .pl-mini-v *{cursor:grab!important}
.pl-native .is-drag .pl-mini-v,.pl-native .is-drag .pl-mini-v *{cursor:grabbing!important}
.pl-native .pl-mini[data-type=vinyl] .pl-mini-tools{top:auto!important;bottom:-10px!important;opacity:0;transition:opacity .15s}
.pl-native .pl-float:hover .pl-mini[data-type=vinyl] .pl-mini-tools,.pl-native .pl-mini.panel-open .pl-mini-tools{opacity:1}
.pl-native .pl-mini[data-type=vinyl] .pl-rz.r,.pl-native .pl-mini[data-type=vinyl] .pl-rz.l{top:2%!important;bottom:auto!important;width:22px;height:22px;border-radius:50%}
.pl-native .pl-mini[data-type=vinyl] .pl-rz.r{cursor:nesw-resize}.pl-native .pl-mini[data-type=vinyl] .pl-rz.l{cursor:nwse-resize}
.pl-native .pl-mini:not([data-type=vinyl]) .pl-rz{top:-4px!important;bottom:auto!important}
.pl-native .pl-mini .pl-mini-panel output:empty{display:none}
.pl-nat-only{display:none!important}.pl-native .pl-nat-only{display:inline-grid!important}
html.pl-nat,html.pl-nat body.pl-native{background:transparent!important;overflow:hidden;margin:0;min-height:0;height:100%}
.pl-native .pl-float{position:absolute;left:12px;top:12px;animation:none;cursor:default}
.pl-native .pl-gripbar{-webkit-app-region:drag;cursor:move}
.pl-native .pl-mini button,.pl-native .pl-mini input,.pl-native .pl-rz,.pl-native .pl-mini-panel{-webkit-app-region:no-drag}
.pl-native .pl-mini .pl-mini-panel{position:absolute!important;bottom:auto!important;left:0!important;right:auto!important;transform:none!important;width:300px!important;max-height:340px;overflow:auto}
.pl-pip .pl-pipglow{position:fixed;inset:-10%;width:120%;height:120%;object-fit:cover;opacity:.75;z-index:0;pointer-events:none;image-rendering:auto}
.pl-pip .pl-mini{position:relative;z-index:1;background:transparent}
.pl-pip .panel-open .pl-mini-tools{z-index:6;opacity:1}
.pl-set-body h3{display:flex;justify-content:space-between;align-items:baseline;margin:10px 0 0;font-size:13px;font-weight:650;color:var(--ink)}
.pl-set-body h3 output{font-weight:500;color:var(--mute,inherit);font-size:12.5px}
.pl-set-body section{gap:12px}
.pl-row2{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:12px 0;border-top:1px solid var(--line,#8883)}
.pl-row2 b{font-size:14px}.pl-row2 p{margin:2px 0 0;font-size:12.5px;color:var(--mute,inherit)}
.pl-hint{margin:-6px 0 0;font-size:12px;color:var(--mute,inherit)}
.pl-switch{position:relative;flex:none;width:46px;height:28px;border:0;border-radius:14px;background:var(--c3);cursor:pointer;transition:background .2s}
.pl-switch i{position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 1px 3px #0005;transition:transform .2s cubic-bezier(.3,.8,.3,1.2)}
.pl-switch[aria-pressed=true]{background:var(--grad,var(--accent))}
.pl-switch[aria-pressed=true] i{transform:translateX(18px)}
.pl-switch:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.seg.pl-wide{align-self:stretch;display:flex}
.seg.pl-wide button{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:32px}
.seg.wrap{flex-wrap:wrap}.seg.wrap button{flex:1 0 auto;padding:0 10px}
.pl-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(122px,1fr));gap:10px}
.pl-cards.two{grid-template-columns:repeat(2,minmax(0,160px))}.pl-cards.three{grid-template-columns:repeat(3,minmax(0,140px))}
.pl-card{display:flex;flex-direction:column;gap:8px;padding:8px;border:0;border-radius:14px;background:var(--c2);color:var(--ink);font:500 13px var(--font,system-ui);cursor:pointer;text-align:left;box-shadow:inset 0 0 0 1.5px transparent}
.pl-card:hover{box-shadow:inset 0 0 0 1.5px var(--c3)}
.pl-card[aria-pressed=true]{box-shadow:inset 0 0 0 2px var(--accent)}
.pl-card[aria-pressed=true]>span:last-child{color:var(--accent)}
.pl-prev{position:relative;display:block;aspect-ratio:16/10;border-radius:9px;overflow:hidden;background:color-mix(in srgb,var(--ink) 92%,var(--accent))}
.pl-prev i{position:absolute;display:block}
.pv-rec{aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,var(--accent) 0 17%,#111 18% 100%);box-shadow:0 0 0 1px #fff2 inset}
.pv-rec.big{left:30%;top:10%;width:40%}
.pv-rec.disc{background:radial-gradient(circle,#111 0 4%,#0000 5%),linear-gradient(135deg,var(--accent),var(--accent-2,var(--accent)))}
.pv-ln{height:6%;border-radius:3px;background:#fff9}.pv-ln.dim{background:#fff5}.pv-ln.acc{background:var(--accent)}
.pv-col{top:0;bottom:0;background:#ffffff14}
.pv-box{border-radius:5px;background:#ffffff1c}.pv-box.acc{background:var(--accent)}
.pv-sq{border-radius:3px;background:linear-gradient(135deg,var(--accent),var(--accent-2,var(--accent)))}.pv-sq.s{width:14%;height:20%;opacity:.7}
.pv-glow{inset:0;background:radial-gradient(ellipse at 25% 55%,color-mix(in srgb,var(--accent) 55%,transparent),transparent 70%)}
.pv-sys{background:linear-gradient(135deg,#f4f4f5 0 50%,#18181b 50%)!important}.pv-light{background:#f4f4f5!important}.pv-dark{background:#18181b!important}
.pv-light .pv-ln{background:#11181c80}.pv-light .pv-ln.dim{background:#11181c40}
.pv-wave{display:grid!important;place-items:center;padding:8px;color:var(--accent)}.pv-wave svg{width:100%;height:100%}
.pl-card[data-mode-set][aria-pressed=true],.pl-card[data-wave-style][aria-pressed=true]{box-shadow:inset 0 0 0 2px var(--accent)}
.pl-surfs{display:grid;grid-template-columns:repeat(auto-fill,minmax(78px,1fr));gap:8px}
.pl-surf{display:flex;flex-direction:column;align-items:center;gap:6px;padding:6px 4px;border:0;border-radius:12px;background:none;color:var(--ink);cursor:pointer;font:500 12px var(--font,system-ui)}
.pl-surf small{font-size:11.5px;color:var(--mute,inherit);white-space:nowrap}
.pl-sv{display:block;width:100%;aspect-ratio:16/10;border-radius:9px;overflow:hidden;background:linear-gradient(90deg,var(--a,var(--bg)) 0 50%,var(--b,var(--c2)) 50% 75%,var(--c,var(--c3)) 75%);box-shadow:inset 0 0 0 1px var(--line,#8884)}
.pl-sv img{width:100%;height:100%;object-fit:cover;filter:saturate(1.3) brightness(.7)}
.pl-surf[data-surface=default] .pl-sv{background:repeating-linear-gradient(45deg,var(--c2) 0 6px,var(--c3) 6px 12px)}
.pl-surf[aria-pressed=true] .pl-sv{box-shadow:0 0 0 2px var(--accent)}
.pl-surf[aria-pressed=true] small{color:var(--accent)}
.themes.big .pl-sw{width:34px;height:34px}
.pl-keys{display:flex;flex-direction:column}
.pl-key{display:grid;grid-template-columns:minmax(0,1fr) auto 32px;align-items:center;gap:10px;padding:7px 0;border-top:1px solid var(--line,#8883);font-size:13.5px}
.pl-kb{min-width:96px;height:32px;padding:0 12px;border-radius:8px;border:0;background:var(--c2);color:var(--ink);font:600 13px ui-monospace,SFMono-Regular,monospace;cursor:pointer;box-shadow:inset 0 -2px 0 var(--c3)}
.pl-kb:hover{box-shadow:inset 0 0 0 1.5px var(--accent)}
.pl-kb.rec{background:var(--grad,var(--accent));color:var(--on-accent);box-shadow:none;font-family:var(--font,system-ui)}
.pl-key .pl-ib{width:30px;height:30px;color:var(--mute,inherit)}
.pl-inp{height:32px;padding:0 10px;border-radius:9px;border:1px solid var(--c3);background:var(--c1,var(--bg));color:var(--ink);font:16px var(--font,system-ui);width:160px}
.pl-inp:focus{outline:2px solid var(--accent);outline-offset:0}
.pl-newp{display:inline-flex;gap:6px;align-items:center}
.pl-eqa{margin-top:2px}
.pl-st{color:var(--accent)!important;font-weight:600}
.ctl-plan{margin:0;font-size:12.5px;color:var(--mute,inherit)}
[dir=rtl] .stage,[dir=rtl] .transport,[dir=rtl] .seek,[dir=rtl] .pl-vinyl,[dir=rtl] .recwrap,[dir=rtl] .armhost,[dir=rtl] .pl-mini,[dir=rtl] .vol,[dir=rtl] .platter-wrap,[dir=rtl] .decks,[dir=rtl] .pl-eqg label,[dir=rtl] .pl-sr{direction:ltr}
[dir=rtl] .info{direction:rtl}
[dir=rtl] input[type=range],[dir=rtl] canvas,[dir=rtl] .xf-track,[dir=rtl] .pl-mini-bar{direction:ltr}
[dir=rtl] .pl-dlg-x{right:auto;left:10px}
[dir=rtl] .pl-info th,[dir=rtl] .pl-fmt th,[dir=rtl] .pl-fmt td{text-align:right}
@media (max-width:640px){.pl-set{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}.pl-set-nav{flex-direction:row;overflow-x:auto;padding:10px;border-right:0;border-bottom:1px solid var(--line,#8883)}.pl-set-nav span{white-space:nowrap}.pl-sr{grid-template-columns:80px minmax(0,1fr) 54px}}
@media (prefers-reduced-motion:reduce){.pl-eq i{animation:none}.pl-float{animation:none}}
`;

E.boot = opts => {
  opts = opts || {};
  const st = document.createElement('style'); st.textContent = css; document.head.prepend(st);
  applyTheme(); pickers(); bindUI(document);
  addEventListener('dragover', e => { e.preventDefault(); document.body.classList.add('pl-drop'); });
  addEventListener('dragleave', e => { if (!e.relatedTarget) document.body.classList.remove('pl-drop'); });
  addEventListener('drop', e => { e.preventDefault(); document.body.classList.remove('pl-drop'); if (e.dataTransfer) filesFromDrop(e.dataTransfer).then(fs => { if (!E.addFiles(fs) && fs.length) toast('No playable audio in what you dropped'); }); });
  loop(window); watchLang(document); applyLang(document);
  (async () => { await restore(); restorePosition(); if (opts.demo !== false) loadDemos(opts.demos); })();
};

Object.assign(E, { tonearm, beat: el => beats.add(el), library, libRow, openMenu, icon, THEMES, fmt, esc, bindUI, renderList, renderThemes, vinyl, wave, meter, genCover, active, detectBPM, nextIndex });
window.Plastinka = E;
})();
