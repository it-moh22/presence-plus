// Punch in / punch out on a tablet at the residence (the "borne").
//
// Security, kept simple to run:
//   - A tablet is trusted only once paired. The directrice or the agente administrative adds a borne in the app and gets a
//     one-time code (8 characters, good for 15 minutes). Typed on the tablet at /borne, it gives that tablet a long random key
//     in an httpOnly cookie. Only a hash of the key is stored; a borne can be removed at any time and its key stops working.
//     The borne key opens nothing but the punch routes below: no data, no other screen of the app.
//   - Each employee identifies with their employee number and a personal PIN (4 to 6 digits). Only a bcrypt hash is kept.
//     They choose it in their account (with their password). 5 wrong PINs lock punching for 15 minutes, and the staff is told.
//   - The time is the server's clock, never the tablet's. A double tap within 2 minutes is ignored.
//   - A punch is never edited: the agente aux horaires or the agente administrative adds a correction or cancels a punch,
//     with a reason, and both stay in the record with who did it and when.
import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import { query } from './db.js';
import { secLog } from './security.js';
import { logAct } from './activity.js';
import { horaireOn } from './schedule.js';
import { QDEF } from '../public/js/sched.mjs';
import { logoBytes } from './logo.js';

export const PUNCH_VIEW = ['agent_horaire', 'agente_admin', 'directeur'];
export const PUNCH_FIX = ['agent_horaire', 'agente_admin'];
export const KIOSK_ADMIN = ['directeur', 'agente_admin'];
const KCOOKIE = 'pp_borne';
const PROD = process.env.NODE_ENV === 'production';
const TZ = process.env.APP_TZ || 'America/Toronto';
const sha = s => crypto.createHash('sha256').update(String(s)).digest('hex');
// pairing code alphabet: no 0/O, 1/I/L, so it reads well on a tablet
const ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const newCode = () => Array.from(crypto.randomBytes(8), b => ABC[b % ABC.length]).join('');
const MAX_FAILS = 5, LOCK_MIN = 15, DOUBLE_MS = 2 * 60e3, TICKET_MS = 90e3;

// wall time in the residence's time zone <-> real instant
const parts = d => Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: TZ, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(d).map(p => [p.type, p.value]));
export const localDate = (d = new Date()) => { const p = parts(d); return `${p.year}-${p.month}-${p.day}`; };
export function zoned(date, hm) {
  const [y, m, d] = date.split('-').map(Number), [h, mi] = hm.split(':').map(Number);
  const guess = Date.UTC(y, m - 1, d, h, mi), p = parts(new Date(guess));
  const off = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute) - guess;
  return new Date(guess - off);
}
const addDays = (s, n) => { const d = new Date(s + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
export function shiftSpan(sh) {
  const q = QDEF[sh.quart]; if (!q) return null;
  const a = zoned(sh.date, q.start), b = zoned(q.end <= q.start ? addDays(sh.date, 1) : sh.date, q.end);
  return [a, b];
}

export const punchOut = r => ({ id: r.id, userId: r.user_id, at: r.at, kind: r.kind, source: r.source, kioskId: r.kiosk_id || '', kioskName: r.kiosk_name || '',
  reason: r.reason || '', byName: r.by_name || '', voidAt: r.void_at || null, voidBy: r.void_by_name || '', voidReason: r.void_reason || '' });
const kioskOut = r => ({ id: r.id, name: r.name, paired: !!r.token_hash, pairExp: r.pair_hash && r.pair_exp > new Date() ? r.pair_exp : null, lastSeen: r.last_seen, createdAt: r.created_at, createdBy: r.created_by_name || '' });

// the shift this punch belongs to: a punch in from 2 h before the start to the end, a punch out from the start to 4 h after the end
export const inWindow = (kind, at, a, b) => (kind === 'out' ? at > a && at <= b + 4 * 3600e3 : at >= a - 2 * 3600e3 && at < b);
async function shiftFor(uid, rid, at, kind) {
  const d = localDate(at);
  const rows = (await query(`select * from shifts where user_id = $1 and residence_id = $2 and date >= $3 and date <= $4 and status <> 'absent'`, [uid, rid, addDays(d, -1), d])).rows;
  let best = null;
  for (const s of rows) { const sp = shiftSpan(s); if (!sp) continue; if (inWindow(kind, +at, +sp[0], +sp[1])) { const dist = Math.abs(at - (kind === 'out' ? sp[1] : sp[0])); if (!best || dist < best.dist) best = { s, sp, dist }; } }
  return best;
}
async function lastPunch(uid) { return (await query('select * from punches where user_id = $1 and void_at is null order by at desc limit 1', [uid])).rows[0] || null; }

/* ---------- the tablet ---------- */
const tickets = new Map(); // one-time ticket after a good PIN: ticket -> { uid, kiosk, until }
const kioskFails = new Map(); // too many wrong PINs on one tablet in a minute: slow it down
const pairFails = new Map(); // wrong pairing codes per IP
function sweep() { const n = Date.now(); for (const [k, v] of tickets) if (v.until < n) tickets.delete(k); }

async function kioskAuth(req, res, next) {
  try {
    const k = req.cookies[KCOOKIE];
    if (!k || k.length < 40) throw 0;
    const r = (await query('select k.*, r.name as res_name, r.logo as res_logo from kiosks k join residences r on r.id = k.residence_id where k.token_hash = $1', [sha(k)])).rows[0];
    if (!r) throw 0;
    req.kiosk = r;
    if (!r.last_seen || Date.now() - new Date(r.last_seen) > 60e3) await query('update kiosks set last_seen = now() where id = $1', [r.id]);
    next();
  } catch (e) { res.status(401).json({ error: 'kiosk_unpaired' }); }
}

export function punchRoutes(app, { auth, need, wrap, bad, forbid, notFound, HttpError, str, id }) {
  const isDate = v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);
  const resOf = u => { if (!u.residence_id) throw forbid(); return u.residence_id; };
  const paid = async rid => { if (!(await horaireOn(rid))) throw new HttpError(402, 'feature_locked'); };

  // pairing: the code typed on the tablet becomes the tablet's key
  app.post('/api/kiosk/pair', wrap(async (req, res) => {
    const ip = req.ip, f = pairFails.get(ip);
    if (f && f.n >= 10 && f.until > Date.now()) throw new HttpError(429, 'too_many');
    const code = str(req.body?.code, 20).toUpperCase().replace(/[^A-Z0-9]/g, '');
    const k = code.length === 8 ? (await query('select * from kiosks where pair_hash = $1 and pair_exp > now()', [sha(code)])).rows[0] : null;
    if (!k) { if (!f || f.until < Date.now()) pairFails.set(ip, { n: 1, until: Date.now() + 15 * 60e3 }); else f.n++; await secLog('kiosk_pair_fail', { req, status: 400 }); throw new HttpError(400, 'kiosk_code'); }
    const key = crypto.randomBytes(32).toString('base64url');
    await query('update kiosks set token_hash = $1, pair_hash = null, pair_exp = null, paired_at = now(), last_seen = now() where id = $2', [sha(key), k.id]);
    res.cookie(KCOOKIE, key, { httpOnly: true, sameSite: 'strict', secure: PROD, maxAge: 5 * 365 * 864e5, path: '/api/kiosk' });
    await logAct({ id: k.created_by, name: 'Borne', role: 'borne', residence_id: k.residence_id }, 'kiosk_pair', { type: 'kiosk', id: k.id, residenceId: k.residence_id, meta: { name: k.name } }, null, { notify: false });
    res.json({ ok: true });
  }));

  app.get('/api/kiosk/me', kioskAuth, wrap(async (req, res) => {
    const k = req.kiosk;
    res.json({ name: k.name, residence: k.res_name, logo: k.res_logo ? '/api/kiosk/logo' : null, now: new Date().toISOString(), on: await horaireOn(k.residence_id) });
  }));
  app.get('/api/kiosk/logo', kioskAuth, wrap(async (req, res) => {
    const f = await logoBytes(req.kiosk.res_logo);
    if (!f) throw notFound();
    res.set('Cache-Control', 'private, max-age=86400'); res.type(f.mime).send(f.buf);
  }));

  // step 1: employee number + PIN -> who they are, where they stand, and a ticket good for 90 seconds
  app.post('/api/kiosk/identify', kioskAuth, wrap(async (req, res) => {
    const k = req.kiosk, rid = k.residence_id;
    await paid(rid);
    const kf = kioskFails.get(k.id);
    if (kf && kf.n >= 12 && kf.until > Date.now()) throw new HttpError(429, 'too_many');
    const empno = str(req.body?.empno, 12).replace(/\D/g, ''), pin = str(req.body?.pin, 8);
    if (!empno || !/^\d{4,6}$/.test(pin)) throw bad('kiosk_bad');
    // the residence's employees, and employees of a sister residence with a shift here (renfort) around today
    const t = localDate();
    const cands = (await query(`select * from users where role = 'employe' and hr->>'empNo' = $1 and (residence_id = $2
      or id in (select user_id from shifts where residence_id = $2 and date >= $3 and date <= $4))`, [empno, rid, addDays(t, -1), addDays(t, 1)])).rows;
    const noteFail = () => { if (!kf || kf.until < Date.now()) kioskFails.set(k.id, { n: 1, until: Date.now() + 60e3 }); else kf.n++; };
    if (!cands.length) { noteFail(); throw bad('kiosk_bad'); }
    let who = null;
    for (const u of cands) {
      if (u.pin_lock && new Date(u.pin_lock) > new Date()) throw new HttpError(423, 'kiosk_locked');
      if (!u.pin_hash) continue;
      if (await bcrypt.compare(pin, u.pin_hash)) { who = u; break; }
    }
    if (!who) {
      noteFail();
      if (cands.length === 1 && cands[0].pin_hash) {
        const u = cands[0], n = (u.pin_fails || 0) + 1;
        if (n >= MAX_FAILS) {
          await query(`update users set pin_fails = 0, pin_lock = now() + interval '${LOCK_MIN} minutes' where id = $1`, [u.id]);
          await logAct(u, 'pin_lock', { type: 'user', id: u.id, residenceId: rid, meta: { name: u.name, borne: k.name } });
          throw new HttpError(423, 'kiosk_locked');
        }
        await query('update users set pin_fails = $1 where id = $2', [n, u.id]);
      }
      if (cands.length === 1 && !cands[0].pin_hash) throw bad('kiosk_nopin');
      throw bad('kiosk_bad');
    }
    if (who.pin_fails) await query('update users set pin_fails = 0 where id = $1', [who.id]);
    sweep();
    const ticket = crypto.randomBytes(24).toString('base64url');
    tickets.set(ticket, { uid: who.id, kiosk: k.id, until: Date.now() + TICKET_MS });
    const last = await lastPunch(who.id), at = new Date();
    const inNow = last && last.kind === 'in' && at - new Date(last.at) < 18 * 3600e3;
    const m = await shiftFor(who.id, rid, at, inNow ? 'out' : 'in');
    res.json({ ticket, first: who.name.split(/\s+/)[0], name: who.name, next: inNow ? 'out' : 'in', last: last ? { kind: last.kind, at: last.at } : null,
      shift: m ? { quart: m.s.quart, start: m.sp[0], end: m.sp[1], elsewhere: false } : null });
  }));

  // step 2: the punch itself, with the server's clock
  app.post('/api/kiosk/punch', kioskAuth, wrap(async (req, res) => {
    const k = req.kiosk, rid = k.residence_id;
    await paid(rid);
    const tk = tickets.get(String(req.body?.ticket || ''));
    tickets.delete(String(req.body?.ticket || ''));
    if (!tk || tk.until < Date.now() || tk.kiosk !== k.id) throw new HttpError(401, 'kiosk_ticket');
    const kind = req.body?.kind === 'out' ? 'out' : req.body?.kind === 'in' ? 'in' : null;
    if (!kind) throw bad();
    const at = new Date(), last = await lastPunch(tk.uid);
    if (last && last.kind === kind && at - new Date(last.at) < DOUBLE_MS) return res.json({ ok: true, at: last.at, kind, dup: true });
    const m = await shiftFor(tk.uid, rid, at, kind);
    const pid = id();
    await query(`insert into punches (id, residence_id, user_id, at, kind, source, kiosk_id, kiosk_name, shift_id) values ($1,$2,$3,$4,$5,'borne',$6,$7,$8)`,
      [pid, rid, tk.uid, at.toISOString(), kind, k.id, k.name, m?.s.id || null]);
    let late = 0;
    if (m && kind === 'in') late = Math.round((at - m.sp[0]) / 60e3);
    if (m && kind === 'out') late = Math.round((m.sp[1] - at) / 60e3); // > 0: leaves early
    res.json({ ok: true, at: at.toISOString(), kind, shift: m ? { quart: m.s.quart, start: m.sp[0], end: m.sp[1] } : null, diff: late });
  }));

  /* ---------- the staff ---------- */
  // punches of a period (at most 62 days), with the names of the people
  app.get('/api/punches', auth, need(...PUNCH_VIEW), wrap(async (req, res) => {
    const rid = resOf(req.user);
    await paid(rid);
    const to = isDate(req.query.to) ? req.query.to : localDate(), from0 = isDate(req.query.from) ? req.query.from : addDays(to, -13);
    const from = from0 < addDays(to, -62) ? addDays(to, -62) : from0;
    const a = zoned(addDays(from, -1), '00:00'), b = zoned(addDays(to, 2), '00:00');
    const rows = (await query(`select p.*, b.name as by_name, v.name as void_by_name from punches p left join users b on b.id = p.by_id left join users v on v.id = p.void_by
      where p.residence_id = $1 and p.at >= $2 and p.at < $3 order by p.at`, [rid, a.toISOString(), b.toISOString()])).rows;
    // employees who punched here but belong to a sister residence
    const uids = [...new Set(rows.map(r => r.user_id))];
    const names = uids.length ? Object.fromEntries((await query('select id, name, residence_id from users where id = any($1)', [uids])).rows.map(r => [r.id, { name: r.name, other: r.residence_id !== rid }])) : {};
    const shifts = (await query(`select id, user_id, date, quart, status, slot, kind from shifts where residence_id = $1 and date >= $2 and date <= $3`, [rid, addDays(from, -1), to])).rows
      .map(s => { const sp = shiftSpan(s); return { id: s.id, userId: s.user_id, date: s.date, quart: s.quart, status: s.status, start: sp?.[0] || null, end: sp?.[1] || null }; });
    const kiosks = KIOSK_ADMIN.includes(req.user.role) || PUNCH_VIEW.includes(req.user.role) ? (await query(`select k.*, u.name as created_by_name from kiosks k left join users u on u.id = k.created_by where k.residence_id = $1 order by k.created_at`, [rid])).rows.map(kioskOut) : [];
    const pins = Object.fromEntries((await query(`select id, (pin_hash is not null) as has, (pin_lock is not null and pin_lock > now()) as locked from users where residence_id = $1 and role = 'employe'`, [rid])).rows.map(r => [r.id, r.locked ? 'locked' : r.has ? 'ok' : 'none']));
    res.json({ from, to, today: localDate(), now: new Date().toISOString(), punches: rows.map(punchOut), names, shifts, kiosks, pins,
      canFix: PUNCH_FIX.includes(req.user.role), canKiosk: KIOSK_ADMIN.includes(req.user.role) });
  }));

  // a correction: a punch the employee forgot (or that the tablet missed), always with a reason
  app.post('/api/punches', auth, need(...PUNCH_FIX), wrap(async (req, res) => {
    const u = req.user, rid = resOf(u);
    await paid(rid);
    const b = req.body || {}, reason = str(b.reason, 300);
    const kind = b.kind === 'out' ? 'out' : b.kind === 'in' ? 'in' : null;
    if (!kind || !isDate(b.date) || !/^\d{2}:\d{2}$/.test(b.time || '')) throw bad();
    if (!reason) throw bad('reason_required');
    const emp = (await query(`select * from users where id = $1 and role = 'employe'`, [str(b.userId, 80)])).rows[0];
    if (!emp) throw notFound();
    if (emp.residence_id !== rid && !(await query('select 1 from punches where user_id = $1 and residence_id = $2 union select 1 from shifts where user_id = $1 and residence_id = $2 limit 1', [emp.id, rid])).rows.length) throw forbid();
    const at = zoned(b.date, b.time);
    if (at > new Date(Date.now() + 5 * 60e3)) throw bad('punch_future');
    const m = await shiftFor(emp.id, rid, at, kind), pid = id();
    await query(`insert into punches (id, residence_id, user_id, at, kind, source, shift_id, reason, by_id) values ($1,$2,$3,$4,$5,'manuel',$6,$7,$8)`, [pid, rid, emp.id, at.toISOString(), kind, m?.s.id || null, reason, u.id]);
    await logAct(u, 'punch_fix', { type: 'punch', id: pid, residenceId: rid, meta: { name: emp.name, kind, at: at.toISOString(), reason } }, null, { notify: false });
    res.json({ ok: true, id: pid });
  }));
  app.post('/api/punches/:id/void', auth, need(...PUNCH_FIX), wrap(async (req, res) => {
    const u = req.user, rid = resOf(u), reason = str(req.body?.reason, 300);
    if (!reason) throw bad('reason_required');
    const p = (await query('select p.*, e.name from punches p join users e on e.id = p.user_id where p.id = $1 and p.residence_id = $2', [req.params.id, rid])).rows[0];
    if (!p) throw notFound();
    if (p.void_at) throw bad('punch_void');
    await query('update punches set void_at = now(), void_by = $1, void_reason = $2 where id = $3', [u.id, reason, p.id]);
    await logAct(u, 'punch_void', { type: 'punch', id: p.id, residenceId: rid, meta: { name: p.name, kind: p.kind, at: p.at, reason } }, null, { notify: false });
    res.json({ ok: true });
  }));

  // the bornes (tablets) of the residence
  app.post('/api/kiosks', auth, need(...KIOSK_ADMIN), wrap(async (req, res) => {
    const u = req.user, rid = resOf(u), name = str(req.body?.name, 60);
    if (!name) throw bad('required:name');
    const kid = id(), code = newCode();
    await query(`insert into kiosks (id, residence_id, name, pair_hash, pair_exp, created_by) values ($1,$2,$3,$4, now() + interval '15 minutes', $5)`, [kid, rid, name, sha(code), u.id]);
    await logAct(u, 'kiosk_add', { type: 'kiosk', id: kid, residenceId: rid, meta: { name } }, null, { notify: false });
    res.json({ id: kid, code });
  }));
  // a new code for the same borne (a new tablet, or the first code ran out): the old key stops working once it is used
  app.post('/api/kiosks/:id/code', auth, need(...KIOSK_ADMIN), wrap(async (req, res) => {
    const u = req.user, rid = resOf(u), code = newCode();
    const r = await query(`update kiosks set pair_hash = $1, pair_exp = now() + interval '15 minutes' where id = $2 and residence_id = $3 returning name`, [sha(code), req.params.id, rid]);
    if (!r.rows[0]) throw notFound();
    res.json({ code });
  }));
  app.delete('/api/kiosks/:id', auth, need(...KIOSK_ADMIN), wrap(async (req, res) => {
    const u = req.user, rid = resOf(u);
    const r = await query('delete from kiosks where id = $1 and residence_id = $2 returning name', [req.params.id, rid]);
    if (!r.rows[0]) throw notFound();
    await logAct(u, 'kiosk_del', { type: 'kiosk', id: req.params.id, residenceId: rid, meta: { name: r.rows[0].name } }, null, { notify: false });
    res.json({ ok: true });
  }));

  // the employee chooses their PIN, with their password
  app.put('/api/me/pin', auth, need('employe'), wrap(async (req, res) => {
    const u = req.user, pin = str(req.body?.pin, 8);
    // changing a PIN asks for the password again; an Auth0 account (no password here) must have signed in within 15 minutes.
    // The first PIN of an account needs neither: the person just signed in (a new hire's first steps).
    const a0only = String(u.password_hash).startsWith('!a0:');
    if (u.pin_hash && a0only && Date.now() - (req.session?.at || 0) > 15 * 60e3) throw new HttpError(400, 'pin_reauth');
    if (u.pin_hash && !a0only && !(await bcrypt.compare(String(req.body?.password || ''), u.password_hash))) throw new HttpError(400, 'bad_credentials');
    if (!/^\d{4,6}$/.test(pin)) throw bad('pin_format');
    if (/^(\d)\1+$/.test(pin) || '0123456789'.includes(pin) || '9876543210'.includes(pin)) throw bad('pin_weak');
    await query('update users set pin_hash = $1, pin_fails = 0, pin_lock = null where id = $2', [await bcrypt.hash(pin, 10), u.id]);
    res.json({ ok: true });
  }));
  // the agente administrative or the directrice erases a forgotten PIN (or unlocks it); the employee then chooses a new one
  app.post('/api/users/:id/pin-reset', auth, need('directeur', 'agente_admin'), wrap(async (req, res) => {
    const u = req.user, rid = resOf(u);
    const r = await query(`update users set pin_hash = null, pin_fails = 0, pin_lock = null where id = $1 and residence_id = $2 and role = 'employe' returning name`, [req.params.id, rid]);
    if (!r.rows[0]) throw notFound();
    await logAct(u, 'pin_reset', { type: 'user', id: req.params.id, residenceId: rid, meta: { name: r.rows[0].name } }, null, { notify: false });
    res.json({ ok: true });
  }));
}

export const hasPin = async uid => !!(await query('select pin_hash from users where id = $1', [uid])).rows[0]?.pin_hash;
