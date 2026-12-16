/* Fit Building · Dieta: diário alimentar, metas, dietas montadas, água e peso.
   Carregado antes de app.js: só define funções e usa as globais do app (P, D, LS, go, render…) na hora da chamada. */
'use strict';
const TACO = window.TACO || [];
const TACO_G = window.TACO_G || [];
const TACO_POR = window.TACO_POR || {};
const TMAP = Object.fromEntries(TACO.map(r => [String(r[0]), r]));
const PREP = window.PREP || [], PREP_CAT = window.PREP_CAT || [], ALIAS = window.ALIAS || {};
const PMAP = Object.fromEntries(PREP.map(r => [r[0], r]));
const nFoods = () => TACO.length + PREP.length; // contagem mostrada na busca
const MEALS = ['Café da manhã', 'Almoço', 'Lanche', 'Jantar', 'Ceia'];
const NKEY = id => 'tt2:n:' + id;
const nBlank = () => ({ meta: null, days: {}, peso: [], custom: [], prod: {}, recent: [], last: {}, planos: [] });
let N = null, NPID = null;
function nd() { if (!P) return null; if (NPID !== P.id) { N = Object.assign(nBlank(), LS.get(NKEY(P.id), {})); NPID = P.id; } return N; }
function dietReset() { N = null; NPID = null; }
const saveN = () => { if (P && N && NPID === P.id) LS.set(NKEY(P.id), N); };
const ns = { date: null, tab: 'busca', q: '', oq: '', ores: null, oerr: '', oload: false, target: null, cat: null, food: null, item: null, stream: null };

/* ---------- Números ---------- */
const pnum = v => { const x = parseFloat(String(v ?? '').replace(',', '.')); return isFinite(x) ? x : NaN; };
const n0 = x => Math.round(x || 0).toLocaleString('pt-BR');
const n1 = x => (Math.round((x || 0) * 10) / 10).toLocaleString('pt-BR');
const dayOf = (d, make = true) => { const n = nd(); if (!n.days[d] && make) n.days[d] = { it: [], agua: 0 }; return n.days[d] || { it: [], agua: 0 }; };
const mac = (v, g) => v.map(x => (x || 0) * g / 100);
function sumItems(list) { const t = [0, 0, 0, 0, 0, 0]; list.forEach(i => mac(i.v, i.g).forEach((x, k) => t[k] += x)); return t; }
const dLabel = d => { const t = today(); if (d === t) return 'Hoje'; if (d === addDays(t, -1)) return 'Ontem'; if (d === addDays(t, 1)) return 'Amanhã'; const x = new Date(d + 'T12:00'); return DNAME[x.getDay()] + ', ' + fmtDate(d); };

/* ---------- Alimentos ---------- */
function food(ref) {
  const k = ref[0], id = ref.slice(1);
  if (k === 't') { const r = TMAP[id]; return r && { r: ref, n: r[1], s: 'TACO · ' + (TACO_G[r[2]] || ''), v: [r[3], r[4], r[5], r[6], r[7], r[8]], por: TACO_POR[r[0]] || [], u: r[2] === 7 ? 'ml' : 'g' }; }
  if (k === 'r') { const r = PMAP[id]; return r && { r: ref, n: r[1], s: 'Receita calculada (TACO) · ' + ((PREP_CAT[r[2]] || [])[1] || ''), v: [r[3], r[4], r[5], r[6], r[7], r[8]], por: [[r[9], r[10]]], u: 'g', ing: r[12] }; }
  if (k === 'c') { const c = nd().custom.find(x => x.id === id); return c && { r: ref, n: c.n, s: 'Meu alimento', v: c.v, por: c.por || [], u: 'g' }; }
  if (k === 'o') { const o = nd().prod[id]; return o && Object.assign({}, o, { r: ref }); }
  return null;
}
const stem = t => t.length > 3 ? t.replace(/(os|as|es|s)$/, '').replace(/[aoe]$/, '') : t;
const wordsOf = t => norm(t).split(/[^a-z0-9]+/).filter(Boolean);
// aplica os sinônimos ao termo digitado (ex.: aipim -> mandioca, pf -> prato feito)
function applyAlias(raw) {
  let s = ' ' + raw.join(' ') + ' ';
  Object.keys(ALIAS).map(k => [wordsOf(k).join(' '), wordsOf(ALIAS[k]).join(' ')]).sort((a, b) => b[0].length - a[0].length).forEach(([k, v]) => { if (k !== v && s.includes(' ' + k + ' ')) s = s.replace(' ' + k + ' ', ' ' + v + ' '); });
  return s.split(' ').filter(Boolean);
}
let PWORDS = null;
let TWORDS = null; // índice de palavras, montado na primeira busca (norm vem do app.js)
function matchWords(words, toks) { return toks.every(t => words.some(w => w.startsWith(t))); }
function searchLocal(q) {
  const raw = applyAlias(norm(q).split(/[^a-z0-9]+/).filter(Boolean)); if (!raw.length) return recentFoods().slice(0, 25);
  const toks = raw.map(stem); const wantRaw = raw.some(t => t.startsWith('cru')); const n = nd(); const rec = new Set(n.recent); const out = [];
  const consider = (ref, name, words) => { if (!matchWords(words, toks)) return; const nn = norm(name); let s = nn.startsWith(raw[0]) ? 0 : words[0].startsWith(toks[0]) ? 1 : 2; if (rec.has(ref)) s -= 1.5; if (words.includes('po') && !raw.includes('po')) s += 0.3; if (!wantRaw && words.some(w => w === 'cru' || w === 'crua')) s += 0.5; out.push([s, nn.length, ref]); };
  n.custom.forEach(c => consider('c' + c.id, c.n, norm(c.n).split(/[^a-z0-9]+/).filter(Boolean)));
  Object.entries(n.prod).forEach(([code, o]) => consider('o' + code, o.n, norm(o.n + ' ' + (o.s || '')).split(/[^a-z0-9]+/).filter(Boolean)));
  if (!TWORDS) TWORDS = TACO.map(r => norm(r[1]).split(/[^a-z0-9]+/).filter(Boolean));
  TACO.forEach((r, i) => { if (!r[9]) consider('t' + r[0], r[1], TWORDS[i]); });
  if (!PWORDS) PWORDS = PREP.map(r => [wordsOf(r[1]), wordsOf(r[1] + ' ' + r[11])]);
  PREP.forEach((r, i) => { // preparos: acha por nome ou sinônimo; sinônimo ganha bônus de relevância
    const [nw, aw] = PWORDS[i]; if (!matchWords(aw, toks)) return;
    consider('r' + r[0], r[1], aw); const o = out[out.length - 1]; if (o && o[2] === 'r' + r[0] && !matchWords(nw, toks)) o[0] -= 0.7;
  });
  return out.sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, 60).map(x => food(x[2])).filter(Boolean);
}
function recentFoods() { return nd().recent.map(food).filter(Boolean); }
function rememberFood(f, q, u) { const n = nd(); n.recent = [f.r, ...n.recent.filter(r => r !== f.r)].slice(0, 40); n.last[f.r] = { q, u }; }

/* ---------- Metas ---------- */
const AF = [[1.2, 'Pouco ativo', 'sem treino'], [1.375, 'Leve', '1 a 3 treinos'], [1.55, 'Moderado', '3 a 5 treinos'], [1.725, 'Alto', '6 ou mais']];
const afFromDays = d => d >= 6 ? 1.725 : d >= 4 ? 1.55 : d >= 1 ? 1.375 : 1.2;
const pesoAtual = () => { const n = nd(); const l = n.peso[n.peso.length - 1]; return l ? l.kg : pnum(n.meta?.peso) || pnum(P.peso) || NaN; };
function calcMetas(m) {
  const w = pesoAtual(), h = pnum(m.alt), a = pnum(m.idade);
  if (!(w > 30 && h > 120 && a > 12)) return null;
  const bmr = 10 * w + 6.25 * h - 5 * a + (m.sexo === 'f' ? -161 : 5);
  const tdee = bmr * m.af; let kcal = tdee; const avisos = [];
  if (m.obj === 'perder') {
    let def = m.ritmo / 100 * w * 7700 / 7; const cap = tdee * 0.25;
    if (def > cap) { def = cap; avisos.push('O déficit foi limitado a 25% do seu gasto para proteger massa muscular e energia no treino.'); }
    kcal = tdee - def; const piso = m.sexo === 'f' ? 1200 : 1500;
    if (kcal < piso) { kcal = piso; avisos.push(`A meta ficou no mínimo de ${n0(piso)} kcal. Abaixo disso, só com acompanhamento profissional.`); }
  } else if (m.obj === 'ganhar') kcal = tdee + (m.sup || 300);
  kcal = Math.round(kcal / 10) * 10;
  const alvo = pnum(m.alvo); const base = alvo > 30 && alvo < w ? alvo : w;
  const p = Math.round(m.pkg * base);
  const f = Math.max(Math.round(kcal * (m.fpct || 25) / 100 / 9), Math.round(0.6 * w));
  let c = Math.round((kcal - p * 4 - f * 9) / 4);
  if (c < 50) { c = Math.max(0, c); avisos.push('Sobrou pouco carboidrato. Reduza a proteína por kg ou a velocidade de perda.'); }
  return { bmr: Math.round(bmr), tdee: Math.round(tdee), kcal, p, c, f, base, w, agua: Math.round(w * 35 / 250) * 250, avisos };
}
function metas() {
  const m = nd().meta; if (!m) return null;
  if (m.manual) return { kcal: pnum(m.mk) || 0, p: pnum(m.mp) || 0, c: pnum(m.mc) || 0, f: pnum(m.mf) || 0, agua: Math.round((pesoAtual() || 70) * 35 / 250) * 250, manual: true };
  return calcMetas(m);
}
function defaultMeta() { return { sexo: 'm', idade: '', alt: '', peso: P.peso || '', alvo: '', af: afFromDays(P.days || 3), obj: 'perder', ritmo: 0.75, sup: 300, pkg: 2.0, fpct: 25, manual: false, mk: '', mp: '', mc: '', mf: '' }; }

/* ---------- Telas ---------- */
function renderDieta() {
  nd(); const a = st.arg;
  if (a === 'metas') return renderMetas();
  if (a === 'progresso') return renderProgresso();
  if (a === 'planos') return renderPlanos();
  if (a && a.startsWith('p-')) return renderDietaPlano(a.slice(2));
  return renderDiario();
}
function ring(val, max) {
  const r = 46, c = 2 * Math.PI * r, k = max ? Math.min(1, val / max) : 0, over = max && val > max;
  return `<svg class="ring" viewBox="0 0 108 108" aria-hidden="true"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--accent)"/><stop offset="1" stop-color="var(--accent-2)"/></linearGradient></defs><circle cx="54" cy="54" r="${r}" class="rb"/>${k > 0 ? `<circle cx="54" cy="54" r="${r}" class="rf${over ? ' over' : ''}" stroke-dasharray="${(k * c).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 54 54)"/>` : ''}</svg>`;
}
function mbar(label, v, t, cls) { const k = t ? Math.min(1, v / t) : 0; return `<div class="mb ${cls}"><div class="row">${{ p: I.dumb, c: I.flame, g: I.drop }[cls] || ''}<b>${label}</b><span class="grow"></span><span class="num">${n0(v)}${t ? ` <em>/ ${n0(t)} g</em>` : ' g'}</span></div><div class="mb-b"><span style="transform:scaleX(${k})"></span></div></div>`; }
function itemRow(i, act, extra = '') {
  const t = mac(i.v, i.g);
  return `<button type="button" class="fi" data-dact="${act}" data-id="${i.id}"${extra}><div class="grow"><b>${esc(i.n)}</b><small>${esc(qtyTxt(i))} · P ${n0(t[1])} · C ${n0(t[2])} · G ${n0(t[3])}</small></div><span class="num">${n0(t[0])}</span></button>`;
}
const dMealIcon = mi => [I.cup, I.fork, I.apple, I.layers, I.moon][mi] || I.fork;
const qtyTxt = i => i.u > 0 && i.ul ? `${n1(i.q)} × ${i.ul} (${n0(i.g)} g)` : `${n0(i.g)} ${i.uu || 'g'}`;
function summaryCard(tot, t, pre = '') {
  if (!t) return `<div class="card"><span class="eyebrow">Comece aqui</span><h2>Defina sua meta</h2><p class="sub">Calculamos calorias, proteína, carboidrato e gordura pelo seu peso, altura, idade, treinos da semana e objetivo (trincar, manter ou ganhar).</p><button type="button" class="btn pri block" data-dgo="metas">${I.spark}Calcular minhas metas</button>${pre}</div>`;
  const rest = t.kcal - tot[0];
  return `<div class="card dsum"><div class="row" style="gap:16px;align-items:center"><div class="ringw">${ring(tot[0], t.kcal)}<div class="ringt"><b class="num">${n0(Math.abs(rest))}</b><small>${rest >= 0 ? 'restam' : 'acima'}</small></div></div>
  <div class="grow eq"><div><small>Meta</small><b class="num">${n0(t.kcal)}</b></div><div><small>Comido</small><b class="num">${n0(tot[0])}</b></div><div><small>${rest >= 0 ? 'Restam' : 'Acima'}</small><b class="num ${rest < 0 ? 'neg' : ''}">${rest >= 0 ? '' : '+'}${n0(Math.abs(rest))}</b></div></div></div>
  <div class="mbs">${mbar('Proteína', tot[1], t.p, 'p')}${mbar('Carboidrato', tot[2], t.c, 'c')}${mbar('Gordura', tot[3], t.f, 'g')}</div>${pre}</div>`;
}
function renderDiario() {
  const d = ns.date || today(); const n = nd(); const day = dayOf(d, false); const t = metas(); const tot = sumItems(day.it);
  const treino = D.log.filter(l => l.d === d);
  let h = topbar() + '<main class="wrap view">' + pageHead('Dieta') + `<div class="dnav"><button type="button" class="icon-btn" data-dact="day" data-v="-1" aria-label="Dia anterior">${I.back}</button><button type="button" class="dnav-d" data-dact="day" data-v="0"><b>${dLabel(d)}</b><small>${new Date(d + 'T12:00').toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' })}</small></button><button type="button" class="icon-btn" data-dact="day" data-v="1" aria-label="Próximo dia" style="transform:scaleX(-1)">${I.back}</button></div>`;
  h += `<section class="sec" style="padding-top:8px">${summaryCard(tot, t, treino.length ? `<div class="chips" style="margin-top:12px"><span class="chip ok">${I.dumb}Dia de treino: ${esc(treino[0].name)}</span></div>` : '')}</section>`;
  const yday = n.days[addDays(d, -1)];
  h += MEALS.map((m, mi) => {
    const its = day.it.filter(i => i.m === mi); const k = sumItems(its)[0];
    const copy = !its.length && yday && yday.it.some(i => i.m === mi);
    return `<section class="meal"><div class="meal-h">${dMealIcon(mi)}<h4>${m}</h4><span class="num sub">${its.length ? n0(k) + ' kcal' : ''}</span><button type="button" class="btn sm" data-dact="add" data-m="${mi}" aria-label="Adicionar em ${m}">${I.plus}Adicionar</button></div>
    ${its.map(i => itemRow(i, 'item')).join('')}${copy ? `<button type="button" class="linkb" data-dact="copy-meal" data-m="${mi}">Repetir o ${m.toLowerCase()} de ontem</button>` : ''}</section>`;
  }).join('');
  const agua = day.agua || 0, am = t ? t.agua : 2500;
  h += `<section class="meal"><div class="meal-h">${I.drop}<h4>Água</h4><span class="num sub">${n1(agua / 1000)} de ${n1(am / 1000)} L</span></div><div class="cups">${[...Array(Math.max(8, Math.ceil(am / 250)))].map((_, i) => `<i class="${i < agua / 250 ? 'on' : ''}"></i>`).join('')}</div>
  <div class="row agua"><button type="button" class="btn sm" data-dact="agua" data-v="-250" aria-label="Tirar 250 ml">−</button><button type="button" class="btn sm grow" data-dact="agua" data-v="250">${I.drop}+ 250 ml</button><button type="button" class="btn sm grow" data-dact="agua" data-v="500">+ 500 ml</button></div></section>`;
  const planos = n.planos;
  h += `<h3>Atalhos</h3><div class="menu">${planos.length ? `<button type="button" data-dact="apply-ask">${I.spark}Aplicar uma dieta montada neste dia${I.chev}</button>` : ''}<button type="button" data-dgo="planos">${I.edit}Minhas dietas (montar plano de refeições)${I.chev}</button><button type="button" data-dgo="progresso">${I.cal}Peso e resumo da semana${I.chev}</button><button type="button" data-dgo="metas">${I.user}Metas e cálculo${I.chev}</button>${n.days[addDays(d, -1)]?.it.length ? `<button type="button" data-dact="copy-day">${I.swap}Copiar tudo do dia anterior${I.chev}</button>` : ''}${day.it.length ? `<button type="button" data-dact="save-plan">${I.dl}Salvar este dia como dieta${I.chev}</button>` : ''}</div>
  <p class="tiny" style="margin-top:12px">Alimentos: Tabela Brasileira de Composição de Alimentos (TACO, 4ª ed., NEPA/UNICAMP). Produtos industrializados: Open Food Facts (precisa de internet). Medidas caseiras são aproximadas: pese quando puder.</p></main>`;
  return h;
}

/* ---------- Seletor de alimentos ---------- */
function openPicker(target) { ns.target = target; ns.q = ''; drawPicker(); showSheet(); if (ns.tab === 'busca') setTimeout(() => $('nq')?.focus(), 250); }
const NEMPTY = 'Nada encontrado na tabela. Tente outra palavra, veja em Produtos ou crie em Meus.';
function catChips() { return `<div class="chips" style="margin-bottom:8px">${PREP_CAT.map((c, i) => `<button type="button" class="fchip" data-dact="pcat" data-v="${i}" aria-pressed="${ns.cat === i}">${esc(c[1])}</button>`).join('')}</div>`; }
function nlistHtml() {
  if (ns.q.trim()) return pickList(searchLocal(ns.q), NEMPTY);
  const hint = `Digite para buscar entre ${nFoods()} alimentos e preparos brasileiros.`;
  if (ns.cat != null) return catChips() + pickList(PREP.filter(r => r[2] === ns.cat).map(r => food('r' + r[0])), hint);
  const rec = recentFoods().slice(0, 25);
  return (PREP.length ? catChips() : '') + pickList(rec, hint);
}
function pickList(list, empty) {
  if (!list.length) return `<div class="empty"><p>${empty}</p></div>`;
  return list.map(f => `<button type="button" class="xr fr" data-dact="pick" data-ref="${esc(f.r)}"><div class="tx"><b>${esc(f.n)}</b><small>${n0(f.v[0])} kcal · P ${n1(f.v[1])} · C ${n1(f.v[2])} · G ${n1(f.v[3])} em 100 ${f.u || 'g'} · ${esc(f.s)}</small></div>${I.plus}</button>`).join('');
}
function drawPicker() {
  const tg = ns.target; const where = tg.t === 'p' ? 'na dieta' : 'em ' + MEALS[tg.m];
  const tabs = [['busca', 'Buscar'], ['rec', 'Recentes'], ['meus', 'Meus'], ['online', 'Produtos']];
  let h = `<div class="sh-h"><div class="grow"><span class="eyebrow">${tg.t === 'p' ? 'Montar dieta' : dLabel(tg.d)}</span><h3>Adicionar ${esc(where)}</h3></div><button type="button" class="icon-btn" data-close aria-label="Fechar">${I.close}</button></div>
  <div class="seg" style="margin-bottom:12px">${tabs.map(([k, l]) => `<button type="button" data-dact="ptab" data-v="${k}" aria-pressed="${ns.tab === k}">${l}</button>`).join('')}</div>`;
  if (tg.t === 'p') h += `<div class="field" style="margin-bottom:10px"><label for="pmeal">Refeição</label><select class="inp" id="pmeal">${MEALS.map((m, i) => `<option value="${i}" ${i === tg.m ? 'selected' : ''}>${m}</option>`).join('')}</select></div>`;
  if (ns.tab === 'busca') h += `<input class="inp" id="nq" type="search" enterkeyhint="search" autocomplete="off" placeholder="Ex.: arroz, crepioca, ovo mexido, pf" value="${esc(ns.q)}"><div class="stack" id="nlist" style="margin-top:10px">${nlistHtml()}</div>`;
  if (ns.tab === 'rec') h += `<div class="stack">${pickList(recentFoods(), 'Os alimentos que você registrar aparecem aqui.')}</div>`;
  if (ns.tab === 'meus') { const cs = nd().custom; h += `<button type="button" class="btn block" data-dact="cnew">${I.plus}Criar alimento (whey, marmita, receita…)</button><div class="stack" style="margin-top:10px">${cs.length ? cs.map(c => `<div class="row"><button type="button" class="xr fr grow" data-dact="pick" data-ref="c${c.id}"><div class="tx"><b>${esc(c.n)}</b><small>${n0(c.v[0])} kcal · P ${n1(c.v[1])} · C ${n1(c.v[2])} · G ${n1(c.v[3])} em 100 g</small></div></button><button type="button" class="icon-btn" data-dact="cedit" data-id="${c.id}" aria-label="Editar">${I.edit}</button></div>`).join('') : '<div class="empty"><p>Cadastre alimentos que não estão na tabela, copiando os valores do rótulo.</p></div>'}</div>`; }
  if (ns.tab === 'online') {
    h += `<form id="offForm" class="row"><input class="inp grow" id="noq" type="search" enterkeyhint="search" placeholder="Nome ou marca do produto" value="${esc(ns.oq)}"><button type="submit" class="btn pri">Buscar</button></form>
    <form id="barForm" class="row" style="margin-top:8px"><input class="inp grow" id="nbar" inputmode="numeric" placeholder="Código de barras" maxlength="14">${'BarcodeDetector' in window ? `<button type="button" class="btn" data-dact="scan" aria-label="Ler com a câmera">${I.cam}</button>` : ''}<button type="submit" class="btn">Ver</button></form>
    <div id="nscan"></div><div class="stack" id="ores" style="margin-top:10px">${ns.oload ? '<p class="sub">Buscando…</p>' : ns.oerr ? `<div class="alert">${esc(ns.oerr)}</div>` : ns.ores ? pickList(ns.ores, 'Nenhum produto com tabela nutricional encontrado.') : '<p class="tiny">Busca na base aberta Open Food Facts (produtos de mercado e código de barras). Precisa de internet. Confira os valores com o rótulo: a base é colaborativa. Use a busca com calma: o serviço limita a cerca de 10 buscas por minuto.</p>'}</div>`;
  }
  $('shIn').innerHTML = h;
}
function offName(p) { let n = p.product_name_pt || p.product_name; if (n && typeof n === 'object') n = n.pt || n.main || n.en || Object.values(n)[0]; return String(n || '').trim(); }
function offFood(p) {
  const nu = p.nutriments || {}; let k = pnum(nu['energy-kcal_100g']); if (!(k >= 0)) { const kj = pnum(nu['energy_100g']); if (kj >= 0) k = kj / 4.184; }
  const name = offName(p); if (!name || !(k >= 0)) return null;
  const br = Array.isArray(p.brands) ? p.brands.join(', ') : (p.brands || '');
  const sq = pnum(p.serving_quantity); const por = sq > 0 ? [['porção do rótulo', Math.round(sq * 10) / 10]] : [];
  const g = x => { const v = pnum(nu[x]); return v >= 0 ? Math.round(v * 10) / 10 : 0; };
  return { r: 'o' + p.code, code: String(p.code), n: name, s: 'Open Food Facts' + (br ? ' · ' + String(br).split(',')[0].trim() : ''), v: [Math.round(k), g('proteins_100g'), g('carbohydrates_100g'), g('fat_100g'), g('fiber_100g'), Math.round(g('sodium_100g') * 1000)], por, u: 'g' };
}
const OFF_FIELDS = 'code,product_name,product_name_pt,brands,nutriments,serving_quantity,serving_size';
async function offSearch(q) {
  ns.oq = q; ns.oload = true; ns.oerr = ''; ns.ores = null; drawPicker();
  let list = null;
  try {
    const r = await fetch('https://search.openfoodfacts.org/search?q=' + encodeURIComponent(q) + '&langs=pt&page_size=30&fields=' + OFF_FIELDS);
    if (!r.ok) throw new Error(r.status); const j = await r.json(); list = j.hits || j.products || [];
  } catch (e) {
    try { const r = await fetch('https://world.openfoodfacts.org/cgi/search.pl?search_simple=1&action=process&json=1&page_size=30&search_terms=' + encodeURIComponent(q) + '&fields=' + OFF_FIELDS); if (!r.ok) throw new Error(r.status); list = (await r.json()).products || []; }
    catch (e2) { ns.oerr = navigator.onLine === false ? 'Sem internet agora. A busca de produtos precisa de conexão; a tabela de alimentos funciona offline.' : 'Não foi possível buscar agora (o serviço pode estar ocupado). Tente de novo em um minuto.'; }
  }
  ns.oload = false; if (list) ns.ores = list.map(offFood).filter(Boolean);
  if (ns.ores) ns.ores.forEach(f => { offCache[f.code] = f; });
  if (!$('sheet').hidden && ns.tab === 'online') drawPicker();
}
const offCache = {};
async function offBarcode(code) {
  code = String(code).replace(/\D/g, ''); if (code.length < 8) { toast('Digite o código completo (8 a 14 números).'); return; }
  ns.oload = true; ns.oerr = ''; drawPicker();
  try {
    const r = await fetch(`https://world.openfoodfacts.org/api/v2/product/${code}.json?fields=${OFF_FIELDS}`); const j = await r.json();
    ns.oload = false; const f = j && j.status === 1 && j.product ? offFood(Object.assign({ code }, j.product)) : null;
    if (!f) { ns.oerr = 'Produto não encontrado ou sem tabela nutricional na base. Cadastre em Meus copiando o rótulo.'; drawPicker(); return; }
    offCache[f.code] = f; ns.ores = [f]; drawPicker(); openPortion(f);
  } catch (e) { ns.oload = false; ns.oerr = 'Não foi possível consultar o código agora. Confira a internet.'; drawPicker(); }
}
async function scanBarcode() {
  const box = $('nscan'); if (!box) return;
  try {
    const det = new BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e'] });
    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false }); ns.stream = stream;
    box.innerHTML = '<video id="nvid" class="scanv" playsinline muted></video><p class="tiny">Aponte para o código de barras.</p>'; const v = $('nvid'); v.srcObject = stream; await v.play();
    const stop = () => { stream.getTracks().forEach(t => t.stop()); ns.stream = null; };
    const loop = async () => {
      if (!$('nvid') || $('sheet').hidden) return stop();
      try { const c = await det.detect(v); if (c.length) { stop(); box.innerHTML = ''; const code = c[0].rawValue; try { navigator.vibrate && navigator.vibrate(60); } catch (e) { } offBarcode(code); return; } } catch (e) { }
      setTimeout(loop, 250);
    }; loop();
  } catch (e) { toast('Não foi possível abrir a câmera. Digite o código.'); }
}

/* ---------- Porção ---------- */
function openPortion(f, item) {
  ns.food = f; ns.item = item || null;
  const last = nd().last[f.r]; const por = f.por || [];
  let q = item ? item.q : last ? last.q : por.length ? 1 : 100, u = item ? item.u : last ? last.u : por.length ? 1 : 0;
  if (u > por.length) { u = 0; q = 100; }
  const tg = ns.target; const m = item ? item.m : tg.m;
  $('shIn').innerHTML = `<div class="sh-h"><button type="button" class="icon-btn" data-dact="pback" aria-label="Voltar">${I.back}</button><div class="grow"><span class="eyebrow">${esc(f.s || '')}</span><h3>${esc(f.n)}</h3></div><button type="button" class="icon-btn" data-close aria-label="Fechar">${I.close}</button></div>
  <div class="row"><div class="field" style="width:110px"><label for="nqty">Quantidade</label><input class="inp num" id="nqty" inputmode="decimal" value="${esc(String(q).replace('.', ','))}" autocomplete="off"></div>
  <div class="field grow"><label for="nunit">Medida</label><select class="inp" id="nunit"><option value="0">${f.u === 'ml' ? 'ml' : 'gramas'}</option>${por.map((p, i) => `<option value="${i + 1}" ${u === i + 1 ? 'selected' : ''}>${esc(p[0])} (${n1(p[1])} ${f.u === 'ml' ? 'ml' : 'g'})</option>`).join('')}</select></div></div>
  <div class="pmac" id="nmac"></div>
  <div class="field" style="margin-top:12px"><label for="nmeal">Refeição</label><select class="inp" id="nmeal">${MEALS.map((x, i) => `<option value="${i}" ${i === m ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
  <div class="stack" style="margin-top:14px"><button type="button" class="btn pri" data-dact="psave">${item ? 'Salvar alteração' : 'Adicionar'}</button>${item ? `<button type="button" class="btn danger" data-dact="pdel">${I.trash}Remover</button>` : ''}</div>
  ${f.ing ? `<p class="ingl"><b>Ingredientes:</b> ${esc(f.ing)}</p>` : ''}
  ${f.r[0] === 'r' ? '<p class="tiny" style="margin-top:6px">Receita caseira calculada com valores da TACO. Varia com a receita e o rendimento: pese quando puder.</p>' : ''}
  ${por.length && f.r[0] === 't' ? '<p class="tiny" style="margin-top:10px">Medidas caseiras aproximadas. Valores da TACO por 100 g.</p>' : ''}`;
  if (!item) $('nunit').value = String(u);
  showSheet(); updPortion();
}
function portionGrams() { const f = ns.food; const q = pnum($('nqty')?.value); const u = +($('nunit')?.value || 0); if (!(q > 0)) return { q: 0, u, g: 0 }; return { q, u, g: u ? q * f.por[u - 1][1] : q }; }
function updPortion() {
  const el = $('nmac'); if (!el) return; const { g } = portionGrams(); const t = mac(ns.food.v, g);
  el.innerHTML = `<div class="pk"><b class="num">${n0(t[0])}</b><small>kcal</small></div><div><b class="num">${n1(t[1])}</b><small>Proteína g</small></div><div><b class="num">${n1(t[2])}</b><small>Carbo g</small></div><div><b class="num">${n1(t[3])}</b><small>Gordura g</small></div><div><b class="num">${n1(t[4])}</b><small>Fibra g</small></div>`;
}
function savePortion() {
  const f = ns.food, tg = ns.target; const { q, u, g } = portionGrams(); if (!(g > 0)) { toast('Informe a quantidade.'); $('nqty').focus(); return; }
  const m = +$('nmeal').value; const n = nd();
  if (f.r[0] === 'o' && f.code) n.prod[f.code] = { n: f.n, s: f.s, v: f.v, por: f.por, u: f.u, code: f.code };
  const it = { id: ns.item ? ns.item.id : uid(), m, r: f.r, n: f.n, q, u, ul: u ? f.por[u - 1][0] : '', uu: f.u === 'ml' ? 'ml' : 'g', g: Math.round(g * 10) / 10, v: f.v.slice() };
  const list = tg.t === 'p' ? (n.planos.find(p => p.id === tg.id) || { it: [] }).it : dayOf(tg.d).it;
  if (ns.item) { const i = list.findIndex(x => x.id === ns.item.id); if (i >= 0) list[i] = it; } else list.push(it);
  rememberFood(f, q, u); saveN(); closeSheet(); render();
  if (!ns.item) toast(`${f.n.split(',')[0]} adicionado: ${n0(mac(f.v, g)[0])} kcal.`);
}
function itemList() { const tg = ns.target, n = nd(); return tg.t === 'p' ? (n.planos.find(p => p.id === tg.id) || { it: [] }).it : dayOf(tg.d).it; }

/* ---------- Alimento próprio ---------- */
function openCustom(id) {
  const c = id ? nd().custom.find(x => x.id === id) : null; const v = c ? c.v : ['', '', '', '', '', ''];
  const pg = c && c.por && c.por[0] ? c.por[0][1] : ''; const k = pg ? pg / 100 : 1; const f = x => x === '' ? '' : String(Math.round(x * k * 10) / 10).replace('.', ',');
  $('shIn').innerHTML = `<div class="sh-h"><button type="button" class="icon-btn" data-dact="pback" aria-label="Voltar">${I.back}</button><div class="grow"><span class="eyebrow">Meus alimentos</span><h3>${c ? 'Editar alimento' : 'Novo alimento'}</h3></div><button type="button" class="icon-btn" data-close aria-label="Fechar">${I.close}</button></div>
  <form id="cForm" class="stack" autocomplete="off" data-id="${c ? c.id : ''}"><div class="field"><label for="c-n">Nome</label><input class="inp" id="c-n" maxlength="60" required placeholder="Ex.: Whey concentrado (marca)" value="${esc(c ? c.n : '')}"></div>
  <div class="field"><label for="c-pg">Tamanho da porção do rótulo, em gramas</label><input class="inp" id="c-pg" inputmode="decimal" placeholder="Ex.: 30. Vazio = valores por 100 g" value="${esc(pg ? String(pg).replace('.', ',') : '')}"></div>
  <p class="tiny" style="margin:0">Digite os valores como estão no rótulo, para a porção acima (ou para 100 g).</p>
  <div class="cgrid">${[['c-k', 'Calorias (kcal)', 0], ['c-p', 'Proteína (g)', 1], ['c-c', 'Carboidrato (g)', 2], ['c-f', 'Gordura (g)', 3], ['c-fb', 'Fibra (g)', 4], ['c-na', 'Sódio (mg)', 5]].map(([i, l, j]) => `<div class="field"><label for="${i}">${l}</label><input class="inp num" id="${i}" inputmode="decimal" ${j === 0 ? 'required' : ''} value="${esc(f(v[j]))}"></div>`).join('')}</div>
  <button type="submit" class="btn pri">Salvar alimento</button>${c ? `<button type="button" class="btn danger" data-dact="cdel" data-id="${c.id}">${I.trash}Excluir</button>` : ''}</form>`;
  showSheet();
}
function saveCustom(form) {
  const name = $('c-n').value.trim(); if (!name) return; const pg = pnum($('c-pg').value); const k = pg > 0 ? 100 / pg : 1;
  const vals = ['c-k', 'c-p', 'c-c', 'c-f', 'c-fb', 'c-na'].map(i => { const x = pnum($(i).value); return x >= 0 ? Math.round(x * k * 10) / 10 : 0; });
  if (!(pnum($('c-k').value) >= 0)) { toast('Informe as calorias.'); return; }
  const n = nd(); const id = form.dataset.id || uid(); const rec = { id, n: name, v: vals, por: pg > 0 ? [['porção', pg]] : [] };
  const i = n.custom.findIndex(x => x.id === id); if (i >= 0) n.custom[i] = rec; else n.custom.unshift(rec);
  saveN(); toast('Alimento salvo.');
  if (ns.target) { ns.tab = 'meus'; openPortion(food('c' + id)); } else closeSheet();
}

/* ---------- Metas: tela ---------- */
function renderMetas(keep) {
  const n = nd(); const m = Object.assign(defaultMeta(), n.meta || {}); ns.mdraft = m; const peso = pesoAtual();
  if (!keep && peso > 0) m.peso = String(peso).replace('.', ',');
  const seg = (k, opts) => `<div class="seg">${opts.map(([v, l]) => `<button type="button" data-dact="mset" data-k="${k}" data-v="${v}" aria-pressed="${String(m[k]) === String(v)}">${l}</button>`).join('')}</div>`;
  let h = topbar('dieta') + '<main class="wrap view">' + pageHead('Metas', { eyebrow: 'Dieta' }) + `<form id="mForm" class="stack" style="margin-top:12px" autocomplete="off">
  <div class="field"><span class="lbl-s">Sexo (para o cálculo do gasto)</span>${seg('sexo', [['m', 'Masculino'], ['f', 'Feminino']])}</div>
  <div class="cgrid"><div class="field"><label for="m-idade">Idade</label><input class="inp num" id="m-idade" inputmode="numeric" value="${esc(m.idade)}" placeholder="anos"></div><div class="field"><label for="m-alt">Altura (cm)</label><input class="inp num" id="m-alt" inputmode="numeric" value="${esc(m.alt)}" placeholder="175"></div>
  <div class="field"><label for="m-peso">Peso atual (kg)</label><input class="inp num" id="m-peso" inputmode="decimal" value="${esc(m.peso || '')}" placeholder="80"></div><div class="field"><label for="m-alvo">Peso meta (kg)</label><input class="inp num" id="m-alvo" inputmode="decimal" value="${esc(String(m.alvo || '').replace('.', ','))}" placeholder="opcional"></div></div>
  <div class="field"><span class="lbl-s">Nível de atividade · você treina ${P.days}x por semana no app</span>${seg('af', AF.map(a => [a[0], a[1]]))}<span class="tiny">${AF.map(a => `${a[1]}: ${a[2]}`).join(' · ')}</span></div>
  <div class="field"><span class="lbl-s">Objetivo</span>${seg('obj', [['perder', 'Trincar'], ['manter', 'Manter'], ['ganhar', 'Ganhar massa']])}</div>
  ${m.obj === 'perder' ? `<div class="field"><span class="lbl-s">Velocidade de perda por semana</span>${seg('ritmo', [[0.5, '0,5% do peso'], [0.75, '0,75%'], [1, '1%']])}<span class="tiny">${peso > 0 ? `Para você: ${n1(peso * 0.005)}, ${n1(peso * 0.0075)} ou ${n1(peso * 0.01)} kg por semana. ` : ''}Mais rápido que 1% por semana costuma levar músculo junto.</span></div>` : ''}
  ${m.obj === 'ganhar' ? `<div class="field"><span class="lbl-s">Superávit</span>${seg('sup', [[200, '+200 kcal'], [300, '+300'], [450, '+450']])}</div>` : ''}
  <div class="field"><span class="lbl-s">Proteína por kg</span>${seg('pkg', [[1.6, '1,6 g'], [2, '2,0 g'], [2.2, '2,2 g'], [2.4, '2,4 g']])}<span class="tiny">Para trincar sem perder músculo, 2,0 a 2,4 g/kg. Se tiver peso meta menor, a conta usa o peso meta.</span></div>
  <div class="field"><span class="lbl-s">Gordura</span>${seg('fpct', [[20, '20% das kcal'], [25, '25%'], [30, '30%']])}</div>
  <div id="mres"></div>
  <label class="toggle"><input type="checkbox" id="m-man" ${m.manual ? 'checked' : ''}><span>Usar metas do meu nutricionista em vez do cálculo</span></label>
  <div class="cgrid" id="mman" ${m.manual ? '' : 'hidden'}>${[['m-mk', 'Calorias (kcal)', 'mk'], ['m-mp', 'Proteína (g)', 'mp'], ['m-mc', 'Carboidrato (g)', 'mc'], ['m-mf', 'Gordura (g)', 'mf']].map(([i, l, k]) => `<div class="field"><label for="${i}">${l}</label><input class="inp num" id="${i}" inputmode="decimal" value="${esc(m[k])}"></div>`).join('')}</div>
  <button type="submit" class="btn pri block">Salvar metas</button></form>
  <div class="alert" style="margin-top:14px"><b>Usa tirzepatida ou outro remédio para emagrecer?</b> A meta aqui é uma estimativa (fórmula de Mifflin-St Jeor). Combine calorias e proteína com seu médico ou nutricionista, e priorize a proteína quando a fome estiver baixa.</div></main>`;
  return h;
}
function readMetaForm() {
  const m = ns.mdraft; if (!m || !$('mForm')) return m;
  m.idade = $('m-idade').value.trim(); m.alt = $('m-alt').value.trim(); m.peso = $('m-peso').value.trim(); m.alvo = $('m-alvo').value.trim(); m.manual = $('m-man').checked;
  ['mk', 'mp', 'mc', 'mf'].forEach(k => { const el = $('m-' + k); if (el) m[k] = el.value.trim(); });
  return m;
}
function updMetaRes() {
  const el = $('mres'); if (!el) return; const m = readMetaForm(); const n = nd();
  const w = pnum(m.peso); const saved = n.peso.length ? n.peso[n.peso.length - 1].kg : NaN;
  const tmp = Object.assign({}, m); const old = n.peso; if (w > 30 && w !== saved) n.peso = old.concat([{ d: today(), kg: w }]);
  const r = calcMetas(tmp); n.peso = old;
  el.innerHTML = r ? `<div class="card"><span class="eyebrow">Sua meta diária</span><div class="stats" style="grid-template-columns:repeat(4,1fr)"><div class="stat"><small>kcal</small><b class="num">${n0(r.kcal)}</b></div><div class="stat"><small>Prot.</small><b class="num">${r.p}</b><span>g</span></div><div class="stat"><small>Carbo</small><b class="num">${r.c}</b><span>g</span></div><div class="stat"><small>Gord.</small><b class="num">${r.f}</b><span>g</span></div></div>
  <p class="sub" style="margin:10px 0 0">Metabolismo basal ${n0(r.bmr)} kcal · gasto do dia ${n0(r.tdee)} kcal${m.obj === 'perder' ? ` · déficit de ${n0(r.tdee - r.kcal)} kcal` : ''}. Água: ${n1(r.agua / 1000)} L.</p>${r.avisos.map(a => `<div class="alert" style="margin-top:8px">${esc(a)}</div>`).join('')}</div>` : '<div class="note">Preencha idade, altura e peso para ver a meta.</div>';
}
function saveMetas() {
  const m = readMetaForm(); const n = nd(); const w = pnum(m.peso);
  if (!m.manual && !(pnum(m.idade) > 12 && pnum(m.alt) > 120 && w > 30)) { toast('Preencha idade, altura e peso.'); return; }
  if (m.manual && !(pnum(m.mk) > 0)) { toast('Informe as calorias do nutricionista.'); return; }
  if (w > 30) { logPeso(w, true); }
  n.meta = m; saveN(); toast('Metas salvas.'); go('dieta');
}
function logPeso(kg, quiet) {
  const n = nd(); const d = today(); kg = Math.round(kg * 10) / 10; const last = n.peso[n.peso.length - 1];
  if (last && last.d === d) last.kg = kg; else if (!last || last.kg !== kg || quiet !== true) n.peso.push({ d, kg });
  n.peso.sort((a, b) => a.d < b.d ? -1 : 1); P.peso = String(kg); saveRoot(); saveN();
}

/* ---------- Progresso: peso e semana ---------- */
function weightChart(pts, alvo) {
  if (pts.length < 2) return '<p class="sub">Registre o peso em dias diferentes para ver o gráfico.</p>';
  const W = 320, H = 150, px = 30, py = 14; const d0 = pts[0].d, span = Math.max(1, daysBetween(d0, pts[pts.length - 1].d));
  let lo = Math.min(...pts.map(p => p.kg)), hi = Math.max(...pts.map(p => p.kg)); if (alvo > 0 && alvo > lo - 3) lo = Math.min(lo, alvo); const pad = Math.max(0.5, (hi - lo) * 0.15); lo -= pad; hi += pad;
  const X = d => px + daysBetween(d0, d) / span * (W - px - 8), Y = k => py + (hi - k) / (hi - lo) * (H - py * 2);
  const line = pts.map(p => `${X(p.d).toFixed(1)},${Y(p.kg).toFixed(1)}`).join(' ');
  const ticks = [hi - pad, (hi + lo) / 2, lo + pad];
  return `<svg class="wchart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Peso de ${n1(pts[0].kg)} para ${n1(pts[pts.length - 1].kg)} kg">${ticks.map(t => `<line x1="${px}" x2="${W - 4}" y1="${Y(t)}" y2="${Y(t)}" class="gl"/><text x="${px - 4}" y="${Y(t) + 4}" text-anchor="end">${n1(t)}</text>`).join('')}${alvo > 0 && alvo >= lo && alvo <= hi ? `<line x1="${px}" x2="${W - 4}" y1="${Y(alvo)}" y2="${Y(alvo)}" class="al"/><text x="${W - 6}" y="${Y(alvo) - 4}" text-anchor="end" class="alt">meta ${n1(alvo)}</text>` : ''}<polyline points="${line}" class="wl"/>${pts.map(p => `<circle cx="${X(p.d).toFixed(1)}" cy="${Y(p.kg).toFixed(1)}" r="3" class="wd"/>`).join('')}</svg>`;
}
function weeklyRate(pts) {
  const t = today(); const r = pts.filter(p => daysBetween(p.d, t) <= 28); if (r.length < 2 || daysBetween(r[0].d, r[r.length - 1].d) < 6) return null;
  const xs = r.map(p => daysBetween(r[0].d, p.d)), ys = r.map(p => p.kg); const mx = xs.reduce((a, b) => a + b) / xs.length, my = ys.reduce((a, b) => a + b) / ys.length;
  const b = xs.reduce((a, x, i) => a + (x - mx) * (ys[i] - my), 0) / xs.reduce((a, x) => a + (x - mx) ** 2, 0); return b * 7;
}
function renderProgresso() {
  const n = nd(); const pts = n.peso.slice(-90); const cur = pts[pts.length - 1]; const first = pts[0]; const rate = weeklyRate(pts); const t = metas(); const alvo = pnum(n.meta?.alvo);
  let h = topbar('dieta') + '<main class="wrap view">' + pageHead('Peso e semana', { eyebrow: 'Dieta' }) + `<section class="sec"><form id="pForm" class="row"><input class="inp num grow" id="npeso" inputmode="decimal" placeholder="Peso de hoje (kg)" value="${cur && cur.d === today() ? esc(String(cur.kg).replace('.', ',')) : ''}"><button type="submit" class="btn pri">Salvar peso</button></form><p class="tiny">Pese de manhã, em jejum, depois do banheiro. Olhe a tendência, não o dia.</p></section>`;
  h += `<section class="sec"><div class="stats"><div class="stat"><small>Atual</small><b class="num">${cur ? n1(cur.kg) : '–'}</b><span>kg</span></div><div class="stat"><small>Desde ${first ? fmtDate(first.d) : 'início'}</small><b class="num">${cur && first ? (cur.kg - first.kg > 0 ? '+' : '') + n1(cur.kg - first.kg) : '–'}</b><span>kg</span></div><div class="stat"><small>Ritmo</small><b class="num">${rate == null ? '–' : (rate > 0 ? '+' : '') + n1(rate)}</b><span>${rate == null ? 'kg/semana' : `kg/sem · ${n1(Math.abs(rate) / cur.kg * 100)}%`}</span></div></div>
  ${rate != null && n.meta && n.meta.obj === 'perder' && !n.meta.manual ? `<p class="sub" style="margin-top:8px">${rate > -cur.kg * 0.003 ? 'Perda abaixo do planejado nas últimas semanas. Confira se está registrando tudo antes de cortar mais calorias.' : rate < -cur.kg * 0.012 ? 'Perda mais rápida que 1% por semana. Vale subir um pouco as calorias para proteger o músculo.' : 'Ritmo dentro do planejado. Siga assim.'}</p>` : ''}
  <div class="card" style="margin-top:10px">${weightChart(pts, alvo)}</div></section>`;
  // Semana
  const end = ns.date && ns.date < today() ? ns.date : today(); const days = [...Array(7)].map((_, i) => addDays(end, i - 6));
  const rows = days.map(d => { const day = n.days[d]; const s = day ? sumItems(day.it) : [0, 0, 0, 0]; return { d, s, n: day ? day.it.length : 0, a: day ? day.agua || 0 : 0, tr: D.log.some(l => l.d === d) }; });
  const logged = rows.filter(r => r.n); const avg = k => logged.length ? logged.reduce((a, r) => a + r.s[k], 0) / logged.length : 0;
  const maxK = Math.max(t ? t.kcal * 1.3 : 0, ...rows.map(r => r.s[0]), 1);
  h += `<h3>Últimos 7 dias</h3><div class="card"><div class="wbars">${rows.map(r => { const k = r.s[0]; const off = t && r.n ? Math.abs(k - t.kcal) / t.kcal : 0; return `<div><div class="wb"><span class="${!r.n ? 'nil' : off <= 0.1 ? 'ok' : k > t?.kcal ? 'hi' : 'lo'}" style="height:${(k / maxK * 100).toFixed(1)}%"></span>${t ? `<i style="bottom:${(t.kcal / maxK * 100).toFixed(1)}%"></i>` : ''}</div><small>${DNAME[new Date(r.d + 'T12:00').getDay()]}${r.tr ? '<br>🏋' : ''}</small></div>`; }).join('')}</div>
  <p class="tiny" style="margin:8px 0 0">${t ? `A linha marca a meta de ${n0(t.kcal)} kcal. Verde: até 10% da meta.` : 'Defina sua meta para comparar.'} 🏋 = dia com treino.</p></div>
  <div class="stats" style="margin-top:10px;grid-template-columns:repeat(2,1fr)"><div class="stat"><small>Média de kcal</small><b class="num">${n0(avg(0))}</b><span>${logged.length} de 7 dias registrados</span></div><div class="stat"><small>Proteína média</small><b class="num">${n0(avg(1))} g</b><span>${t ? `meta ${t.p} g · ${logged.filter(r => r.s[1] >= t.p * 0.9).length} dias batidos` : ''}</span></div><div class="stat"><small>Carbo / gordura</small><b class="num">${n0(avg(2))} / ${n0(avg(3))}</b><span>g por dia</span></div><div class="stat"><small>Água média</small><b class="num">${n1(rows.reduce((a, r) => a + r.a, 0) / 7000)} L</b><span>${t ? `meta ${n1(t.agua / 1000)} L` : ''}</span></div></div>`;
  if (n.peso.length) h += `<h3>Registros de peso</h3><div class="card" style="padding:4px 16px">${n.peso.slice(-12).reverse().map(p => `<div class="row" style="padding:10px 0;border-bottom:1px solid var(--line)"><span class="grow"><b class="num">${n1(p.kg)} kg</b> <span class="sub">${fmtDate(p.d)}/${p.d.slice(2, 4)}</span></span><button type="button" class="icon-btn" data-dact="pdel-peso" data-d="${p.d}" aria-label="Apagar">${I.trash}</button></div>`).join('')}</div>`;
  return h + '</main>';
}

/* ---------- Dietas montadas ---------- */
function planCard(p, t) { const s = sumItems(p.it); return `<button type="button" class="wk-card dpl" data-dgo="p-${p.id}"><div class="row"><div class="grow"><h4>${esc(p.nome)}</h4><div class="sub">${p.it.length} alimentos · ${n0(s[0])} kcal · P ${n0(s[1])} · C ${n0(s[2])} · G ${n0(s[3])}</div></div>${I.chev}</div>${t ? `<div class="mb-b" style="margin-top:10px"><span style="transform:scaleX(${Math.min(1, s[0] / t.kcal)})"></span></div>` : ''}</button>`; }
function renderPlanos() {
  const n = nd(); const t = metas();
  let h = topbar('dieta') + '<main class="wrap view">' + pageHead('Minhas dietas', { eyebrow: 'Plano de refeições' }) + `<p class="sub" style="margin-top:12px">Monte a dieta uma vez (por exemplo, "Dia de treino" e "Dia de descanso") e aplique no diário com um toque. Depois é só ajustar o que mudou.</p>`;
  h += n.planos.length ? `<div class="stack">${n.planos.map(p => planCard(p, t)).join('')}</div>` : `<div class="empty">${I.edit}<p>Nenhuma dieta montada ainda.</p></div>`;
  return h + `<div class="stack" style="margin-top:14px"><button type="button" class="btn pri" data-dact="plan-new">${I.plus}Nova dieta</button></div></main>`;
}
function renderDietaPlano(id) {
  const n = nd(); const p = n.planos.find(x => x.id === id); if (!p) { setTimeout(() => go('dieta', 'planos'), 0); return ''; }
  const t = metas(); const tot = sumItems(p.it);
  let h = topbar('dieta" data-dto="planos') + '<main class="wrap view">' + pageHead(p.nome, { eyebrow: 'Montar dieta' }) + `<div class="field" style="margin-top:12px"><label for="pl-name">Nome da dieta</label><input class="inp" id="pl-name" maxlength="40" value="${esc(p.nome)}" data-plan="${p.id}"></div>
  <section class="sec">${summaryCard(tot, t)}</section>`;
  h += MEALS.map((m, mi) => { const its = p.it.filter(i => i.m === mi); return `<section class="meal"><div class="meal-h">${dMealIcon(mi)}<h4>${m}</h4><span class="num sub">${its.length ? n0(sumItems(its)[0]) + ' kcal' : ''}</span><button type="button" class="btn sm" data-dact="padd" data-m="${mi}">${I.plus}Adicionar</button></div>${its.map(i => itemRow(i, 'pitem')).join('')}</section>`; }).join('');
  h += `<div class="stack" style="margin-top:16px"><button type="button" class="btn pri" data-dact="plan-apply" data-id="${p.id}">${I.spark}Aplicar no diário de ${dLabel(ns.date || today()).toLowerCase()}</button><button type="button" class="btn" data-dact="plan-dup" data-id="${p.id}">${I.swap}Duplicar</button><button type="button" class="btn ghost danger" data-dact="plan-del" data-id="${p.id}">${I.trash}Excluir dieta</button></div>
  ${t ? `<p class="tiny" style="margin-top:10px">Diferença para a meta: ${n0(tot[0] - t.kcal)} kcal · proteína ${n0(tot[1] - t.p)} g.</p>` : ''}</main>`;
  return h;
}
function applyPlan(p, d) { const day = dayOf(d); p.it.forEach(i => day.it.push(Object.assign({}, i, { id: uid() }))); saveN(); }
function openApplyAsk() {
  const n = nd(), d = ns.date || today();
  $('shIn').innerHTML = `<div class="sh-h"><div class="grow"><span class="eyebrow">${dLabel(d)}</span><h3>Aplicar dieta</h3></div><button type="button" class="icon-btn" data-close aria-label="Fechar">${I.close}</button></div>
  ${dayOf(d, false).it.length ? '<p class="sub">Os alimentos da dieta são somados ao que já está registrado no dia.</p>' : ''}<div class="stack">${n.planos.map(p => { const s = sumItems(p.it); return `<button type="button" class="xr" data-dact="plan-apply" data-id="${p.id}" data-close-after="1"><div class="tx"><b>${esc(p.nome)}</b><small>${p.it.length} alimentos · ${n0(s[0])} kcal · P ${n0(s[1])} g</small></div>${I.plus}</button>`; }).join('')}</div>`;
  showSheet();
}

/* ---------- Card no Hoje ---------- */
function dietHojeCard() {
  if (!P) return ''; const n = nd(); const t = metas(); const day = n.days[today()]; const s = day ? sumItems(day.it) : [0, 0, 0, 0];
  if (!t) return `<section class="sec"><button type="button" class="card dcard" data-go="dieta"><div class="grow"><span class="eyebrow">Dieta</span><b>Monte sua dieta para trincar</b><small>Meta de calorias e proteína pelo seu objetivo, diário por refeição e água.</small></div>${I.chev}</button></section>`;
  return `<section class="sec"><button type="button" class="card dcard" data-go="dieta"><div class="ringw sm">${ring(s[0], t.kcal)}</div><div class="grow"><span class="eyebrow">Dieta de hoje</span><b class="num">${n0(s[0])} de ${n0(t.kcal)} kcal</b><small>Proteína ${n0(s[1])} de ${t.p} g · água ${n1((day?.agua || 0) / 1000)} L</small></div>${I.chev}</button></section>`;
}

/* ---------- Eventos ---------- */
document.addEventListener('click', ev => {
  if (!P) return;
  const g = ev.target.closest('[data-dgo]');
  if (g && !g.closest('[data-dact]')) { ev.stopImmediatePropagation(); closeSheet(); go('dieta', g.dataset.dgo === 'dieta' ? null : g.dataset.dgo); return; }
  const back = ev.target.closest('[data-dto]'); if (back) { ev.stopImmediatePropagation(); go('dieta', back.dataset.dto); return; }
  const b = ev.target.closest('[data-dact]'); if (!b) return;
  const a = b.dataset.dact, ds = b.dataset, n = nd(), d = ns.date || today();
  switch (a) {
    case 'day': ns.date = +ds.v === 0 ? today() : addDays(d, +ds.v); render(); break;
    case 'add': openPicker({ t: 'd', d, m: +ds.m }); break;
    case 'padd': openPicker({ t: 'p', id: st.arg.slice(2), m: +ds.m }); break;
    case 'pcat': { const i = +ds.v; ns.cat = ns.cat === i ? null : i; const l = $('nlist'); if (l) l.innerHTML = nlistHtml(); break; }
    case 'ptab': ns.tab = ds.v; drawPicker(); if (ds.v === 'busca') $('nq')?.focus(); break;
    case 'pick': { const ref = ds.ref; const f = food(ref) || (ref[0] === 'o' ? offCache[ref.slice(1)] : null); if (f) { if (ns.target.t === 'p' && $('pmeal')) ns.target.m = +$('pmeal').value; openPortion(f); } break; }
    case 'pback': drawPicker(); break;
    case 'item': case 'pitem': { if (a === 'item') ns.target = { t: 'd', d, m: 0 }; else ns.target = { t: 'p', id: st.arg.slice(2), m: 0 }; const it = itemList().find(x => x.id === ds.id); if (!it) break; const f = food(it.r) || { r: it.r, n: it.n, s: '', v: it.v, por: it.ul ? [[it.ul, it.g / it.q]] : [], u: it.uu }; openPortion(f, it); break; }
    case 'psave': savePortion(); break;
    case 'pdel': { const list = itemList(); const i = list.findIndex(x => x.id === ns.item.id); if (i >= 0) list.splice(i, 1); saveN(); closeSheet(); render(); break; }
    case 'cnew': openCustom(null); break;
    case 'cedit': openCustom(ds.id); break;
    case 'cdel': { if (!confirmSoft(b, 'Toque de novo para excluir')) return; n.custom = n.custom.filter(c => c.id !== ds.id); saveN(); ns.tab = 'meus'; drawPicker(); break; }
    case 'scan': scanBarcode(); break;
    case 'agua': { const day = dayOf(d); day.agua = Math.max(0, (day.agua || 0) + +ds.v); saveN(); const y = scrollY; render(); scrollTo(0, y); break; }
    case 'copy-meal': { const y = n.days[addDays(d, -1)]; const day = dayOf(d); y.it.filter(i => i.m === +ds.m).forEach(i => day.it.push(Object.assign({}, i, { id: uid() }))); saveN(); const sy = scrollY; render(); scrollTo(0, sy); toast('Refeição copiada de ontem.'); break; }
    case 'copy-day': { const y = n.days[addDays(d, -1)]; if (!y) break; if (dayOf(d, false).it.length && !confirmSoft(b, 'Toque de novo: soma ao que já está no dia')) return; const day = dayOf(d); y.it.forEach(i => day.it.push(Object.assign({}, i, { id: uid() }))); saveN(); render(); toast('Dia anterior copiado.'); break; }
    case 'save-plan': { const p = { id: uid(), nome: 'Dieta de ' + fmtDate(d), it: dayOf(d).it.map(i => Object.assign({}, i, { id: uid() })) }; n.planos.push(p); saveN(); go('dieta', 'p-' + p.id); toast('Dia salvo como dieta. Dê um nome a ela.'); break; }
    case 'apply-ask': openApplyAsk(); break;
    case 'plan-new': { const p = { id: uid(), nome: n.planos.length ? 'Dieta ' + (n.planos.length + 1) : 'Dia de treino', it: [] }; n.planos.push(p); saveN(); go('dieta', 'p-' + p.id); break; }
    case 'plan-apply': { const p = n.planos.find(x => x.id === ds.id); if (!p) break; if (!p.it.length) { toast('Essa dieta ainda está vazia.'); break; } applyPlan(p, d); closeSheet(); go('dieta'); toast(`${p.nome} aplicada em ${dLabel(d).toLowerCase()}.`); break; }
    case 'plan-dup': { const p = n.planos.find(x => x.id === ds.id); const c = { id: uid(), nome: p.nome + ' (cópia)', it: p.it.map(i => Object.assign({}, i, { id: uid() })) }; n.planos.push(c); saveN(); go('dieta', 'p-' + c.id); break; }
    case 'plan-del': { if (!confirmSoft(b, 'Toque de novo para excluir')) return; n.planos = n.planos.filter(x => x.id !== ds.id); saveN(); go('dieta', 'planos'); break; }
    case 'mset': { const m = readMetaForm(); const v = ds.v; m[ds.k] = isNaN(+v) ? v : +v; const y = scrollY; $('app').innerHTML = renderMetasKeep(m); scrollTo(0, y); updMetaRes(); break; }
    case 'pdel-peso': { if (!confirmSoft(b, '?')) return; n.peso = n.peso.filter(p => p.d !== ds.d); saveN(); render(); break; }
  }
});
function renderMetasKeep(m) { const n = nd(); const keep = n.meta; n.meta = m; const h = renderMetas(true); n.meta = keep; ns.mdraft = m; return h; }
document.addEventListener('input', e => {
  const t = e.target; if (!P) return;
  if (t.id === 'nq') { ns.q = t.value; const l = $('nlist'); if (l) l.innerHTML = nlistHtml(); return; }
  if (t.id === 'nqty') { updPortion(); return; }
  if (t.closest && t.closest('#mForm')) { updMetaRes(); return; }
  if (t.dataset.plan) { const p = nd().planos.find(x => x.id === t.dataset.plan); if (p) { p.nome = t.value || 'Dieta'; saveN(); const h1 = document.querySelector('.ph h1'); if (h1) h1.textContent = p.nome; } }
});
document.addEventListener('change', e => {
  const t = e.target; if (!P) return;
  if (t.id === 'nunit') { const f = ns.food, u = +t.value; const q = $('nqty'); if (q) q.value = u ? '1' : String(Math.round(portionGrams().g || 100)); updPortion(); }
  if (t.id === 'pmeal' && ns.target) ns.target.m = +t.value;
  if (t.id === 'm-man') { const el = $('mman'); if (el) el.hidden = !t.checked; }
});
document.addEventListener('submit', e => {
  const t = e.target; if (!P) return;
  if (t.id === 'offForm') { e.preventDefault(); const q = $('noq').value.trim(); if (q.length >= 2) offSearch(q); }
  if (t.id === 'barForm') { e.preventDefault(); offBarcode($('nbar').value); }
  if (t.id === 'cForm') { e.preventDefault(); saveCustom(t); }
  if (t.id === 'mForm') { e.preventDefault(); saveMetas(); }
  if (t.id === 'pForm') { e.preventDefault(); const kg = pnum($('npeso').value); if (!(kg > 30 && kg < 300)) { toast('Digite o peso em kg.'); return; } logPeso(kg); const na = evCheck(); toast('Peso salvo.' + evAchTxt(na)); render(); }
});
