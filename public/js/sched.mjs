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
  ratios: { nuit: { PAB: 2, 'Inf.': 1 }, jour: { PAB: 2, 'Inf. Aux.': 1 }, soir: { PAB: 2, 'Inf. Aux.': 1 } },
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

/* ---------- classroom and external training (the training calendar and the summary register) ----------
   Sessions are planned in the calendar; an employee marked present gets the training in their file, with its expiry.
   req: the services it is required for ('all' = everyone, null = optional); valid: months before a refresher (0 = never). */
export const TRAIN_TYPES = [
  { id: 'rcr', label: 'RCR et secourisme général', short: 'RCR / Secourisme', req: ['Soins'], valid: 36, color: '#d92d20' },
  { id: 'pdsb', label: 'PDSB : déplacement sécuritaire des bénéficiaires', short: 'PDSB', req: ['Soins'], valid: 36, color: '#1a62d6' },
  { id: 'aprpa', label: 'Formation de base des préposés en RPA', short: 'Formation PAB RPA', req: ['Soins'], postes: ['PAB'], valid: 0, color: '#0b7a70' },
  { id: 'meds', label: 'Administration des médicaments (actes délégués)', short: 'Médicaments', req: null, valid: 0, color: '#6a3fd4' },
  { id: 'maltr', label: 'Lutte contre la maltraitance envers les aînés', short: 'Maltraitance', req: 'all', valid: 0, color: '#7c3aed' },
  { id: 'feu', label: 'Sécurité incendie et exercice d’évacuation', short: 'Incendie', req: 'all', valid: 12, color: '#d4520c' },
  { id: 'pci', label: 'Prévention et contrôle des infections (en salle)', short: 'PCI', req: null, valid: 0, color: '#16803c' },
  { id: 'autre', label: 'Autre formation', short: 'Autre', req: null, valid: 0, color: '#475569' },
];
export const ttype = id => TRAIN_TYPES.find(x => x.id === id) || TRAIN_TYPES[TRAIN_TYPES.length - 1];
export const ttReq = (tt, hr) => (tt.req === 'all' || (Array.isArray(tt.req) && tt.req.includes(hr?.service))) && (!tt.postes || tt.postes.includes(hr?.poste));
export const addMonths = (ymd, n) => { const [y, m, d] = P(ymd); const t = new Date(Date.UTC(y, m - 1 + n, 1)); const last = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate(); t.setUTCDate(Math.min(d, last)); return t.toISOString().slice(0, 10); };
// where one employee stands for one training type, from the sessions they attended or are invited to:
// ok (up to date), soon (expires within 60 days), exp (expired), todo (required, never done), plan (only planned), na (not required, never done)
export function ttState(tt, hr, uid, sessions, today) {
  const mine = sessions.filter(s => (s.type || 'autre') === tt.id);
  const done = mine.filter(s => s.attendance?.[uid] === 'present' && s.date <= today).sort((a, b) => b.date.localeCompare(a.date));
  const next = mine.filter(s => s.date >= today && (s.invited || []).includes(uid) && s.attendance?.[uid] !== 'absent').sort((a, b) => a.date.localeCompare(b.date))[0] || null;
  const last = done[0] || null;
  if (last) {
    const months = last.valid != null ? +last.valid : tt.valid, exp = months ? addMonths(last.date, months) : null;
    const state = !exp ? 'ok' : exp < today ? 'exp' : exp <= addDays(today, 60) ? 'soon' : 'ok';
    return { state, last, exp, next };
  }
  return { state: next ? 'plan' : ttReq(tt, hr) ? 'todo' : 'na', last: null, exp: null, next };
}

/* ---------- the hiring file ---------- */
export const ONB = ['urgence', 'impots', 'confid', 'cheque'];
export const onbDone = (hr, k) => !!hr?.onb?.[k]?.at;
export const onbCount = hr => ONB.filter(k => onbDone(hr, k)).length;
export const ready = hr => onbCount(hr) === ONB.length;

/* ---------- a new hire's first steps (account made with the hiring QR code) ----------
   Until they are done, the new employee sees only these steps: the hiring file, then the basic capsules of their job.
   HIRE_CAPS: the capsules every new hire watches when they are meant for their service or job (capFor). */
export const HIRE_CAPS = ['c-confid', 'c-maltr', 'c-pci', 'c-pdsb', 'c-simdut', 'c-mapaq', 'c-cadenas'];
export function hireCaps(hr, caps) { return HIRE_CAPS.map(id => caps.find(c => c.id === id)).filter(c => c && capFor(c, hr)); }
// pin: { need: the residence punches at a kiosk, has: the employee chose their PIN } (the user's rule: right after the void cheque)
export function firstSteps(hr, caps, watched, pin = {}) {
  const list = hireCaps(hr, caps), seen = list.filter(c => watched?.[c.id]).length;
  const fileDone = ready(hr), capsDone = seen === list.length, pinDone = !pin.need || !!pin.has;
  return { on: !!hr?.newHire && !(fileDone && pinDone && capsDone), fileDone, pinNeed: !!pin.need, pinDone, capsDone, caps: list, seen, file: onbCount(hr), fileOf: ONB.length };
}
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

/* ---------- the feuille de répartition (the agent's daily sheet, one per quart for Soins, plus the general one) ----------
   The paper sheet the scheduling agents fill in Excel: one row per post (service, quart, floor/schedule), the regular
   employee and their signature, "contingence", the internal replacement of an absence, the agency replacement
   (planned or not), the requester's signature, then the temporary additions (accompaniment, training, orientation,
   emergency) and, at night, the CNESST temporary assignments.
   A slot: { id, sec: 'soins' | 'gen', quart, service (the label on the sheet), etage (floor / schedule), postes (jobs that
   can hold it; empty = anyone of the service), serv (the employee service), secteur ('RPA' | 'CHSLD' | ''),
   when ('all' | 'fds' weekends only | 'sem' weekdays only), opt (a manager's line: never "to fill"), tasks } */
export const SECS = ['jour', 'soir', 'nuit', 'gen']; // the four sheets: Soins jour, soir, nuit, then the general one (orange)
export const MOTIFS = ['acc_ri', 'acc_chsld', 'formation', 'orientation', 'urgence'];
const S_ = (id, sec, quart, service, etage, postes, serv, secteur, more = {}) => ({ id, sec, quart, service, etage, postes, serv, secteur, when: 'all', opt: false, tasks: /loi 90/i.test(etage) ? ['meds'] : [], ...more });
// RI and RPA are one section (user, 2026-12-18): the posts read « PAB RI-RPA (floor) »; the ids keep the old labels so saved sheets still match
export const riRpa = v => String(v || '').replace(/\bPAB-(?:RI|RPA)\b/g, 'PAB RI-RPA').replace(/(\s-\s)RPA\b/g, '$1RI-RPA');
const pab = (q, i, service, etage, sect) => S_(`${q[0]}-${service.replace(/[^a-z0-9]/gi, '').toLowerCase()}-${i}`, 'soins', q, riRpa(service), etage, /loi 90/i.test(etage) ? ['Loi 90'] : ['PAB', 'Loi 90'], 'Soins', sect);
const gen = (id, service, quart, serv, more = {}) => S_('g-' + id, 'gen', quart, service, '', [], serv, '', more);
export const DEFAULT_SLOTS = [
  S_('j-dsi', 'soins', 'jour', 'DSI', '', [], 'Soins', '', { opt: true, when: 'sem' }),
  S_('j-chef', 'soins', 'jour', 'Chef unité', '', [], 'Soins', '', { opt: true, when: 'sem' }),
  S_('j-coord', 'soins', 'jour', 'Coordo - soins', '', ['Coord.', 'Inf.'], 'Soins', '', { when: 'fds' }),
  S_('j-inf', 'soins', 'jour', 'Infirmière CHSLD', '', ['Inf.'], 'Soins', 'CHSLD'),
  S_('j-infaux', 'soins', 'jour', 'Inf. Aux. CHSLD', '', ['Inf. Aux.'], 'Soins', 'CHSLD', { tasks: ['meds'] }),
  pab('jour', 1, 'PAB-RI (2e)', 'Loi 90 A', 'RPA'), pab('jour', 2, 'PAB-RI (2e)', 'Loi 90 B', 'RPA'), pab('jour', 3, 'PAB-RI (2e)', 'Volante', 'RPA'),
  pab('jour', 1, 'PAB-CHSLD (4e)', '', 'CHSLD'), pab('jour', 2, 'PAB-CHSLD (4e)', '', 'CHSLD'), pab('jour', 3, 'PAB-CHSLD (4e)', '', 'CHSLD'), pab('jour', 4, 'PAB-CHSLD (4e)', '', 'CHSLD'), pab('jour', 5, 'PAB-CHSLD (4e)', '', 'CHSLD'),
  pab('jour', 1, 'PAB-RI (5e)', 'Aile A', 'RPA'), pab('jour', 2, 'PAB-RI (5e)', 'Loi 90 A+B', 'RPA'), pab('jour', 3, 'PAB-RI (5e)', 'Aile B', 'RPA'),
  pab('jour', 1, 'PAB-RI (RDC)', 'Loi 90', 'RPA'), pab('jour', 1, 'PAB-RPA (6e)', 'Loi 90 6e', 'RPA'), pab('jour', 2, 'PAB-RPA (6e)', '', 'RPA'),
  S_('s-coord', 'soins', 'soir', 'Coordo - soins', '', ['Coord.', 'Inf.'], 'Soins', ''),
  S_('s-infaux', 'soins', 'soir', 'Inf. Aux. CHSLD', '', ['Inf. Aux.'], 'Soins', 'CHSLD', { tasks: ['meds'] }),
  S_('s-inf', 'soins', 'soir', 'Infirmière CHSLD', '', ['Inf.'], 'Soins', 'CHSLD'),
  pab('soir', 1, 'PAB-RI (2e)', 'Loi 90 A', 'RPA'), pab('soir', 2, 'PAB-RI (2e)', 'Loi 90 B', 'RPA'), pab('soir', 3, 'PAB-RI (2e)', 'Volante', 'RPA'),
  pab('soir', 1, 'PAB-CHSLD (4e)', '', 'CHSLD'), pab('soir', 2, 'PAB-CHSLD (4e)', '', 'CHSLD'), pab('soir', 3, 'PAB-CHSLD (4e)', '', 'CHSLD'), pab('soir', 4, 'PAB-CHSLD (4e)', '', 'CHSLD'),
  pab('soir', 1, 'PAB-RI (5e)', 'Aile A', 'RPA'), pab('soir', 2, 'PAB-RI (5e)', 'Loi 90 A+B', 'RPA'), pab('soir', 3, 'PAB-RI (5e)', 'Aile B', 'RPA'),
  pab('soir', 1, 'PAB-RI (RDC)', 'Loi 90 RDC', 'RPA'), pab('soir', 1, 'PAB-RPA (6e)', '', 'RPA'), pab('soir', 2, 'PAB-RPA (6e)', '', 'RPA'),
  S_('n-inf', 'soins', 'nuit', 'Infirmière CHSLD', '', ['Inf.'], 'Soins', 'CHSLD'),
  S_('n-coord', 'soins', 'nuit', 'Coordo - soins', '', ['Coord.', 'Inf.'], 'Soins', ''),
  pab('nuit', 1, 'PAB-RI (2e)', '', 'RPA'), pab('nuit', 1, 'PAB-CHSLD', '', 'CHSLD'), pab('nuit', 1, 'PAB-RI (5e)', '', 'RPA'), pab('nuit', 1, 'PAB-RI (RDC)', '', 'RPA'), pab('nuit', 1, 'PAB-RPA (6e)', '', 'RPA'),
  gen('dg', 'DG', 'jour', 'Administration', { opt: true, when: 'sem' }),
  gen('adm-rh', 'Adjoint(e) admin & RH', 'jour', 'Administration', { when: 'sem' }),
  gen('adm-hor', 'Adjointe admin - Horaires', 'jour', 'Administration', { when: 'sem' }),
  gen('adm-rec', 'Adjointe à la réception', 'jour', 'Administration', { when: 'sem' }),
  gen('adm-chsld', 'Adjointe CHSLD', 'jour', 'Administration', { when: 'sem' }),
  gen('rec-fds', 'Réceptionniste FDS', 'jour', 'Administration', { when: 'fds' }),
  gen('buand', 'Préposé buanderie', 'jour', 'Buanderie'),
  gen('buand-chsld', 'Préposé buanderie CHSLD', 'jour', 'Buanderie'),
  gen('alim', 'Aide-générale alimentaire', 'jour', 'Serv. alimentaire'),
  gen('alim-plonge', 'Aide-générale alimentaire (Plonge)', 'jour', 'Serv. alimentaire'),
  gen('alim-serv', 'Aide-générale alimentaire (serveuse)', 'jour', 'Serv. alimentaire'),
  gen('alim-tech', 'Technicienne alimentaire', 'jour', 'Serv. alimentaire', { when: 'sem' }),
  gen('men-rdc', 'Préposé entretien ménager RDC, SS', 'jour', 'Ménage'),
  gen('men-56', 'Préposé entretien ménager 5, 6', 'jour', 'Ménage'),
  gen('men-3a', 'Préposé entretien ménager 3', 'jour', 'Ménage'),
  gen('men-3b', 'Préposé entretien ménager 3', 'jour', 'Ménage'),
  gen('men-4', 'Préposé entretien ménager 4', 'jour', 'Ménage'),
  gen('men-26', 'Préposé entretien ménager 2, 6', 'jour', 'Ménage'),
  gen('maint', 'Responsable maintenance', 'jour', 'Maintenance', { when: 'sem' }),
  gen('loisirs', 'Responsable des loisirs', 'jour', 'Administration', { when: 'sem' }),
  gen('rec-soir', 'Réceptionniste Soir', 'soir', 'Administration'),
  gen('buand-soir', 'Préposé buanderie Soir', 'soir', 'Buanderie'),
  gen('alim-soir', 'Aide-générale alimentaire (serveuse)', 'soir', 'Serv. alimentaire'),
  gen('men-soir', 'Préposé entretien ménager 3', 'soir', 'Ménage'),
  gen('maint-fds', 'Préposé maintenance FDS', 'jour', 'Maintenance', { when: 'fds' }),
];
const s80 = (v, n = 80) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
export function slotsOf(list) {
  if (!Array.isArray(list) || !list.length) return DEFAULT_SLOTS;
  const seen = new Set(), out = [];
  for (const x of list.slice(0, 300)) {
    if (!x || typeof x !== 'object') continue;
    const id = s80(x.id, 40).replace(/[^a-z0-9_-]/gi, '') || 'x' + out.length;
    if (seen.has(id)) continue;
    seen.add(id);
    out.push({ id, sec: x.sec === 'gen' ? 'gen' : 'soins', quart: QUARTS.includes(x.quart) ? x.quart : 'jour', service: riRpa(s80(x.service)) || '—', etage: s80(x.etage, 40),
      postes: Array.isArray(x.postes) ? x.postes.map(p => s80(p, 30)).filter(Boolean).slice(0, 6) : [], serv: s80(x.serv, 40), secteur: ['RPA', 'CHSLD'].includes(x.secteur) ? x.secteur : '',
      when: ['fds', 'sem'].includes(x.when) ? x.when : 'all', opt: x.opt === true, tasks: Array.isArray(x.tasks) ? x.tasks.filter(t => TASKS.includes(t)) : [] });
  }
  return out.length ? out : DEFAULT_SLOTS;
}
// the sheet a slot is on: 'jour' | 'soir' | 'nuit' for Soins, 'gen' for the general one
export const secOf = sl => (sl.sec === 'gen' ? 'gen' : sl.quart);
export const isWeekend = date => [0, 6].includes(dow(date));
// is the post needed that day (weekend-only lines are not needed on weekdays, and the other way round)
export const slotNeeded = (sl, date) => !sl.opt && (sl.when === 'all' || (sl.when === 'fds') === isWeekend(date));
// can this employee hold the post (job, then service)
export const fitsSlot = (sl, hr) => (sl.postes.length ? sl.postes.includes(hr?.poste) : !!sl.serv && hr?.service === sl.serv);
export const secteurOk = (sl, hr) => !sl.secteur || !hr?.secteur || hr.secteur.includes(sl.secteur);

// what the sheet says for one post on one date: the regular employee, the internal replacement, the agency replacement
// shifts: the residence's shifts (with slot and kind), rp: the day's répartition record
export function slotState(sl, date, shifts, rp) {
  const mine = shifts.filter(s => s.date === date && s.slot === sl.id);
  const reg = mine.find(s => s.kind !== 'repl') || null;
  const repl = mine.find(s => s.kind === 'repl' && s.status !== 'absent') || null;
  const ag = rp?.ag?.[sl.id]?.name ? rp.ag[sl.id] : null;
  const cont = !!rp?.cont?.[sl.id];
  const needed = slotNeeded(sl, date);
  const covered = (reg && reg.status !== 'absent') || repl || ag;
  // red: a post that must be held and nobody holds it (unless the agent marked it as contingency)
  const state = covered ? 'ok' : !needed ? 'off' : cont ? 'cont' : reg ? 'absent' : 'open';
  return { reg, repl, ag, cont, needed, state };
}

// availability from the latest feuille orange: 'dispo' (regular), 'appel' (on call), 'non', or '' (no form);
// ts: says yes to overtime on that quart. The two-week grid starts on the week the form is valid from.
export function availOn(docs, userId, date, quart) {
  const ds = (docs || []).filter(d => (d.type === 'dispo_rpa' || d.type === 'dispo_chsld') && (d.employeeId || d.employee_id) === userId && ['a_recevoir', 'recu'].includes(d.status))
    .map(d => ({ d, v: d.values || d.vals || {} })).filter(x => !x.v.valide_du || x.v.valide_du <= date)
    .sort((a, b) => String(b.v.valide_du || '').localeCompare(String(a.v.valide_du || '')) || String(b.d.createdAt || b.d.created_at || '').localeCompare(String(a.d.createdAt || a.d.created_at || '')));
  if (!ds.length) return { a: '', ts: false };
  const v = ds[0].v, from = v.valide_du || date;
  const wk = (((Math.round((dayMs(weekStart(date)) - dayMs(weekStart(from))) / 6048e5) % 2) + 2) % 2) + 1, d = dow(date);
  const a = v[`g1_${wk}_${d}_${quart}`] ? 'dispo' : v[`g2_${wk}_${d}_${quart}`] ? 'appel' : 'non';
  return { a, ts: v.ts === 'Oui' && !!v['ts_' + quart] };
}

// who to put on a post: the employees who can hold it, best first.
// ctxOf(uid) gives the checkShift context; docs are the HR forms (availability). Each: { e, ck, b (blocks), w (warns), av, score }
export function recommend(sl, date, emps, ctxOf, docs) {
  const out = [];
  for (const e of emps) {
    if (!fitsSlot(sl, e.hr)) continue;
    const ctx = ctxOf(e.id);
    // someone who called in sick that day is not asked to come in
    if ((ctx.shifts || []).some(s => s.userId === e.id && s.date === date && s.status === 'absent')) continue;
    const ck = checkShift({ id: '-', userId: e.id, date, quart: sl.quart, tasks: sl.tasks || [] }, ctx);
    const b = blocks(ck), w = warns(ck), av = availOn(docs, e.id, date, sl.quart);
    let score = av.a === 'dispo' ? 30 : av.a === 'appel' ? 18 : av.a === '' ? 8 : 0;
    for (const x of w) score -= x.code === 'ts' ? (av.ts ? 6 : 22) : x.code === 'repos' ? 20 : 12;
    if (!secteurOk(sl, e.hr)) score -= 6;
    score -= weekHours(e.id, date, ctx.shifts || []) / 8; // spread the hours
    out.push({ e, ck, b: b.length, w: w.length, av, score });
  }
  return out.sort((x, y) => x.b - y.b || y.score - x.score || x.e.name.localeCompare(y.e.name));
}
