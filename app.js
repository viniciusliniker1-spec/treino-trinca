/* Fit Building: perfis no aparelho, montador de treino, biblioteca, plano mês a mês. */
'use strict';
const $ = id => document.getElementById(id);
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = t => String(t).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const isoDay = d => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const today = () => isoDay(new Date());
const daysBetween = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);
const addDays = (iso, n) => isoDay(new Date(new Date(iso + 'T12:00').getTime() + n * 864e5));
const fmtDate = iso => iso ? iso.split('-').reverse().slice(0, 2).join('/') : '';
const fmtT = s => Math.floor(s / 60) + ':' + String(Math.max(0, s % 60)).padStart(2, '0');
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const DNAME = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

/* ---------- Ícones ---------- */
const I = {
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>',
  down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5z"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/></svg>',
  chev: '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  yt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15.1V8.9l5.8 3.1z"/></svg>',
  swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/></svg>',
  cam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="3.5"/><path d="M8 6l1.5-2h5L16 6"/></svg>',
  drop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3c4 3 6 6.5 6 10a6 6 0 0 1-12 0c0-3.5 2-7 6-10z"/></svg>',
  dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
  ul: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V9M7 14l5-5 5 5M5 4h14"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  dumb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg>',
  apple: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8c-1.6-1.3-5.2-1.6-6.6 1.4S5 16.8 7.4 19.6c1.5 1.7 3 1.2 4.6.7 1.6.5 3.1 1 4.6-.7 2.4-2.8 3-7.2 1.6-10.2S13.600 6.700 12 8z"/><path d="M12 8c0-2.200 1-3.800 3-4.600"/></svg>',
  layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.500l9 5-9 5-9-5z"/><path d="M3 12l9 5 9-5"/><path d="M3 16.500l9 5 9-5"/></svg>',
  bars: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 20v-6M12 20V9M19 20V4"/></svg>',
  flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c.8 3.500 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.500 2.500-4.500.200 1.500.800 2.300 1.500 2.500C11 9.500 11 6.500 12 3z"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  chk: '<svg viewBox="0 0 24 24"><rect x="2.500" y="2.500" width="19" height="19" rx="5" fill="currentColor"/><path d="M7.500 12.500l3 3 6-6.500" fill="none" stroke="#fff" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  cup: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M16 10h1.500a2.500 2.500 0 0 1 0 5H15.500M8 3v3M12 3v3"/></svg>',
  fork: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10"/><path d="M17 21V3c-2 1.500-3 4-3 7v4h3"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.500A8 8 0 1 1 9.500 4a6.500 6.500 0 0 0 10.500 10.500z"/></svg>',
  pulse: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l2.500-6 4 12 2.500-6H21"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/></svg>'
};

/* ---------- Biblioteca ---------- */
const EXS = window.EXS || [];
const EX = Object.fromEntries(EXS.map(e => [e.id, e]));
const HOWPT = window.HOWPT || {};
const PLANO = window.PLANO || [];
const SUG = window.SUGESTOES || {};
const LOCAL_IMG = new Set('Ab_Crunch_Machine,Alternate_Incline_Dumbbell_Curl,Barbell_Bench_Press_-_Medium_Grip,Barbell_Full_Squat,Barbell_Hip_Thrust,Bent_Over_Barbell_Row,Cable_Crossover,Cable_Crunch,Cable_Hammer_Curls_-_Rope_Attachment,Cable_Lying_Triceps_Extension,Cable_Rope_Overhead_Triceps_Extension,Calf_Press_On_The_Leg_Press_Machine,Chin-Up,Dumbbell_Shoulder_Press,EZ-Bar_Curl,Hack_Squat,Hammer_Curls,Hanging_Leg_Raise,Incline_Dumbbell_Press,Leg_Extensions,Leg_Press,Leverage_Iso_Row,Lying_Leg_Curls,Machine_Bench_Press,Machine_Shoulder_Military_Press,Narrow_Stance_Leg_Press,One-Arm_Dumbbell_Row,One-Arm_Side_Laterals,Plank,Pullups,Reverse_Machine_Flyes,Romanian_Deadlift,Seated_Cable_Rows,Seated_Calf_Raise,Seated_Leg_Curl,Side_Lateral_Raise,Smith_Machine_Squat,Split_Squat_with_Dumbbells,Standing_Calf_Raises,Standing_Dumbbell_Triceps_Extension,Straight-Arm_Pulldown,Thigh_Abductor,Triceps_Pushdown_-_Rope_Attachment,Wide-Grip_Lat_Pulldown'.split(','));
const RAW = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/';
const imgUrl = (id, k = 0) => LOCAL_IMG.has(id) ? `img/${id}-${k}.jpg` : `${RAW}${encodeURIComponent(id)}/${k}.jpg`;
const thumb = (id, cls = 'th') => `<img class="${cls}" src="${imgUrl(id)}" alt="" loading="lazy" decoding="async" width="64" height="64">`;
const MPT = { chest: 'Peito', shoulders: 'Ombros', triceps: 'Tríceps', biceps: 'Bíceps', forearms: 'Antebraços', abdominals: 'Abdômen', quadriceps: 'Quadríceps', hamstrings: 'Posterior de coxa', glutes: 'Glúteos', calves: 'Panturrilhas', lats: 'Dorsais', 'middle back': 'Meio das costas', 'lower back': 'Lombar', traps: 'Trapézio', abductors: 'Abdutores', adductors: 'Adutores', neck: 'Pescoço' };
const GROUPS = [
  ['peito', 'Peito', ['chest']], ['costas', 'Costas', ['lats', 'middle back']], ['ombros', 'Ombros', ['shoulders']],
  ['biceps', 'Bíceps', ['biceps']], ['triceps', 'Tríceps', ['triceps']], ['quadriceps', 'Quadríceps', ['quadriceps']],
  ['posterior', 'Posterior', ['hamstrings']], ['gluteos', 'Glúteos', ['glutes', 'abductors']], ['panturrilha', 'Panturrilha', ['calves']],
  ['abdomen', 'Abdômen', ['abdominals']], ['lombar', 'Lombar', ['lower back']], ['trapezio', 'Trapézio', ['traps']],
  ['antebraco', 'Antebraço', ['forearms']], ['adutores', 'Adutores', ['adductors']]
];
const MAJOR = ['peito', 'costas', 'ombros', 'biceps', 'triceps', 'quadriceps', 'posterior', 'gluteos', 'panturrilha', 'abdomen'];
const GNAME = Object.fromEntries(GROUPS.map(g => [g[0], g[1]]));
const groupOf = m => (GROUPS.find(g => g[2].includes(m)) || [null])[0];
const EQN = { maquina: 'Máquina', polia: 'Polia', halteres: 'Halteres', barra: 'Barra', barraw: 'Barra W', corpo: 'Peso do corpo', bola: 'Bola suíça', outro: 'Outro' };
const LVN = { 1: 'Iniciante', 2: 'Intermediário', 3: 'Avançado' };
const CATN = { forca: 'Musculação', alongamento: 'Alongamento', cardio: 'Cardio' };
const SEARCH = EXS.map(e => norm(e.n + ' ' + e.en + ' ' + e.p.concat(e.s).map(m => MPT[m] || m).join(' ') + ' ' + EQN[e.e]));
const ytUrl = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);

/* ---------- Painel de músculos (bonecos frente e costas) ---------- */
const MCOL = ['#1EA0FF', '#3D6FE3', '#6C97EC', '#A3C4F6', '#C7DBFA'];
const SIL = 'M50 27 L55 27 C56 31 58 32 62 33 C70 34 75 37 76 44 C77 52 77 60 78 68 C79 76 80 84 81 92 C82 98 82 104 80 107 C78 108 76 106 76 102 C75 96 73 88 71 80 C70 74 69 68 68 62 L66 56 C66 66 65 76 64 84 C65 90 66 96 66 102 C66 116 64 132 62 146 C62 156 63 170 61 184 C61 190 62 194 63 197 L54 198 C54 194 55 188 54 182 C53 170 53 158 53 148 C53 136 52 120 51 106 L50 104 Z';
const MF = {
  traps: 'M55 28 C57 31 59 32 62 33 L56 34Z',
  shoulders: 'M62 34 C70 34 75 38 76 46 C74 50 70 50 66 47 C64 42 63 38 62 34Z',
  chest: 'M51 36 C56 34 62 35 66 40 C67 45 66 50 62 52 C57 53 53 52 51 50Z',
  biceps: 'M68 50 C72 50 75 54 76 60 C76 66 74 70 71 70 C69 66 68 58 68 50Z',
  forearms: 'M72 72 C76 72 78 78 79 86 C80 92 80 98 79 100 C77 96 75 90 73 84 C72 80 71 76 72 72Z',
  abdominals: 'M51 54 L59 54 C60 62 60 72 59 84 C57 90 54 93 51 94Z',
  abductors: 'M63 86 C65 90 66 96 66 101 L63 104 C62 98 62 92 63 86Z',
  adductors: 'M51 104 C54 106 56 110 56 116 C55 122 53 126 52 128 C51 120 51 112 51 104Z',
  quadriceps: 'M57 104 C61 102 65 104 65 112 C65 124 63 136 61 144 C58 146 55 145 54 142 C53 132 54 116 57 104Z',
  calves: 'M61 152 C63 158 63 168 61 178 L58 178 C58 168 58 160 61 152Z M54 152 C56 160 56 168 55 176 L53 172 C53 164 53 158 54 152Z'
};
const MB = {
  traps: 'M50 26 L55 27 C57 31 60 33 64 34 C60 38 55 44 50 54Z',
  shoulders: 'M64 34 C70 34 75 38 76 46 C72 47 68 46 65 42Z',
  triceps: 'M68 48 C72 48 76 54 77 62 C76 68 73 70 71 70 C69 64 68 56 68 48Z',
  forearms: 'M72 72 C76 72 78 78 79 86 C80 92 80 98 79 100 C77 96 75 90 73 84 C72 80 71 76 72 72Z',
  lats: 'M56 44 C61 41 65 43 66 50 C66 60 64 70 60 78 C56 74 54 66 53 58Z',
  'middle back': 'M50 40 L55 40 C55 46 54 52 52 56 L50 58Z',
  'lower back': 'M50 74 L57 74 C58 80 58 86 56 90 L50 90Z',
  abductors: 'M60 88 C63 89 65 92 66 97 L61 94Z',
  glutes: 'M51 92 C57 89 64 92 66 100 C66 108 62 113 56 113 C53 113 51 111 51 108Z',
  hamstrings: 'M52 116 C57 114 63 116 64 124 C63 134 62 140 60 146 L55 146 C54 138 53 128 52 116Z',
  calves: 'M54 150 C59 148 63 154 62 164 C61 172 59 176 57 178 C55 174 54 166 54 150Z'
};
function colOf(m, p, s) { if (p.includes(m)) return MCOL[0]; const j = s.indexOf(m); return j >= 0 ? MCOL[Math.min(j + 1, MCOL.length - 1)] : null; }
function fig(map, p, s, ox) {
  const half = Object.entries(map).map(([m, d]) => { const c = colOf(m, p, s); return `<path d="${d}" fill="${c || 'url(#mg)'}" ${c ? 'filter="url(#gl)"' : 'stroke="rgba(20,26,36,.35)" stroke-width=".5"'}/>`; }).join('');
  return `<g transform="translate(${ox + 50} 0) scale(1.18 1) translate(-50 0)"><ellipse cx="50" cy="16" rx="8.5" ry="10.5" fill="url(#bg2)"/><path d="${SIL}" fill="url(#bg2)"/><g transform="translate(100 0) scale(-1 1)"><path d="${SIL}" fill="url(#bg2)"/></g>${half}<g transform="translate(100 0) scale(-1 1)">${half}</g></g>`;
}
function bodySvg(p, s) {
  return `<svg viewBox="0 0 236 202" role="img" aria-label="Músculos acionados: ${[...p, ...s].map(x => MPT[x] || x).join(', ')}"><defs><linearGradient id="bg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C3CAD4"/><stop offset="1" stop-color="#7E8794"/></linearGradient><linearGradient id="mg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B2BAC5"/><stop offset="1" stop-color="#8E97A3"/></linearGradient><filter id="gl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>${fig(MF, p, s, 8)}${fig(MB, p, s, 128)}</svg>`;
}
function musclePanel(p, s, title = 'Músculos acionados') {
  const rows = [...p.map(m => [m, MCOL[0], 'principal']), ...s.map((m, j) => [m, MCOL[Math.min(j + 1, MCOL.length - 1)], 'secundário'])];
  return `<section class="mpanel"><h4>${title}</h4><div class="mp-body"><div class="mp-fig">${bodySvg(p, s)}<div class="mp-lbl"><span>Frente</span><span>Costas</span></div></div>
  <ul class="mp-leg">${rows.map(([m, c, t]) => `<li><i style="background:${c}"></i><div><b>${MPT[m] || m}</b><small>${t}</small></div></li>`).join('')}</ul></div></section>`;
}

/* ---------- Armazenamento ---------- */
const LS = {
  get(k, f) { try { const v = localStorage.getItem(k); return v == null ? f : JSON.parse(v); } catch (e) { return f; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { toast('Não foi possível salvar neste aparelho.'); return false; } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { } }
};
const ROOT_KEY = 'tt2:root';
let root = LS.get(ROOT_KEY, null) || { v: 1, profiles: [], last: null };
const saveRoot = () => LS.set(ROOT_KEY, root);
const dataKey = id => 'tt2:d:' + id;
const blank = () => ({ workouts: [], seq: 0, log: [], loads: {}, sess: null, applied: 0, arch: [], bsMig: 0, cardio: [], meas: [], ach: {}, achMig: 0 });
let P = null, D = null; // perfil e dados do perfil atual
const saveD = () => P && LS.set(dataKey(P.id), D);
const COLORS = ['#1E8BFF', '#FF4F9A', '#22B573', '#FF9F1A', '#9B5CFF', '#14B8C8', '#FF4040']; // cor do app (azul da marca por padrão)
const OLD_COLORS = ['#2346D6', '#E0487A', '#1C8A55', '#E07B1F', '#7A4FE0', '#0E9AA7', '#C3312B', '#3B4656'];
// perfis antigos (cores velhas ou cinza) viram a cor nova mais próxima pela posição; cinza e desconhecidas viram azul
const cmap = c => { if (COLORS.includes(c)) return c; const i = OLD_COLORS.indexOf(c); return i >= 0 && i < COLORS.length ? COLORS[i] : COLORS[0]; };
function fixColors() { let ch = false; root.profiles.forEach(p => { const c = cmap(p.color); if (c !== p.color) { p.color = c; ch = true; } }); if (ch) saveRoot(); }
function lum(hex) { const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; }
// A cor escolhida no Perfil vira o destaque do app inteiro; o azul padrão usa os valores do CSS.
function applyAccent(c) {
  const st = document.documentElement.style, ks = ['--accent', '--accent-2', '--accent-soft', '--accent-grad', '--accent-ink', '--line-strong', '--glow'];
  c = cmap(c);
  if (c === COLORS[0]) { ks.forEach(k => st.removeProperty(k)); return; }
  const a2 = `color-mix(in srgb, ${c} 70%, white)`;
  st.setProperty('--accent', c); st.setProperty('--accent-2', a2);
  st.setProperty('--accent-soft', `color-mix(in srgb, ${c} 22%, #050B12)`);
  st.setProperty('--accent-grad', `linear-gradient(90deg, color-mix(in srgb, ${c} 80%, black), ${a2})`);
  st.setProperty('--accent-ink', lum(c) > .38 ? '#06121F' : '#FFFFFF');
  st.setProperty('--line-strong', `color-mix(in srgb, ${c} 55%, #050B12)`);
  st.setProperty('--glow', `0 0 0 1px color-mix(in srgb, ${c} 35%, transparent), 0 8px 28px -10px color-mix(in srgb, ${c} 45%, transparent)`);
}
const pinHash = (id, pin) => { let h = 2166136261; for (const c of id + ':' + pin) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };

/* Foto de perfil: data URL JPEG pequena guardada no próprio perfil (entra no backup). */
const okPhoto = u => typeof u === 'string' && u.length < 400000 && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(u);
const avStyle = p => `--c:${cmap(p.color)}${okPhoto(p.photo) ? `;background-image:url(${p.photo})` : ''}`;
const avTxt = p => okPhoto(p.photo) ? '' : esc((p.name.trim()[0]) || '?');
const avCls = p => okPhoto(p.photo) ? ' ph' : '';
async function avatarFrom(file) {
  let bmp; try { bmp = await createImageBitmap(file, { imageOrientation: 'from-image' }); } catch (e) { bmp = await createImageBitmap(file); }
  const s = Math.min(bmp.width, bmp.height), N = 256, c = document.createElement('canvas'); c.width = c.height = N;
  c.getContext('2d').drawImage(bmp, (bmp.width - s) / 2, (bmp.height - s) / 2, s, s, 0, 0, N, N);
  return c.toDataURL('image/jpeg', 0.8);
}

/* Migra os dados do app antigo (treino ABC de um usuário só) para um perfil. */
const LEGACY_ABC = [
  { name: 'Treino A · Peito, ombros e tríceps', ex: [['Incline_Dumbbell_Press', 3, '8–10', 90, 'Supino inclinado com halteres'], ['Machine_Bench_Press', 3, '8–12', 90, 'Supino reto na máquina'], ['Cable_Crossover', 3, '12–15', 60, 'Cross over na polia alta'], ['Machine_Shoulder_Military_Press', 3, '8–12', 90, 'Desenvolvimento de ombros na máquina'], ['Side_Lateral_Raise', 3, '12–15', 0, 'Elevação lateral com halteres'], ['Triceps_Pushdown_-_Rope_Attachment', 3, '10–12', 60, 'Tríceps na polia com corda'], ['Cable_Rope_Overhead_Triceps_Extension', 2, '12', 45, 'Tríceps francês na polia']] },
  { name: 'Treino B · Costas e bíceps', ex: [['Wide-Grip_Lat_Pulldown', 3, '8–12', 90, 'Puxada alta aberta'], ['Leverage_Iso_Row', 3, '8–10', 90, 'Remada articulada com apoio no peito'], ['Seated_Cable_Rows', 2, '10–12', 90, 'Remada baixa com triângulo'], ['Straight-Arm_Pulldown', 2, '12–15', 60, 'Pulldown com braços estendidos'], ['EZ-Bar_Curl', 3, '8–12', 0, 'Rosca direta com barra W'], ['Hammer_Curls', 3, '10–12', 60, 'Rosca martelo']] },
  { name: 'Treino C · Pernas e abdômen', ex: [['Leg_Press', 3, '10–12', 90, 'Leg press 45°'], ['Smith_Machine_Squat', 3, '8–10', 90, 'Agachamento no Smith'], ['Lying_Leg_Curls', 3, '10–12', 0, 'Mesa flexora'], ['Leg_Extensions', 2, '12–15', 60, 'Cadeira extensora'], ['Calf_Press_On_The_Leg_Press_Machine', 3, '12–15', 60, 'Panturrilha no leg press'], ['Cable_Crunch', 3, '15', 45, 'Abdominal na polia']] }
];
function migrateLegacy() {
  if (root.profiles.length) return;
  let has = false; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith('tt:')) { has = true; break; } } } catch (e) { }
  if (!has) return;
  const p = { id: uid(), name: 'Vini', color: COLORS[0], pin: null, created: today(), start: addDays(today(), -120), days: 5 };
  const d = blank();
  d.workouts = LEGACY_ABC.map(w => ({ id: uid(), name: w.name, plan: 0, ex: w.ex.map(([x, s, r, rest]) => ({ x, s, r, d: rest || 60 })) }));
  LEGACY_ABC.forEach(w => w.ex.forEach(([x, , , , old]) => { const kg = LS.get('tt:kg:' + old, null); if (kg) d.loads[x] = String(kg); }));
  const old = LS.get('tt:log2', []); const L = { A: 0, B: 1, C: 2 };
  d.log = old.map(o => ({ d: o.d, wid: d.workouts[L[o.w]]?.id, name: d.workouts[L[o.w]]?.name || 'Treino ' + o.w, sets: 0 }));
  if (old.length) d.seq = (L[old[old.length - 1].w] + 1) % 3;
  d.applied = 99; // treino próprio, não sugerir troca pelo plano
  root.profiles.push(p); root.last = p.id; root.legacy = p.id; saveRoot(); LS.set(dataKey(p.id), d);
}
migrateLegacy();
fixColors();

/* Bi-set: exercício do treino com bs:1 faz bi-set com o próximo. Grupos = sequências ligadas por bs. */
const bsPairs = new Set(); LEGACY_ABC.forEach(w => w.ex.forEach((e, j) => { if (!e[3] && w.ex[j + 1]) bsPairs.add(e[0] + '>' + w.ex[j + 1][0]); }));
const bsGroups = w => { const g = []; w.ex.forEach((e, i) => { if (i > 0 && w.ex[i - 1].bs) g[g.length - 1].push(i); else g.push([i]); }); return g; };
const bsClean = w => { if (w.ex.length) delete w.ex[w.ex.length - 1].bs; };
function bsMigrate() { // uma vez por perfil: o ABC antigo e os "descanso 0" viram bi-set de verdade
  if (!D || D.bsMig) return;
  D.workouts.forEach(w => w.ex.forEach((e, i) => { const n = w.ex[i + 1]; if (!n || e.bs) return; const c = EX[e.x] && EX[e.x].c; if (bsPairs.has(e.x + '>' + n.x) || (e.d === 0 && (!c || c === 'forca'))) e.bs = 1; }));
  D.bsMig = 1; saveD();
}

function useProfile(id) {
  P = root.profiles.find(p => p.id === id) || null;
  D = P ? Object.assign(blank(), LS.get(dataKey(P.id), {})) : null;
  bsMigrate();
  if (D && D.achMig < 1) { evCheck(true); D.achMig = 1; saveD(); }
  if (D) evSyncShape();
  if (P) { root.last = P.id; saveRoot(); try { sessionStorage.setItem('tt2:unlocked', P.id); } catch (e) { } }
}
function planMonth(p = P) { if (!p) return 1; return Math.max(1, Math.min(PLANO.length, Math.floor(daysBetween(p.start, today()) / 30) + 1)); }
function setPlanMonth(m) { P.start = addDays(today(), -(m - 1) * 30); saveRoot(); }

/* ---------- Roteamento ---------- */
let st = { reorder: false, view: 'hoje', arg: null, pick: null, q: '', g: '', eq: '', cat: 'forca', beg: false, pt: false, lim: 40, planM: null, who: null, pf: { d: 0, n: 0, o: '' }, qz: { d: 0, x: -1 }, catD: 0 };
function go(view, arg = null, push = true) {
  st.view = view; st.arg = arg;
  const h = '#' + view + (arg ? '/' + arg : '');
  if (push && location.hash !== h) { try { history.pushState(null, '', h); } catch (e) { location.hash = h; } }
  render(); window.scrollTo({ top: 0 });
}
function readHash() { const [v, a] = location.hash.slice(1).split('/'); if (['hoje', 'treinos', 'treino', 'biblioteca', 'plano', 'perfil', 'shape', 'guia', 'dieta', 'evolucao'].includes(v)) { st.view = v; st.arg = a || null; } }
window.addEventListener('popstate', () => { readHash(); closeSheet(); render(); });

/* ---------- Utilidades de interface ---------- */
let toastT = null;
function toast(msg, top) { const t = $('toast'); t.textContent = msg; t.classList.toggle('top', !!top); t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, 2600); }
const LOGO = '<img class="logo" src="icons/brand-lockup.png" alt="Fit Building" width="179" height="28">';
function topbar(back = null) {
  return `<header class="top" id="top"><div class="wrap top-in">${back ? `<button type="button" class="back" data-act="back" data-to="${back}" aria-label="Voltar">${I.back}</button>` : ''}${LOGO}<span class="sp"></span>${P ? `<button type="button" class="av${avCls(P)}" style="${avStyle(P)}" data-go="perfil" aria-label="Perfil de ${esc(P.name)}">${avTxt(P)}</button>` : ''}</div></header>`;
}
function pageHead(title, o = {}) {
  let t = esc(title); if (o.accent) { const a = esc(o.accent); t = t.replace(a, `<span class="ac">${a}</span>`); }
  return `<div class="ph">${o.eyebrow ? `<span class="eyebrow">${esc(o.eyebrow)}</span>` : ''}<h1>${t}</h1>${o.sub ? `<p class="ph-sub">${esc(o.sub)}</p>` : ''}</div>`;
}
const titleCase = t => t.replace(/\S+/g, (w, i) => i > 0 && ['e', 'de', 'da', 'do', 'das', 'dos', 'com'].includes(w.toLowerCase()) ? w.toLowerCase() : w[0].toUpperCase() + w.slice(1));
// "Treino C · Pernas e abdômen" vira título "Treino C" e subtítulo "Pernas e Abdômen"; sem separador, o subtítulo vem dos grupos musculares
function splitName(w) {
  const n = (w.name || '').trim(); const m = n.match(/^(.*?)\s*(?:·|—|–|:|\s-\s)\s*(.+)$/);
  if (m && m[1]) return { t: /^[A-Za-z]$/.test(m[1]) ? 'Treino ' + m[1].toUpperCase() : m[1], s: titleCase(m[2]) };
  const g = wMuscles(w).slice(0, 3).map(x => GNAME[x]);
  return { t: n || 'Treino', s: g.length > 1 ? g.slice(0, -1).join(', ') + ' e ' + g[g.length - 1] : (g[0] || '') };
}
const letterOf = (w, i) => { const l = (w.name || '').trim().split(/\s+/); const last = l[l.length - 1].split(/[·:\-—–]/)[0]; const t = splitName(w).t.split(/\s+/).pop(); return /^[A-Za-z]$/.test(t) ? t.toUpperCase() : /^[A-Za-z]$/.test(last) ? last.toUpperCase() : String.fromCharCode(65 + i % 26); };
const heroImg = done => `<img class="hero-bg" src="img/fb-${done ? 'anilhas' : 'halteres'}.webp" alt="" aria-hidden="true" width="260" height="203" decoding="async">`;
const wById = id => D.workouts.find(w => w.id === id);
const nextW = () => D.workouts.length ? D.workouts[D.seq % D.workouts.length] : null;
const estMin = w => Math.round(5 + bsGroups(w).reduce((a, g) => { const ex = g.map(i => w.ex[i]); return a + ex.reduce((b, e) => b + e.s * 45, 0) + Math.max(...ex.map(e => e.s)) * (ex[ex.length - 1].d || 60); }, 0) / 60);
const wMuscles = w => { const c = {}; w.ex.forEach(e => { const x = EX[e.x]; if (!x) return; x.p.forEach(m => { const g = groupOf(m); if (g) c[g] = (c[g] || 0) + e.s; }); }); return Object.entries(c).sort((a, b) => b[1] - a[1]).map(x => x[0]); };
const exName = id => EX[id]?.n || id;
const restTxt = d => !d ? 'sem descanso' : (d < 60 || d % 60) ? d + ' s' : d / 60 + ' min';

/* ---------- Render principal ---------- */
function render() {
  const app = $('app');
  applyAccent(P ? P.color : COLORS[0]);
  if (!P) { $('dock').hidden = true; document.body.classList.add('nodock'); app.innerHTML = renderWho(); return; }
  $('dock').hidden = false; document.body.classList.remove('nodock');
  const tab = { treino: 'treinos', shape: 'perfil', guia: 'perfil', evolucao: 'perfil' }[st.view] || st.view;
  document.querySelectorAll('.tab').forEach(b => b.setAttribute('aria-current', b.dataset.go === tab ? 'page' : 'false'));
  const fn = { hoje: renderHoje, treinos: renderTreinos, treino: renderEditor, biblioteca: renderLib, plano: renderPlano, perfil: renderPerfil, shape: renderShape, guia: renderGuia, dieta: renderDieta, evolucao: renderEvolucao }[st.view] || renderHoje;
  app.innerHTML = fn();
  if (st.view === 'biblioteca') setupLibObserver();
  if (st.view === 'shape') fillShape();
  if (st.view === 'hoje' && D.sess) startClock();
  restRestore();
}
window.addEventListener('scroll', () => { const t = $('top'); if (t) t.classList.toggle('scrolled', scrollY > 4); }, { passive: true });

/* ---------- Quem vai treinar (login) ---------- */
function renderWho() {
  const w = st.who;
  if (w && w.mode === 'pin') {
    const p = root.profiles.find(x => x.id === w.id);
    return `<div class="who view"><img class="who-brand" src="icons/brand-full.png" alt="Fit Building" width="480" height="324"><div style="display:grid;justify-items:center;gap:10px"><span class="av lg${avCls(p)}" style="${avStyle(p)}">${avTxt(p)}</span><h2 style="margin:0">${esc(p.name)}</h2><p class="sub">Digite seu PIN</p></div>
    <div class="pin-dots" id="pinDots">${[0, 1, 2, 3].map(i => `<i class="${i < w.pin.length ? 'on' : ''}"></i>`).join('')}</div>
    <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button type="button" data-act="pin" data-n="${n}">${n}</button>`).join('')}<button type="button" data-act="who-back" style="font-size:15px">Voltar</button><button type="button" data-act="pin" data-n="0">0</button><button type="button" data-act="pin" data-n="del" aria-label="Apagar">⌫</button></div></div>`;
  }
  if (w && w.mode === 'new') return renderNewProfile();
  if (!root.profiles.length) { st.who = { mode: 'new', color: COLORS[0], days: 3, exp: 0, pin: '', first: true }; return renderNewProfile(); }
  return `<div class="who view"><img class="who-brand" src="icons/brand-full.png" alt="Fit Building" width="480" height="324"><h2>Quem vai treinar?</h2>
  <div class="who-grid">${root.profiles.map(p => `<button type="button" class="who-p" data-act="who" data-id="${p.id}"><span class="av md${avCls(p)}" style="${avStyle(p)}">${avTxt(p)}</span><b>${esc(p.name)}</b>${p.pin ? `<small>${I.lock}PIN</small>` : `<small>${esc(progLabel(p))}</small>`}</button>`).join('')}
  <button type="button" class="who-p who-add" data-act="who-new"><span class="av md">+</span><b>Novo perfil</b><small>&nbsp;</small></button></div>
  <p class="tiny" style="text-align:center">Os perfis ficam salvos neste aparelho. Para levar para outro celular, use Perfil › Exportar backup.</p></div>`;
}
function renderNewProfile() {
  const w = st.who;
  return `<div class="who view" style="justify-content:flex-start"><div class="row" style="margin-bottom:18px">${root.profiles.length ? `<button type="button" class="back" data-act="who-back" aria-label="Voltar">${I.back}</button>` : ''}<img class="who-brand sm" src="icons/brand-full.png" alt="Fit Building" width="480" height="324" style="${root.profiles.length ? '' : 'margin:0 auto'}"></div>
  <h2 style="text-align:left">${w.first ? 'Bem-vindo! Crie seu perfil' : 'Novo perfil'}</h2><p class="sub">Cada pessoa tem os próprios treinos, cargas e histórico.</p>
  <form class="stack" id="newProf" style="margin-top:12px" autocomplete="off">
    <div class="field"><label for="np-name">Nome</label><input class="inp" id="np-name" maxlength="24" required placeholder="Como quer ser chamado" value="${esc(w.name || '')}"></div>
    <div class="field"><span class="lbl-s">Cor do app</span><div class="colors">${COLORS.map(c => `<button type="button" data-act="np-color" data-c="${c}" style="--c:${c}" aria-label="Cor" aria-pressed="${w.color === c}"></button>`).join('')}</div></div>
    <div class="field"><span class="lbl-s">Experiência com musculação</span><div class="seg">${['Nunca treinei', 'Até 6 meses', 'Mais de 6 meses'].map((t, i) => `<button type="button" data-act="np-exp" data-v="${i}" aria-pressed="${w.exp === i}">${t}</button>`).join('')}</div></div>
    <div class="field"><span class="lbl-s">Dias por semana</span><div class="seg">${[3, 4, 5].map(n => `<button type="button" data-act="np-days" data-v="${n}" aria-pressed="${w.days === n}">${n} dias</button>`).join('')}</div></div>
    <div class="field"><label for="np-pin">PIN de 4 números (opcional)</label><input class="inp" id="np-pin" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" placeholder="Deixe vazio para entrar sem PIN" value="${esc(w.pin || '')}"></div>
    <div class="field"><label for="np-plan">Plano de treino</label><select class="inp" id="np-plan"><option value="ini6">Plano Iniciante (recomendado)</option>${CAT.filter(p => p.id !== 'ini6').map(p => `<option value="${p.id}"${w.plan === p.id ? ' selected' : ''}>${esc(p.nome)} · ${catDiasTxt(p)}</option>`).join('')}</select></div>
    <div class="note">Padrão: <b>plano para iniciantes</b>, começando no mês ${[1, 2, 4][w.exp]}. Outro plano ajusta seus dias por semana. Você troca de plano quando quiser na aba <b>Planos</b>.</div>
    <button type="submit" class="btn pri block">Criar perfil</button>
  </form></div>`;
}
function createProfile() {
  const w = st.who; const name = ($('np-name').value || '').trim(); const pin = ($('np-pin').value || '').trim();
  if (!name) { $('np-name').focus(); return; }
  if (pin && !/^\d{4}$/.test(pin)) { toast('O PIN precisa ter 4 números.'); $('np-pin').focus(); return; }
  const m = [1, 2, 4][w.exp];
  const p = { id: uid(), name, color: w.color, pin: null, created: today(), start: addDays(today(), -(m - 1) * 30), days: w.days };
  if (pin) p.pin = pinHash(p.id, pin);
  root.profiles.push(p); saveRoot(); LS.set(dataKey(p.id), blank());
  useProfile(p.id); const pl = CATBY[$('np-plan').value];
  if (pl && pl.id !== 'ini6') { const dd = pl.diasOpc && pl.diasOpc.includes(w.days) ? w.days : pl.dias; applyCatalog(pl.id, true, dd); st.who = null; go('hoje'); toast(`Perfil criado. Seus treinos do ${catShort(pl)} estão prontos.`); return; }
  applyMonth(m, true); st.who = null; go('hoje');
  toast(`Perfil criado. Seus treinos do mês ${m} estão prontos.`);
}

/* ---------- Plano: aplicar mês ---------- */
function applyMonth(m, silent) {
  const plan = PLANO[m - 1]; if (!plan) return;
  const custom = D.workouts.filter(w => !w.plan);
  const fromPlan = plan.treinos.map(t => ({ id: uid(), name: t.nome, plan: m, ex: t.ex.map(([x, s, r, d]) => ({ x, s, r, d })) }));
  D.workouts = [...fromPlan, ...custom]; D.seq = 0; D.applied = m; if (D.sess && !wById(D.sess.wid)) D.sess = null; if (P.prog) { delete P.prog; saveRoot(); } saveD();
  if (!silent) toast(`Mês ${m} aplicado: ${fromPlan.length} treinos prontos.`);
}

/* ---------- Cardio ---------- */
/* D.cardio = [{ id, d, t: 'esteira'|'bike'|'eliptico', min, int: 1|2|3, kcal }]
   kcal = MET × peso (kg) × horas. MET por intensidade [leve, moderada, forte], conferidos no
   2024 Adult Compendium of Physical Activities (pacompendium.com) em 16/12/2026:
   esteira: 17355 caminhada 3,0-3,4 mph (~5 km/h) = 3,8 · 17361 caminhada 4,0-4,4 mph (~6,5 km/h) = 5,8 · 12020 trote = 7,5
   bicicleta ergométrica: 01214 50 W = 4,0 · 01220 90-100 W = 6,0 · 01228 126-150 W = 8,0
   elíptico: 02048 moderado = 5,0 · 02049 vigoroso = 9,0 · leve = 4,0 (estimativa: o Compendium não tem código leve) */
const CD = { esteira: { n: 'Esteira', met: [3.8, 5.8, 7.5] }, bike: { n: 'Bicicleta ergométrica', met: [4, 6, 8] }, eliptico: { n: 'Elíptico', met: [4, 5, 9] } };
const CDI = ['Leve', 'Moderada', 'Forte'];
let cdr = { t: 'esteira', int: 2 };
function cdPeso() { let w = NaN; try { w = pesoAtual(); } catch (e) { } return w > 0 ? { kg: w, est: false } : { kg: 75, est: true }; }
const cdKcal = (t, min, int, kg) => Math.round(CD[t].met[int - 1] * kg * min / 60);
function cdSheet() {
  const pw = cdPeso();
  $('shIn').innerHTML = `<div class="sh-h"><div class="grow"><span class="eyebrow">Hoje</span><h3>Registrar cardio</h3></div><button type="button" class="icon-btn" data-close aria-label="Fechar">${I.close}</button></div>
  <div class="stack"><div class="field"><span class="lbl-s">Aparelho</span><div class="seg cdseg" id="cd-t">${Object.entries(CD).map(([k, v]) => `<button type="button" data-act="cd-t" data-v="${k}" aria-pressed="${cdr.t === k}">${v.n}</button>`).join('')}</div></div>
  <div class="field"><label for="cd-min">Minutos</label><input class="inp num" id="cd-min" type="text" inputmode="numeric" enterkeyhint="done" autocomplete="off" placeholder="30" maxlength="3"></div>
  <div class="field"><span class="lbl-s">Intensidade</span><div class="seg" id="cd-i">${CDI.map((l, j) => `<button type="button" data-act="cd-i" data-v="${j + 1}" aria-pressed="${cdr.int === j + 1}">${l}</button>`).join('')}</div></div>
  <div class="field"><label for="cd-date">Data</label><input class="inp" id="cd-date" type="date" value="${today()}" max="${today()}"></div>
  <div class="note" id="cd-prev"></div>
  <button type="button" class="btn pri block" data-act="cd-save">Salvar cardio</button></div>`;
  showSheet(); cdPrev(); setTimeout(() => { const m = $('cd-min'); m && m.focus(); }, 250);
}
function cdPrev() {
  const el = $('cd-prev'); if (!el) return; const pw = cdPeso(), min = parseInt($('cd-min').value, 10);
  el.innerHTML = (min > 0 ? `<b>~${n0(cdKcal(cdr.t, min, cdr.int, pw.kg))} kcal</b> · ` : '') + `estimativa com ${lgFmt(pw.kg, 1)} kg${pw.est ? ' (peso estimado: registre seu peso na Dieta para melhorar)' : ''}`;
}
function cdSave() {
  const min = parseInt($('cd-min').value, 10); if (!(min > 0 && min <= 600)) { toast('Digite os minutos (1 a 600).'); return; }
  const d = $('cd-date').value || today(); if (d > today()) { toast('A data não pode ser no futuro.'); return; }
  const kcal = cdKcal(cdr.t, min, cdr.int, cdPeso().kg);
  D.cardio.push({ id: uid(), d, t: cdr.t, min, int: cdr.int, kcal }); D.cardio.sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : 0); saveD();
  const na = evCheck(); closeSheet(); toast(`Cardio salvo: ${CD[cdr.t].n}, ${min} min · ~${n0(kcal)} kcal${evAchTxt(na)}`); render();
}

/* ---------- Hoje ---------- */
let clockT = null;
function startClock() { clearInterval(clockT); clockT = setInterval(() => { const el = $('clock'); if (!el || !D.sess) { clearInterval(clockT); return; } el.textContent = fmtT(Math.floor((Date.now() - D.sess.start) / 1000)); }, 1000); }
function renderHoje() {
  if (D.sess && wById(D.sess.wid)) return renderSession();
  const m = planMonth(), w = nextW(), plan = PLANO[m - 1];
  const t0 = today(); const trainedDays = new Set(D.log.map(l => l.d));
  const wd = new Date(); const monday = addDays(t0, -((wd.getDay() + 6) % 7));
  const cdDays = new Set(D.cardio.map(c => c.d));
  const week = [...Array(7)].map((_, i) => { const d = addDays(monday, i); return `<div class="${trainedDays.has(d) ? 'on' : ''} ${cdDays.has(d) ? 'cd' : ''} ${d === t0 ? 'today' : ''}"><i>${trainedDays.has(d) ? '✓' : new Date(d + 'T12:00').getDate()}</i>${DNAME[(i + 1) % 7]}</div>`; }).join('');
  const thisWeek = D.log.filter(l => l.d >= monday).length;
  const done = trainedDays.has(t0);
  const kc = metas();
  let h = topbar() + '<main class="wrap view">' + pageHead('Hoje');
  h += `<p class="greet"><b>Olá, ${esc(P.name.split(' ')[0])}!</b><span>${done ? 'Treino de hoje feito. Bom descanso!' : 'Pronto para o treino de hoje?'}</span></p>`;
  const lateMes = typeof D.applied === 'number' && D.applied && D.applied < m && D.applied !== 99 && !usesProg(P);
  if (lateMes) h += `<div class="banner"><div class="grow"><b>Você chegou ao mês ${m} do plano</b><span>${esc(plan.titulo)}: ${esc(plan.divisao.toLowerCase())}.</span></div><button type="button" class="btn sm" data-act="plan-view" data-m="${m}">Ver</button></div>`;
  if (w) {
    const sn = splitName(w);
    h += `<section class="sec" style="padding-top:${lateMes ? 12 : 0}px"><div class="hero">${heroImg(done)}<div class="hero-k">${I.dumb}${done ? 'Próximo treino' : 'Treino de Hoje'}</div><h2 class="wt">${esc(sn.t)}</h2>
    <p class="ws">${esc(sn.s)}</p>
    <div class="meta"><span>${I.dumb}${w.ex.length} exercícios</span><i></i><span>${I.clock}~${estMin(w)} min</span></div>
    <button type="button" class="btn pri block" data-act="start" data-id="${w.id}">${I.play}Iniciar treino</button>${D.workouts.length > 1 ? `<button type="button" class="linkb" data-act="pick-other">Fazer outro treino</button>` : ''}</div></section>`;
  } else {
    h += `<section class="sec" style="padding-top:0"><div class="card"><span class="eyebrow">Comece aqui</span><h2>Monte seu treino</h2><p class="sub">Use o plano para iniciantes, que já vem pronto e evolui mês a mês, ou monte do zero com a biblioteca de exercícios.</p>
    <div class="stack"><button type="button" class="btn pri" data-act="apply" data-m="${m}">${I.spark}Usar o plano do mês ${m}</button><button type="button" class="btn" data-act="new-w">${I.plus}Montar do zero</button></div></div></section>`;
  }
  const own = D.applied === 99 && !usesProg(P);
  const pct = own ? 0 : Math.max(0, Math.min(100, Math.round(daysBetween(P.start, t0) / (PLANO.length * 30) * 100)));
  if (usesProg(P)) { const cp = CATBY[P.prog.id], av = progAviso(); h += `<button type="button" class="card pprog" data-act="plan-open" data-id="${cp.id}" style="text-align:left;width:100%"><h4>Progresso do Plano</h4><div class="row"><span class="grow"><b>${esc(catShort(cp))}</b> · semana <b>${progWeek(P)}</b></span><span class="tiny">${catDiasTxt(cp)}</span></div>${av ? `<p class="sub" style="margin:6px 0 0">${esc(av)}</p>` : ''}</button>`; }
  else h += own
    ? `<div class="card pprog"><h4>Progresso do Plano</h4><p class="sub" style="margin:0">Plano pausado: você usa treinos próprios.</p><button type="button" class="linkb" data-go="plano" style="padding-left:0">Ver planos</button></div>`
    : `<div class="card pprog"><h4>Progresso do Plano</h4><div class="row"><span class="grow">Mês <b>${m}</b> de ${PLANO.length}</span><b class="num">${pct}%</b></div><div class="bar"><span style="transform:scaleX(${pct / 100})"></span></div></div>`;
  h += `<div class="trio"><div class="tile">${I.cal}<b class="num">${thisWeek}<small>/${P.days}</small></b><span>treinos na semana</span></div>
  ${kc && kc.kcal ? `<button type="button" class="tile" data-go="dieta">${I.flame}<b class="num">${n0(kc.kcal)}</b><span>kcal (meta)</span></button>` : `<button type="button" class="tile" data-dgo="metas">${I.flame}<b>–</b><span>definir meta</span></button>`}
  <div class="tile">${I.bars}<b class="num">${usesProg(P) ? 'Sem. ' + progWeek(P) : 'Mês ' + m}</b><span>${own ? 'treinos próprios' : 'em andamento'}</span></div></div>`;
  h += dietHojeCard();
  { const sk = evStreak(); h += `<div class="menu" style="margin-top:12px"><button type="button" data-go="evolucao">${I.flame}<span class="grow">${sk.cur > 0 ? `${sk.cur} semana${sk.cur > 1 ? 's' : ''} seguida${sk.cur > 1 ? 's' : ''} na meta · ${sk.now}/${sk.goal} nesta semana` : `Meta da semana: ${sk.now}/${sk.goal} treinos`}<small class="mi-s">Evolução: calendário, gráficos e conquistas</small></span>${I.chev}</button></div>`; }
  const cdWeek = D.cardio.filter(c => c.d >= monday);
  h += `<section class="sec"><h3 style="margin-top:6px">Esta semana</h3><div class="week">${week}</div><p class="legend"><span><i></i>Treino</span><span><i class="g"></i>Cardio</span></p></section>`;
  h += `<div class="menu"><button type="button" data-act="cd-new">${I.pulse}<span class="grow">Registrar cardio${cdWeek.length ? `<small class="mi-s">${cdWeek.length} nesta semana · ${cdWeek.reduce((a, c) => a + c.min, 0)} min · ~${n0(cdWeek.reduce((a, c) => a + c.kcal, 0))} kcal</small>` : '<small class="mi-s">Esteira, bicicleta ou elíptico</small>'}</span>${I.chev}</button></div>`;
  if (D.log.length || D.cardio.length) {
    const items = D.log.map(l => ({ d: l.d, k: 't', l })).concat(D.cardio.map(c => ({ d: c.d, k: 'c', c }))).sort((a, b) => a.d < b.d ? 1 : a.d > b.d ? -1 : 0).slice(0, 6);
    h += `<section class="sec"><h3>Últimos treinos</h3><div class="card" style="padding:4px 16px">${items.map(x => x.k === 't' ? `<div class="row" style="padding:10px 0;border-bottom:1px solid var(--line)"><span class="grow" style="font-weight:500">${esc(x.l.name)}</span><span class="sub">${x.l.dur ? x.l.dur + ' min · ' : ''}${fmtDate(x.l.d)}</span><button type="button" class="icon-btn" data-act="sh-log" data-i="${D.log.indexOf(x.l)}" aria-label="Compartilhar ${esc(x.l.name)}">${shIc}</button></div>`
      : `<div class="row" style="padding:6px 0;border-bottom:1px solid var(--line)"><span class="grow" style="font-weight:500">Cardio · ${CD[x.c.t] ? esc(CD[x.c.t].n) : ''}<small class="mi-s">${CDI[x.c.int - 1] || ''} · ${x.c.min} min · ~${n0(x.c.kcal)} kcal</small></span><span class="sub">${fmtDate(x.c.d)}</span><button type="button" class="icon-btn" data-act="cd-del" data-id="${x.c.id}" aria-label="Apagar cardio">${I.trash}</button></div>`).join('')}</div></section>`;
  }
  return h + '</main>';
}
/* ---------- Cargas por série, recordes e histórico ---------- */
/* D.sess.lg[i][k] = { kg, r, pr? } (texto); D.log[].ex = [{ x, s: [[kg, reps], ...] }] só com séries feitas */
const lgNum = v => { const n = parseFloat(String(v ?? '').replace(',', '.')); return isFinite(n) ? n : NaN; };
const lgFirstNum = t => { const m = String(t ?? '').match(/\d+/); return m ? m[0] : ''; };
const lgFmt = (x, d = 1) => (+x || 0).toLocaleString('pt-BR', { maximumFractionDigits: d });
const lgSet = (kg, r) => kg > 0 ? `${lgFmt(kg)}×${r || '–'}` : `${r || '–'} reps`;
const lgEpley = (kg, r) => kg > 0 && r >= 1 && r <= 15 ? kg * (1 + r / 30) : 0;
const lgVol = ex => (ex || []).reduce((a, e) => a + e.s.reduce((b, p) => b + p[0] * p[1], 0), 0);
function lgHist(x) { // sessões anteriores do exercício, da mais antiga para a mais nova
  const out = [];
  D.log.forEach(l => { const e = l.ex && l.ex.find(a => a.x === x); if (e && e.s && e.s.length) out.push({ d: l.d, s: e.s }); });
  return out;
}
function lgStats(sets) { // sets: [[kg, r]]
  const o = { maxKg: 0, max1: 0, maxR0: 0 };
  sets.forEach(([kg, r]) => { if (kg > 0) { o.maxKg = Math.max(o.maxKg, kg); o.max1 = Math.max(o.max1, lgEpley(kg, r)); } else o.maxR0 = Math.max(o.maxR0, r); });
  return o;
}
function lgRecs(x) {
  const h = lgHist(x), all = h.flatMap(a => a.s), st0 = lgStats(all), bw = all.length > 0 && st0.maxKg === 0;
  const bestVol = Math.max(0, ...h.map(a => a.s.reduce((b, p) => b + p[0] * p[1], 0)));
  const bestR = Math.max(0, ...h.map(a => a.s.reduce((b, p) => b + p[1], 0)));
  return { n: h.length, bw, maxKg: st0.maxKg, max1: st0.max1, maxR: st0.maxR0, bestVol, bestR };
}
function lgPh(i, k) { // sugestão (placeholder) da série k do exercício i na sessão
  const s = D.sess, e = wById(s.wid).ex[i], h = lgHist(e.x), hs = h.length ? h[h.length - 1].s[k] : null;
  const o = (s.lg && s.lg[i] && s.lg[i][k - 1]) || {};
  let kg, r;
  if (hs) { kg = String(hs[0]); r = hs[1] ? String(hs[1]) : ''; }
  else if (k > 0) { const p = lgPh(i, k - 1); kg = o.kg || p.kg; r = o.r || p.r; }
  else { kg = D.loads[e.x] ? String(D.loads[e.x]) : ''; r = lgFirstNum(e.r); }
  if (s.kg && s.kg[i]) kg = String(s.kg[i]); // sessão antiga: a carga única do exercício
  return { kg: String(kg || '').replace('.', ','), r };
}
function lgEff(i, k) { const o = (D.sess.lg && D.sess.lg[i] && D.sess.lg[i][k]) || {}, p = lgPh(i, k); return { kg: o.kg || p.kg, r: o.r || p.r }; }
function lgIsRec(i, k) { // a série k acabou de ser marcada: bate o recorde de carga ou de 1RM estimado?
  const s = D.sess, e = wById(s.wid).ex[i], h = lgHist(e.x); if (!h.length) return false;
  const prior = h.flatMap(a => a.s);
  (s.sets[i] || []).forEach((on, j) => { if (on && j !== k && j < e.s) { const f = lgEff(i, j); prior.push([lgNum(f.kg) || 0, lgNum(f.r) || 0]); } });
  const p = lgStats(prior), f = lgEff(i, k), kg = lgNum(f.kg) || 0, r = lgNum(f.r) || 0;
  if (kg > 0) return p.maxKg > 0 && (kg > p.maxKg + 1e-9 || lgEpley(kg, r) > p.max1 + 0.05);
  return p.maxR0 > 0 && r > p.maxR0;
}
function lgSetRow(i, k, e, on, lab) {
  const o = (D.sess.lg && D.sess.lg[i] && D.sess.lg[i][k]) || {}, p = lgPh(i, k);
  return `<div class="sr${o.pr ? ' pr' : ''}" id="sr${i}-${k}"><button type="button" class="set" data-act="set" data-i="${i}" data-k="${k}" aria-pressed="${!!on}" aria-label="Série ${k + 1}">${lab || k + 1}</button>
    <input class="lgi" id="lg${i}-${k}-kg" type="text" inputmode="decimal" enterkeyhint="next" autocomplete="off" placeholder="${esc(p.kg || '–')}" value="${esc(o.kg ?? '')}" data-lg="${i}:${k}:kg" aria-label="Carga em kg da série ${k + 1}">
    <input class="lgi" id="lg${i}-${k}-r" type="text" inputmode="numeric" enterkeyhint="done" autocomplete="off" placeholder="${esc(p.r || '–')}" value="${esc(o.r ?? '')}" data-lg="${i}:${k}:r" aria-label="Repetições da série ${k + 1}">
    <span class="prb" role="img" aria-label="${o.pr ? 'Recorde' : ''}" ${o.pr ? '' : 'aria-hidden="true"'}>★</span></div>`;
}
function lgChart(pts, o = {}) { // pts: [{d, v}]; o: { dec, what }
  const dec = o.dec || 0, what = o.what || 'sessões', W = 320, H = 160, L = 38, R = 12, T = 12, B = 26, n = pts.length;
  let lo = Math.min(...pts.map(p => p.v)), hi = Math.max(...pts.map(p => p.v));
  if (hi - lo < 1) { lo -= 1; hi += 1; } const pad = (hi - lo) * .15; lo = Math.max(0, lo - pad); hi += pad;
  const X = j => n === 1 ? (L + W - R) / 2 : L + j * (W - L - R) / (n - 1), Y = v => T + (hi - v) / (hi - lo) * (H - T - B);
  const ticks = [lo, (lo + hi) / 2, hi], idx = n <= 4 ? pts.map((_, j) => j) : [0, Math.round((n - 1) / 3), Math.round((n - 1) * 2 / 3), n - 1];
  const lbl = `Evolução em ${n} ${what}, de ${lgFmt(pts[0].v, dec)} em ${fmtDate(pts[0].d)} para ${lgFmt(pts[n - 1].v, dec)} em ${fmtDate(pts[n - 1].d)}`;
  return `<svg class="lgch" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(lbl)}">`
    + ticks.map(t => `<line x1="${L}" x2="${W - R}" y1="${Y(t).toFixed(1)}" y2="${Y(t).toFixed(1)}" style="stroke:var(--line)" stroke-width="1"/><text x="${L - 6}" y="${(Y(t) + 4).toFixed(1)}" text-anchor="end" style="fill:var(--muted)" font-size="11">${lgFmt(t, dec)}</text>`).join('')
    + `<polyline fill="none" style="stroke:var(--accent-2)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" points="${pts.map((p, j) => X(j).toFixed(1) + ',' + Y(p.v).toFixed(1)).join(' ')}"/>`
    + pts.map((p, j) => `<circle cx="${X(j).toFixed(1)}" cy="${Y(p.v).toFixed(1)}" r="${j === n - 1 ? 4.5 : n > 20 ? 2 : 3}" style="fill:${j === n - 1 ? 'var(--accent)' : 'var(--bg)'};stroke:var(--accent-2)" stroke-width="2"/>`).join('')
    + [...new Set(idx)].map(j => `<text x="${X(j).toFixed(1)}" y="${H - 7}" text-anchor="${j === 0 && n > 1 ? 'start' : j === n - 1 && n > 1 ? 'end' : 'middle'}" style="fill:var(--muted)" font-size="11">${fmtDate(pts[j].d)}</text>`).join('') + '</svg>';
}
function lgHistSection(id) {
  const h = lgHist(id); if (!h.length) return '';
  const r = lgRecs(id), last = h.slice(-12);
  const pts = last.map(a => ({ d: a.d, v: r.bw ? Math.max(...a.s.map(p => p[1])) : Math.max(...a.s.map(p => lgEpley(p[0], p[1]))) })).filter(p => p.v > 0);
  const st3 = r.bw ? [['Mais reps', r.maxR, ''], ['Reps na melhor sessão', r.bestR, ''], ['Sessões', r.n, '']] : [['Maior carga', lgFmt(r.maxKg), 'kg'], ['1RM estimado', r.max1 ? lgFmt(r.max1, 0) : '–', r.max1 ? 'kg' : ''], ['Melhor volume', lgFmt(r.bestVol, 0), 'kg']];
  return `<div class="sh-sec"><h4>Seu histórico</h4><div class="trio lgst" style="margin-top:6px">${st3.map(([a, b, u]) => `<div class="stat"><small>${a}</small><b class="num">${b}${u ? `<span> ${u}</span>` : ''}</b></div>`).join('')}</div>
  <p class="tiny" style="margin:12px 0 4px">${r.bw ? 'Máximo de repetições por sessão' : '1RM estimado por sessão (fórmula de Epley)'}</p>
  ${pts.length > 1 ? lgChart(pts) : '<p class="sub">Registre mais um treino para ver o gráfico.</p>'}
  <div class="lgh">${h.slice(-5).reverse().map(a => `<div class="row"><b class="num">${fmtDate(a.d)}</b><span class="grow">${a.s.map(p => esc(lgSet(p[0], p[1]))).join(' · ')}</span></div>`).join('')}</div></div>`;
}
function lgSummary(w, s, ex, sets, dur, recs, prev, ach = []) {
  const vol = lgVol(ex), pv = prev ? lgVol(prev.ex) : 0;
  let cmp = '';
  if (pv > 0 && vol > 0) { const pc = Math.round((vol - pv) / pv * 100); cmp = `<p class="lgcmp ${pc >= 0 ? 'up' : 'dn'}"><b>${pc > 0 ? '+' : ''}${pc}%</b> de volume em relação à última vez que você fez este treino (${fmtDate(prev.d)}): ${lgFmt(pv, 0)} → ${lgFmt(vol, 0)} kg.</p>`; }
  else if (vol > 0) cmp = '<p class="sub">Primeira vez com cargas registradas neste treino. Na próxima, você vê a comparação aqui.</p>';
  $('toast').hidden = true;
  $('shIn').innerHTML = `<div class="sh-h"><div class="grow"><span class="eyebrow">${esc(w.name)}</span><h3>Treino concluído</h3></div><button type="button" class="icon-btn" data-close aria-label="Fechar">${I.close}</button></div>
  <div class="trio lgst"><div class="stat"><small>Duração</small><b class="num">${dur || '<1'}<span> min</span></b></div><div class="stat"><small>Séries</small><b class="num">${sets}</b></div><div class="stat"><small>Volume</small><b class="num">${lgFmt(vol, 0)}<span> kg</span></b></div></div>
  ${cmp}
  ${recs.length ? `<h4 style="margin:14px 0 6px">Recordes batidos</h4><div class="lgh">${recs.map(r => `<div class="row"><span class="prb on" aria-hidden="true">★</span><span class="grow">${esc(r.n)}</span><b class="num">${esc(r.t)}</b></div>`).join('')}</div>` : ''}
  ${ach.length ? `<h4 style="margin:14px 0 6px">Conquistas desbloqueadas</h4><div class="lgh">${ach.map(a => `<div class="row"><span class="prb on" aria-hidden="true">★</span><span class="grow">${esc(a.n)}</span></div>`).join('')}</div>` : ''}
  <div class="cdnote"><span>Vai fazer cardio?</span><button type="button" class="btn sm" data-act="cd-new">Registrar</button></div>
  <div class="stack" style="margin-top:16px"><button type="button" class="btn block" data-act="sh-sum">${shIc}Compartilhar</button><button type="button" class="btn pri block" data-close>Fechar</button></div>`;
  showSheet(); shSpecs.sum = shSpecLog(D.log[D.log.length - 1]); shPrep(shSpecs.sum);
}
function lgFinish() { // monta o registro do treino e fecha a sessão; devolve dados do resumo
  const s = D.sess, w = wById(s.wid), ex = [], recs = []; let sets = 0;
  w.ex.forEach((e, i) => {
    const list = []; let best = 0, rec = null;
    for (let k = 0; k < e.s; k++) {
      if (!(s.sets[i] || [])[k]) continue; sets++;
      const f = lgEff(i, k), kg = lgNum(f.kg) || 0, r = Math.round(lgNum(f.r) || 0); list.push([kg, r]); best = Math.max(best, kg);
      if (s.lg && s.lg[i] && s.lg[i][k] && s.lg[i][k].pr) rec = [kg, r];
    }
    if (list.length) ex.push({ x: e.x, s: list });
    if (best > 0) D.loads[e.x] = String(best);
    if (rec) recs.push({ n: exName(e.x), t: lgSet(rec[0], rec[1]) });
  });
  const prev = [...D.log].reverse().find(l => l.wid === w.id && l.ex);
  const dur = Math.round((Date.now() - s.start) / 60000);
  D.log.push({ d: today(), wid: w.id, name: w.name, sets, dur, ex, prs: recs.length, rc: recs });
  return { w, s, ex, sets, dur, recs, prev };
}
const sxDone = (s, w, i) => (s.sets[i] || []).slice(0, w.ex[i].s).filter(Boolean).length;
function sxHead(e, i, lab, sub) {
  const x = EX[e.x] || { n: e.x }, hs = lgHist(e.x), lh = hs.length ? hs[hs.length - 1].s : [];
  return `<div class="sx-h"><span class="n">${lab}</span><button type="button" class="th" data-act="ex" data-id="${e.x}" aria-label="Ver execução">${thumb(e.x, '')}</button><div class="grow"><b>${esc(x.n)}</b><small>${sub}</small>${e.note ? `<small style="display:block">${esc(e.note)}</small>` : ''}${lh.length ? `<small class="lgl" style="display:block">Última vez: ${lh.slice(0, 6).map(p => esc(lgSet(p[0], p[1]))).join(' · ')}</small>` : ''}</div></div>`;
}
const sxCols = '<div class="sr sh" aria-hidden="true"><span>Série</span><span>kg</span><span>reps</span><span></span></div>';
function sxSingle(w, i) {
  const s = D.sess, e = w.ex[i], sets = s.sets[i] || [], c = sxDone(s, w, i);
  return `<article class="sx${c >= e.s ? ' done' : ''}" id="sx${i}">${sxHead(e, i, i + 1, `${e.s} × ${esc(e.r)} · descanso ${restTxt(e.d)}`)}
    <div class="sets">${sxCols}${[...Array(e.s)].map((_, k) => lgSetRow(i, k, e, sets[k])).join('')}</div></article>`;
}
function sxGroup(w, g) { // bi-set: séries intercaladas por rodada (A1, B1, A2, B2...)
  const s = D.sess, rounds = Math.max(...g.map(i => w.ex[i].s)), L = g.map((_, j) => String.fromCharCode(65 + j)), last = w.ex[g[g.length - 1]];
  const heads = g.map((i, j) => { const e = w.ex[i]; return `<div class="bsx${sxDone(s, w, i) >= e.s ? ' done' : ''}" id="sx${i}">${sxHead(e, i, L[j], j < g.length - 1 ? `${e.s} × ${esc(e.r)} · segue direto para o ${L[j + 1]}` : `${e.s} × ${esc(e.r)} · descanso ${restTxt(last.d || 60)} após a rodada`)}</div>`; }).join('');
  let rows = ''; for (let k = 0; k < rounds; k++) rows += `<div class="bs-r">Rodada ${k + 1} de ${rounds}</div>` + g.map((i, j) => k < w.ex[i].s ? lgSetRow(i, k, w.ex[i], (s.sets[i] || [])[k], L[j] + (k + 1)) : '').join('');
  return `<article class="sx bs${g.every(i => sxDone(s, w, i) >= w.ex[i].s) ? ' done' : ''}" id="sxg${g[0]}"><span class="bs-tag">${g.length === 2 ? 'Bi-set' : 'Tri-set'}</span>${heads}<div class="sets">${sxCols}${rows}</div></article>`;
}
function bsAfterSet(w, grp, i, k) { // depois de marcar uma série de um bi-set: parceiro da rodada ou descanso
  const s = D.sess, nx = grp.slice(grp.indexOf(i) + 1).find(j => w.ex[j].s > k);
  if (nx !== undefined) { stopTimer(); const row = $(`sr${nx}-${k}`); if (row) { row.classList.add('nxt'); row.scrollIntoView({ behavior: 'smooth', block: 'center' }); } return; }
  const lastI = grp[grp.length - 1], rest = w.ex[lastI].d || 60, rounds = Math.max(...grp.map(j => w.ex[j].s));
  if (grp.every(j => sxDone(s, w, j) >= w.ex[j].s)) {
    if (lastI < w.ex.length - 1) { startTimer(rest, `Próximo: ${exName(w.ex[lastI + 1].x)}`); setTimeout(() => $('sx' + (lastI + 1))?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 300); } else stopTimer();
    return;
  }
  startTimer(rest, `${grp.length === 2 ? 'Bi-set' : 'Tri-set'} · rodada ${k + 1} de ${rounds}`);
  const f = grp.find(j => w.ex[j].s > k + 1); if (f !== undefined) setTimeout(() => $(`sr${f}-${k + 1}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 300);
}
function renderSession() {
  const s = D.sess, w = wById(s.wid), sn = splitName(w);
  const total = w.ex.reduce((a, e) => a + e.s, 0), done = w.ex.reduce((a, e, i) => a + (s.sets[i] || []).slice(0, e.s).filter(Boolean).length, 0);
  let h = topbar() + `<main class="wrap view"><div class="ph"><span class="eyebrow" style="color:var(--fg);letter-spacing:0;text-transform:none;font-weight:500;font-size:13px">Treino em andamento</span><h1 class="wt" style="font-size:26px">${esc(sn.t)}</h1><p class="ws" style="font-size:17px;font-weight:600">${esc(sn.s)}</p></div><div class="prog sessbar"><div class="bar"><span style="transform:scaleX(${total ? done / total : 0})"></span></div><b class="num" id="cnt">${done}/${total}</b><span class="pillt rst" id="rstp" hidden>Descanso <b class="num" id="rstT"></b></span><span class="pillt num" id="clock">${fmtT(Math.floor((Date.now() - s.start) / 1000))}</span></div>
  <p class="tiny">Anote carga e repetições e toque no número da série quando terminar: o descanso começa sozinho. Se não mudar nada, o toque repete a série anterior. Toque na foto para ver a execução.</p>`;
  h += bsGroups(w).map(g => g.length === 1 ? sxSingle(w, g[0]) : sxGroup(w, g)).join('');
  h += `<div class="stack" style="margin-top:18px"><button type="button" class="btn pri block" data-act="finish" id="finish">Concluir treino</button><button type="button" class="btn ghost danger block" data-act="cancel-sess">Cancelar treino</button></div>
  <p class="tiny" style="margin-top:10px">Ao concluir, as cargas e repetições ficam salvas no histórico e o próximo treino da sequência é liberado.</p></main>`;
  return h;
}
function startSession(id) { D.sess = { wid: id, start: Date.now(), sets: {}, kg: {}, lg: {} }; saveD(); go('hoje'); }

/* ---------- Treinos ---------- */
function wGrupo(w) {
  const sc = { tronco: 0, costas: 0, frente: 0, post: 0 };
  const map = { chest: 'tronco', shoulders: 'tronco', triceps: 'tronco', abdominals: 'tronco', lats: 'costas', 'middle back': 'costas', 'lower back': 'costas', traps: 'costas', biceps: 'costas', forearms: 'costas', quadriceps: 'frente', adductors: 'frente', abductors: 'frente', hamstrings: 'post', glutes: 'post', calves: 'post' };
  w.ex.forEach(e => { const x = EX[e.x]; if (!x) return; x.p.forEach(m => { if (map[m]) sc[map[m]] += 2; }); x.s.forEach(m => { if (map[m]) sc[map[m]] += 1; }); });
  const k = Object.keys(sc).sort((a, b) => sc[b] - sc[a])[0];
  return { tronco: 'tronco', costas: 'costas', frente: 'pernas-frente', post: 'pernas-costas' }[k];
}
function wFig(w) { return `<div class="wk-fig" aria-hidden="true"><img src="img/fb-${wGrupo(w)}.webp" alt="" decoding="async" loading="lazy"></div>`; }
function renderTreinos() {
  const nw = nextW();
  let h = topbar() + '<main class="wrap view">' + pageHead('Meus Treinos', { accent: 'Treinos' });
  if (!D.workouts.length) {
    h += `<div class="empty">${I.dumb}<p>Você ainda não tem treinos.</p></div><div class="stack"><button type="button" class="btn pri" data-act="apply" data-m="${planMonth()}">${I.spark}Usar o plano do mês ${planMonth()}</button><button type="button" class="btn" data-act="new-w">${I.plus}Montar do zero</button></div>`;
  } else {
    h += `<p class="sub" style="margin-top:8px">Os treinos seguem em sequência. O app sempre mostra o próximo em Hoje, sem recomeçar na segunda-feira.</p>`;
    h += `<div class="row" style="justify-content:flex-end;margin:-6px 0 6px"><button type="button" class="linkb" data-act="w-reorder">${st.reorder ? 'Pronto' : 'Reordenar'}</button></div>`;
    h += D.workouts.map((w, i) => { const sn = splitName(w), nx = w === nw;
      const ord = st.reorder ? `<div class="wk-ord"><button type="button" class="icon-btn" data-act="w-up" data-i="${i}" aria-label="Mover para cima" ${i === 0 ? 'disabled' : ''}>${I.up}</button><button type="button" class="icon-btn" data-act="w-down" data-i="${i}" aria-label="Mover para baixo" ${i === D.workouts.length - 1 ? 'disabled' : ''}>${I.down}</button></div>` : I.chev.replace('class="chev"', 'class="wk-chev"');
      return `<div class="wk-card${nx ? ' next' : ''}" ${st.reorder ? '' : `data-act="edit-w" data-id="${w.id}" role="button" tabindex="0"`}>${st.reorder ? '' : wFig(w)}<div class="row"><span class="badge">${esc(letterOf(w, i))}</span><div class="grow" style="padding-right:${st.reorder ? 90 : 30}px"><h4 class="wt">${esc(sn.t)}</h4><p class="ws" style="margin:0">${esc(sn.s)}</p></div></div>
      <div class="meta"><span>${I.dumb}${w.ex.length} exercícios</span><i></i><span>${I.clock}~${estMin(w)} min</span>${nx ? '<span class="pill-next">Próximo</span>' : ''}</div>${ord}</div>`; }).join('');
    h += `<div class="stack" style="margin-top:14px"><button type="button" class="btn block" data-act="new-w">${I.plus}Novo treino</button></div>`;
    h += `<h3>Equilíbrio da semana</h3><p class="sub">Séries por semana em cada grupo muscular, treinando ${P.days}x. Para iniciantes, a faixa tracejada (6 a 12 séries) é um bom alvo.</p><div class="card">${volumeBars()}</div>`;
  }
  return h + '</main>';
}
function weeklyVolume(extra) {
  const ws = D.workouts; if (!ws.length) return {};
  const freq = P.days / ws.length; const v = {};
  ws.forEach(w => w.ex.forEach(e => { const x = EX[e.x]; if (!x || x.c !== 'forca') return; x.p.forEach(m => { const g = groupOf(m); if (g) v[g] = (v[g] || 0) + e.s * freq; }); x.s.forEach(m => { const g = groupOf(m); if (g && !x.p.some(pm => groupOf(pm) === g)) v[g] = (v[g] || 0) + e.s * freq * 0.5; }); }));
  return v;
}
function volumeBars() {
  const v = weeklyVolume(); const max = 20;
  return `<div class="vol">${MAJOR.map(g => { const n = Math.round(v[g] || 0); const cls = n < 6 ? 'low' : n <= 12 ? 'ok' : ''; return `<div class="vol-r"><span>${GNAME[g]}</span><div class="vol-b" style="--lo:${6 / max * 100}%;--hi:${12 / max * 100}%"><span class="${cls}" style="width:${Math.min(100, n / max * 100)}%"></span></div><em class="num">${n}</em></div>`; }).join('')}</div>`;
}
function renderEditor() {
  const w = wById(st.arg); if (!w) { setTimeout(() => go('treinos'), 0); return ''; }
  const inW = new Set(w.ex.map(e => e.x));
  let h = topbar('treinos') + '<main class="wrap view">' + pageHead(w.name || 'Novo treino', { eyebrow: 'Editar treino' }) + `<div class="field" style="margin-top:12px"><label for="w-name">Nome do treino</label><input class="inp" id="w-name" maxlength="40" value="${esc(w.name)}" data-wname="${w.id}" placeholder="Ex.: Treino A · Peito e tríceps"></div>`;
  h += `<h3>Exercícios <span class="sub" style="font:500 14px var(--body);text-transform:none">${w.ex.length} · ~${estMin(w)} min</span></h3>`;
  if (!w.ex.length) h += `<div class="empty">${I.dumb}<p>Nenhum exercício ainda. Adicione pela biblioteca ou use as sugestões abaixo.</p></div>`;
  h += w.ex.map((e, i) => { const bsl = !!e.bs && i < w.ex.length - 1, bsn = i > 0 && !!w.ex[i - 1].bs;
    return `<div class="ed-ex${bsl ? ' bsl' : ''}${bsn ? ' bsn' : ''}"><div class="xr" data-act="ex" data-id="${e.x}" role="button" tabindex="0">${thumb(e.x)}<div class="tx"><b>${i + 1}. ${esc(exName(e.x))}</b><small>${(EX[e.x]?.p || []).map(m => MPT[m]).join(', ')}</small></div></div>
    <div class="ed-grid"><div><label>Séries</label><div class="stepper"><button type="button" data-act="s-dec" data-i="${i}" aria-label="Menos uma série">−</button><span class="num">${e.s}</span><button type="button" data-act="s-inc" data-i="${i}" aria-label="Mais uma série">+</button></div></div>
    <div><label for="r${i}">Repetições</label><input class="inp" id="r${i}" value="${esc(e.r)}" data-rep="${i}" maxlength="16"></div>
    <div><label for="d${i}">Descanso</label>${bsl ? '<div class="inp ro" id="d' + i + '">Segue direto</div>' : `<select class="inp" id="d${i}" data-rest="${i}">${[0, 30, 45, 60, 75, 90, 120, 150, 180].map(s => `<option value="${s}" ${+e.d === s ? 'selected' : ''}>${s ? restTxt(s) : 'nenhum'}</option>`).join('')}</select>`}</div></div>
    ${i < w.ex.length - 1 ? `<button type="button" class="bsb" data-act="bs-toggle" data-i="${i}" role="switch" aria-checked="${bsl}"><span>Bi-set com o próximo<small>${bsl ? 'Faz este e o próximo em sequência, sem descanso entre eles' : 'Alterna as séries com o exercício de baixo'}</small></span><span class="sw" aria-hidden="true"></span></button>` : ''}
    <div class="ed-act"><button type="button" class="icon-btn" data-act="x-up" data-i="${i}" aria-label="Subir" ${i === 0 ? 'disabled' : ''}>${I.up}</button><button type="button" class="icon-btn" data-act="x-down" data-i="${i}" aria-label="Descer" ${i === w.ex.length - 1 ? 'disabled' : ''}>${I.down}</button><button type="button" class="icon-btn" data-act="x-del" data-i="${i}" aria-label="Remover" style="color:var(--danger)">${I.trash}</button></div></div>`; }).join('');
  h += `<div class="stack" style="margin-top:12px"><button type="button" class="btn pri" data-act="pick" data-id="${w.id}">${I.plus}Adicionar da biblioteca</button></div>`;
  // Sugestões
  const sets = w.ex.reduce((a, e) => a + e.s, 0);
  const warn = [];
  if (w.ex.length > 8) warn.push('Mais de 8 exercícios é muito para quem está começando. Tente ficar entre 5 e 7.');
  if (sets > 24) warn.push(`São ${sets} séries. Para iniciantes, 12 a 20 séries por treino já dão resultado.`);
  const v = weeklyVolume(); const covered = new Set(wMuscles(w));
  const missing = MAJOR.filter(g => (v[g] || 0) < 6).sort((a, b) => (covered.has(a) ? 1 : 0) - (covered.has(b) ? 1 : 0));
  h += `<h3>Sugestões para iniciante</h3>${warn.map(t => `<div class="alert" style="margin-bottom:8px">${t}</div>`).join('')}`;
  if (missing.length) {
    h += `<p class="sub">Grupos com menos de 6 séries por semana somando todos os seus treinos. Toque em + para adicionar a este treino.</p>`;
    h += missing.slice(0, 4).map(g => { const opts = (SUG[g] || []).filter(id => !inW.has(id) && EX[id]).slice(0, 2); if (!opts.length) return ''; return `<div class="sug-g"><span>${GNAME[g]}</span><span class="chip warn">${Math.round(v[g] || 0)} séries/sem</span></div><div class="sug">${opts.map(id => `<div class="xr" data-act="ex" data-id="${id}" role="button" tabindex="0">${thumb(id)}<div class="tx"><b>${esc(exName(id))}</b><small>${LVN[EX[id].l]} · ${EQN[EX[id].e]}</small></div><button type="button" class="icon-btn add" data-act="sug-add" data-x="${id}" aria-label="Adicionar">${I.plus}</button></div>`).join('')}</div>`; }).join('');
  } else h += `<div class="note">Sua semana está equilibrada: todos os grupos principais têm pelo menos 6 séries por semana.</div>`;
  h += `<div class="stack" style="margin-top:22px"><button type="button" class="btn pri" data-act="start" data-id="${w.id}" ${w.ex.length ? '' : 'disabled'}>${I.play}Iniciar treino</button><button type="button" class="btn ghost danger" data-act="w-del" data-id="${w.id}">${I.trash}Excluir treino</button></div></main>`;
  return h;
}
function newWorkout() { const n = D.workouts.length; const w = { id: uid(), name: 'Treino ' + String.fromCharCode(65 + n % 26), plan: 0, ex: [] }; D.workouts.push(w); saveD(); go('treino', w.id); }
function addToWorkout(wid, x) {
  const w = wById(wid); if (!w) return;
  const e = EX[x]; const comp = e?.k; const cat = e?.c;
  w.ex.push({ x, s: cat === 'alongamento' ? 1 : 3, r: cat === 'cardio' ? '10–20 min' : cat === 'alongamento' ? '30 s' : comp ? '8–12' : '10–15', d: cat === 'forca' ? (comp ? 90 : 60) : 0 });
  saveD(); toast(`Adicionado em ${w.name}`);
}

/* ---------- Biblioteca ---------- */
function libFilter() {
  const q = norm(st.q.trim()); const words = q ? q.split(/\s+/) : [];
  const gm = st.g ? (GROUPS.find(g => g[0] === st.g) || [, , []])[2] : null;
  const out = [];
  EXS.forEach((e, i) => {
    if (st.cat && e.c !== st.cat) return;
    if (gm && !e.p.some(m => gm.includes(m))) return;
    if (st.eq && e.e !== st.eq) return;
    if (st.beg && e.l !== 1) return;
    if (st.pt && !e.h) return;
    if (words.length && !words.every(w => SEARCH[i].includes(w))) return;
    out.push(e);
  });
  if (!q) out.sort((a, b) => (b.h - a.h) || (a.l - b.l) || a.n.localeCompare(b.n, 'pt'));
  return out;
}
function libList(list) {
  const pw = st.pick ? wById(st.pick) : null; const inW = new Set(pw ? pw.ex.map(e => e.x) : []);
  return list.slice(0, st.lim).map(e => `<div class="xr${inW.has(e.id) ? ' sel' : ''}" data-act="ex" data-id="${e.id}" role="button" tabindex="0">${thumb(e.id)}<div class="tx"><b>${esc(e.n)}</b><small>${e.p.map(m => MPT[m]).join(', ')} · ${EQN[e.e]}${e.l === 1 ? ' · iniciante' : ''}</small></div>${pw ? `<button type="button" class="icon-btn add" data-act="lib-add" data-x="${e.id}" aria-label="Adicionar ao treino">${inW.has(e.id) ? '✓' : I.plus}</button>` : ''}</div>`).join('') + (list.length > st.lim ? '<div id="more" style="height:40px"></div>' : '');
}
function renderLib() {
  const list = libFilter(); const pw = st.pick ? wById(st.pick) : null;
  let h = topbar(pw ? 'pickdone' : null) + '<main class="wrap view">' + pageHead(pw ? 'Adicionar exercícios' : 'Exercícios', { sub: pw ? pw.name : '' }) + `<div class="lib-tools"><div class="search">${I.search}<input class="inp" type="search" id="q" placeholder="Buscar: supino, glúteo, polia…" value="${esc(st.q)}" enterkeyhint="search" autocomplete="off"></div>
  <div class="scroller" style="margin-top:10px">${[['', 'Todos']].concat(GROUPS.map(g => [g[0], g[1]])).map(([k, l]) => `<button type="button" class="fchip" data-act="f-g" data-v="${k}" aria-pressed="${st.g === k}">${l}</button>`).join('')}</div>
  <div class="row" style="margin-top:8px;gap:8px"><select class="inp" id="f-eq" style="height:40px;font-size:14px" aria-label="Equipamento"><option value="">Qualquer equipamento</option>${Object.entries(EQN).map(([k, l]) => `<option value="${k}" ${st.eq === k ? 'selected' : ''}>${l}</option>`).join('')}</select><select class="inp" id="f-cat" style="height:40px;font-size:14px;max-width:150px" aria-label="Tipo">${Object.entries(CATN).map(([k, l]) => `<option value="${k}" ${st.cat === k ? 'selected' : ''}>${l}</option>`).join('')}<option value="" ${!st.cat ? 'selected' : ''}>Todos os tipos</option></select></div>
  <div class="scroller" style="margin-top:8px"><button type="button" class="fchip" data-act="f-beg" aria-pressed="${st.beg}">Para iniciante</button><button type="button" class="fchip" data-act="f-pt" aria-pressed="${st.pt}">Passo a passo em português</button></div></div>
  <div class="count" id="count">${list.length} exercício${list.length === 1 ? '' : 's'}</div><div id="libList">${list.length ? libList(list) : `<div class="empty">${I.dumb}<p>Nenhum exercício com esses filtros.</p></div>`}</div>`;
  if (pw) h += `<div class="pickbar"><div class="grow"><b>${esc(pw.name)}</b><div style="font-size:13px;opacity:.75">${pw.ex.length} exercícios</div></div><button type="button" class="btn sm" data-act="pickdone">Concluir</button></div>`;
  h += `<p class="tiny" style="margin-top:16px">Imagens, músculos e passo a passo em inglês: <a href="https://github.com/yuhonas/free-exercise-db" target="_blank" rel="noopener">Free Exercise DB</a> (domínio público). Os vídeos abrem uma busca no YouTube.</p></main>`;
  return h;
}
let libObs = null;
function setupLibObserver() {
  if (libObs) libObs.disconnect(); const m = $('more'); if (!m || !('IntersectionObserver' in window)) return;
  libObs = new IntersectionObserver(es => { if (es[0].isIntersecting) { st.lim += 40; refreshLib(); } }, { rootMargin: '400px' }); libObs.observe(m);
}
function refreshLib() { const list = libFilter(); $('count').textContent = `${list.length} exercício${list.length === 1 ? '' : 's'}`; $('libList').innerHTML = list.length ? libList(list) : `<div class="empty">${I.dumb}<p>Nenhum exercício com esses filtros.</p></div>`; setupLibObserver(); }

/* ---------- Detalhe do exercício ---------- */
let EN = null;
async function loadEN() { if (EN) return EN; try { const r = await fetch('data/instrucoes-en.json'); EN = await r.json(); } catch (e) { EN = {}; } return EN; }
function openEx(id) {
  const e = EX[id]; if (!e) return;
  const how = HOWPT[id];
  const pw = st.pick ? wById(st.pick) : null;
  $('shIn').innerHTML = `<div class="sh-h"><div class="grow"><span class="eyebrow">${CATN[e.c]} · ${LVN[e.l]}</span><h3>${esc(e.n)}</h3><div class="en">${esc(e.en)}</div></div><button type="button" class="icon-btn" data-close aria-label="Fechar">${I.close}</button></div>
  <div class="anim"><img src="${imgUrl(id, 0)}" alt="${esc(e.n)}: início do movimento"><img src="${imgUrl(id, 1)}" alt="${esc(e.n)}: fim do movimento"><span class="tag">Início ⇄ fim</span></div>
  <div class="chips" style="margin-top:10px"><span class="chip">${EQN[e.e]}</span><span class="chip">${e.k ? 'Multiarticular' : 'Isolado'}</span>${e.p.map(m => `<span class="chip p">${MPT[m]}</span>`).join('')}</div>
  <div class="stack sh-sec"><a class="yt" href="${ytUrl(e.n + ' execução correta')}" target="_blank" rel="noopener">${I.yt}<span>Ver vídeos de execução<small>Busca no YouTube em português</small></span></a>
  <a class="yt alt" href="${ytUrl(e.en + ' proper form')}" target="_blank" rel="noopener">${I.yt}<span>Mais vídeos (em inglês)<small>${esc(e.en)}</small></span></a></div>
  <div class="sh-sec"><h4>Como executar</h4>${how ? `<ol class="steps">${how.map(s => `<li>${esc(s)}</li>`).join('')}</ol>` : `<div id="enHow"><p class="sub">Carregando…</p></div>`}</div>
  <div class="sh-sec">${musclePanel(e.p, e.s)}</div>
  ${lgHistSection(id)}
  <div class="stack sh-sec">${pw ? `<button type="button" class="btn pri" data-act="lib-add" data-x="${id}" data-close-after="1">${I.plus}Adicionar em ${esc(pw.name)}</button>` : D.workouts.length ? `<button type="button" class="btn pri" data-act="add-to" data-x="${id}">${I.plus}Adicionar a um treino</button>` : ''}</div>
  <p class="tiny" style="margin-top:12px">Ajuste a técnica com o professor da academia. Sentiu dor, pare o exercício.</p>`;
  showSheet();
  if (!how) loadEN().then(en => { const el = $('enHow'); if (!el) return; const steps = en[id] || []; el.innerHTML = steps.length ? `<p class="tiny" style="margin-bottom:8px">Passo a passo da base pública, em inglês. Os vídeos acima mostram a execução em português.</p><ol class="steps">${steps.map(s => `<li lang="en">${esc(s)}</li>`).join('')}</ol>` : '<p class="sub">Sem passo a passo para este exercício. Veja os vídeos acima.</p>'; });
}
function openAddTo(x) {
  $('shIn').innerHTML = `<div class="sh-h"><div class="grow"><span class="eyebrow">Adicionar</span><h3>${esc(exName(x))}</h3></div><button type="button" class="icon-btn" data-close aria-label="Fechar">${I.close}</button></div>
  <div class="stack">${D.workouts.map(w => `<button type="button" class="xr" data-act="add-to-w" data-w="${w.id}" data-x="${x}"><div class="tx"><b>${esc(w.name)}</b><small>${w.ex.length} exercícios${w.ex.some(e => e.x === x) ? ' · já tem este' : ''}</small></div>${I.plus}</button>`).join('')}<button type="button" class="btn" data-act="add-to-new" data-x="${x}">${I.plus}Criar treino novo</button></div>`;
  showSheet();
}
function showSheet() { $('sheet').hidden = false; document.body.style.overflow = 'hidden'; $('shIn').scrollTop = 0; }
function closeSheet() { $('sheet').hidden = true; document.body.style.overflow = ''; shRevoke(); }
$('sheet').addEventListener('click', e => { if (e.target.id === 'sheet' || e.target.closest('[data-close]')) closeSheet(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('sheet').hidden) closeSheet(); if (e.key === 'Enter' && e.target.matches('[role=button]')) e.target.click(); });

/* ---------- Catálogo de planos ---------- */
const CAT = (window.PLANOS || []).filter(p => !p.pendente);
const CATBY = Object.fromEntries(CAT.map(p => [p.id, p]));
const OBJN = { hipertrofia: 'Hipertrofia', definicao: 'Definição', forca: 'Força', saude: 'Saúde' };
const catDias = p => p.diasOpc || (p.id === 'ini6' ? [3, 4, 5] : [p.dias]);
const catDiasTxt = p => { const d = catDias(p); return d.length > 1 ? `${d[0]} a ${d[d.length - 1]} dias` : `${d[0]} dias`; };
const catShort = p => p.nome.split(' (')[0];
const catTreinos = p => p.id === 'ini6' ? PLANO[0].treinos : p.treinos;
const curPlanId = () => (P.prog && CATBY[P.prog.id]) ? P.prog.id : (D.applied === 99 ? null : 'ini6');
const progWeek = p => Math.max(1, Math.floor(daysBetween(p.prog.start, today()) / 7) + 1);
const usesProg = p => !!(p.prog && CATBY[p.prog.id]);
function progLabel(p = P) { return usesProg(p) ? `${catShort(CATBY[p.prog.id])} · semana ${progWeek(p)}` : `Mês ${planMonth(p)}`; }
function progAviso(p = P) {
  if (!usesProg(p) || p.prog.id !== 'gbr') return '';
  const w = progWeek(p);
  if (w % 8 === 0) return 'Semana de deload: use cargas mais leves e menos séries para recuperar.';
  if (w > 1 && w % 8 === 1) return 'Começa um ciclo novo de 8 semanas: volte às cargas das semanas 1 e 2.';
  return '';
}
function applyCatalog(id, keepOwn, dias) {
  const pl = CATBY[id]; if (!pl || id === 'ini6') return false;
  const own = D.workouts.filter(w => !w.plan);
  if (!keepOwn && own.length) { const at = today(); D.arch = [...(D.arch || []), ...own.map(w => ({ ...w, arq: at }))]; }
  const fresh = pl.treinos.map(t => ({ id: uid(), name: t.nome, plan: id, ex: t.ex.map(([x, s, r, d, note]) => note ? { x, s, r, d, note } : { x, s, r, d }) }));
  D.workouts = [...fresh, ...(keepOwn ? own : [])]; D.seq = 0; D.applied = id;
  if (D.sess && !wById(D.sess.wid)) D.sess = null;
  P.days = dias || pl.dias; P.prog = { id, start: today() };
  saveRoot(); saveD(); return true;
}
function restoreArch(id) {
  const w = (D.arch || []).find(x => x.id === id); if (!w) return;
  D.arch = D.arch.filter(x => x.id !== id); const { arq, ...rest } = w; D.workouts.push({ ...rest, plan: 0 }); saveD();
}
function planCard(p, cur) {
  const orig = p.fonte.tipo === 'original';
  return `<button type="button" class="pc${p.id === cur ? ' cur' : ''}" data-act="plan-open" data-id="${p.id}"><div class="pc-h"><b>${esc(p.nome)}</b>${p.id === cur ? '<span class="pill-next">Seu plano</span>' : ''}</div><p>${esc(p.resumo)}</p>
  <div class="chips"><span class="chip p">${catDiasTxt(p)}</span><span class="chip">${LVN[p.nivel]}</span><span class="chip">~${p.min} min</span><span class="chip${orig ? ' ok' : ''}">${orig ? 'Programa original' : 'Montado pelo app'}</span></div></button>`;
}
function renderCatalogo() {
  const f = st.pf, cur = curPlanId();
  const list = CAT.filter(p => p.id !== cur && (!f.d || catDias(p).includes(f.d)) && (!f.n || p.nivel === f.n) && (!f.o || (p.objetivo || []).includes(f.o)));
  const chip = (k, v, l) => `<button type="button" class="fchip" data-act="pf-f" data-k="${k}" data-v="${v}" aria-pressed="${f[k] === v}">${l}</button>`;
  let h = topbar() + '<main class="wrap view">' + pageHead('Planos', { sub: 'Escolha um plano pronto. Seus treinos e cargas ficam guardados.' });
  h += `<section class="sec" style="padding-top:12px"><button type="button" class="btn block" data-act="plan-open" data-id="quiz">${I.spark}Qual plano é para mim?</button></section>`;
  h += `<section class="sec" style="padding-top:0"><span class="lbl-s">Dias por semana</span><div class="scroller">${[3, 4, 5, 6].map(n => chip('d', n, n + ' dias')).join('')}</div>
  <span class="lbl-s" style="display:block;margin-top:8px">Nível</span><div class="scroller">${[1, 2, 3].map(n => chip('n', n, LVN[n])).join('')}</div>
  <span class="lbl-s" style="display:block;margin-top:8px">Objetivo</span><div class="scroller">${['hipertrofia', 'definicao', 'forca'].map(o => chip('o', o, OBJN[o])).join('')}</div></section>`;
  if (cur) h += `<section class="sec" style="padding-top:0"><h3 style="margin-top:0">Seu plano</h3>${planCard(CATBY[cur], cur)}${usesProg(P) ? `<p class="tiny" style="margin-top:6px">${esc(progLabel())}. Começou em ${fmtDate(P.prog.start)}.</p>${progAviso() ? `<div class="note" style="margin-top:6px">${esc(progAviso())}</div>` : ''}` : ''}</section>`;
  else h += `<section class="sec" style="padding-top:0"><div class="note">Você usa <b>treinos próprios</b>. Escolha um plano abaixo quando quiser; seus treinos ficam guardados.</div></section>`;
  h += `<section class="sec" style="padding-top:0"><h3 style="margin-top:0">${f.d || f.n || f.o ? 'Planos que combinam' : 'Todos os planos'}</h3>${list.length ? list.map(p => planCard(p, cur)).join('') : '<div class="empty"><p>Nenhum plano com esses filtros. Toque de novo no filtro para tirar.</p></div>'}</section>`;
  if ((D.arch || []).length) h += `<section class="sec" style="padding-top:0"><h3 style="margin-top:0">Arquivados</h3><p class="sub">Treinos que você montou e guardou ao trocar de plano. Nada foi apagado.</p>${D.arch.map(w => `<div class="card arq"><div class="grow"><b>${esc(w.name)}</b><small>${w.ex.length} exercícios · guardado em ${fmtDate(w.arq)}</small></div><button type="button" class="btn sm" data-act="arch-restore" data-id="${w.id}">Restaurar</button></div>`).join('')}</section>`;
  return h + '</main>';
}
function renderPlanoDet(p) {
  const cur = curPlanId() === p.id, orig = p.fonte.tipo === 'original';
  const fonte = p.fonte.url ? `<a href="${esc(p.fonte.url)}" target="_blank" rel="noopener noreferrer">${esc(p.fonte.nome)}</a>` : esc(p.fonte.nome);
  let h = topbar('plano') + '<main class="wrap view">' + pageHead(p.nome, { eyebrow: cur ? 'Seu plano' : 'Plano' });
  h += `<div class="chips" style="margin-top:8px"><span class="chip p">${catDiasTxt(p)}</span><span class="chip">${LVN[p.nivel]}</span><span class="chip">~${p.min} min por treino</span>${(p.objetivo || []).map(o => `<span class="chip">${OBJN[o] || o}</span>`).join('')}</div>
  <section class="sec" style="padding-top:12px"><p>${esc(p.resumo)}</p>
  <div class="card"><ul class="kv"><li><span>Dias sugeridos</span><b>${esc((p.semana || []).join(', '))}</b></li><li><span>Duração</span><b>${esc(p.duracao || '')}</b></li><li><span>Fonte</span><b>${orig ? 'Programa original: ' : 'Montado pelo app: '}${fonte}</b></li>${cur && usesProg(P) ? `<li><span>Você está na</span><b>semana ${progWeek(P)}</b></li>` : ''}</ul></div>
  ${orig ? '' : '<p class="tiny" style="margin-top:8px">Este plano foi montado pelo app com base nas diretrizes citadas acima. Não é o programa de nenhum autor.</p>'}</section>`;
  if (cur && progAviso()) h += `<div class="note">${esc(progAviso())}</div>`;
  h += `<section class="sec"><h3 style="margin-top:4px">Regras</h3><div class="card"><ul class="checks">${(p.regras || []).map(r => `<li>${I.chk}<span>${esc(r)}</span></li>`).join('')}</ul></div></section>`;
  h += `<section class="sec"><h3 style="margin-top:4px">Treinos</h3>${p.treinos.map((t, ti) => { const wl = { name: t.nome, ex: t.ex.map(([x, s, r, d]) => ({ x, s, r, d })) }, sn = splitName(wl); return `<details class="pw"><summary><span class="badge">${esc(letterOf(wl, ti))}</span><div><b>${esc(sn.t)}</b><small>${esc(sn.s)}</small></div>${I.chev}</summary><div class="pw-b">${t.ex.map(([x, s, r, d, nt]) => `<button type="button" class="pw-l" data-act="ex" data-id="${x}"><img src="${imgUrl(x)}" alt="" loading="lazy"><span>${esc(exName(x))}${nt ? `<small class="pw-n">${esc(nt)}</small>` : ''}</span><em>${s} × ${esc(r)}</em></button>`).join('')}</div></details>`; }).join('')}</section>`;
  if ((p.objetivo || []).includes('definicao')) h += `<div class="note">Secando? Mantenha as cargas. Se a recuperação cair, tire uma série dos isolados. Cardio na esteira, bicicleta ou elíptico.</div>`;
  h += cur ? `<div class="stack" style="margin-top:16px"><button type="button" class="btn" data-act="cat-ask" data-id="${p.id}">Recomeçar este plano</button></div>` : `<div class="stack" style="margin-top:16px"><button type="button" class="btn pri" data-act="cat-ask" data-id="${p.id}">${I.spark}Usar este plano</button></div>`;
  return h + '</main>';
}
const QZ_X = ['Menos de 6 meses', '6 meses a 2 anos', 'Mais de 2 anos'];
function quizPick(d, x) {
  let main;
  if (x === 0) main = 'ini6'; else if (d <= 3) main = 'fb3'; else if (d === 4) main = 'ul4'; else if (d === 5) main = x === 2 ? 'phat' : 'ulppl5'; else main = 'ppl6';
  const cand = { 2: ['ppl3', 'abc'], 3: ['ppl3', 'abc'], 4: ['phul', 'abcd', 'gbr'], 5: ['ulppl5', 'abcde', 'abc'], 6: ['abcde', 'ulppl5'] }[d] || [];
  if (x === 0) cand.unshift('ppl3', 'abc');
  const ok = id => id !== main && CATBY[id] && CATBY[id].nivel <= x + 1 && (catDias(CATBY[id]).includes(d) || CATBY[id].dias <= d + 1);
  const alts = [...new Set(cand)].filter(ok).slice(0, 2);
  return { main, alts };
}
function renderQuiz() {
  const q = st.qz, done = q.d && q.x >= 0, r = done ? quizPick(q.d, q.x) : null;
  let h = topbar('plano') + '<main class="wrap view">' + pageHead('Qual plano é para mim?', { sub: 'Duas perguntas e o app recomenda um plano.' });
  h += `<section class="sec" style="padding-top:12px"><div class="field"><span class="lbl-s">Quantos dias por semana você pode treinar?</span><div class="seg">${[2, 3, 4, 5, 6].map(n => `<button type="button" data-act="qz-d" data-v="${n}" aria-pressed="${q.d === n}">${n}</button>`).join('')}</div></div>
  <div class="field" style="margin-top:14px"><span class="lbl-s">Há quanto tempo você treina?</span><div class="seg">${QZ_X.map((t, i) => `<button type="button" data-act="qz-x" data-v="${i}" aria-pressed="${q.x === i}">${t}</button>`).join('')}</div></div></section>`;
  if (r) {
    h += `<section class="sec"><span class="eyebrow">Recomendado</span>${planCard(CATBY[r.main], curPlanId())}${q.d === 2 ? '<p class="tiny">Com 2 dias, faça os treinos em sequência (A, B, C…): o plano continua valendo, só leva mais dias para completar a volta.</p>' : ''}
    ${r.alts.length ? `<h3>Outras opções</h3>${r.alts.map(id => planCard(CATBY[id], curPlanId())).join('')}` : ''}</section>`;
  }
  return h + '</main>';
}
function askCatalog(id) {
  const p = CATBY[id]; if (!p) return;
  const own = D.workouts.filter(w => !w.plan).length, opc = p.diasOpc;
  if (!opc || !opc.includes(st.catD)) st.catD = p.dias;
  $('shIn').innerHTML = `<div class="sh-h"><div class="grow"><span class="eyebrow">Plano</span><h3>Usar ${esc(catShort(p))}?</h3></div><button type="button" class="icon-btn" data-close aria-label="Fechar">${I.close}</button></div>
  <p>Vamos criar ${p.treinos.length} treinos do ${esc(catShort(p))} e mudar seus dias por semana para ${opc ? 'o que você escolher abaixo' : p.dias}. ${(p.semana || []).length ? `Dias sugeridos: ${esc(p.semana.join(', '))}. ` : ''}Cargas e histórico não mudam.</p>
  ${opc ? `<div class="field" style="margin:8px 0"><span class="lbl-s">Dias por semana</span><div class="seg">${opc.map(n => `<button type="button" data-act="cat-days" data-id="${p.id}" data-v="${n}" aria-pressed="${st.catD === n}">${n} dias</button>`).join('')}</div></div>` : ''}
  ${own ? `<p>Seus ${own} treinos montados por você: escolha o que fazer com eles. Se continuarem, entram na sequência depois dos treinos do plano.</p>
  <div class="stack" style="margin-top:12px"><button type="button" class="btn pri" data-act="cat-apply" data-id="${p.id}" data-keep="1">Usar e manter meus treinos</button><button type="button" class="btn" data-act="cat-apply" data-id="${p.id}" data-keep="0">Usar e mandar os meus para Arquivados</button><button type="button" class="btn ghost" data-close>Cancelar</button></div>
  <p class="tiny" style="margin-top:8px">Arquivados ficam guardados na aba Planos, com botão para restaurar.</p>`
    : `<div class="stack" style="margin-top:12px"><button type="button" class="btn pri" data-act="cat-apply" data-id="${p.id}" data-keep="1">Usar este plano</button><button type="button" class="btn ghost" data-close>Cancelar</button></div>`}`;
  showSheet();
}

/* ---------- Plano ---------- */
function renderPlano() {
  const a = st.arg;
  if (a === 'quiz') return renderQuiz();
  if (a && a !== 'ini6' && CATBY[a]) return renderPlanoDet(CATBY[a]);
  if (a !== 'ini6') return renderCatalogo();
  return renderPlanoIni();
}
function renderPlanoIni() {
  const cur = planMonth(); const m = st.planM || cur; const p = PLANO[m - 1];
  let h = topbar('plano') + '<main class="wrap view">' + pageHead('Plano Iniciante', { accent: 'Iniciante', sub: '6 meses, um degrau por mês' }) + `<section class="sec" style="padding-top:12px"><div class="months" role="group" aria-label="Mês do plano">${PLANO.map(x => `<button type="button" data-act="plan-m" data-m="${x.mes}" aria-pressed="${x.mes === m}" class="${x.mes === cur ? 'cur' : ''}"><b>${x.mes}</b><small>${x.mes === cur ? 'Atual' : 'Mês'}</small></button>`).join('')}</div>
  <div class="timeline">${PLANO.map(x => `<i class="${x.mes <= cur ? 'on' : ''}"></i>`).join('')}</div><p class="tiny">Você está no mês ${cur}. Começou em ${fmtDate(P.start)}/${P.start.slice(0, 4)}.</p></section>
  <section class="sec"><span class="eyebrow">Mês ${m}</span><h2 style="font-size:26px">${esc(p.titulo)}</h2><p class="sub" style="font-weight:600;color:var(--fg)">${esc(p.divisao)}</p><p>${esc(p.objetivo)}</p>
  <div class="card"><ul class="checks">${p.regras.map(r => `<li>${I.chk}<span>${esc(r)}</span></li>`).join('')}</ul></div></section>
  <section class="sec"><h3 style="margin-top:4px">Treinos do Mês</h3>${p.treinos.map((t, ti) => { const wl = { name: t.nome, ex: t.ex.map(([x, s, r, d]) => ({ x, s, r, d })) }, sn = splitName(wl); return `<details class="pw"><summary><span class="badge">${esc(letterOf(wl, ti))}</span><div><b>${esc(sn.t)}</b><small>${esc(sn.s)}</small></div>${I.chev}</summary><div class="pw-b">${t.ex.map(([x, s, r]) => `<button type="button" class="pw-l" data-act="ex" data-id="${x}"><img src="${imgUrl(x)}" alt="" loading="lazy"><span>${esc(exName(x))}</span><em>${s} × ${esc(r)}</em></button>`).join('')}</div></details>`; }).join('')}</section>
  <div class="stack" style="margin-top:16px"><button type="button" class="btn pri" data-act="apply-ask" data-m="${m}">${I.spark}Usar o mês ${m} nos meus treinos</button>${m !== cur ? `<button type="button" class="btn" data-act="set-month" data-m="${m}">Marcar mês ${m} como o meu mês atual</button>` : ''}</div>
  <h3>Como progredir</h3><div class="card"><ol class="steps"><li><b>Dupla progressão:</b> quando fizer o número máximo de repetições em todas as séries com boa técnica, suba um pouco a carga (1 a 2 kg nos braços, 2 a 5 kg nas pernas).</li><li>Não conseguiu o mínimo da faixa? Mantenha ou reduza a carga.</li><li>Avance de mês quando treinou pelo menos 10 vezes no mês atual. Se faltou muito, repita o mês.</li><li>Dor articular ou cansaço que não passa: semana mais leve (metade das séries) e fale com um profissional.</li></ol></div>
  <p class="tiny" style="margin-top:12px">O plano é um ponto de partida para adultos saudáveis. Ajuste com o professor da academia à sua técnica, mobilidade e condições de saúde.</p></main>`;
  return h;
}
function askApply(m) {
  const own = D.workouts.filter(w => !w.plan).length; const fromPlan = D.workouts.filter(w => w.plan).length;
  $('shIn').innerHTML = `<div class="sh-h"><div class="grow"><span class="eyebrow">Plano</span><h3>Usar o mês ${m}?</h3></div><button type="button" class="icon-btn" data-close aria-label="Fechar">${I.close}</button></div>
  <p>Vamos criar ${PLANO[m - 1].treinos.length} treinos do mês ${m}.${fromPlan ? ` Os ${fromPlan} treinos de outros meses do plano saem da lista.` : ''}${own ? ` Seus ${own} treinos montados por você continuam.` : ''} Cargas e histórico não mudam.</p>
  <div class="stack" style="margin-top:12px"><button type="button" class="btn pri" data-act="apply" data-m="${m}" data-close-after="1">Usar o mês ${m}</button><button type="button" class="btn ghost" data-close>Cancelar</button></div>`;
  showSheet();
}

/* ---------- Perfil ---------- */
function renderPerfil() {
  const m = planMonth(); const total = D.log.length;
  const av = `<span class="av lg${avCls(P)}" style="${avStyle(P)}">${avTxt(P)}</span><span class="av-cam">${I.cam}</span>`;
  return topbar() + `<main class="wrap view">${pageHead('Perfil')}<div class="prof-h">${P.photo ? `<button type="button" class="av-edit" data-act="pf-photo-menu" aria-label="Foto de perfil">${av}</button>` : `<label class="av-edit" for="pf-photo" aria-label="Adicionar foto de perfil">${av}</label>`}<div class="grow"><h2>${esc(P.name)}</h2><div class="sub">${total} treino${total === 1 ? '' : 's'} registrado${total === 1 ? '' : 's'} · ${usesProg(P) ? esc(progLabel()) : 'mês ' + m + ' do plano'}</div></div></div>
  <input type="file" id="pf-photo" accept="image/*" hidden>
  <section class="sec"><div class="stack"><div class="field"><label for="pf-name">Nome</label><div class="inp-wrap"><input class="inp" id="pf-name" maxlength="24" value="${esc(P.name)}">${I.edit}</div></div>
  <div class="field"><span class="lbl-s">Dias por semana</span><div class="seg">${[2, 3, 4, 5, 6].map(n => `<button type="button" data-act="pf-days" data-v="${n}" aria-pressed="${P.days === n}">${n}</button>`).join('')}</div></div>
  <div class="field"><span class="lbl-s">Cor do app</span><div class="colors">${COLORS.map(c => `<button type="button" data-act="pf-color" data-c="${c}" style="--c:${c}" aria-label="Cor do app" aria-pressed="${cmap(P.color) === c}"></button>`).join('')}</div></div></div></section>
  <h3>Acompanhamento</h3><div class="menu"><button type="button" data-dgo="progresso">${I.cal}Peso e resumo da dieta${I.chev}</button><button type="button" data-go="evolucao">${I.bars}Evolução: calendário, gráficos e conquistas${I.chev}</button><button type="button" data-go="shape">${I.cam}Shape: fotos e medidas${I.chev}</button><button type="button" data-go="guia">${I.drop}Proteína e recuperação${I.chev}</button></div>
  ${restPrefs()}
  <h3>Conta neste aparelho</h3><div class="menu"><button type="button" data-act="pin-set">${I.lock}${P.pin ? 'Trocar ou remover PIN' : 'Criar PIN de acesso'}${I.chev}</button><button type="button" data-act="switch">${I.swap}Trocar de perfil${I.chev}</button><button type="button" data-act="export">${I.dl}Exportar backup${I.chev}</button><label class="mi" for="imp">${I.ul}Importar backup${I.chev}</label><button type="button" class="danger" data-act="del-prof">${I.trash}Excluir este perfil</button></div>
  <input type="file" id="imp" accept="application/json,.json" hidden>
  <p class="tiny" style="margin-top:12px">Os perfis ficam guardados só neste aparelho e navegador. O PIN evita que outra pessoa abra seu perfil por engano, mas não é uma senha forte. Para usar em outro celular, exporte o backup e importe lá.</p></main>`;
}
const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
function restPrefs() {
  const sup = 'Notification' in window, on = restNotifOn(), blocked = sup && Notification.permission === 'denied';
  return `<h3>Preferências</h3>${sup ? `<div class="menu"><button type="button" data-act="rn-toggle" role="switch" aria-checked="${on}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 004 0"/></svg>Avisos do descanso fora do app<span class="sw" aria-hidden="true"></span></button></div>` : ''}
  <p class="tiny" style="margin-top:10px">${blocked ? 'As notificações estão bloqueadas neste navegador. Libere nas configurações do site para ver o tempo de descanso com o app fechado. ' : ''}${sup ? 'Mostra o tempo na barra de notificações enquanto você usa outro app. ' : ''}${pipOk() ? 'O botão de janela flutuante no cronômetro (Minimizar) abre uma janelinha com a contagem por cima de outros apps.' : ''}${isIOS() ? ' No iPhone, o iOS pausa o app logo que você sai dele: deixe a janela flutuante aberta para a contagem e o aviso de fim continuarem. A contagem nunca se perde, porque é calculada pelo relógio.' : ''}</p>`;
}
function openPhotoMenu() {
  $('shIn').innerHTML = `<div class="sh-h"><div class="grow"><span class="eyebrow">Perfil</span><h3>Foto de perfil</h3></div><button type="button" class="icon-btn" data-close aria-label="Fechar">${I.close}</button></div>
  <div class="stack"><label class="btn" for="pf-photo" data-close>${I.cam}Trocar foto</label><button type="button" class="btn danger" data-act="pf-photo-del" data-close-after="1">${I.trash}Remover foto</button><button type="button" class="btn ghost" data-close>Cancelar</button></div>`;
  showSheet();
}
function openPinSheet() {
  $('shIn').innerHTML = `<div class="sh-h"><div class="grow"><span class="eyebrow">Acesso</span><h3>${P.pin ? 'Trocar PIN' : 'Criar PIN'}</h3></div><button type="button" class="icon-btn" data-close aria-label="Fechar">${I.close}</button></div>
  <div class="field"><label for="pin-new">Novo PIN (4 números)</label><input class="inp" id="pin-new" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" autocomplete="off"></div>
  <div class="stack" style="margin-top:12px"><button type="button" class="btn pri" data-act="pin-save">Salvar PIN</button>${P.pin ? '<button type="button" class="btn danger" data-act="pin-remove">Remover PIN</button>' : ''}</div>`;
  showSheet(); setTimeout(() => $('pin-new')?.focus(), 200);
}
function exportBackup() {
  const out = { app: 'treino-trinca', v: 2, exported: new Date().toISOString(), root: { profiles: root.profiles }, data: Object.fromEntries(root.profiles.map(p => [p.id, LS.get(dataKey(p.id), blank())])), dieta: Object.fromEntries(root.profiles.map(p => [p.id, LS.get(NKEY(p.id), null)]).filter(x => x[1])) };
  const blob = new Blob([JSON.stringify(out, null, 1)], { type: 'application/json' }); const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = `fit-building-backup-${today()}.json`; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  toast('Backup salvo. As fotos do Shape não entram no arquivo.');
}
async function importBackup(file) {
  try {
    const j = JSON.parse(await file.text()); if (j.app !== 'treino-trinca' || !j.root) throw 0;
    let n = 0; j.root.profiles.forEach(p => { const i = root.profiles.findIndex(x => x.id === p.id); if (i >= 0) root.profiles[i] = p; else root.profiles.push(p); if (j.data[p.id]) LS.set(dataKey(p.id), j.data[p.id]); if (j.dieta && j.dieta[p.id]) LS.set(NKEY(p.id), j.dieta[p.id]); n++; });
    fixColors(); saveRoot(); dietReset(); if (P) useProfile(P.id); toast(`${n} perfil(s) importado(s).`); render();
  } catch (e) { toast('Arquivo de backup inválido.'); }
}

/* ---------- Compartilhar: cards em imagem (canvas, 1080×1920) feitos no aparelho ---------- */
/* shSpec = { k: 't'|'a', ... }; D.log[].rc = recordes do treino [{n, t}] (só nos treinos novos) */
const SH_W = 1080, SH_H = 1920, SH_FONT = '"Inter",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
const shIc = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M7.5 7.5 12 3l4.5 4.5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
let shUrl = null, shImgs = {}, shSpecs = {}, shBusy = false, shPre = null;
function shRevoke() { if (shUrl) { URL.revokeObjectURL(shUrl); shUrl = null; } }
function shImg(src) { return shImgs[src] || (shImgs[src] = new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; })); }
async function shReady() { try { await Promise.all([700, 800, 600].map(w => document.fonts.load(`${w} 40px Inter`))); await document.fonts.ready; } catch (e) { } }
function shCut(c, t, w) { t = String(t ?? ''); if (c.measureText(t).width <= w) return t; while (t.length > 1 && c.measureText(t + '…').width > w) t = t.slice(0, -1); return t.trimEnd() + '…'; }
function shWrap(c, t, w, max) { const out = []; let cur = ''; String(t).split(/\s+/).forEach(wd => { const n = cur ? cur + ' ' + wd : wd; if (cur && c.measureText(n).width > w) { out.push(cur); cur = wd; } else cur = n; }); if (cur) out.push(cur); if (out.length > max) { out.length = max; out[max - 1] = shCut(c, out[max - 1] + '…', w); } return out; }
function shRR(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function shDate(iso) { const [y, m, d] = iso.split('-').map(Number); return `${d} de ${EV_MES[m - 1]} de ${y}`; }
function shStar(c, cx, cy, R, r0) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? r0 : R; c.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } c.closePath(); }
function shStreakTxt() { const sk = evStreak(); return sk.cur > 0 ? `${sk.cur} semana${sk.cur > 1 ? 's' : ''} seguida${sk.cur > 1 ? 's' : ''} na meta` : `Meta da semana: ${sk.now}/${sk.goal} treinos`; }
function shBest(s) { // melhor série: maior carga (desempate por reps); sem carga, mais reps
  return s.reduce((b, p) => (p[0] > b[0] || (p[0] === b[0] && p[1] > b[1])) ? p : b, s[0]);
}
function shSpecLog(l) {
  const ex = l.ex || [], rc = l.rc || [], rn = new Set(rc.map(r => r.n));
  let lines = ex.map(e => { const b = shBest(e.s), n = exName(e.x); return { n, t: lgSet(b[0], b[1]), pr: rn.has(n) }; });
  if (lines.length > 6) { const keep = lines.map((x, i) => [x, i]).sort((a, b) => (b[0].pr - a[0].pr) || (a[1] - b[1])).slice(0, 6).sort((a, b) => a[1] - b[1]); lines = keep.map(a => a[0]); }
  return { k: 't', name: l.name, d: l.d, dur: l.dur || 0, sets: l.sets || 0, vol: lgVol(ex), nex: ex.length, lines, prs: l.prs || 0, streak: shStreakTxt() };
}
async function shDraw(sp) {
  await shReady();
  const cv = document.createElement('canvas'); cv.width = SH_W; cv.height = SH_H; const c = cv.getContext('2d');
  const css = getComputedStyle(document.documentElement), V = (k, d) => css.getPropertyValue(k).trim() || d;
  const A = V('--accent', '#1E8BFF'), A2 = V('--accent-2', '#22B8FF'), BG = V('--bg', '#050B12'), SF = V('--surface-2', '#0F1D2C'), LN = V('--line', '#16304A'), FG = V('--fg', '#F2F6FA'), MU = V('--muted', '#9AA8B8'), GOLD = V('--warn', '#F0A04B');
  const [logo, photo] = await Promise.all([shImg('icons/brand-lockup.png'), P && P.photo ? shImg(P.photo) : null]);
  const F = (w, s) => `${w} ${s}px ${SH_FONT}`, X = 90, W = SH_W - 2 * X;
  c.fillStyle = BG; c.fillRect(0, 0, SH_W, SH_H);
  let g = c.createRadialGradient(SH_W, 0, 0, SH_W, 0, 1250); g.addColorStop(0, A + '66'); g.addColorStop(1, A + '00'); c.fillStyle = g; c.fillRect(0, 0, SH_W, SH_H);
  g = c.createRadialGradient(0, SH_H, 0, 0, SH_H, 900); g.addColorStop(0, A2 + '33'); g.addColorStop(1, A2 + '00'); c.fillStyle = g; c.fillRect(0, 0, SH_W, SH_H);
  c.textBaseline = 'alphabetic'; c.textAlign = 'left';
  if (logo) c.drawImage(logo, X, 132, 440, 440 * logo.height / logo.width); else { c.fillStyle = FG; c.font = F(800, 52); c.fillText('FIT BUILDING', X, 180); }
  // perfil (avatar redondo + nome), à direita do logo
  const nm = P ? P.name : '', ar = 38, ay = 168;
  if (P) {
    c.font = F(600, 34); const nw = Math.min(250, c.measureText(nm).width), ax = SH_W - X - ar;
    c.save(); c.beginPath(); c.arc(ax, ay, ar, 0, 7); c.closePath(); c.clip();
    if (photo) { const s = Math.max(2 * ar / photo.width, 2 * ar / photo.height); c.drawImage(photo, ax - photo.width * s / 2, ay - photo.height * s / 2, photo.width * s, photo.height * s); }
    else { c.fillStyle = A; c.fillRect(ax - ar, ay - ar, 2 * ar, 2 * ar); c.fillStyle = V('--accent-ink', '#fff'); c.font = F(800, 40); c.textAlign = 'center'; c.fillText((nm.trim()[0] || '?').toUpperCase(), ax, ay + 14); }
    c.restore(); c.textAlign = 'right'; c.fillStyle = FG; c.font = F(600, 34); c.fillText(shCut(c, nm, nw), ax - ar - 16, ay + 12); c.textAlign = 'left';
  }
  if (sp.k === 'a') return shDrawAch(c, cv, sp, { A, A2, FG, MU, GOLD, LN, SF, F, X, W });
  // título
  let y = 330; c.fillStyle = A2; c.font = F(700, 34); c.fillText('TREINO CONCLUÍDO', X, y);
  y += 100; c.fillStyle = FG; let fs = 82; c.font = F(800, fs); while (fs > 56 && c.measureText(sp.name).width > W) c.font = F(800, fs -= 4); c.fillText(shCut(c, sp.name, W), X, y);
  y += 60; c.fillStyle = MU; c.font = F(500, 38); c.fillText(shDate(sp.d), X, y);
  if (sp.prs > 0) { const t = `★ ${sp.prs} recorde${sp.prs > 1 ? 's' : ''} batido${sp.prs > 1 ? 's' : ''}`; c.font = F(700, 34); const tw = c.measureText(t).width + 56; shRR(c, X, y + 40, tw, 66, 33); c.fillStyle = GOLD + '2E'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 2; c.stroke(); c.fillStyle = GOLD; c.fillText(t, X + 28, y + 85); y += 106; }
  // números (2×2)
  const st = [['Duração', sp.dur ? sp.dur : '–', sp.dur ? 'min' : ''], ['Séries', sp.sets, ''], ['Volume total', sp.vol > 0 ? lgFmt(sp.vol, 0) : '–', sp.vol > 0 ? 'kg' : ''], ['Exercícios', sp.nex || '–', '']];
  const big = !sp.lines.length, cw = (W - 24) / 2, ch = big ? 480 : 168; y += 50; if (big) for (let i = st.length - 1; i >= 0; i--) if (st[i][1] === '–' && st.length > 2) st.splice(i, 1);
  st.forEach((s, i) => { const x = X + (i % 2) * (cw + 24), yy = y + Math.floor(i / 2) * (ch + 24); shRR(c, x, yy, cw, ch, 28); c.fillStyle = SF; c.fill(); c.strokeStyle = LN; c.lineWidth = 2; c.stroke();
    const fz = big ? 150 : 66, by = yy + (big ? 330 : 126); c.fillStyle = MU; c.font = F(600, big ? 34 : 28); c.fillText(s[0].toUpperCase(), x + 32, yy + (big ? 100 : 52)); c.fillStyle = FG; c.font = F(800, fz); c.fillText(String(s[1]), x + 32, by);
    if (s[2]) { const vw = c.measureText(String(s[1])).width; c.fillStyle = A2; c.font = F(700, 34); c.fillText(s[2], x + 32 + vw + 12, by); } });
  y += Math.ceil(st.length / 2) * (ch + 24) + 46;
  // exercícios
  if (sp.lines.length) {
    c.fillStyle = MU; c.font = F(700, 30); c.fillText('MELHORES SÉRIES', X, y); y += 22;
    const rh = Math.min(124, Math.floor((1660 - y) / sp.lines.length));
    sp.lines.forEach((l, i) => { const yy = y + i * rh; c.fillStyle = LN; c.fillRect(X, yy, W, 2); const by = yy + rh / 2 + 13;
      if (l.pr) { shRR(c, X - 16, yy + 6, W + 32, rh - 12, 20); c.fillStyle = GOLD + '1F'; c.fill(); }
      c.textAlign = 'right'; c.font = F(800, 42); c.fillStyle = l.pr ? GOLD : FG; const tw = c.measureText(l.t).width; c.fillText(l.t, X + W, by);
      c.textAlign = 'left'; c.font = F(600, 40); c.fillStyle = FG; let nx = X; if (l.pr) { c.fillStyle = GOLD; c.font = F(800, 40); c.fillText('★', X, by); nx += 54; c.fillStyle = FG; c.font = F(600, 40); }
      c.fillText(shCut(c, l.n, W - (nx - X) - tw - 30), nx, by); });
    y += sp.lines.length * rh;
  }
  // sequência
  const sy = Math.max(y + 50, 1700); shRR(c, X, sy, W, 100, 50); const gg = c.createLinearGradient(X, 0, X + W, 0); gg.addColorStop(0, A); gg.addColorStop(1, A2); c.fillStyle = gg; c.fill();
  c.fillStyle = V('--accent-ink', '#fff'); c.font = F(800, 38); c.textAlign = 'center'; c.fillText(shCut(c, sp.streak, W - 80), SH_W / 2, sy + 65);
  return cv;
}
function shDrawAch(c, cv, sp, o) {
  const { A, A2, FG, MU, GOLD, F, X, W } = o, cx = SH_W / 2;
  c.textAlign = 'center'; c.fillStyle = A2; c.font = F(700, 40); c.fillText('CONQUISTA DESBLOQUEADA', cx, 560);
  const cy = 900, R = 250; let g = c.createRadialGradient(cx, cy, 20, cx, cy, 480); g.addColorStop(0, GOLD + '66'); g.addColorStop(1, GOLD + '00'); c.fillStyle = g; c.fillRect(0, 380, SH_W, 1040);
  c.beginPath(); c.arc(cx, cy, R, 0, 7); g = c.createLinearGradient(cx, cy - R, cx, cy + R); g.addColorStop(0, A2); g.addColorStop(1, A); c.fillStyle = g; c.fill(); c.lineWidth = 12; c.strokeStyle = GOLD; c.stroke();
  shStar(c, cx, cy - 6, 150, 62); c.fillStyle = GOLD; c.fill(); c.lineJoin = 'round'; c.lineWidth = 10; c.strokeStyle = GOLD; c.stroke();
  c.fillStyle = FG; c.font = F(800, 88); const ls = shWrap(c, sp.title, W, 3); ls.forEach((t, i) => c.fillText(t, cx, 1290 + i * 104));
  const y2 = 1290 + (ls.length - 1) * 104 + 90; c.fillStyle = MU; c.font = F(500, 40); c.fillText(shDate(sp.d), cx, y2);
  if (sp.who) { c.fillStyle = FG; c.font = F(700, 44); c.fillText(shCut(c, sp.who, W), cx, y2 + 100); }
  c.fillStyle = A2; c.font = F(700, 34); c.fillText(shCut(c, shStreakTxt(), W), cx, 1780);
  c.textAlign = 'left'; return cv;
}
function shSpecAch(a) { return { k: 'a', title: a.n, d: D.ach[a.id] || today(), who: P ? P.name : '' }; }
function shBlob(sp) { return shDraw(sp).then(cv => new Promise((ok, no) => cv.toBlob(b => b ? ok(b) : no(new Error('toBlob')), 'image/png'))); }
function shPrep(sp) { shPre = { sp, p: shBlob(sp) }; shPre.p.catch(() => { }); return shPre.p; } // pré-renderiza (ao abrir a folha) para o toque ainda estar no gesto do usuário
function shFallback(blob, sp) {
  shRevoke(); shUrl = URL.createObjectURL(blob); const fn = sp.k === 'a' ? 'fit-building-conquista.png' : 'fit-building-treino.png';
  $('shIn').innerHTML = `<div class="sh-h"><div class="grow"><span class="eyebrow">Compartilhar</span><h3>${sp.k === 'a' ? 'Card da conquista' : 'Card do treino'}</h3></div><button type="button" class="icon-btn" data-close aria-label="Fechar">${I.close}</button></div>
  <div class="sh-prev"><img id="shPrev" src="${shUrl}" alt="Prévia do card para compartilhar" width="270" height="480"></div>
  <p class="tiny" style="text-align:center">Segure a imagem para salvar (iPhone) ou baixe o arquivo.</p>
  <div class="stack" style="margin-top:12px"><a class="btn pri block" id="shDl" href="${shUrl}" download="${fn}">Baixar imagem</a><button type="button" class="btn ghost" data-close>Fechar</button></div>`;
  showSheet();
}
async function shGo(sp, b) {
  if (shBusy) return; shBusy = true; if (b) b.disabled = true;
  try {
    const blob = await ((shPre && shPre.sp === sp) ? shPre.p : shBlob(sp)), file = new File([blob], sp.k === 'a' ? 'fit-building-conquista.png' : 'fit-building-treino.png', { type: 'image/png' });
    const title = sp.k === 'a' ? `Conquista: ${sp.title}` : `${sp.name} · Fit Building`, text = sp.k === 'a' ? `Desbloqueei "${sp.title}" no Fit Building!` : `${sp.name} concluído no Fit Building`;
    if (navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
      try { await navigator.share({ files: [file], title, text }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
    }
    shFallback(blob, sp);
  } catch (e) { toast('Não foi possível criar a imagem.'); } finally { shBusy = false; if (b && b.isConnected) b.disabled = false; }
}

/* ---------- Evolução: sequência semanal, calendário, gráficos e conquistas ---------- */
/* D.meas = [{ id, d, kg?, cint?, braco?, peito?, abd?, quadril?, coxa? }] (números; cópia das medidas do Shape para entrar no backup)
   D.ach = { id: 'YYYY-MM-DD' } conquistas; D.log[].prs = recordes batidos no treino */
const EV_M = [['cint', 'Cintura'], ['braco', 'Braço'], ['peito', 'Peito'], ['abd', 'Abdômen'], ['quadril', 'Quadril'], ['coxa', 'Coxa']];
const EV_MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const evMonday = d => addDays(d, -((new Date(d + 'T12:00').getDay() + 6) % 7));
function evStreak() { // semanas (segunda a domingo) com dias de treino distintos >= P.days; a semana atual nunca quebra a sequência
  const goal = P.days || 3, m0 = evMonday(today()), cnt = {}, seen = new Set();
  D.log.forEach(l => { if (seen.has(l.d)) return; seen.add(l.d); const w = evMonday(l.d); cnt[w] = (cnt[w] || 0) + 1; });
  const ks = Object.keys(cnt).sort(); let run = 0, best = 0;
  if (ks.length) for (let w = ks[0]; w < m0; w = addDays(w, 7)) { if ((cnt[w] || 0) >= goal) { run++; best = Math.max(best, run); } else run = 0; }
  const now = cnt[m0] || 0; let cur = run;
  if (now >= goal) { cur = run + 1; best = Math.max(best, cur); }
  return { cur, best, now, goal, cnt };
}
const evMeasOf = r => { const o = { id: r.id, d: r.date || r.d }; ['kg', ...EV_M.map(m => m[0])].forEach(k => { const v = pnum(r[k]); if (v > 0) o[k] = v; }); return o; };
const evSort = () => D.meas.sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : a.id - b.id);
function evMeasPut(rec) { D.meas = D.meas.filter(m => m.id !== rec.id); D.meas.push(evMeasOf(rec)); evSort(); saveD(); }
async function evSyncShape() { // traz para D as medidas dos registros do Shape (que ficam no IndexedDB)
  const pid = P && P.id; let list; try { list = await shapeList(); } catch (e) { return; }
  if (!P || P.id !== pid || !D) return; let ch = false;
  list.forEach(r => { if (!D.meas.some(m => m.id === r.id)) { D.meas.push(evMeasOf(r)); ch = true; } });
  if (ch) { evSort(); saveD(); }
  if (D.achMig < 2) { evCheck(true); D.achMig = 2; saveD(); }
  if (ch && st.view === 'evolucao') render();
}
function evWeights() { const m = new Map(); D.meas.forEach(x => { if (x.kg > 0) m.set(x.d, x.kg); }); nd().peso.forEach(p => { if (p.kg > 0) m.set(p.d, p.kg); }); return [...m].map(([d, v]) => ({ d, v })).sort((a, b) => a.d < b.d ? -1 : 1); }
const EV_ACH = [['t1', 'Primeiro treino', 'tr', 1], ['t10', '10 treinos', 'tr', 10], ['t25', '25 treinos', 'tr', 25], ['t50', '50 treinos', 'tr', 50], ['t100', '100 treinos', 'tr', 100],
  ['s4', '4 semanas seguidas na meta', 'st', 4], ['s8', '8 semanas seguidas na meta', 'st', 8], ['s12', '12 semanas seguidas na meta', 'st', 12],
  ['r1', 'Primeiro recorde', 'pr', 1], ['r10', '10 recordes', 'pr', 10], ['c10', '10 cardios', 'cd', 10],
  ['p2', 'Perdeu 2 kg', 'kg', 2], ['p5', 'Perdeu 5 kg', 'kg', 5], ['p10', 'Perdeu 10 kg', 'kg', 10]].map(([id, n, k, g]) => ({ id, n, k, g }));
function evProg() {
  const w = evWeights(); let loss = 0; if (w.length > 1) loss = Math.max(0, w[0].v - Math.min(...w.slice(1).map(p => p.v)));
  return { tr: D.log.length, st: evStreak().best, pr: D.log.reduce((a, l) => a + (l.prs || 0), 0), cd: D.cardio.length, kg: Math.round(loss * 10) / 10 };
}
function evWhen(a) { if (a.k === 'tr' && D.log[a.g - 1]) return D.log[a.g - 1].d; if (a.k === 'cd' && D.cardio[a.g - 1]) return D.cardio[a.g - 1].d; return today(); }
function evCheck(silent) { // desbloqueia o que foi alcançado; devolve as novas
  if (!D || !P) return []; const pg = evProg(), nw = [];
  EV_ACH.forEach(a => { if (!D.ach[a.id] && pg[a.k] >= a.g) { D.ach[a.id] = evWhen(a); nw.push(a); } });
  if (nw.length) saveD(); return nw;
}
const evAchTxt = l => l.length ? ' · Conquista: ' + l.map(a => a.n).join(', ') : '';
function evBars(vals, goal, unit) { // vals: [{ wk, v }]
  const W = 320, H = 150, L = 34, R = 8, T = 14, B = 24, n = vals.length, hi = Math.max(goal || 0, ...vals.map(v => v.v), 1) * 1.1, bw = (W - L - R) / n, Y = v => T + (1 - v / hi) * (H - T - B);
  const tk = [0, hi / 1.1], f = v => unit === 't' ? lgFmt(v / 1000, 1) + ' t' : lgFmt(v, 0);
  return `<svg class="lgch" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(vals.map(v => fmtDate(v.wk) + ': ' + f(v.v)).join('; '))}">`
    + tk.map(t => `<line x1="${L}" x2="${W - R}" y1="${Y(t).toFixed(1)}" y2="${Y(t).toFixed(1)}" style="stroke:var(--line)"/><text x="${L - 5}" y="${(Y(t) + 4).toFixed(1)}" text-anchor="end" style="fill:var(--muted)" font-size="10.5">${f(t)}</text>`).join('')
    + vals.map((v, i) => `<rect x="${(L + i * bw + bw * .18).toFixed(1)}" y="${Y(v.v).toFixed(1)}" width="${(bw * .64).toFixed(1)}" height="${Math.max(0, H - B - Y(v.v)).toFixed(1)}" rx="3" style="fill:${goal && v.v >= goal ? 'var(--ok)' : 'var(--accent)'}"/>`).join('')
    + (goal ? `<line x1="${L}" x2="${W - R}" y1="${Y(goal).toFixed(1)}" y2="${Y(goal).toFixed(1)}" stroke-dasharray="4 3" style="stroke:var(--warn)" stroke-width="1.5"/><text x="${W - R}" y="${(Y(goal) - 4).toFixed(1)}" text-anchor="end" style="fill:var(--warn)" font-size="10.5">meta ${goal}</text>` : '')
    + vals.map((v, i) => i % 3 === 0 || i === n - 1 && n % 3 !== 2 ? `<text x="${(L + i * bw + bw / 2).toFixed(1)}" y="${H - 7}" text-anchor="middle" style="fill:var(--muted)" font-size="10.5">${fmtDate(v.wk)}</text>` : '').join('') + '</svg>';
}
function evCal() {
  const ym = st.evM || today().slice(0, 7), [y, mo] = ym.split('-').map(Number), dim = new Date(y, mo, 0).getDate(), lead = (new Date(y, mo - 1, 1).getDay() + 6) % 7;
  const tr = new Set(D.log.map(l => l.d)), cd = new Set(D.cardio.map(c => c.d)), nn = nd().days, t0 = today();
  let cells = ''; for (let i = 0; i < lead; i++) cells += '<div></div>';
  for (let d = 1; d <= dim; d++) { const iso = `${ym}-${String(d).padStart(2, '0')}`, dn = nn[iso] && nn[iso].it && nn[iso].it.length;
    cells += `<div class="cal-d${iso === t0 ? ' today' : ''}${tr.has(iso) ? ' tr' : ''}"><b>${d}</b><span class="dots">${tr.has(iso) ? '<i class="t"></i>' : ''}${cd.has(iso) ? '<i class="c"></i>' : ''}${dn ? '<i class="n"></i>' : ''}</span></div>`; }
  const nx = ym >= t0.slice(0, 7);
  return `<div class="card"><div class="row cal-h"><button type="button" class="icon-btn" data-act="ev-m" data-v="-1" aria-label="Mês anterior">${I.back}</button><b class="grow">${EV_MES[mo - 1][0].toUpperCase() + EV_MES[mo - 1].slice(1)} de ${y}</b><button type="button" class="icon-btn" data-act="ev-m" data-v="1" aria-label="Próximo mês" ${nx ? 'disabled' : ''}>${I.back.replace('<svg', '<svg style="transform:scaleX(-1)"')}</button></div>
  <div class="cal">${['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map(x => `<span class="cal-w">${x}</span>`).join('')}${cells}</div>
  <p class="legend"><span><i></i>Treino</span><span><i class="g"></i>Cardio</span><span><i class="o"></i>Dieta</span></p></div>`;
}
function evMeasSec() {
  const k = st.evK || 'cint', mp = D.meas.filter(m => m[k] > 0).map(m => ({ d: m.d, v: m[k] })), nm = (EV_M.find(m => m[0] === k) || [])[1];
  return `<div class="chips evchips" role="group" aria-label="Medida">${EV_M.map(([c, l]) => `<button type="button" class="chip" data-act="ev-k" data-v="${c}" aria-pressed="${c === k}">${l}</button>`).join('')}</div>
  <div class="card" style="margin-top:10px">${mp.length > 1 ? `<div class="row" style="margin-bottom:4px"><b class="grow">${nm}</b><span class="sub">${lgFmt(mp[0].v, 1)} → ${lgFmt(mp[mp.length - 1].v, 1)} cm (${mp[mp.length - 1].v - mp[0].v > 0 ? '+' : ''}${lgFmt(mp[mp.length - 1].v - mp[0].v, 1)})</span></div>${lgChart(mp.slice(-30), { dec: 1, what: 'registros' })}` : `<p class="sub" style="margin:0">${mp.length ? 'Só um registro de ' + nm.toLowerCase() + '. Registre de novo para ver o gráfico.' : 'Sem medidas de ' + nm.toLowerCase() + ' ainda.'} <button type="button" class="linkb" data-go="shape" style="padding:0">Abrir Shape</button></p>`}</div>`;
}
function renderEvolucao() {
  const sk = evStreak(), m0 = evMonday(today()), wks = [...Array(12)].map((_, i) => addDays(m0, -7 * (11 - i)));
  const vol = {}; D.log.forEach(l => { const w = evMonday(l.d); vol[w] = (vol[w] || 0) + lgVol(l.ex); });
  const wt = evWeights(), pg = evProg(), done = EV_ACH.filter(a => D.ach[a.id]).length;
  let h = topbar('perfil') + '<main class="wrap view">' + pageHead('Evolução', { eyebrow: 'Acompanhamento' });
  h += `<div class="trio lgst"><div class="stat"><small>Sequência</small><b class="num">${sk.cur}<span> sem.</span></b></div><div class="stat"><small>Melhor</small><b class="num">${sk.best}<span> sem.</span></b></div><div class="stat"><small>Esta semana</small><b class="num">${sk.now}<span>/${sk.goal}</span></b></div></div>
  <p class="tiny" style="margin-top:8px">Sequência: semanas seguidas (de segunda a domingo) com pelo menos ${sk.goal} dias de treino. A semana atual não quebra a sequência.</p>`;
  h += `<h3>Calendário</h3>${evCal()}`;
  h += `<h3>Peso</h3><div class="card">${wt.length > 1 ? `<div class="trio lgst" style="margin:0 0 8px"><div class="stat"><small>Início</small><b class="num">${lgFmt(wt[0].v, 1)}<span> kg</span></b></div><div class="stat"><small>Atual</small><b class="num">${lgFmt(wt[wt.length - 1].v, 1)}<span> kg</span></b></div><div class="stat"><small>Variação</small><b class="num">${wt[wt.length - 1].v - wt[0].v > 0 ? '+' : ''}${lgFmt(wt[wt.length - 1].v - wt[0].v, 1)}<span> kg</span></b></div></div>${lgChart(wt.slice(-60), { dec: 1, what: 'registros' })}<p class="tiny" style="margin:0">Pesos da Dieta e do Shape juntos.</p>` : `<p class="sub" style="margin:0">Registre o peso em dias diferentes (na Dieta ou no Shape) para ver o gráfico.</p>`}</div>`;
  h += `<h3>Medidas</h3>${evMeasSec()}`;
  h += `<h3>Treinos por semana</h3><div class="card">${evBars(wks.map(wk => ({ wk, v: sk.cnt[wk] || 0 })), sk.goal)}<p class="tiny" style="margin:0">Últimas 12 semanas. Verde: semana na meta de ${sk.goal} dias.</p></div>`;
  h += `<h3>Volume semanal</h3><div class="card">${evBars(wks.map(wk => ({ wk, v: vol[wk] || 0 })), 0, 't')}<p class="tiny" style="margin:0">Soma de carga × repetições dos treinos de cada semana (só treinos com cargas registradas).</p></div>`;
  h += `<h3>Conquistas <span class="sub" style="font:500 14px var(--body);text-transform:none">${done} de ${EV_ACH.length}</span></h3><div class="achs">${EV_ACH.map(a => { const on = D.ach[a.id], p = Math.min(a.g, pg[a.k]), fm = x => a.k === 'kg' ? lgFmt(x, 1) : x;
    return `<div class="ach${on ? ' on' : ''}"><span class="ach-ic" aria-hidden="true">${on ? '★' : I.lock}</span><div class="grow"><b>${esc(a.n)}</b><small>${on ? 'Desbloqueada em ' + fmtDate(D.ach[a.id]) + '/' + D.ach[a.id].slice(2, 4) : `${fm(p)}/${a.g}${a.k === 'kg' ? ' kg' : ''}`}</small>${on ? '' : `<div class="bar"><span style="transform:scaleX(${a.g ? p / a.g : 0})"></span></div>`}</div>${on ? `<button type="button" class="icon-btn" data-act="sh-ach" data-id="${a.id}" aria-label="Compartilhar conquista ${esc(a.n)}">${shIc}</button>` : ''}</div>`; }).join('')}</div></main>`;
  return h;
}

/* ---------- Guia: proteína ---------- */
function renderGuia() {
  const kg = P.peso || '';
  return topbar('perfil') + '<main class="wrap view">' + pageHead('Proteína e recuperação', { eyebrow: 'Proteger o músculo' }) + `<section class="sec" style="padding-top:6px"><h2>Proteína</h2><p>Treino faz o estímulo, mas quem constrói o músculo é a alimentação, o sono e o descanso.</p>
  <div class="card"><div class="row"><label for="peso" style="font-weight:600">Seu peso</label><input class="inp" id="peso" type="number" inputmode="decimal" min="30" max="250" step="0.5" placeholder="80" value="${esc(kg)}" style="width:110px"><span class="sub">kg</span></div><div class="calc" id="calc"></div><p class="tiny" style="margin:8px 0 0">Com bastante gordura para perder? Use o peso-alvo na conta.</p></div>
  <h3>Na prática</h3><ul class="plain"><li>Divida em <b>3 a 4 refeições de 30 a 45 g</b> de proteína.</li><li>Fontes fáceis: ovos, frango, carne, peixe, iogurte, queijo cottage, whey.</li><li>Durma de 7 a 9 horas. É quando o corpo se recupera.</li><li>Beba água ao longo do dia e mais nos dias de treino.</li><li>Creatina monohidratada (3 a 5 g/dia) ajuda força e desempenho. Confirme com seu médico ou nutricionista.</li></ul></section>
  <section class="sec"><span class="eyebrow">Com acompanhamento</span><h2>Usa tirzepatida ou outro GLP-1?</h2><ul class="plain"><li>Com a fome menor, o maior risco é comer pouca proteína e perder músculo junto com a gordura. Coma a proteína primeiro.</li><li><b>Dose e ajustes são do seu médico.</b> Este app não substitui esse acompanhamento.</li><li>Perda alvo de 0,5 a 1% do peso por semana. Mais rápido que isso costuma levar músculo.</li><li>Coma algo com proteína e carboidrato 1 a 2 h antes do treino.</li></ul>
  <div class="alert" style="margin-top:12px"><b>Procure o médico</b> se tiver náusea forte, vômitos, tontura no treino, dor abdominal intensa ou força caindo rápido.</div></section></main>`;
}
function calcProt() { const el = $('peso'); if (!el) return; const v = parseFloat(el.value); const ok = v >= 30 && v <= 250; $('calc').innerHTML = `<div class="stat"><small>Proteína/dia</small><b class="num">${ok ? Math.round(v * 1.6) + '–' + Math.round(v * 2.2) : '–'}</b><span>gramas</span></div><div class="stat"><small>Por refeição</small><b class="num">${ok ? Math.round(v * 1.9 / 4) : '–'}</b><span>g, em 4 refeições</span></div><div class="stat"><small>Água/dia</small><b class="num">${ok ? (v * 0.035).toFixed(1).replace('.', ',') : '–'}</b><span>litros</span></div>`; }

/* ---------- Shape: fotos no aparelho ---------- */
const IDB = {
  db: null,
  open() { return this.db ? Promise.resolve(this.db) : new Promise((ok, no) => { let r; try { r = indexedDB.open('trinca-shape', 1); } catch (e) { return no(e); } r.onupgradeneeded = () => r.result.createObjectStore('checkins', { keyPath: 'id' }); r.onsuccess = () => { this.db = r.result; ok(this.db); }; r.onerror = () => no(r.error); }); },
  async all() { const d = await this.open(); return new Promise((ok, no) => { const q = d.transaction('checkins').objectStore('checkins').getAll(); q.onsuccess = () => ok(q.result.sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : a.id - b.id)); q.onerror = () => no(q.error); }); },
  async put(v) { const d = await this.open(); return new Promise((ok, no) => { const t = d.transaction('checkins', 'readwrite'); t.objectStore('checkins').put(v); t.oncomplete = () => ok(); t.onerror = () => no(t.error); }); },
  async del(id) { const d = await this.open(); return new Promise((ok, no) => { const t = d.transaction('checkins', 'readwrite'); t.objectStore('checkins').delete(id); t.oncomplete = () => ok(); t.onerror = () => no(t.error); }); }
};
const POSES = [['frente', 'Frente'], ['lado', 'Lado'], ['costas', 'Costas']];
let shp = { draft: {}, a: null, b: null }, urls = [];
const blobUrl = b => { const u = URL.createObjectURL(b); urls.push(u); return u; };
function renderShape() { return topbar('perfil') + '<main class="wrap view">' + pageHead('Shape', { sub: 'Fotos de evolução' }) + '<div id="shapeMain"><p class="sub" style="margin-top:14px">Carregando…</p></div></main>'; }
async function shapeList() { let list = await IDB.all(); const mine = []; for (const x of list) { if (!x.pid && root.legacy) { x.pid = root.legacy; await IDB.put(x); } if (x.pid === P.id) mine.push(x); } return mine; }
async function fillShape() {
  urls.forEach(u => URL.revokeObjectURL(u)); urls = [];
  let list = [], ok = true; try { list = await shapeList(); } catch (e) { ok = false; }
  const el = $('shapeMain'); if (!el || st.view !== 'shape') return;
  const dr = shp.draft; const A = list.find(x => x.id === shp.a) || list[0], B = list.find(x => x.id === shp.b) || list[list.length - 1];
  let h = `<section class="sec"><p>Tire as fotos sempre com a mesma luz, distância e pose, de manhã. As fotos ficam só neste aparelho e só aparecem no seu perfil.</p>${ok ? '' : '<div class="alert">Este navegador não deixou guardar fotos (pode ser uma janela anônima).</div>'}
  <div class="card stack"><h4 style="margin:0">Novo registro</h4><div class="poses">${POSES.map(([k, l]) => `<label class="slot" for="ph-${k}">${dr[k] ? `<img src="${blobUrl(dr[k])}" alt="${l}">` : '<span class="plus">+</span>'}<span class="cap">${l}</span><input id="ph-${k}" type="file" accept="image/*" data-pose="${k}" hidden></label>`).join('')}</div>
  <div class="row wrapr"><input class="inp" id="shp-date" type="date" value="${dr.date || today()}" style="width:auto;flex:1" aria-label="Data"><input class="inp" id="shp-kg" type="text" inputmode="decimal" autocomplete="off" placeholder="Peso kg" value="${esc(dr.kg || '')}" style="width:110px" aria-label="Peso em kg"></div>
  <span class="lbl-s">Medidas em cm (opcional)</span><div class="mgrid">${EV_M.map(([k, l]) => `<div class="field"><label for="shp-m-${k}">${l}</label><input class="inp" id="shp-m-${k}" type="text" inputmode="decimal" autocomplete="off" data-shpm="${k}" placeholder="cm" value="${esc(dr[k] || '')}"></div>`).join('')}</div>
  <button type="button" class="btn pri" data-act="shp-save">Salvar registro</button><p class="tiny" style="margin:0">Dá para salvar só com as medidas ou só o peso, sem fotos.</p></div></section>`;
  if (list.length) {
    const opt = s => list.map(x => `<option value="${x.id}" ${x.id === s.id ? 'selected' : ''}>${fmtDate(x.date)}/${x.date.slice(2, 4)}${x.kg ? ` · ${esc(x.kg)} kg` : ''}</option>`).join('');
    h += `<h3>Comparar</h3><div class="row"><select class="inp" id="cmpA" aria-label="Antes">${opt(A)}</select><span class="sub">vs</span><select class="inp" id="cmpB" aria-label="Depois">${opt(B)}</select></div>
    <div class="stack" style="margin-top:10px">${POSES.filter(([k]) => A.photos[k] || B.photos[k]).map(([k, l]) => `<div><div class="lbl-s" style="margin-bottom:6px">${l}</div><div class="pair">${[A, B].map(x => x.photos[k] ? `<figure><img src="${blobUrl(x.photos[k])}" alt="${l}, ${fmtDate(x.date)}"><figcaption>${fmtDate(x.date)}</figcaption></figure>` : '<figure><div class="slot"><span class="plus">–</span></div></figure>').join('')}</div></div>`).join('')}</div>
    ${A.id !== B.id ? shpCmp(A, B) : ''}
    <h3>Histórico</h3><div class="card" style="padding:4px 16px">${list.slice().reverse().map(x => `<div class="row" style="padding:10px 0;border-bottom:1px solid var(--line)"><span class="grow"><b>${fmtDate(x.date)}/${x.date.slice(2, 4)}</b> <span class="sub">${shpTxt(x)}</span></span><button type="button" class="icon-btn" data-act="shp-del" data-id="${x.id}" aria-label="Apagar registro">${I.trash}</button></div>`).join('')}</div>`;
  }
  el.innerHTML = h;
}
const shpTxt = x => [pnum(x.kg) > 0 ? esc(x.kg) + ' kg' : '', ...EV_M.filter(([k]) => pnum(x[k]) > 0).map(([k, l]) => `${l} ${esc(x[k])}`)].filter(Boolean).join(' · ') + (Object.keys(x.photos || {}).length ? '' : ' · sem fotos');
function shpCmp(A, B) { // medidas de A para B
  const rows = [['kg', 'Peso', 'kg'], ...EV_M.map(([k, l]) => [k, l, 'cm'])].filter(([k]) => pnum(A[k]) > 0 && pnum(B[k]) > 0);
  if (!rows.length) return '';
  return `<div class="card lgh" style="margin-top:10px">${rows.map(([k, l, u]) => { const a = pnum(A[k]), b = pnum(B[k]), dl = Math.round((b - a) * 10) / 10; return `<div class="row"><span class="grow">${l}</span><b class="num" style="color:var(--fg)">${lgFmt(a, 1)} → ${lgFmt(b, 1)} ${u}</b><span class="num" style="color:var(--muted);min-width:52px;text-align:right">${dl > 0 ? '+' : ''}${lgFmt(dl, 1)}</span></div>`; }).join('')}</div>`;
}
async function shrink(file) {
  let bmp; try { bmp = await createImageBitmap(file, { imageOrientation: 'from-image' }); } catch (e) { bmp = await createImageBitmap(file); }
  const k = Math.min(1, 1280 / Math.max(bmp.width, bmp.height)); const c = document.createElement('canvas'); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height); return await new Promise(r => c.toBlob(r, 'image/jpeg', 0.82));
}

/* ---------- Timer de descanso ---------- */
let tEnd = 0, tDur = 0, tInt = null, actx = null, wl = null, tLabel = '';
function beep() { if (!actx) return; const t0 = actx.currentTime; [0, .22, .44].forEach((o, i) => { const os = actx.createOscillator(), g = actx.createGain(); os.type = 'sine'; os.frequency.value = i === 2 ? 1320 : 880; g.gain.setValueAtTime(.0001, t0 + o); g.gain.exponentialRampToValueAtTime(.35, t0 + o + .02); g.gain.exponentialRampToValueAtTime(.0001, t0 + o + .18); os.connect(g).connect(actx.destination); os.start(t0 + o); os.stop(t0 + o + .2); }); }
/* Persistência: D.sess.rest = { end, dur, label } sobrevive a recarga/fechamento do app */
function restSave() { try { if (D && D.sess) { D.sess.rest = { end: tEnd, dur: tDur, label: tLabel }; saveD(); } } catch (e) { } }
function restDrop() { try { if (D && D.sess && D.sess.rest) { delete D.sess.rest; saveD(); } } catch (e) { } }
/* Notificações (precisam do service worker) */
function restNotifOn() { try { return 'Notification' in window && Notification.permission === 'granted' && localStorage.getItem('tt2:restnotif') !== '0'; } catch (e) { return false; } }
function restSW(fn) { try { if ('serviceWorker' in navigator) navigator.serviceWorker.ready.then(fn).catch(() => { }); } catch (e) { } }
const restClock = ms => { const d = new Date(ms), p = n => String(n).padStart(2, '0'); return p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds()); };
let rnLast = 0;
function restNotify(force) {
  try {
    if (!document.hidden || !tInt || !restNotifOn()) return;
    const now = Date.now(); if (!force && now - rnLast < 5000) return; rnLast = now;
    const left = Math.max(0, Math.ceil((tEnd - now) / 1000)), lb = tLabel;
    restSW(r => r.showNotification('Descanso · ' + fmtT(left), { tag: 'fb-rest', body: 'Termina às ' + restClock(tEnd) + ' · ' + lb, silent: true, renotify: false, icon: 'icons/icon-192-v2.png', badge: 'icons/favicon-32-v2.png', actions: [{ action: 'plus', title: '+15 s' }, { action: 'skip', title: 'Pular' }] }));
  } catch (e) { }
}
function restNotifyEnd() {
  try {
    if (!document.hidden || !restNotifOn()) return; const lb = tLabel;
    restSW(r => r.showNotification('Bora! Descanso acabou', { tag: 'fb-rest', body: lb, renotify: true, silent: false, vibrate: [300, 150, 300, 150, 300], requireInteraction: true, icon: 'icons/icon-192-v2.png', badge: 'icons/favicon-32-v2.png' }));
  } catch (e) { }
}
function restClearNotifs() { restSW(r => r.getNotifications({ tag: 'fb-rest' }).then(l => l.forEach(n => n.close())).catch(() => { })); }
/* Janela flutuante (Picture-in-Picture) */
const pipWk = () => { try { return typeof HTMLVideoElement.prototype.webkitSetPresentationMode === 'function' && !!HTMLVideoElement.prototype.hasOwnProperty('webkitSupportsPresentationMode'); } catch (e) { return false; } };
const pipOk = () => { try { return !!((document.pictureInPictureEnabled || pipWk()) && HTMLCanvasElement.prototype.captureStream); } catch (e) { return false; } };
const pipIsOpen = () => { try { return !!(document.pictureInPictureElement || (pipVid && pipVid.webkitPresentationMode === 'picture-in-picture')); } catch (e) { return false; } };
let pipCv = null, pipVid = null, pipInt = null;
function pipDraw() {
  const c = pipCv; if (!c) return; const g = c.getContext('2d'), W = 320, H = 180;
  const act = !$('timer').hidden && tEnd, left = act ? (tEnd - Date.now()) / 1000 : 0, end = act && left <= 0;
  g.clearRect(0, 0, W, H); g.fillStyle = end ? '#F58220' : '#050B12'; g.fillRect(0, 0, W, H);
  const fnt = 'Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  if (!end) { const gr = g.createRadialGradient(W, 0, 0, W, 0, 220); gr.addColorStop(0, '#0A2A4A'); gr.addColorStop(1, 'rgba(10,42,74,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
  g.fillStyle = end ? '#FFFFFF' : '#9AA8B8'; g.font = '600 13px ' + fnt; g.fillText(end ? 'DESCANSO ACABOU' : 'DESCANSO', W / 2, 22);
  if (end) { g.fillStyle = '#FFFFFF'; g.font = '800 76px ' + fnt; g.fillText('BORA', W / 2, 86); }
  else if (act) { g.fillStyle = '#F2F6FA'; g.font = '800 70px ' + fnt; g.fillText(fmtT(Math.ceil(left)), W / 2, 84); }
  else { g.fillStyle = '#22B8FF'; g.font = '800 54px ' + fnt; g.fillText('Pronto', W / 2, 78); }
  g.font = '500 15px ' + fnt; g.fillStyle = end ? '#FFFFFF' : '#9AA8B8';
  let tx = act ? tLabel : 'toque a série no app'; while (tx.length > 3 && g.measureText(tx).width > W - 28) tx = tx.slice(0, -2); if (act && tx !== tLabel) tx = tx.trim() + '…';
  g.fillText(tx, W / 2, 133);
  if (act) { const bw = W - 40; g.fillStyle = end ? 'rgba(255,255,255,.35)' : '#16304A'; g.fillRect(20, 156, bw, 8); const f = end ? 0 : Math.max(0, Math.min(1, left / tDur)); if (f > 0) { const lg = g.createLinearGradient(20, 0, 20 + bw, 0); lg.addColorStop(0, '#0A6CFF'); lg.addColorStop(1, '#22B8FF'); g.fillStyle = lg; g.fillRect(20, 156, bw * f, 8); } }
}
function pipPrep() {
  if (pipVid || !pipOk()) return;
  try {
    pipCv = document.createElement('canvas'); pipCv.width = 320; pipCv.height = 180; pipDraw();
    pipVid = document.createElement('video'); pipVid.muted = true; pipVid.defaultMuted = true; pipVid.playsInline = true; pipVid.setAttribute('playsinline', ''); pipVid.setAttribute('aria-hidden', 'true'); pipVid.tabIndex = -1;
    pipVid.style.cssText = 'position:fixed;left:0;bottom:0;width:2px;height:2px;opacity:.01;pointer-events:none;z-index:-1';
    pipVid.srcObject = pipCv.captureStream(4); document.body.appendChild(pipVid);
    const pipOn = () => { clearInterval(pipInt); pipInt = setInterval(pipDraw, 250); pipDraw(); pipMedia(true); $('tPip').setAttribute('aria-pressed', 'true'); };
    const pipOff = () => { clearInterval(pipInt); pipInt = null; pipMedia(false); const b = $('tPip'); if (b) b.setAttribute('aria-pressed', 'false'); };
    pipVid.addEventListener('enterpictureinpicture', pipOn); pipVid.addEventListener('leavepictureinpicture', pipOff);
    /* iPhone/iPad (Safari): API própria do WebKit */
    pipVid.addEventListener('webkitpresentationmodechanged', () => { pipVid.webkitPresentationMode === 'picture-in-picture' ? pipOn() : pipOff(); });
    pipVid.play().catch(() => { });
  } catch (e) { pipVid = null; }
}
function pipMedia(on) {
  try {
    if (!('mediaSession' in navigator)) return;
    const ms = navigator.mediaSession;
    if (on) { ms.metadata = new MediaMetadata({ title: 'Descanso', artist: 'Fit Building' }); ms.setActionHandler('nexttrack', () => restPlus()); ms.setActionHandler('previoustrack', () => restSkip()); }
    else { ms.metadata = null; ms.setActionHandler('nexttrack', null); ms.setActionHandler('previoustrack', null); }
  } catch (e) { }
}
function pipClose() { try { if (document.pictureInPictureElement) document.exitPictureInPicture().catch(() => { }); else if (pipVid && pipVid.webkitPresentationMode === 'picture-in-picture') pipVid.webkitSetPresentationMode('inline'); } catch (e) { } }
function pipToggle() {
  try {
    if (pipIsOpen()) { pipClose(); return; }
    pipPrep(); if (!pipVid) return; pipDraw();
    const fail = () => toast('Não foi possível abrir a janela flutuante.');
    const go = () => { try { pipVid.requestPictureInPicture().catch(fail); } catch (e) { fail(); } };
    const p = pipVid.play(); p && p.catch && p.catch(() => { });
    /* O iPhone exige a chamada dentro do toque: sem esperar metadados, usa a API do WebKit */
    if (document.pictureInPictureEnabled && pipVid.readyState >= 1) go();
    else if (pipWk()) { try { pipVid.webkitSetPresentationMode('picture-in-picture'); } catch (e) { fail(); } }
    else if (document.pictureInPictureEnabled) pipVid.addEventListener('loadedmetadata', go, { once: true });
  } catch (e) { }
}
function rstBar(left) { const p = $('rstp'); if (!p) return; if (left == null || !tInt) { p.hidden = true; return; } p.hidden = false; $('rstT').textContent = left > 0 ? fmtT(left) : 'Bora'; }
function tick() {
  const now = Date.now(), left = Math.ceil((tEnd - now) / 1000); $('tTime').textContent = fmtT(Math.max(0, left)); rstBar(left); $('tProg').style.transform = `scaleX(${Math.max(0, Math.min(1, left / tDur))})`;
  if (left <= 0) {
    if (now - tEnd > 30000) { stopTimer(); return; } // acabou há muito tempo enquanto estava fora: sem beep atrasado
    clearInterval(tInt); tInt = null; $('tTime').textContent = 'Bora'; $('timer').classList.add('end'); pipDraw(); beep(); try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch (e) { } restNotifyEnd(); setTimeout(() => stopTimer(true), 4000); return;
  }
  restNotify(false);
}
async function startTimer(sec, label) {
  try { if ('Notification' in window && Notification.permission === 'default' && !localStorage.getItem('tt2:restnotif-asked') && localStorage.getItem('tt2:restnotif') !== '0') { localStorage.setItem('tt2:restnotif-asked', '1'); Notification.requestPermission().catch(() => { }); } } catch (e) { }
  tDur = sec; tEnd = Date.now() + sec * 1000; tLabel = label; $('tWhat').textContent = label; const t = $('timer'); t.hidden = false; t.classList.remove('end'); clearInterval(tInt); tInt = setInterval(tick, 250); tick(); restSave(); pipPrep();
  try { if ('wakeLock' in navigator && !wl) { wl = await navigator.wakeLock.request('screen'); wl.addEventListener('release', () => { wl = null; }); } } catch (e) { }
}
function stopTimer(keepEnd) { clearInterval(tInt); tInt = null; rstBar(); $('timer').hidden = true; $('timer').classList.remove('end'); try { wl && wl.release(); } catch (e) { } wl = null; restDrop(); if (!(keepEnd === true && document.hidden)) restClearNotifs(); pipDraw(); }
function restPlus() { if (!tInt) return; tEnd += 15000; tDur += 15; restSave(); tick(); restNotify(true); }
function restSkip() { stopTimer(); }
/* Restaura o descanso depois de recarregar ou reabrir o app */
function restRestore() {
  try {
    if (!D || !D.sess || !D.sess.rest || !$('timer').hidden) return;
    const r = D.sess.rest, late = Date.now() - r.end;
    if (!(r.end > 0) || !(r.dur > 0) || late > 30000) { restDrop(); return; }
    tEnd = r.end; tDur = r.dur; tLabel = r.label || ''; $('tWhat').textContent = tLabel; const t = $('timer'); t.hidden = false; pipPrep();
    if (late >= 0) { $('tTime').textContent = 'Bora'; $('tProg').style.transform = 'scaleX(0)'; t.classList.add('end'); setTimeout(() => stopTimer(true), 4000); }
    else { t.classList.remove('end'); clearInterval(tInt); tInt = setInterval(tick, 250); tick(); try { if ('wakeLock' in navigator && !wl) navigator.wakeLock.request('screen').then(x => { wl = x; x.addEventListener('release', () => { wl = null; }); }).catch(() => { }); } catch (e) { } }
  } catch (e) { }
}
$('tPlus').onclick = restPlus;
$('tMinus').onclick = () => { tEnd = Math.max(Date.now() + 1000, tEnd - 15000); restSave(); tick(); };
$('tSkip').onclick = restSkip;
if (pipOk()) { $('tPip').hidden = false; $('tPip').onclick = pipToggle; }
document.addEventListener('visibilitychange', () => { if (document.hidden) restNotify(true); else { restClearNotifs(); if (tInt) tick(); } });
window.addEventListener('pageshow', () => { if (tInt) tick(); });
window.addEventListener('focus', () => { if (tInt) tick(); });
try { if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', e => { const d = e.data; if (d && d.type === 'rest') { if (d.op === 'plus') restPlus(); else if (d.op === 'skip') restSkip(); } }); } catch (e) { }
document.addEventListener('pointerdown', () => { if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { } } else if (actx.state === 'suspended') actx.resume(); }, { passive: true });

/* ---------- Eventos ---------- */
let armFinish = false;
document.addEventListener('click', async ev => {
  const g = ev.target.closest('[data-go]'); if (g) { if (st.pick && g.dataset.go !== 'biblioteca') st.pick = null; closeSheet(); go(g.dataset.go); return; }
  const b = ev.target.closest('[data-act]'); if (!b) return;
  const a = b.dataset.act, ds = b.dataset;
  if (b.matches('.xr') && ev.target.closest('button') && ev.target.closest('button') !== b) return; // botão dentro da linha
  switch (a) {
    case 'back': if (ds.to === 'pickdone') { const id = st.pick; st.pick = null; go('treino', id); } else go(ds.to); break;
    case 'who': { const p = root.profiles.find(x => x.id === ds.id); if (p.pin) { st.who = { mode: 'pin', id: p.id, pin: '' }; render(); } else { useProfile(p.id); st.who = null; go('hoje'); } break; }
    case 'who-new': st.who = { mode: 'new', color: COLORS[root.profiles.length % COLORS.length], days: 3, exp: 0, pin: '' }; render(); break;
    case 'who-back': st.who = null; render(); break;
    case 'np-color': case 'np-exp': case 'np-days': { const w = st.who; w.name = $('np-name').value; w.pin = $('np-pin').value; w.plan = $('np-plan').value; if (a === 'np-color') w.color = ds.c; if (a === 'np-exp') w.exp = +ds.v; if (a === 'np-days') w.days = +ds.v; render(); break; }
    case 'pin': { const w = st.who; if (ds.n === 'del') w.pin = w.pin.slice(0, -1); else if (w.pin.length < 4) w.pin += ds.n; render(); if (w.pin.length === 4) { const p = root.profiles.find(x => x.id === w.id); if (pinHash(p.id, w.pin) === p.pin) { useProfile(p.id); st.who = null; go('hoje'); } else { setTimeout(() => { w.pin = ''; render(); const d = $('pinDots'); d && d.classList.add('err'); }, 150); } } break; }
    case 'start': if (D.sess && D.sess.wid !== ds.id) { if (!confirmSoft(b, 'Já tem um treino em andamento. Toque de novo para trocar.')) return; } startSession(ds.id); break;
    case 'pick-other': $('shIn').innerHTML = `<div class="sh-h"><div class="grow"><span class="eyebrow">Hoje</span><h3>Qual treino?</h3></div><button type="button" class="icon-btn" data-close aria-label="Fechar">${I.close}</button></div><div class="stack">${D.workouts.map((w, i) => `<button type="button" class="xr" data-act="seq" data-i="${i}"><span class="badge">${i + 1}</span><div class="tx"><b>${esc(w.name)}</b><small>${w.ex.length} exercícios · ~${estMin(w)} min</small></div></button>`).join('')}</div>`; showSheet(); break;
    case 'seq': D.seq = +ds.i; saveD(); closeSheet(); render(); break;
    case 'set': { const s = D.sess, w = wById(s.wid), i = +ds.i, k = +ds.k, e = w.ex[i]; s.sets[i] = s.sets[i] || []; s.sets[i][k] = !s.sets[i][k]; const on = s.sets[i][k];
      try { const ae = document.activeElement; if (ae && ae.matches && ae.matches('.lgi')) ae.blur(); } catch (x) { } // fecha o teclado: o descanso fica visível
      s.lg = s.lg || {}; s.lg[i] = s.lg[i] || {}; const o = s.lg[i][k] = s.lg[i][k] || { kg: '', r: '' }; saveD(); b.setAttribute('aria-pressed', on);
      const c = s.sets[i].slice(0, e.s).filter(Boolean).length, grp = bsGroups(w).find(g => g.includes(i)) || [i];
      /* 1º o descanso: nada depois daqui pode impedir a contagem de começar */
      try {
        if (on && grp.length > 1) bsAfterSet(w, grp, i, k);
        else if (on) { const rest = e.d; if (!rest) stopTimer(); else if (c < e.s) startTimer(rest, `${exName(e.x)} · série ${c + 1} de ${e.s}`); else if (i < w.ex.length - 1) { startTimer(rest, `Próximo: ${exName(w.ex[i + 1].x)}`); } else stopTimer(); if (c >= e.s && i < w.ex.length - 1) setTimeout(() => $('sx' + (i + 1))?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 300); }
      } catch (x) { toast('Erro no descanso: ' + (x && x.message)); }
      try {
        let rec = false;
        if (on) { const p = lgPh(i, k); ['kg', 'r'].forEach(f => { if (!o[f] && p[f]) { o[f] = p[f]; const inp = $(`lg${i}-${k}-${f}`); if (inp) inp.value = p[f]; } });
          rec = lgIsRec(i, k); if (rec) o.pr = 1; else delete o.pr; } else delete o.pr;
        saveD(); const row = $(`sr${i}-${k}`); if (row) { row.classList.toggle('pr', !!o.pr); const pb = row.querySelector('.prb'); pb.setAttribute('aria-label', o.pr ? 'Recorde' : ''); if (o.pr) pb.removeAttribute('aria-hidden'); else pb.setAttribute('aria-hidden', 'true'); }
        if (rec) toast(`Novo recorde! ${exName(e.x)}: ${lgSet(lgNum(o.kg) || 0, o.r)}`, true);
        $('sx' + i).classList.toggle('done', c >= e.s); document.querySelectorAll('.sr.nxt').forEach(r => r.classList.remove('nxt'));
        if (grp.length > 1) { const art = $('sxg' + grp[0]); if (art) art.classList.toggle('done', grp.every(j => sxDone(s, w, j) >= w.ex[j].s)); }
        const total = w.ex.reduce((x, y) => x + y.s, 0), done = w.ex.reduce((x, y, j) => x + (s.sets[j] || []).slice(0, y.s).filter(Boolean).length, 0);
        $('cnt').textContent = done + '/' + total; document.querySelector('.bar span').style.transform = `scaleX(${done / total})`;
      } catch (x) { toast('Erro ao salvar a série: ' + (x && x.message)); }
      break; }
    case 'finish': { if (!armFinish) { armFinish = true; b.textContent = 'Toque de novo para confirmar'; setTimeout(() => { armFinish = false; const f = $('finish'); if (f) f.textContent = 'Concluir treino'; }, 4000); return; }
      armFinish = false; const R = lgFinish(), w = R.w; const idx = D.workouts.indexOf(w); D.seq = (idx + 1) % D.workouts.length; D.sess = null; saveD(); stopTimer(); pipClose(); const na = evCheck(); go('hoje'); lgSummary(w, R.s, R.ex, R.sets, R.dur, R.recs, R.prev, na); break; }
    case 'cancel-sess': if (!confirmSoft(b, 'Toque de novo para cancelar (nada é salvo)')) return; D.sess = null; saveD(); stopTimer(); pipClose(); render(); break;
    case 'sh-sum': if (shSpecs.sum) shGo(shSpecs.sum, b); break;
    case 'sh-log': { const l = D.log[+ds.i]; if (l) shGo(shSpecs.log = shSpecLog(l), b); break; }
    case 'sh-ach': { const a = EV_ACH.find(x => x.id === ds.id); if (a && D.ach[a.id]) shGo(shSpecs.ach = shSpecAch(a), b); break; }
    case 'cd-new': cdr = { t: 'esteira', int: 2 }; cdSheet(); break;
    case 'cd-t': case 'cd-i': { if (a === 'cd-t') cdr.t = ds.v; else cdr.int = +ds.v; b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); cdPrev(); break; }
    case 'cd-save': cdSave(); break;
    case 'cd-del': { if (!confirmSoft(b, '?')) return; D.cardio = D.cardio.filter(c => c.id !== ds.id); saveD(); render(); break; }
    case 'ev-m': { const [y, m] = (st.evM || today().slice(0, 7)).split('-').map(Number), d = new Date(y, m - 1 + +ds.v, 1); st.evM = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); const sy = scrollY; render(); scrollTo(0, sy); break; }
    case 'ev-k': { st.evK = ds.v; const sy = scrollY; render(); scrollTo(0, sy); break; }
    case 'ex': openEx(ds.id); break;
    case 'new-w': newWorkout(); break;
    case 'edit-w': go('treino', ds.id); break;
    case 'w-reorder': st.reorder = !st.reorder; render(); break;
    case 'w-up': case 'w-down': { const i = +ds.i, j = a === 'w-up' ? i - 1 : i + 1; const nw = nextW(); [D.workouts[i], D.workouts[j]] = [D.workouts[j], D.workouts[i]]; D.seq = D.workouts.indexOf(nw); saveD(); render(); break; }
    case 'w-del': { if (!confirmSoft(b, 'Toque de novo para excluir')) return; const nw = nextW(); D.workouts = D.workouts.filter(w => w.id !== ds.id); D.seq = Math.max(0, D.workouts.indexOf(nw)); if (D.sess && D.sess.wid === ds.id) D.sess = null; saveD(); go('treinos'); break; }
    case 's-inc': case 's-dec': { const w = wById(st.arg); const e = w.ex[+ds.i]; e.s = Math.max(1, Math.min(10, e.s + (a === 's-inc' ? 1 : -1))); saveD(); render(); break; }
    case 'x-up': case 'x-down': { const w = wById(st.arg); const i = +ds.i, j = a === 'x-up' ? i - 1 : i + 1, lo = Math.min(i, j), hi = Math.max(i, j);
      const kp = w.ex[lo].bs, lost = (lo > 0 && w.ex[lo - 1].bs) || w.ex[hi].bs; [w.ex[i], w.ex[j]] = [w.ex[j], w.ex[i]];
      delete w.ex[lo].bs; delete w.ex[hi].bs; if (kp) w.ex[lo].bs = 1; if (lo > 0) delete w.ex[lo - 1].bs; bsClean(w); saveD(); render(); if (lost) toast('Os bi-sets vizinhos foram desfeitos. Ligue de novo se quiser.'); break; }
    case 'x-del': { const w = wById(st.arg), i = +ds.i, prev = w.ex[i - 1], had = w.ex[i].bs; w.ex.splice(i, 1); if (prev && prev.bs && !had) delete prev.bs; bsClean(w); saveD(); render(); break; }
    case 'bs-toggle': { const w = wById(st.arg), e = w.ex[+ds.i], y = scrollY; if (e.bs) delete e.bs; else if (+ds.i < w.ex.length - 1) e.bs = 1; saveD(); render(); scrollTo(0, y); break; }
    case 'sug-add': addToWorkout(st.arg, ds.x); render(); break;
    case 'pick': st.pick = ds.id; st.lim = 40; go('biblioteca'); break;
    case 'pickdone': { const id = st.pick; st.pick = null; closeSheet(); go('treino', id); break; }
    case 'lib-add': { const w = wById(st.pick); if (!w) break; if (w.ex.some(e => e.x === ds.x)) { toast('Já está neste treino.'); break; } addToWorkout(st.pick, ds.x); if (ds.closeAfter) closeSheet(); const y = scrollY; refreshLib(); scrollTo(0, y); const pb = document.querySelector('.pickbar div div'); if (pb) pb.textContent = w.ex.length + ' exercícios'; break; }
    case 'add-to': openAddTo(ds.x); break;
    case 'add-to-w': addToWorkout(ds.w, ds.x); closeSheet(); if (st.view === 'treino') render(); break;
    case 'add-to-new': { const n = D.workouts.length; const w = { id: uid(), name: 'Treino ' + String.fromCharCode(65 + n % 26), plan: 0, ex: [] }; D.workouts.push(w); addToWorkout(w.id, ds.x); closeSheet(); go('treino', w.id); break; }
    case 'f-g': st.g = ds.v; st.lim = 40; document.querySelectorAll('[data-act="f-g"]').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === st.g)); refreshLib(); break;
    case 'f-beg': st.beg = !st.beg; b.setAttribute('aria-pressed', st.beg); st.lim = 40; refreshLib(); break;
    case 'f-pt': st.pt = !st.pt; b.setAttribute('aria-pressed', st.pt); st.lim = 40; refreshLib(); break;
    case 'plan-m': st.planM = +ds.m; render(); break;
    case 'plan-view': st.planM = +ds.m; go('plano', 'ini6'); break;
    case 'plan-open': go('plano', ds.id); window.scrollTo({ top: 0 }); break;
    case 'pf-f': { const k = ds.k, v = k === 'o' ? ds.v : +ds.v; st.pf[k] = st.pf[k] === v ? (k === 'o' ? '' : 0) : v; const y = scrollY; render(); scrollTo(0, y); break; }
    case 'qz-d': st.qz.d = st.qz.d === +ds.v ? 0 : +ds.v; render(); break;
    case 'qz-x': st.qz.x = st.qz.x === +ds.v ? -1 : +ds.v; render(); break;
    case 'cat-ask': st.catD = 0; askCatalog(ds.id); break;
    case 'cat-days': st.catD = +ds.v; askCatalog(ds.id); break;
    case 'cat-apply': { const nome = catShort(CATBY[ds.id]); if (applyCatalog(ds.id, ds.keep === '1', st.catD)) { closeSheet(); go('treinos'); toast(`${nome} aplicado: ${D.workouts.filter(w => w.plan === ds.id).length} treinos prontos.`); } break; }
    case 'arch-restore': restoreArch(ds.id); toast('Treino restaurado em Meus Treinos.'); render(); break;
    case 'apply-ask': askApply(+ds.m); break;
    case 'apply': applyMonth(+ds.m); if (ds.closeAfter) closeSheet(); if (planMonth() < +ds.m) setPlanMonth(+ds.m); go('treinos'); break;
    case 'set-month': setPlanMonth(+ds.m); st.planM = null; toast(`Agora você está no mês ${ds.m}.`); render(); break;
    case 'pf-days': P.days = +ds.v; saveRoot(); render(); break;
    case 'pf-color': P.color = ds.c; saveRoot(); render(); break;
    case 'pf-photo-menu': openPhotoMenu(); break;
    case 'pf-photo-del': closeSheet(); delete P.photo; saveRoot(); toast('Foto removida.'); render(); break;
    case 'rn-toggle': { try { if (restNotifOn()) { localStorage.setItem('tt2:restnotif', '0'); } else { localStorage.setItem('tt2:restnotif', '1'); if (Notification.permission === 'default') await Notification.requestPermission(); if (Notification.permission !== 'granted') toast('Permita as notificações nas configurações do navegador.'); } } catch (x) { } render(); break; }
    case 'pin-set': openPinSheet(); break;
    case 'pin-save': { const v = ($('pin-new').value || '').trim(); if (!/^\d{4}$/.test(v)) { toast('Use 4 números.'); return; } P.pin = pinHash(P.id, v); saveRoot(); closeSheet(); toast('PIN salvo.'); render(); break; }
    case 'pin-remove': P.pin = null; saveRoot(); closeSheet(); toast('PIN removido.'); render(); break;
    case 'switch': P = null; D = null; stopTimer(); pipClose(); try { sessionStorage.removeItem('tt2:unlocked'); } catch (e) { } st.who = null; try { history.replaceState(null, '', '#'); } catch (e) { } render(); window.scrollTo({ top: 0 }); break;
    case 'export': exportBackup(); break;
    case 'del-prof': { if (!confirmSoft(b, `Toque de novo para excluir ${P.name} e todos os treinos`)) return; const id = P.id; root.profiles = root.profiles.filter(p => p.id !== id); if (root.legacy === id) delete root.legacy; saveRoot(); LS.del(dataKey(id)); LS.del(NKEY(id)); dietReset(); try { (await IDB.all()).filter(x => x.pid === id).forEach(x => IDB.del(x.id)); } catch (e) { } P = null; D = null; st.who = null; render(); break; }
    case 'shp-save': { const dr = shp.draft; const rec = { id: Date.now(), pid: P.id, date: $('shp-date').value || today(), kg: $('shp-kg').value.trim(), photos: {} }; EV_M.forEach(([k]) => { const el = $('shp-m-' + k); rec[k] = el ? el.value.trim() : ''; }); POSES.forEach(([k]) => { if (dr[k]) rec.photos[k] = dr[k]; });
      if (!Object.keys(rec.photos).length && !['kg', ...EV_M.map(m => m[0])].some(k => pnum(rec[k]) > 0)) { toast('Adicione fotos, peso ou alguma medida.'); return; }
      try { await IDB.put(rec); evMeasPut(rec); shp = { draft: {}, a: null, b: rec.id }; const na = evCheck(); toast('Registro salvo.' + evAchTxt(na)); } catch (e) { toast('Não foi possível salvar o registro.'); } fillShape(); break; }
    case 'shp-del': if (!confirmSoft(b, '?')) return; await IDB.del(+ds.id); D.meas = D.meas.filter(m => m.id !== +ds.id); saveD(); fillShape(); break;
  }
});
function confirmSoft(btn, msg) {
  if (btn.dataset.armed) return true;
  btn.dataset.armed = '1'; const old = btn.innerHTML; if (msg !== '?') btn.textContent = msg; else btn.style.background = 'var(--danger)';
  setTimeout(() => { if (btn.isConnected) { delete btn.dataset.armed; btn.innerHTML = old; btn.style.background = ''; } }, 3500); return false;
}
let qT = null;
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'cd-min') { cdPrev(); return; }
  if (t.id === 'q') { clearTimeout(qT); qT = setTimeout(() => { st.q = t.value; st.lim = 40; refreshLib(); }, 120); return; }
  if (t.dataset.lg && D.sess) { const [i, k, f] = t.dataset.lg.split(':'); const s = D.sess; s.lg = s.lg || {}; s.lg[i] = s.lg[i] || {}; const o = s.lg[i][k] = s.lg[i][k] || { kg: '', r: '' }; o[f] = t.value.trim(); saveD(); return; }
  if (t.dataset.wname) { const w = wById(t.dataset.wname); w.name = t.value; saveD(); const h1 = document.querySelector('.ph h1'); if (h1) h1.textContent = t.value || 'Novo treino'; return; }
  if (t.dataset.rep != null) { wById(st.arg).ex[+t.dataset.rep].r = t.value; saveD(); return; }
  if (t.id === 'pf-name') { const v = t.value.trim(); if (v) { P.name = v; saveRoot(); } return; }
  if (t.id === 'peso') { P.peso = t.value; saveRoot(); calcProt(); return; }
  if (t.id === 'shp-kg') shp.draft.kg = t.value; if (t.dataset.shpm) shp.draft[t.dataset.shpm] = t.value; if (t.id === 'shp-date') shp.draft.date = t.value;
});
document.addEventListener('change', async e => {
  const t = e.target;
  if (t.id === 'f-eq') { st.eq = t.value; st.lim = 40; refreshLib(); }
  if (t.id === 'f-cat') { st.cat = t.value; st.lim = 40; refreshLib(); }
  if (t.dataset.rest != null) { wById(st.arg).ex[+t.dataset.rest].d = +t.value; saveD(); }
  if (t.id === 'pf-photo' && t.files[0]) { const f = t.files[0]; t.value = ''; try { const u = await avatarFrom(f); const old = P.photo; P.photo = u; if (saveRoot()) { toast('Foto de perfil salva.'); } else { if (old) P.photo = old; else delete P.photo; } } catch (x) { toast('Não foi possível ler a foto.'); } render(); }
  if (t.id === 'imp' && t.files[0]) { importBackup(t.files[0]); t.value = ''; }
  if (t.dataset.pose && t.files[0]) { try { shp.draft[t.dataset.pose] = await shrink(t.files[0]); } catch (x) { toast('Não foi possível ler a foto.'); } fillShape(); }
  if (t.id === 'cmpA') { shp.a = +t.value; fillShape(); } if (t.id === 'cmpB') { shp.b = +t.value; fillShape(); }
});
document.addEventListener('submit', e => { if (e.target.id === 'newProf') { e.preventDefault(); createProfile(); } });
const _render = render;
render = function () { _render(); if (st.view === 'guia' && P) calcProt(); };

/* ---------- Início ---------- */
(function boot() {
  readHash();
  let unlocked = null; try { unlocked = sessionStorage.getItem('tt2:unlocked'); } catch (e) { }
  const last = root.profiles.find(p => p.id === (unlocked || root.last));
  if (last && (unlocked === last.id || (root.profiles.length === 1 && !last.pin))) useProfile(last.id);
  if (P && st.view === 'treino' && !wById(st.arg)) st.view = 'treinos';
  render();
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    // Versão nova do app: recarrega uma vez para não misturar a página nova com scripts antigos do cache.
    const hadCtrl = !!navigator.serviceWorker.controller; let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (!hadCtrl || reloaded) return; if (D && D.sess) { toast('App atualizado. Feche e abra de novo depois do treino.'); return; } reloaded = true; location.reload(); });
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => r.update()).catch(() => { });
  }
})();
