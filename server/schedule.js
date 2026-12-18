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
import { canWorkAt, renfortData } from './renfort.js';
import { QUARTS, TASKS, SECS, MOTIFS, rulesOf, slotsOf, slotState, fitsSlot, checkShift, blocks, warns, leavesFrom, addDays } from '../public/js/sched.mjs';

// only the agente aux horaires builds the répartition and the schedule (user's rule, 2026-12-18); the rest of the staff view it
export const SCHED_EDIT = ['agent_horaire'];
export const SCHED_VIEW = [...SCHED_EDIT, 'directeur', 'coordonnateur', 'agente_admin', 'chef_unite', 'chef_maint'];
const TZ = process.env.APP_TZ || 'America/Toronto';
const localDate = () => new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());

export const shiftOut = r => ({ id: r.id, residenceId: r.residence_id || '', userId: r.user_id, date: r.date, quart: r.quart, tasks: r.tasks || [], status: r.status, absence: r.absence || '', note: r.note || '',
  forced: r.forced || null, swapDoc: r.swap_doc || '', slot: r.slot || '', kind: r.kind || 'reg', replOf: r.repl_of || '', createdAt: r.created_at, updatedAt: r.updated_at, updatedBy: r.updated_by || '' });
// the schedule is a paid module: the platform admin switches it on per residence (residences.features.horaire)
export const horaireOn = async rid => !!rid && !!(await query('select features from residences where id = $1', [rid])).rows[0]?.features?.horaire;
export const rulesFor = async rid => rulesOf((await query('select sched from residences where id = $1', [rid])).rows[0]?.sched);
const schedRaw = async rid => (await query('select sched from residences where id = $1', [rid])).rows[0]?.sched || {};
// the posts of the feuille de répartition (the residence's own lines, or the default sheet)
export const slotsFor = async rid => slotsOf((await schedRaw(rid)).slots);
const repartOut = rows => Object.fromEntries(rows.map(r => [r.date, r.data || {}]));

export async function schedData(u) {
  const rid = u.residence_id;
  if (!rid) return null;
  if (!(await horaireOn(rid))) return (u.role === 'employe' || SCHED_VIEW.includes(u.role)) ? { locked: true } : null;
  if (u.role === 'employe') {
    const shifts = (await query('select * from shifts where user_id = $1 and date >= $2 order by date, quart', [u.id, addDays(localDate(), -21)])).rows;
    // a shift at a sister residence (renfort) shows that residence's name
    const others = [...new Set(shifts.map(s => s.residence_id).filter(x => x && x !== rid))];
    const resNames = others.length ? Object.fromEntries((await query('select id, name from residences where id = any($1)', [others])).rows.map(r => [r.id, r.name])) : {};
    return { rules: await rulesFor(rid), slots: await slotsFor(rid), shifts: shifts.map(shiftOut), resNames, board: await boardFor(rid) };
  }
  if (!SCHED_VIEW.includes(u.role)) return null;
  const t = localDate();
  const shifts = (await query('select * from shifts where residence_id = $1 and date >= $2 and date <= $3 order by date', [rid, addDays(t, -70), addDays(t, 180)])).rows;
  const rp = (await query('select date, data from repart where residence_id = $1 and date >= $2 and date <= $3', [rid, addDays(t, -70), addDays(t, 180)])).rows;
  // employees of the sister residences who offered to help here, and the shifts the checks need from the other residences
  const rf = await renfortData(rid, addDays(t, -70), addDays(t, 180));
  return { rules: await rulesFor(rid), slots: await slotsFor(rid), repart: repartOut(rp), shifts: shifts.map(shiftOut), canEdit: SCHED_EDIT.includes(u.role), ...rf };
}

// the répartition as every employee of the residence sees it (read only): who holds each post, from yesterday to two weeks
// ahead. No reason for an absence, no CNESST assignment, no resident in the additions: those stay with the staff.
async function boardFor(rid) {
  const t = localDate(), a = addDays(t, -1), b = addDays(t, 14);
  const sh = (await query(`select s.id, s.user_id, s.date, s.quart, s.status, s.slot, s.kind, s.repl_of, u.name from shifts s left join users u on u.id = s.user_id
    where s.residence_id = $1 and s.date >= $2 and s.date <= $3 and (coalesce(s.slot, '') <> '' or s.kind = 'ajout')`, [rid, a, b])).rows;
  const rp = (await query('select date, data from repart where residence_id = $1 and date >= $2 and date <= $3', [rid, a, b])).rows;
  const names = {};
  for (const r of sh) names[r.user_id] = r.name || '';
  const repart = Object.fromEntries(rp.map(r => { const d = r.data || {};
    return [r.date, { resp: d.resp || {}, cont: d.cont || {}, notes: d.notes || {},
      ag: Object.fromEntries(Object.entries(d.ag || {}).map(([k, v]) => [k, { plan: v.plan, name: v.name, agency: v.agency }])),
      ajouts: (d.ajouts || []).map(x => ({ id: x.id, sec: x.sec, name: x.name, heures: x.heures, motifs: [], siAgence: !!x.siAgence })) }]; }));
  return { from: a, to: b, names, repart,
    shifts: sh.map(r => ({ id: r.id, userId: r.user_id, date: r.date, quart: r.quart, status: r.status === 'absent' ? 'absent' : 'prevu', slot: r.slot || '', kind: r.kind || 'reg', replOf: r.repl_of || '', tasks: [] })) };
}

// everything the checks need about one employee around a date
// (rid: the residence of the shift, whose rules and required training apply; the employee's own by default)
async function ctxFor(emp, date, rid = emp.residence_id) {
  const shifts = (await query('select * from shifts where user_id = $1 and date >= $2 and date <= $3', [emp.id, addDays(date, -8), addDays(date, 8)])).rows.map(shiftOut);
  const docs = (await query(`select * from hr_docs where employee_id = $1 and type = 'jaune'`, [emp.id])).rows;
  return { hr: hrProfile(emp), shifts, leaves: leavesFrom(docs), caps: await allCaps(rid), watched: await watchedOf(emp.id), rules: await rulesFor(rid) };
}
// blocks stop the change; warnings need force + a reason
async function enforce(emp, sh, b, rid) {
  const list = checkShift(sh, await ctxFor(emp, sh.date, rid));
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
  app.use(['/api/shifts', '/api/sched', '/api/repart'], auth, wrap(async (req, res, next) => { if (!(await horaireOn(req.user.residence_id))) throw new HttpError(402, 'feature_locked'); next(); }));
  const cleanTasks = a => (Array.isArray(a) ? [...new Set(a.filter(x => TASKS.includes(x)))] : []);
  async function empOf(u, uid) {
    const e = (await query('select * from users where id = $1', [str(uid, 80)])).rows[0];
    // an employee of the residence, or of a sister residence who offered to help here (renfort)
    if (!e || !(await canWorkAt(e, u.residence_id))) throw bad('shift_emp');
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
    const slots = await slotsFor(u.residence_id);
    let sl = b.slot ? slots.find(x => x.id === b.slot) : null;
    if (b.slot && !sl) throw bad('shift_slot');
    const quart = sl ? sl.quart : b.quart;
    if (!isDate(b.date) || !QUARTS.includes(quart)) throw bad('shift');
    const kind = ['repl', 'ajout'].includes(b.kind) ? b.kind : 'reg';
    const day = (await query('select * from shifts where residence_id = $1 and date = $2', [u.residence_id, b.date])).rows.map(shiftOut);
    if (sl && kind === 'reg' && day.some(s => s.slot === sl.id && s.kind === 'reg')) throw new HttpError(409, 'slot_taken');
    if (sl && kind === 'repl' && day.some(s => s.slot === sl.id && s.kind === 'repl' && s.status !== 'absent')) throw new HttpError(409, 'slot_taken');
    // a regular shift added from the week grid goes on the first free post of the sheet that fits the employee
    if (!sl && kind === 'reg') sl = slots.find(x => x.quart === quart && fitsSlot(x, emp.hr) && !day.some(s => s.slot === x.id && s.kind === 'reg')) || null;
    const replOf = kind === 'repl' && sl ? (day.find(s => s.slot === sl.id && s.kind === 'reg' && s.status === 'absent')?.id || null) : null;
    const sh = { id: id(), userId: emp.id, date: b.date, quart, tasks: b.tasks ? cleanTasks(b.tasks) : sl?.tasks || [], status: 'prevu' };
    const forced = await enforce(emp, sh, b, u.residence_id);
    await query(`insert into shifts (id, residence_id, user_id, date, quart, tasks, note, forced, created_by, updated_by, slot, kind, repl_of) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$9,$10,$11,$12)`,
      [sh.id, u.residence_id, emp.id, sh.date, sh.quart, JSON.stringify(sh.tasks), str(b.note, 200), forced ? JSON.stringify({ ...forced, by: u.name, at: new Date().toISOString() }) : null, u.id, sl?.id || null, kind, replOf]);
    const away = emp.residence_id !== u.residence_id ? { renfort: (await query('select name from residences where id = $1', [u.residence_id])).rows[0]?.name || '' } : {};
    await logAct(u, 'shift_add', { type: 'shift', id: sh.id, userId: emp.id, homeRid: away.renfort ? emp.residence_id : null, meta: meta(emp, sh, { ...away, ...(forced ? { forced: forced.codes.join(', '), reason: forced.reason } : {}) }) });
    res.json({ ok: true, id: sh.id });
  }));

  // change the shift (quart, tasks), or record a sick call / absence (the slot then counts as empty on the floor)
  app.put('/api/shifts/:id', auth, need(...SCHED_EDIT), wrap(async (req, res) => {
    const u = req.user, b = req.body || {}, x = await loadShift(u, req.params.id);
    const emp = (await query('select * from users where id = $1', [x.user_id])).rows[0];
    // put the shift on another post of the sheet (same quart), or take it off the sheet
    if ('slot' in b && !b.quart && !b.status) {
      const sl = b.slot ? (await slotsFor(u.residence_id)).find(z => z.id === b.slot) : null;
      if (b.slot && (!sl || sl.quart !== x.quart)) throw bad('shift_slot');
      if (sl && (x.kind || 'reg') === 'reg' && (await query(`select 1 from shifts where residence_id = $1 and date = $2 and slot = $3 and kind = 'reg' and id <> $4`, [u.residence_id, x.date, sl.id, x.id])).rows[0]) throw new HttpError(409, 'slot_taken');
      await query('update shifts set slot = $1, updated_by = $2, updated_at = now() where id = $3', [sl?.id || null, u.id, x.id]);
      return res.json({ ok: true });
    }
    if (b.status === 'absent') {
      const why = ['maladie', 'absence', 'autre'].includes(b.absence) ? b.absence : 'maladie';
      await query(`update shifts set status = 'absent', absence = $1, note = $2, updated_by = $3, updated_at = now() where id = $4`, [why, str(b.note, 200), u.id, x.id]);
      await logAct(u, 'shift_absent', { type: 'shift', id: x.id, userId: x.user_id, meta: meta(emp, x, { absence: why }) });
      return res.json({ ok: true });
    }
    const sh = { id: x.id, userId: x.user_id, date: x.date, quart: QUARTS.includes(b.quart) ? b.quart : x.quart, tasks: b.tasks ? cleanTasks(b.tasks) : x.tasks || [], status: 'prevu' };
    const forced = await enforce(emp, sh, b, u.residence_id);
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
    res.json({ checks: checkShift({ id: str(b.id, 80) || '-', userId: emp.id, date: b.date, quart: b.quart, tasks: cleanTasks(b.tasks) }, await ctxFor(emp, b.date, req.user.residence_id)) });
  }));

  // the rules of the residence: weekly limit, rest, training locks, minimum headcount per shift
  app.put('/api/sched/rules', auth, need(...SCHED_EDIT), wrap(async (req, res) => {
    const r = rulesOf(req.body || {}), raw = await schedRaw(req.user.residence_id);
    await query('update residences set sched = $1 where id = $2', [JSON.stringify({ ...r, ...(raw.slots ? { slots: raw.slots } : {}) }), req.user.residence_id]);
    await logAct(req.user, 'sched_rules', { type: 'residence', id: req.user.residence_id, meta: {} }, null, { notify: false });
    res.json({ ok: true, rules: r });
  }));
}

// the lines of the sheet: PUT /api/sched/slots { slots: [...] } (an empty list goes back to the default sheet)
export function repartRoutes(app, h) {
  const { auth, need, wrap, bad, notFound, HttpError, str, isDate, id } = h;
  app.put('/api/sched/slots', auth, need(...SCHED_EDIT), wrap(async (req, res) => {
    const raw = await schedRaw(req.user.residence_id), list = Array.isArray(req.body?.slots) ? req.body.slots : null;
    if (!list) throw bad();
    const slots = list.length ? slotsOf(list) : null;
    const next = { ...raw }; if (slots) next.slots = slots; else delete next.slots;
    await query('update residences set sched = $1 where id = $2', [JSON.stringify(next), req.user.residence_id]);
    await logAct(req.user, 'sched_rules', { type: 'residence', id: req.user.residence_id, meta: {} }, null, { notify: false });
    res.json({ ok: true, slots: slotsOf(next.slots) });
  }));

  const loadRp = async (rid, date) => (await query('select data from repart where residence_id = $1 and date = $2', [rid, date])).rows[0]?.data || {};
  const saveRp = (rid, date, data, uid) => query(`insert into repart (residence_id, date, data, updated_by, updated_at) values ($1,$2,$3,$4,now())
    on conflict (residence_id, date) do update set data = excluded.data, updated_by = excluded.updated_by, updated_at = now()`, [rid, date, JSON.stringify(data), uid]);
  const stamp = u => ({ at: new Date().toISOString(), by: u.name });
  const yes = v => v === true;

  // a new répartition from another day: POST /api/repart/:date/copy { from, resp }. Each post gets the employee who held it
  // that day, but only when the post is still free, the person has nothing else that day and every check passes; the
  // others are left empty (red on the sheet) with the reason, so the agente places them herself.
  app.post('/api/repart/:date/copy', auth, need(...SCHED_EDIT), wrap(async (req, res) => {
    const u = req.user, rid = u.residence_id, date = req.params.date, from = req.body?.from;
    if (!isDate(date) || !isDate(from) || from === date) throw bad();
    const slots = await slotsFor(rid);
    const src = (await query(`select * from shifts where residence_id = $1 and date = $2 and kind = 'reg' and coalesce(slot, '') <> ''`, [rid, from])).rows.map(shiftOut);
    const day = (await query('select * from shifts where residence_id = $1 and date = $2', [rid, date])).rows.map(shiftOut);
    const made = [], skipped = [];
    for (const sl of slots) {
      const x = src.find(s => s.slot === sl.id); if (!x) continue;
      const emp = (await query('select * from users where id = $1', [x.userId])).rows[0];
      const why = (code, checks) => skipped.push({ slot: sl.id, name: emp?.name || '', code, checks: (checks || []).filter(c => c.level !== 'ok').slice(0, 3) });
      if (!emp || emp.role !== 'employe' || emp.residence_id !== rid) { why('gone'); continue; }
      if (day.some(s => s.slot === sl.id && s.kind === 'reg')) { why('taken'); continue; }
      if (day.some(s => s.userId === emp.id)) { why('busy'); continue; }
      const sh = { id: id(), userId: emp.id, date, quart: sl.quart, tasks: x.tasks?.length ? x.tasks : sl.tasks || [], status: 'prevu' };
      try { await enforce(emp, sh, {}, rid); } catch (e) { if (!e.code?.startsWith('shift_')) throw e; why(e.code, e.extra?.checks); continue; }
      await query(`insert into shifts (id, residence_id, user_id, date, quart, tasks, created_by, updated_by, slot, kind) values ($1,$2,$3,$4,$5,$6,$7,$7,$8,'reg')`,
        [sh.id, rid, emp.id, date, sh.quart, JSON.stringify(sh.tasks), u.id, sl.id]);
      day.push({ ...sh, slot: sl.id, kind: 'reg' }); made.push(sl.id);
    }
    if (req.body?.resp === true) {
      const s0 = await loadRp(rid, from), d = await loadRp(rid, date);
      if (s0.resp) { d.resp = { ...s0.resp, ...Object.fromEntries(Object.entries(d.resp || {}).filter(([, v]) => v)) }; await saveRp(rid, date, d, u.id); }
    }
    await logAct(u, 'repart', { type: 'residence', id: rid, meta: { date, op: 'copy', from, made: made.length } }, null, { notify: false });
    res.json({ ok: true, made: made.length, skipped });
  }));

  // one change to the day's sheet: PUT /api/repart/:date { op, ... }
  app.put('/api/repart/:date', auth, need(...SCHED_EDIT), wrap(async (req, res) => {
    const u = req.user, rid = u.residence_id, date = req.params.date, b = req.body || {};
    if (!isDate(date)) throw bad();
    const d = await loadRp(rid, date), slots = await slotsFor(rid), slot = b.slot ? slots.find(x => x.id === b.slot) : null;
    const sec = SECS.includes(b.sec) ? b.sec : null;
    switch (b.op) {
      case 'resp': { if (!QUARTS.includes(b.quart)) throw bad(); (d.resp ||= {})[b.quart] = str(b.value, 80); break; }
      case 'cont': { if (!slot) throw bad(); d.cont ||= {}; if (yes(b.value)) d.cont[slot.id] = stamp(u); else delete d.cont[slot.id]; break; }
      // the agency replacement on a post: planned or not, the person, the agency (they sign on the printed sheet); the requester is whoever writes it
      case 'ag': {
        if (!slot) throw bad();
        d.ag ||= {};
        const v = b.value;
        if (!v || !str(v.name, 80)) { delete d.ag[slot.id]; break; }
        const prev = d.ag[slot.id] || {};
        d.ag[slot.id] = { plan: v.plan === 'np' ? 'np' : 'p', name: str(v.name, 80), agency: str(v.agency, 80), agencyId: str(v.agencyId, 80), empId: str(v.empId, 80),
          req: prev.req || stamp(u) };
        break;
      }
      case 'notes': { if (!sec) throw bad(); (d.notes ||= {})[sec] = str(b.value, 2000); break; }
      case 'cnesst': {
        if (!sec) throw bad();
        (d.cnesst ||= {})[sec] = (Array.isArray(b.value) ? b.value : []).slice(0, 12).map(x => ({ name: str(x?.name, 80), poste: str(x?.poste, 80) })).filter(x => x.name);
        break;
      }
      // a temporary addition (accompaniment, training, orientation, emergency): an employee of the residence (gets a shift, checked)
      // or an agency person (name and agency)
      case 'ajout': {
        if (!sec) throw bad();
        const v = b.value || {};
        const a = { id: str(v.id, 40) || id(), sec, name: str(v.name, 80), userId: '', shiftId: '', heures: str(v.heures, 40), poste: str(v.poste, 120),
          siAgence: yes(v.siAgence), motifs: (Array.isArray(v.motifs) ? v.motifs : []).filter(m => MOTIFS.includes(m)), rehaus: ['interne', 'agence'].includes(v.rehaus) ? v.rehaus : '',
          agency: str(v.agency, 80), at: new Date().toISOString(), by: u.name };
        const list = (d.ajouts ||= []), old = list.find(x => x.id === a.id);
        if (old) { a.userId = old.userId; a.shiftId = old.shiftId; a.name = a.name || old.name; }
        else if (v.userId && !a.siAgence) {
          const emp = (await query('select * from users where id = $1', [str(v.userId, 80)])).rows[0];
          if (!emp || !(await canWorkAt(emp, rid))) throw bad('shift_emp');
          const quart = sec === 'gen' ? (QUARTS.includes(v.quart) ? v.quart : 'jour') : sec;
          const sh = { id: id(), userId: emp.id, date, quart, tasks: [], status: 'prevu' };
          const forced = await enforce(emp, sh, b, u.residence_id);
          await query(`insert into shifts (id, residence_id, user_id, date, quart, tasks, note, forced, created_by, updated_by, kind) values ($1,$2,$3,$4,$5,'[]',$6,$7,$8,$8,'ajout')`,
            [sh.id, rid, emp.id, date, quart, a.poste, forced ? JSON.stringify({ ...forced, by: u.name, at: new Date().toISOString() }) : null, u.id]);
          await logAct(u, 'shift_add', { type: 'shift', id: sh.id, userId: emp.id, meta: { name: emp.name, date, quart } });
          Object.assign(a, { userId: emp.id, shiftId: sh.id, name: emp.name });
        }
        if (!a.name) throw bad();
        if (old) Object.assign(old, a); else list.push(a);
        if (list.length > 40) throw bad();
        break;
      }
      case 'ajout_del': {
        const list = d.ajouts || [], a = list.find(x => x.id === b.id);
        if (!a) throw notFound();
        if (a.shiftId) await query('delete from shifts where id = $1 and residence_id = $2', [a.shiftId, rid]);
        d.ajouts = list.filter(x => x !== a);
        break;
      }
      default: throw bad();
    }
    await saveRp(rid, date, d, u.id);
    await logAct(u, 'repart', { type: 'residence', id: rid, meta: { date, op: b.op } }, null, { notify: false });
    res.json({ ok: true, data: d });
  }));

  void slotState; void HttpError;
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
