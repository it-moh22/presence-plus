// The residence's own schedule (Horaire), its safeguards, the training capsules and the hiring file.
// Shared by the browser (live warnings while the scheduling agent builds the schedule) and the server (which enforces them).
//
// Safeguards when a shift is assigned (checkShift):
//   conge      block  an approved absence request (feuille jaune) covers the date: the dates are locked
//   conge_att  warn   an absence request for that date is still waiting for a decision
//   dossier    block  the hiring file is not complete (tax forms, emergency contact, confidentiality, void cheque)
//   double     block  the employee already works a shift that overlaps
//   formation  block  (or warn, per the residence's rules) a capsule required for a night shift, medication or a specialized unit is not watched
//   ts         warn   the week goes past the residence's limit (40 h by default): overtime at 1.5x
//   repos      warn   less rest than the residence's minimum between two shifts (e.g. soir then jour)
// Floor coverage (coverage): minimum headcount per job for each shift; a slot below it is shown in red.

export const QUARTS = ['nuit', 'jour', 'soir'];
// a night shift is dated by the evening it starts
export const QDEF = { nuit: { start: '23:00', end: '07:00' }, jour: { start: '07:00', end: '15:00' }, soir: { start: '15:00', end: '23:00' } };
export const QLABEL = { nuit: 'Nuit', jour: 'Jour', soir: 'Soir' };
// what a shift involves beyond the floor: each needs its own training
export const TASKS = ['meds', 'unite'];
export const DEFAULT_RULES = {
  maxWeek: 40, // hours in a week (Sunday to Saturday) before overtime
  minRest: 12, // hours of rest between two shifts (a soir then a jour leaves only 8 h)
  training: 'block', // 'block' or 'warn' when a required capsule is missing
  ratios: { nuit: { PAB: 2, 'Inf. Aux.': 1 }, jour: { PAB: 2, 'Inf. Aux.': 1 }, soir: { PAB: 2, 'Inf. Aux.': 1 } },
};
export const LEVEL = { conge: 'block', dossier: 'block', double: 'block', conge_att: 'warn', ts: 'warn', repos: 'warn' };

export function rulesOf(r) {
  const x = r && typeof r === 'object' ? r : {};
  const num = (v, d, lo, hi) => (Number.isFinite(+v) && +v >= lo && +v <= hi ? +v : d);
  const ratios = {};
  for (const q of QUARTS) {
    ratios[q] = {};
    const src = x.ratios && typeof x.ratios[q] === 'object' ? x.ratios[q] : DEFAULT_RULES.ratios[q];
    for (const [k, v] of Object.entries(src || {})) if (k && Number.isFinite(+v) && +v > 0) ratios[q][String(k).slice(0, 30)] = Math.min(50, Math.round(+v));
  }
  return { maxWeek: num(x.maxWeek, DEFAULT_RULES.maxWeek, 10, 80), minRest: num(x.minRest, DEFAULT_RULES.minRest, 0, 24), training: x.training === 'warn' ? 'warn' : 'block', ratios };
}

/* ---------- dates and hours ---------- */
const P = s => s.split('-').map(Number);
export const dayMs = ymd => { const [y, m, d] = P(ymd); return Date.UTC(y, m - 1, d); };
export const addDays = (ymd, n) => new Date(dayMs(ymd) + n * 864e5).toISOString().slice(0, 10);
export const dow = ymd => new Date(dayMs(ymd)).getUTCDay();
export const weekStart = ymd => addDays(ymd, -dow(ymd)); // Sunday
const hm = s => { const [h, m] = s.split(':').map(Number); return h * 36e5 + m * 6e4; };
export function span(sh) {
  const q = QDEF[sh.quart], a = dayMs(sh.date) + hm(q.start);
  let b = dayMs(sh.date) + hm(q.end);
  if (b <= a) b += 864e5;
  return [a, b];
}
export const hoursOf = sh => (span(sh)[1] - span(sh)[0]) / 36e5;
const live = s => s.status !== 'absent';

// hours worked in the Sunday-to-Saturday week of a date
export function weekHours(userId, date, shifts, skipId) {
  const w = weekStart(date), e = addDays(w, 7);
  return shifts.filter(s => s.userId === userId && s.id !== skipId && live(s) && s.date >= w && s.date < e).reduce((n, s) => n + hoursOf(s), 0);
}

/* ---------- absences (feuilles jaunes) ---------- */
// { userId, du, au, ok (approved by the director) | pending, docId, at (submitted), nature }
export const NATURES = [['n_vac', 'vac'], ['n_maladie', 'mal'], ['n_conge', 'parental'], ['n_sociaux', 'sociaux'], ['n_remun', 'remun'], ['n_sanssolde', 'sanssolde'], ['n_ferie', 'ferie'], ['n_banque', 'banque'], ['n_autre', 'autre'], ['n_paievac', 'paievac']];
export function leavesFrom(docs) {
  const out = [];
  for (const d of docs || []) {
    if (d.type !== 'jaune') continue;
    const v = d.values || d.vals || {};
    if (!v.du) continue;
    const dirSigned = ['a_classer', 'classe'].includes(d.status);
    const nature = (NATURES.find(([k]) => v[k]) || [, 'autre'])[1];
    const base = { userId: d.employeeId || d.employee_id, du: v.du, au: v.au || v.du, docId: d.id, at: d.createdAt || d.created_at, nature };
    if (dirSigned && v.decision === 'Acceptée') out.push({ ...base, ok: true });
    else if (['a_valider', 'a_signer_dir'].includes(d.status) && v.decision !== 'Refusée') out.push({ ...base, pending: true });
  }
  return out;
}
export const leaveOn = (leaves, userId, date) => leaves.filter(l => l.userId === userId && l.du <= date && l.au >= date);

// days of leave taken this year, by kind, from approved requests (vacation and sick days count against the bank)
const num = v => parseFloat(String(v ?? '').replace(',', '.')) || 0;
export function leaveBalance(docs, userId, bank, year) {
  const b = { vac: Number.isFinite(+bank?.vac) ? +bank.vac : 10, mal: Number.isFinite(+bank?.mal) ? +bank.mal : 2 };
  const used = { vac: 0, mal: 0 }, pend = { vac: 0, mal: 0 };
  for (const d of docs || []) {
    const v = d.values || d.vals || {};
    if (d.type !== 'jaune' || (d.employeeId || d.employee_id) !== userId || !String(v.du || '').startsWith(String(year))) continue;
    const ok = ['a_classer', 'classe'].includes(d.status) && v.decision === 'Acceptée', wait = ['a_valider', 'a_signer_dir'].includes(d.status) && v.decision !== 'Refusée';
    if (!ok && !wait) continue;
    const add = (k, n) => { (ok ? used : pend)[k] += n; };
    if (v.n_vac) add('vac', num(v.j_vac) || num(v.nb_total));
    if (v.n_maladie) add('mal', num(v.j_maladie) || num(v.nb_total));
  }
  return { bank: b, used, pend, left: { vac: b.vac - used.vac, mal: b.mal - used.mal } };
}

/* ---------- training capsules ---------- */
// services: who sees it (empty = everyone); postes: limited to these jobs; locks: the shifts it is required for (nuit, meds, unite)
export const CAPSULES = [
  { id: 'c-pci', title: 'PCI : hygiène des mains et prévention des infections', cat: 'PCI', dur: 240, icon: 'hands', color: '#0b7a70', services: ['Soins', 'Entretien', 'Ménage', 'Buanderie', 'Serv. alimentaire'], locks: ['nuit', 'meds', 'unite'] },
  { id: 'c-pdsb', title: 'PDSB : leviers et transferts sécuritaires', cat: 'PDSB', dur: 300, icon: 'lift', color: '#1a62d6', services: ['Soins'], locks: ['nuit', 'unite'] },
  { id: 'c-nuit', title: 'Quart de nuit : rondes, chutes et évacuation', cat: 'Nuit', dur: 210, icon: 'moon', color: '#3b3f9e', services: [], locks: ['nuit'] },
  { id: 'c-meds', title: 'Distribution des médicaments (Loi 90)', cat: 'Médicaments', dur: 270, icon: 'pill', color: '#6a3fd4', services: ['Soins'], postes: ['Loi 90', 'Inf. Aux.', 'Inf.'], locks: ['meds'] },
  { id: 'c-unite', title: 'Unité prothétique : approche et errance', cat: 'Unité spécialisée', dur: 240, icon: 'heart', color: '#b0306a', services: ['Soins'], locks: ['unite'] },
  { id: 'c-simdut', title: 'SIMDUT 2015 : produits dangereux', cat: 'SIMDUT', dur: 180, icon: 'flask', color: '#d4520c', services: ['Entretien', 'Ménage', 'Buanderie', 'Maintenance', 'Soins'], locks: ['unite'] },
  { id: 'c-mapaq', title: 'Hygiène et salubrité alimentaires', cat: 'Cuisine', dur: 240, icon: 'chef', color: '#16803c', services: ['Serv. alimentaire'], locks: [] },
  { id: 'c-allerg', title: 'Allergies et textures modifiées', cat: 'Cuisine', dur: 150, icon: 'alert', color: '#a05400', services: ['Serv. alimentaire'], locks: [] },
  { id: 'c-plateaux', title: 'Étiquetage des plateaux', cat: 'Cuisine', dur: 60, icon: 'tray', color: '#0e7490', services: ['Serv. alimentaire'], locks: [] },
  { id: 'c-cadenas', title: 'Cadenassage et sécurité des équipements', cat: 'Maintenance', dur: 180, icon: 'lock', color: '#475569', services: ['Maintenance'], locks: [] },
  { id: 'c-confid', title: 'Confidentialité et respect des résidents', cat: 'Tous', dur: 120, icon: 'shield', color: '#0e2a4b', services: [], locks: [] },
  { id: 'c-maltr', title: 'Bientraitance : reconnaître et signaler la maltraitance', cat: 'Tous', dur: 180, icon: 'hand', color: '#7c3aed', services: [], locks: [] },
];
export const LOCK_LABEL = { nuit: 'Quart de nuit', meds: 'Distribution des médicaments', unite: 'Unité spécialisée' };
export const capFor = (c, hr) => (!c.services?.length || c.services.includes(hr?.service)) && (!c.postes?.length || c.postes.includes(hr?.poste));
// the capsules a shift requires for this employee: the ones of their job that unlock the night, medication or specialized-unit work
export const shiftNeeds = sh => [...(sh.quart === 'nuit' ? ['nuit'] : []), ...(sh.tasks || []).filter(t => TASKS.includes(t))];
export function missingFor(sh, hr, caps, watched) {
  const need = shiftNeeds(sh);
  if (!need.length) return [];
  return caps.filter(c => (c.locks || []).some(l => need.includes(l)) && capFor(c, hr) && !watched?.[c.id]);
}

/* ---------- the hiring file ---------- */
export const ONB = ['urgence', 'impots', 'confid', 'cheque'];
export const onbDone = (hr, k) => !!hr?.onb?.[k]?.at;
export const onbCount = hr => ONB.filter(k => onbDone(hr, k)).length;
export const ready = hr => onbCount(hr) === ONB.length;
export const CONFID_TEXT = [
  'Je m’engage à garder confidentiels tous les renseignements personnels, médicaux et familiaux des résidents, ainsi que ceux de mes collègues, dont je prends connaissance dans le cadre de mon travail.',
  'Je ne discute pas de la situation d’un résident en dehors des personnes qui participent à ses soins, et jamais dans un lieu public ni sur les réseaux sociaux.',
  'Je ne prends aucune photo ni vidéo des résidents, de leurs chambres ou de leurs dossiers.',
  'Je comprends que cet engagement demeure en vigueur après la fin de mon emploi et que tout manquement peut entraîner des mesures disciplinaires, jusqu’au congédiement.',
];

/* ---------- the checks ---------- */
// ctx: { hr (employee file), shifts (the employee's shifts, any order), leaves (leavesFrom), caps, watched { capId: at }, rules }
export function checkShift(sh, ctx) {
  const R = rulesOf(ctx.rules), out = [];
  const add = (code, p = {}, level = LEVEL[code]) => out.push({ code, level, ...p });
  const mine = (ctx.shifts || []).filter(s => s.userId === sh.userId && s.id !== sh.id && live(s));
  for (const l of leaveOn(ctx.leaves || [], sh.userId, sh.date)) add(l.ok ? 'conge' : 'conge_att', { docId: l.docId, du: l.du, au: l.au, nature: l.nature });
  if (!ready(ctx.hr)) add('dossier', { n: onbCount(ctx.hr), of: ONB.length });
  const [a, b] = span(sh);
  let rest = null;
  for (const s of mine) {
    const [c, d] = span(s);
    if (c < b && a < d) { add('double', { date: s.date, quart: s.quart }); continue; }
    const gap = c >= b ? (c - b) / 36e5 : (a - d) / 36e5;
    if (gap < R.minRest && (rest == null || gap < rest.h)) rest = { h: gap, date: s.date, quart: s.quart };
  }
  if (rest) add('repos', { h: Math.round(rest.h * 10) / 10, min: R.minRest, date: rest.date, quart: rest.quart });
  const miss = missingFor(sh, ctx.hr, ctx.caps || CAPSULES, ctx.watched || {});
  if (miss.length) add('formation', { caps: miss.map(c => c.id), titles: miss.map(c => c.title), needs: shiftNeeds(sh) }, R.training);
  const wk = weekHours(sh.userId, sh.date, mine) + hoursOf(sh);
  if (wk > R.maxWeek) add('ts', { h: wk, max: R.maxWeek, over: wk - R.maxWeek });
  return out;
}
export const blocks = list => list.filter(x => x.level === 'block');
export const warns = list => list.filter(x => x.level === 'warn');

// headcount per job on a shift, against the minimum; { need, have, short: [{ poste, miss }] }
export function coverage(date, quart, shifts, posteOf, rules) {
  const need = rulesOf(rules).ratios[quart] || {}, have = {};
  for (const s of shifts) if (s.date === date && s.quart === quart && live(s)) { const p = posteOf(s.userId) || '—'; have[p] = (have[p] || 0) + 1; }
  const short = Object.entries(need).filter(([p, n]) => (have[p] || 0) < n).map(([p, n]) => ({ poste: p, miss: n - (have[p] || 0) }));
  return { need, have, short, total: Object.values(have).reduce((a, b) => a + b, 0), min: Object.values(need).reduce((a, b) => a + b, 0) };
}
