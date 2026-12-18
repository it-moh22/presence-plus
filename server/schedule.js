// The residence's own schedule (Horaire): the scheduling agent puts the residence's employees on shifts,
// and the safeguards of public/js/sched.mjs stop the usual mistakes before they reach the floor.
//   - blocks (approved leave, incomplete hiring file, overlapping shift, missing required training) cannot be overridden;
//   - warnings (overtime past the weekly limit, too little rest, leave still pending) need a reason, kept on the shift.
// Employees see their own shifts live on their phone and get a notification each time one changes.
// An approved shift swap (feuille mauve) moves the two shifts on the schedule.
import crypto from 'node:crypto';
import { query } from './db.js';
import { logAct } from './activity.js';
import { hrProfile } from './hr.js';
import { allCaps, watchedOf } from './training.js';
import { QUARTS, TASKS, rulesOf, checkShift, blocks, warns, leavesFrom, addDays } from '../public/js/sched.mjs';

export const SCHED_EDIT = ['agent_horaire', 'directeur'];
export const SCHED_VIEW = [...SCHED_EDIT, 'coordonnateur', 'agente_admin', 'chef_unite', 'chef_maint'];
const TZ = process.env.APP_TZ || 'America/Toronto';
const localDate = () => new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());

export const shiftOut = r => ({ id: r.id, userId: r.user_id, date: r.date, quart: r.quart, tasks: r.tasks || [], status: r.status, absence: r.absence || '', note: r.note || '',
  forced: r.forced || null, swapDoc: r.swap_doc || '', createdAt: r.created_at, updatedAt: r.updated_at, updatedBy: r.updated_by || '' });
// the schedule is a paid module: the platform admin switches it on per residence (residences.features.horaire)
export const horaireOn = async rid => !!rid && !!(await query('select features from residences where id = $1', [rid])).rows[0]?.features?.horaire;
export const rulesFor = async rid => rulesOf((await query('select sched from residences where id = $1', [rid])).rows[0]?.sched);

export async function schedData(u) {
  const rid = u.residence_id;
  if (!rid) return null;
  if (!(await horaireOn(rid))) return (u.role === 'employe' || SCHED_VIEW.includes(u.role)) ? { locked: true } : null;
  if (u.role === 'employe') {
    const shifts = (await query('select * from shifts where user_id = $1 and date >= $2 order by date, quart', [u.id, addDays(localDate(), -21)])).rows;
    return { rules: await rulesFor(rid), shifts: shifts.map(shiftOut) };
  }
  if (!SCHED_VIEW.includes(u.role)) return null;
  const t = localDate();
  const shifts = (await query('select * from shifts where residence_id = $1 and date >= $2 and date <= $3 order by date', [rid, addDays(t, -70), addDays(t, 180)])).rows;
  return { rules: await rulesFor(rid), shifts: shifts.map(shiftOut), canEdit: SCHED_EDIT.includes(u.role) };
}

// everything the checks need about one employee around a date
async function ctxFor(emp, date) {
  const shifts = (await query('select * from shifts where user_id = $1 and date >= $2 and date <= $3', [emp.id, addDays(date, -8), addDays(date, 8)])).rows.map(shiftOut);
  const docs = (await query(`select * from hr_docs where employee_id = $1 and type = 'jaune'`, [emp.id])).rows;
  return { hr: hrProfile(emp), shifts, leaves: leavesFrom(docs), caps: await allCaps(emp.residence_id), watched: await watchedOf(emp.id), rules: await rulesFor(emp.residence_id) };
}
// blocks stop the change; warnings need force + a reason
async function enforce(emp, sh, b) {
  const list = checkShift(sh, await ctxFor(emp, sh.date));
  if (blocks(list).length) throw new HttpErr(409, 'shift_blocked', { checks: list });
  const w = warns(list);
  if (!w.length) return null;
  const reason = typeof b.reason === 'string' ? b.reason.trim().slice(0, 300) : '';
  if (b.force !== true || !reason) throw new HttpErr(409, 'shift_warn', { checks: list });
  return { codes: w.map(x => x.code), checks: w, reason };
}
let HttpErr = Error;

export function schedRoutes(app, h) {
  const { auth, need, wrap, bad, notFound, HttpError, str, isDate, id } = h;
  HttpErr = HttpError;
  // every schedule route needs the module
  app.use(['/api/shifts', '/api/sched'], auth, wrap(async (req, res, next) => { if (!(await horaireOn(req.user.residence_id))) throw new HttpError(402, 'feature_locked'); next(); }));
  const cleanTasks = a => (Array.isArray(a) ? [...new Set(a.filter(x => TASKS.includes(x)))] : []);
  async function empOf(u, uid) {
    const e = (await query('select * from users where id = $1', [str(uid, 80)])).rows[0];
    if (!e || e.role !== 'employe' || e.residence_id !== u.residence_id) throw bad('shift_emp');
    return e;
  }
  async function loadShift(u, sid) {
    const r = (await query('select * from shifts where id = $1 and residence_id = $2', [sid, u.residence_id])).rows[0];
    if (!r) throw notFound();
    return r;
  }
  const meta = (e, s, extra = {}) => ({ name: e.name, date: s.date, quart: s.quart, ...extra });

  app.post('/api/shifts', auth, need(...SCHED_EDIT), wrap(async (req, res) => {
    const u = req.user, b = req.body || {}, emp = await empOf(u, b.userId);
    if (!isDate(b.date) || !QUARTS.includes(b.quart)) throw bad('shift');
    const sh = { id: id(), userId: emp.id, date: b.date, quart: b.quart, tasks: cleanTasks(b.tasks), status: 'prevu' };
    const forced = await enforce(emp, sh, b);
    await query(`insert into shifts (id, residence_id, user_id, date, quart, tasks, note, forced, created_by, updated_by) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$9)`,
      [sh.id, u.residence_id, emp.id, sh.date, sh.quart, JSON.stringify(sh.tasks), str(b.note, 200), forced ? JSON.stringify({ ...forced, by: u.name, at: new Date().toISOString() }) : null, u.id]);
    await logAct(u, 'shift_add', { type: 'shift', id: sh.id, userId: emp.id, meta: meta(emp, sh, forced ? { forced: forced.codes.join(', '), reason: forced.reason } : {}) });
    res.json({ ok: true, id: sh.id });
  }));

  // change the shift (quart, tasks), or record a sick call / absence (the slot then counts as empty on the floor)
  app.put('/api/shifts/:id', auth, need(...SCHED_EDIT), wrap(async (req, res) => {
    const u = req.user, b = req.body || {}, x = await loadShift(u, req.params.id);
    const emp = (await query('select * from users where id = $1', [x.user_id])).rows[0];
    if (b.status === 'absent') {
      const why = ['maladie', 'absence', 'autre'].includes(b.absence) ? b.absence : 'maladie';
      await query(`update shifts set status = 'absent', absence = $1, note = $2, updated_by = $3, updated_at = now() where id = $4`, [why, str(b.note, 200), u.id, x.id]);
      await logAct(u, 'shift_absent', { type: 'shift', id: x.id, userId: x.user_id, meta: meta(emp, x, { absence: why }) });
      return res.json({ ok: true });
    }
    const sh = { id: x.id, userId: x.user_id, date: x.date, quart: QUARTS.includes(b.quart) ? b.quart : x.quart, tasks: b.tasks ? cleanTasks(b.tasks) : x.tasks || [], status: 'prevu' };
    const forced = await enforce(emp, sh, b);
    await query(`update shifts set quart = $1, tasks = $2, status = 'prevu', absence = '', note = $3, forced = $4, updated_by = $5, updated_at = now() where id = $6`,
      [sh.quart, JSON.stringify(sh.tasks), typeof b.note === 'string' ? str(b.note, 200) : x.note, forced ? JSON.stringify({ ...forced, by: u.name, at: new Date().toISOString() }) : null, u.id, x.id]);
    await logAct(u, 'shift_update', { type: 'shift', id: x.id, userId: x.user_id, meta: meta(emp, sh, { from: x.quart, ...(forced ? { forced: forced.codes.join(', '), reason: forced.reason } : {}) }) });
    res.json({ ok: true });
  }));

  app.delete('/api/shifts/:id', auth, need(...SCHED_EDIT), wrap(async (req, res) => {
    const u = req.user, x = await loadShift(u, req.params.id);
    const emp = (await query('select * from users where id = $1', [x.user_id])).rows[0];
    await query('delete from shifts where id = $1', [x.id]);
    await logAct(u, 'shift_delete', { type: 'shift', id: x.id, userId: x.user_id, meta: meta(emp || { name: '' }, x) });
    res.json({ ok: true });
  }));

  // only checks (the agent sees why before choosing): POST /api/shifts/check { userId, date, quart, tasks, id? }
  app.post('/api/shifts/check', auth, need(...SCHED_EDIT), wrap(async (req, res) => {
    const b = req.body || {}, emp = await empOf(req.user, b.userId);
    if (!isDate(b.date) || !QUARTS.includes(b.quart)) throw bad('shift');
    res.json({ checks: checkShift({ id: str(b.id, 80) || '-', userId: emp.id, date: b.date, quart: b.quart, tasks: cleanTasks(b.tasks) }, await ctxFor(emp, b.date)) });
  }));

  // the rules of the residence: weekly limit, rest, training locks, minimum headcount per shift
  app.put('/api/sched/rules', auth, need(...SCHED_EDIT), wrap(async (req, res) => {
    const r = rulesOf(req.body || {});
    await query('update residences set sched = $1 where id = $2', [JSON.stringify(r), req.user.residence_id]);
    await logAct(req.user, 'sched_rules', { type: 'residence', id: req.user.residence_id, meta: {} }, null, { notify: false });
    res.json({ ok: true, rules: r });
  }));
}

// an approved swap (feuille mauve): the requester's planned shift goes to the colleague, and the colleague's to the requester
export async function applySwap(doc, actor) {
  const v = doc.vals || {}, q = s => String(s || '').toLowerCase();
  const moves = [[doc.employee_id, v.dem_prevu, q(v.dem_prevu_q), doc.peer_id], [doc.peer_id, v.rem_prevu, q(v.rem_prevu_q), doc.employee_id]];
  let n = 0;
  if (!(await horaireOn(doc.residence_id))) return 0;
  for (const [from, date, quart, to] of moves) {
    if (!from || !to || !date) continue;
    const s = (await query(`select * from shifts where user_id = $1 and date = $2 and quart = $3 and status = 'prevu' limit 1`, [from, date, quart])).rows[0];
    if (!s) continue;
    await query('update shifts set user_id = $1, swap_doc = $2, updated_by = $3, updated_at = now() where id = $4', [to, doc.id, actor.id, s.id]);
    n++;
  }
  if (n) await logAct(actor, 'shift_swap', { type: 'shift', id: doc.id, userId: doc.employee_id, userId2: doc.peer_id, residenceId: doc.residence_id, meta: { emp: doc.emp_name, n } });
  return n;
}
export const newShiftId = () => crypto.randomUUID();
