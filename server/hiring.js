// Hiring by QR code: each residence has a QR code (a secret link). A new employee scans it, creates their account
// (username made from their name and birth month), and the agente administrative (or the directrice) approves it.
// At first sign-in the new employee goes through the required first steps (hiring file, then the required capsules)
// before the rest of the app opens (hr.newHire, see firstSteps in public/js/sched.mjs).
import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import QRCode from 'qrcode';
import { query } from './db.js';
import { logAct } from './activity.js';
import { secLog } from './security.js';
import { a0On, a0CreateUser, a0UpdateUser, a0DeleteUser, a0FindByUsername, a0Reason } from './auth0.js';
import { SERVICES, POSTES, SECTEURS } from '../public/js/hrforms.mjs';

export const HIRE_ROLES = ['agente_admin', 'directeur'];
const STATUSES = ['attente', 'approuve', 'refuse'];

/* ---------- the username ----------
   The user's rule (2026-12-21): first name, last name and birth month, e.g. mohamed.tremblay12 (born in December).
   A number is added when it is taken: mohamed.tremblay12-2. Change the format here only. */
const slug = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/['’]/g, '').replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '').replace(/-+/g, '-').replace(/^-|-$/g, '');
export function baseUsername(first, last, month) {
  const mm = String(month).padStart(2, '0');
  let name = [slug(first), slug(last)].filter(Boolean).join('.');
  name = name.slice(0, 30 - mm.length - 3).replace(/[.-]+$/, ''); // room for the month and a "-NN" suffix
  return name + mm;
}
async function taken(u) {
  if ((await query('select 1 from users where username = $1 union all select 1 from signups where username = $1 limit 1', [u])).rows.length) return true;
  return a0On() ? a0Taken(u) : false;
}
// Auth0 may still hold the username: an account deleted in the app while Auth0 could only block it (no delete:users).
// Such an orphan (linked to no account or sign-up here) is erased when Auth0 allows it; otherwise the username is taken.
async function a0Taken(u) {
  let list;
  try { list = await a0FindByUsername(u); } catch (e) { console.error('auth0 username lookup', e.status || '', e.message); return false; }
  for (const x of list) {
    const linked = (await query('select 1 from users where auth0_sub = $1 union all select 1 from signups where auth0_sub = $1 limit 1', [x.user_id])).rows.length;
    if (linked) return true;
    try { await a0DeleteUser(x.user_id); console.log('auth0 orphan deleted', u); }
    catch (e) { console.error('auth0 orphan kept (add delete:users)', u, e.status || ''); return true; }
  }
  return false;
}
export async function freeUsername(first, last, month) {
  const base = baseUsername(first, last, month);
  if (!(await taken(base))) return base;
  for (let n = 2; n < 100; n++) if (!(await taken(`${base}-${n}`))) return `${base}-${n}`;
  return `${base}-${crypto.randomInt(100, 999)}`;
}

/* ---------- contact details (the user's rule, 2026-12-21: email required, a real Canadian phone number) ---------- */
// a North American number: 10 digits (a leading 1 is dropped), area code and exchange do not start with 0 or 1
export function cleanPhone(v) {
  let d = String(v || '').replace(/\D/g, '');
  if (d.length === 11 && d[0] === '1') d = d.slice(1);
  if (!/^[2-9]\d{2}[2-9]\d{6}$/.test(d) || /^(\d)\1+$/.test(d)) return null;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}
export const isEmail = v => typeof v === 'string' && v.length <= 120 && /^[a-z0-9](?:[a-z0-9._%+-]{0,62}[a-z0-9])?@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/.test(v) && !v.includes('..');
// the next free employee number of the residence (the number typed at the punch kiosk)
async function nextEmpNo(rid) {
  const r = (await query(`select max((hr->>'empNo')::bigint) as m from users where residence_id = $1 and role = 'employe' and hr->>'empNo' ~ '^[0-9]{1,12}$'`, [rid])).rows[0];
  return String(Math.max(Number(r?.m || 0) + 1, 10001));
}

const token = () => crypto.randomBytes(12).toString('base64url');
async function tokenOf(rid) {
  const r = (await query('select join_token from residences where id = $1', [rid])).rows[0];
  if (r?.join_token) return r.join_token;
  const t = token();
  await query('update residences set join_token = $1 where id = $2', [t, rid]);
  return t;
}
const joinUrl = (req, t) => `${(process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/+$/, '')}/embauche?r=${t}`;

const out = r => ({ id: r.id, first: r.first_name, last: r.last_name, month: r.birth_month, username: r.username, phone: r.phone, email: r.email, status: r.status,
  reason: r.reason, userId: r.user_id, decidedBy: r.decided_name, decidedAt: r.decided_at, createdAt: r.created_at, auth0: !!r.auth0_sub });

// sign-ups from one phone or network: at most 20 an hour (the QR code is on a poster, anyone can scan it; a hiring day on the residence's Wi-Fi shares one address)
const tries = new Map();
function tooMany(ip) { const x = tries.get(ip); if (!x || x.until < Date.now()) { tries.set(ip, { n: 1, until: Date.now() + 36e5 }); return false; } return ++x.n > 20; }

export async function hiringPending(u) {
  if (!HIRE_ROLES.includes(u.role) || !u.residence_id) return 0;
  return (await query(`select count(*)::int as n from signups where residence_id = $1 and status = 'attente'`, [u.residence_id])).rows[0].n;
}

export function hiringRoutes(app, { auth, need, wrap, bad, notFound, HttpError, str, id }) {
  const resByToken = async t => {
    const r = typeof t === 'string' && t.length >= 10 ? (await query('select id, name from residences where join_token = $1', [t])).rows[0] : null;
    if (!r) throw notFound();
    return r;
  };
  const names = b => {
    const first = str(b.first, 40), last = str(b.last, 40), month = Number(b.month);
    if (!slug(first) || !slug(last)) throw bad('hire_name');
    if (!Number.isInteger(month) || month < 1 || month > 12) throw bad('hire_month');
    return { first, last, month };
  };

  /* ----- public: the page the QR code opens ----- */
  app.get('/api/join/:t', wrap(async (req, res) => {
    const r = await resByToken(req.params.t);
    res.json({ residence: r.name, auth0: a0On() });
  }));
  app.post('/api/join/:t/username', wrap(async (req, res) => {
    await resByToken(req.params.t);
    const n = names(req.body || {});
    res.json({ username: await freeUsername(n.first, n.last, n.month) });
  }));
  app.post('/api/join/:t', wrap(async (req, res) => {
    const r = await resByToken(req.params.t), b = req.body || {};
    if (tooMany(req.ip)) { secLog('hire_flood', { req, status: 429, meta: { residence: r.id } }); throw new HttpError(429, 'too_many_attempts'); }
    const n = names(b);
    const phone = cleanPhone(str(b.phone, 30)), email = str(b.email, 120).toLowerCase(), password = typeof b.password === 'string' ? b.password : '';
    if (!phone) throw bad('hire_phone');
    if (!isEmail(email)) throw bad('hire_email');
    if (password.length < 8 || password.length > 128) throw bad('weak_password');
    if (b.consent !== true) throw bad('hire_consent'); // Law 25: the person agrees to what is collected and why
    // the same person sending the form twice (a double tap, a slow network): the account already made
    const dup = (await query(`select username from signups where residence_id = $1 and status = 'attente' and lower(first_name) = lower($2) and lower(last_name) = lower($3) and birth_month = $4 and phone = $5`,
      [r.id, n.first, n.last, n.month, phone])).rows[0];
    if (dup) return res.json({ ok: true, username: dup.username });
    let username = await freeUsername(n.first, n.last, n.month);
    const sid = id(), name = `${n.first} ${n.last}`;
    let sub = null, hash = null;
    if (a0On()) {
      // the password goes straight to Auth0: the app never keeps it
      // Auth0's search can lag behind: if it still says the username exists, take the next one (up to 5 tries)
      for (let tries = 0; ; tries++) {
        try { sub = await a0CreateUser({ username, password, name, givenName: n.first, familyName: n.last, meta: { pp_signup: sid, pp_residence: r.id } }); break; }
        catch (e) {
          const why = a0Reason(e);
          if (why === 'username_taken' && tries < 5) { const m = username.match(/^(.*?)(?:-(\d+))?$/); username = `${m[1]}-${Number(m[2] || 1) + 1}`; while (await taken(username)) { const k = username.match(/^(.*)-(\d+)$/); username = `${k[1]}-${Number(k[2]) + 1}`; } continue; }
          console.error('auth0 create user refused:', why, e.status || '', e.step || '', JSON.stringify(e.a0 || { message: e.message })); throw bad(why);
        }
      }
    } else hash = await bcrypt.hash(password, 10);
    await query(`insert into signups (id,residence_id,first_name,last_name,birth_month,username,phone,email,password_hash,auth0_sub) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
      [sid, r.id, n.first, n.last, n.month, username, phone, email, hash, sub]);
    await logAct({ id: null, name, role: '' }, 'hire_signup', { type: 'signup', id: sid, residenceId: r.id, meta: { name } });
    res.json({ ok: true, username });
  }));

  /* ----- the agente administrative and the directrice ----- */
  app.get('/api/hiring', auth, need(...HIRE_ROLES), wrap(async (req, res) => {
    const rid = req.user.residence_id;
    if (!rid) throw notFound();
    const t = await tokenOf(rid);
    const rows = (await query(`select * from signups where residence_id = $1 and (status = 'attente' or created_at > now() - interval '120 days') order by created_at desc limit 300`, [rid])).rows;
    res.json({ url: joinUrl(req, t), auth0: a0On(), signups: rows.map(out) });
  }));
  app.get('/api/hiring/qr.svg', auth, need(...HIRE_ROLES), wrap(async (req, res) => {
    const svg = await QRCode.toString(joinUrl(req, await tokenOf(req.user.residence_id)), { type: 'svg', errorCorrectionLevel: 'M', margin: 1, color: { dark: '#0e2a4b', light: '#ffffff' } });
    res.set('Cache-Control', 'no-store').type('image/svg+xml').send(svg);
  }));
  // a new QR code: the old one (a photo of the poster, a lost sheet) stops working
  app.post('/api/hiring/token', auth, need(...HIRE_ROLES), wrap(async (req, res) => {
    await query('update residences set join_token = $1 where id = $2', [token(), req.user.residence_id]);
    secLog('hire_qr_new', { req, user: req.user });
    res.json({ ok: true });
  }));
  const pendingOf = async (req) => {
    const s = (await query('select * from signups where id = $1 and residence_id = $2', [req.params.id, req.user.residence_id])).rows[0];
    if (!s) throw notFound();
    if (s.status !== 'attente') throw bad('hire_done');
    return s;
  };
  app.post('/api/hiring/:id/approve', auth, need(...HIRE_ROLES), wrap(async (req, res) => {
    const u = req.user, s = await pendingOf(req), b = req.body || {};
    const service = str(b.service, 40), poste = str(b.poste, 40), secteur = str(b.secteur, 40);
    // the employee number is what they type at the punch kiosk: given one if left empty
    const empNo = str(b.empNo, 30) || await nextEmpNo(s.residence_id);
    if ((await query(`select 1 from users where residence_id = $1 and role = 'employe' and hr->>'empNo' = $2`, [s.residence_id, empNo])).rows.length) throw bad('hire_empno');
    if (!SERVICES.includes(service)) throw bad('hire_service');
    if (poste && service === 'Soins' && !POSTES.includes(poste)) throw bad('option');
    if (secteur && !SECTEURS.includes(secteur)) throw bad('option');
    const uid = id(), name = `${s.first_name} ${s.last_name}`;
    const hr = { empNo, service, poste, secteur, phone2: '', email: s.email || '', newHire: true, hiredAt: new Date().toISOString() };
    // an Auth0 account has no password here: an impossible hash keeps the app's own sign-in closed for it
    const hash = s.password_hash || '!a0:' + crypto.randomBytes(16).toString('hex');
    try {
      await query('insert into users (id,username,name,role,residence_id,profession,password_hash,phone,hr,auth0_sub) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)',
        [uid, s.username, name, 'employe', s.residence_id, poste || service, hash, s.phone || '', JSON.stringify(hr), s.auth0_sub]);
    } catch (e) { if (String(e.code) === '23505' || /unique/i.test(e.message)) throw new HttpError(409, 'username_taken'); throw e; }
    await query(`update signups set status = 'approuve', user_id = $1, password_hash = null, decided_by = $2, decided_name = $3, decided_at = now() where id = $4`, [uid, u.id, u.name, s.id]);
    if (s.auth0_sub) a0UpdateUser(s.auth0_sub, { app_metadata: { pp_uid: uid } }).catch(e => console.error('auth0 link', e.message));
    await logAct(u, 'user_create', { type: 'user', id: uid, residenceId: s.residence_id, meta: { name, role: 'employe' } }, null, { notify: false });
    await logAct(u, 'hire_ok', { type: 'user', id: uid, residenceId: s.residence_id, userId: uid, meta: { name } });
    res.json({ ok: true, id: uid });
  }));
  app.post('/api/hiring/:id/refuse', auth, need(...HIRE_ROLES), wrap(async (req, res) => {
    const u = req.user, s = await pendingOf(req), reason = str(req.body?.reason, 300);
    if (!reason) throw bad('hire_reason');
    await query(`update signups set status = 'refuse', reason = $1, password_hash = null, decided_by = $2, decided_name = $3, decided_at = now() where id = $4`, [reason, u.id, u.name, s.id]);
    // the Auth0 account stays, blocked: nobody can sign in with it
    if (s.auth0_sub) await a0UpdateUser(s.auth0_sub, { blocked: true }).catch(e => console.error('auth0 block', e.message));
    await logAct(u, 'hire_no', { type: 'signup', id: s.id, residenceId: s.residence_id, meta: { name: `${s.first_name} ${s.last_name}` } });
    res.json({ ok: true });
  }));
  // delete a sign-up for good (a test, a mistake): the sign-up, the employee account made from it and the Auth0
  // account. Without the delete:users right in Auth0, the Auth0 account is blocked instead.
  app.delete('/api/hiring/:id', auth, need(...HIRE_ROLES), wrap(async (req, res) => {
    const u = req.user;
    const s = (await query('select * from signups where id = $1 and residence_id = $2', [req.params.id, u.residence_id])).rows[0];
    if (!s) throw notFound();
    const name = `${s.first_name} ${s.last_name}`;
    const emp = s.user_id ? (await query(`select * from users where id = $1 and role = 'employe' and residence_id = $2`, [s.user_id, u.residence_id])).rows[0] : null;
    const sub = emp?.auth0_sub || s.auth0_sub;
    let auth0 = sub ? 'deleted' : 'none';
    if (sub && a0On()) {
      try { await a0DeleteUser(sub); }
      catch (e) {
        if (e.status === 404) auth0 = 'gone';
        else { console.error('auth0 delete user', e.status || '', e.message); auth0 = 'blocked'; await a0UpdateUser(sub, { blocked: true }).catch(() => { auth0 = 'failed'; }); }
      }
    }
    if (emp) {
      await query('delete from users where id = $1', [emp.id]);
      await query('delete from notifications where user_id = $1', [emp.id]);
      await logAct(u, 'user_delete', { type: 'user', id: emp.id, residenceId: u.residence_id, meta: { name, role: 'employe' } });
    }
    await query('delete from signups where id = $1', [s.id]);
    secLog('hire_delete', { req, user: u, target: { type: 'signup', id: s.id, residenceId: u.residence_id }, meta: { name, username: s.username, account: !!emp, auth0 } });
    res.json({ ok: true, auth0 });
  }));
}
export { STATUSES };
