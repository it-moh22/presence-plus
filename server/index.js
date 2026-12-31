import 'dotenv/config';
import express from 'express';
import cookieParser from 'cookie-parser';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'node:crypto';
import * as PC from './code.js';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { initDb, query } from './db.js';
import { seedDemo, upgradeDemoSheet } from './seed-data.js';
import { seedHrDemo, seedHrMore, seedAnnDemo, seedAnnSigs } from './seed-hr.js';
import { totals, lineFromSheet, cents } from './billing.js';
import { styleIn, styleOf, DEF as INV_STYLE } from '../public/js/invoice-doc.mjs';
import { inspectPdf, stampPdf } from './pdf.js';
import { logAct, backfillActivity, sheetMeta, invMeta, ACTIONS, CATS } from './activity.js';
import { SOURCES, SIGS, FILL_TYPES, ROLES as FROLES, fieldsFor } from '../public/js/fieldmap.mjs';
import { hrRoutes, hrData, hrProfile, RES_ROLES } from './hr.js';
import { annRoutes, annData } from './announce.js';
import { schedRoutes, schedData, repartRoutes } from './schedule.js';
import { trainRoutes, trainData, canOpenFile } from './training.js';
import { seedSchedDemo } from './seed-sched.js';
import { seedRepartDemo } from './seed-repart.js';
import { seedOrgDemo } from './seed-org.js';
import { renameDemoUsers } from './demo-rename.js';
import { renfortRoutes, renfortMine } from './renfort.js';
import { seedRenfortDemo } from './seed-renfort.js';
import { seedTrainDemo } from './seed-train.js';
import { punchRoutes } from './punch.js';
import { seedPunchDemo } from './seed-punch.js';
import { SECTEURS } from '../public/js/hrforms.mjs';
import { parseLogo, storeLogo, logoBytes, logoUrl } from './logo.js';
import * as SEC from './security.js';
import { securityRoutes } from './security-routes.js';
import { A0, a0On, a0CreateUser, auth0Routes } from './auth0.js';
import { hiringRoutes, hiringPending } from './hiring.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;
const PROD = process.env.NODE_ENV === 'production';
const JWT_SECRET = process.env.JWT_SECRET || (PROD ? null : 'dev-secret-change-me');
if (!JWT_SECRET) { console.error('JWT_SECRET is required in production. Set it in your environment.'); process.exit(1); }
const COOKIE = 'ft_session';

const ROLES = ['admin', 'siege', 'directeur', 'coordonnateur', 'agent_horaire', 'agente_admin', 'chef_unite', 'chef_maint', 'employe', 'agence_proprio', 'agence_employe', 'securite'];
const FTYPES = ['text', 'textarea', 'number', 'select', 'checkbox', 'date', 'time'];
const DEFPROF = ['Préposé(e) aux bénéficiaires (PAB)', 'Infirmier(ère) auxiliaire', 'Infirmier(ère)', 'Aide de service', 'Cuisinier(ère)', 'Entretien ménager'];

const app = express();
app.set('trust proxy', 1);
app.disable('x-powered-by');
app.use(SEC.context);
app.use(SEC.headers);
app.use(SEC.watch);
app.use(express.json({ limit: '1mb' }));
app.use(SEC.cardGuard); // PCI-DSS: payment card numbers are refused, never stored
app.use(cookieParser());

/* ---------- helpers ---------- */
class HttpError extends Error { constructor(status, code, extra) { super(code); this.status = status; this.code = code; this.extra = extra; } }
const bad = (code = 'invalid') => new HttpError(400, code);
const forbid = () => new HttpError(403, 'forbidden');
const notFound = () => new HttpError(404, 'not_found');
const wrap = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const id = () => crypto.randomUUID();
const str = (v, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const isDate = v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);
const isTime = v => typeof v === 'string' && /^\d{2}:\d{2}$/.test(v);
// usernames: 3 to 30 characters, lowercase letters, digits, dot, dash, underscore (stored lowercase)
const isUsername = v => typeof v === 'string' && /^[a-z0-9._-]{3,30}$/.test(v);
const uname = v => str(v, 30).toLowerCase();
const sig = v => (typeof v === 'string' && v.length > 3 && v.length < 40000 && /^[ML0-9. -]+$/.test(v) ? v : null);
const mins = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
const calcHours = (a, b, p) => { let d = mins(b) - mins(a); if (d <= 0) d += 1440; return Math.round(Math.max(0, d - p) / 60 * 100) / 100; };
const now = () => new Date().toISOString();

const sheetOut = r => ({
  id: r.id, employeeId: r.employee_id, empName: r.emp_name, agencyId: r.agency_id, residenceId: r.residence_id, templateId: r.template_id,
  tplName: r.tpl_name, tplDesc: r.tpl_desc, tplFields: r.tpl_fields, profession: r.profession, date: r.date,
  start: r.start_time, end: r.end_time, pause: r.pause, hours: Number(r.hours), values: r.vals, status: r.status,
  sigEmp: r.sig_emp, sigCoord: r.sig_coord, sigDir: r.sig_dir, sigAgency: r.sig_agency || null, history: r.history, codeBy: r.code_by || null, codeAt: r.code_at || null, createdAt: r.created_at, updatedAt: r.updated_at, tplPdf: r.tpl_pdf || null,
});
const userOut = (r, withLogin, withHr) => ({ id: r.id, name: r.name, role: r.role, agencyId: r.agency_id || '', residenceId: r.residence_id || '', orgId: r.org_id || '', profession: r.profession,
  ...(withLogin ? { username: r.username, phone: r.phone || '', avail: r.avail || {} } : {}), ...(withHr ? { hr: hrProfile(r), phone: r.phone || '' } : {}), ...(r.role === 'employe' ? { poste: r.hr?.poste || '' } : {}) });
const tplOut = r => ({ id: r.id, name: r.name, desc: r.description, active: r.active, fields: r.fields, kind: r.kind || 'form', pdf: r.pdf || null, residenceId: r.residence_id, createdAt: r.created_at });
// full: the director (every agency, to browse and compare) or the agency owner (their own)
// partner / agreed: for the director, whether the agency works in their residence and the rates agreed with it
const agOut = (r, full, pr) => ({ id: r.id, name: r.name, phone: r.phone, partner: !!pr, createdAt: r.created_at, logo: logoUrl(r.logo),
  ...(full ? { billing: r.billing || {}, profile: { ...(r.profile || {}), logo: logoUrl(r.logo) }, rates: r.rates || {}, partnerSince: pr?.since || null, agreed: pr?.rates || {} } : {}) });
const invOut = r => ({
  id: r.id, agencyId: r.agency_id, residenceId: r.residence_id, number: r.number, from: r.period_from, to: r.period_to, status: r.status, lines: r.lines, taxable: r.taxable,
  subtotal: Number(r.subtotal), tps: Number(r.tps), tvq: Number(r.tvq), total: Number(r.total), notes: r.notes, history: r.history,
  // a draft with no template of its own follows the agency's usual one; invoices sent before templates existed stay classic
  style: styleIn(r.style) || (r.status === 'brouillon' ? null : INV_STYLE),
  createdBy: r.created_by, createdAt: r.created_at, updatedAt: r.updated_at,
});
const resOut = r => ({ id: r.id, name: r.name, address: r.address || '', orgId: r.org_id || '', logo: logoUrl(r.logo), professions: r.professions?.length ? r.professions : DEFPROF, features: { horaire: !!r.features?.horaire } });
const orgOut = r => ({ id: r.id, name: r.name, createdAt: r.created_at });
const asgOut = r => ({ id: r.id, residenceId: r.residence_id, agencyId: r.agency_id, employeeId: r.employee_id, from: r.date_from, to: r.date_to || '', note: r.note, createdAt: r.created_at });

async function getSettings() {
  const r = await query('select data from settings where id = 1');
  return r.rows[0]?.data || {};
}
async function loadResidence(rid) {
  const r = (await query('select * from residences where id = $1', [rid])).rows[0];
  if (!r) throw notFound();
  return r;
}
// residence staff (the agente administrative works with the employees' files); the residence's own employees ('employe') are not staff
const isStaff = u => RES_ROLES.includes(u.role);
// the residence a director or coordinator works in
function myRes(u) { if (!isStaff(u) || !u.residence_id) throw forbid(); return u.residence_id; }
async function partnerOf(rid, aid) { return (await query('select * from partners where residence_id = $1 and agency_id = $2', [rid, aid])).rows[0] || null; }
// an assignment of this employee to this residence that covers the date (an open-ended one has no end date)
async function assignmentFor(empId, rid, date) {
  return (await query(`select * from assignments where employee_id = $1 and residence_id = $2 and date_from <= $3 and (date_to is null or date_to >= $3) order by date_from desc limit 1`, [empId, rid, date])).rows[0] || null;
}

/* ---------- auth ---------- */
function setSession(res, uid, via) {
  const token = jwt.sign({ uid, ...(via ? { via } : {}) }, JWT_SECRET, { expiresIn: '14d' });
  res.cookie(COOKIE, token, { httpOnly: true, sameSite: 'lax', secure: PROD, maxAge: 14 * 864e5, path: '/' });
}
async function auth(req, res, next) {
  try {
    const t = req.cookies[COOKIE];
    if (!t) throw 0;
    const { uid, iat, via } = jwt.verify(t, JWT_SECRET);
    req.session = { at: (iat || 0) * 1000, via: via || 'pw' };
    const r = await query('select * from users where id = $1', [uid]);
    if (!r.rows[0]) throw 1;
    // an account suspended by the security analyst is cut off at once, even with a valid session
    if (r.rows[0].disabled_at) { res.clearCookie(COOKIE, { path: '/' }); return res.status(401).json({ error: 'account_disabled' }); }
    req.user = r.rows[0];
    next();
  } catch (e) {
    // a session cookie that does not verify (forged, from another server, or for a deleted account)
    if (e !== 0 && !(e instanceof jwt.TokenExpiredError)) SEC.secLog('session_invalid', { req, status: 401, meta: { reason: e === 1 ? 'unknown_user' : String(e?.name || 'error') } });
    res.status(401).json({ error: 'unauthenticated' });
  }
}
// 'as' tells the page which account the browser is signed in with (another tab may have signed in as someone else)
const need = (...roles) => (req, res, next) => (roles.includes(req.user.role) ? next() : res.status(403).json({ error: 'forbidden', as: req.user.username }));
const needAdmin = (req, res, next) => (req.user.role === 'admin' ? next() : res.status(403).json({ error: 'forbidden' }));

// very small login rate limit: 10 failed attempts per IP per 15 minutes
const fails = new Map();
function limited(ip) { const f = fails.get(ip); return f && f.n >= 10 && f.until > Date.now(); }
function failed(ip) { const f = fails.get(ip); if (!f || f.until < Date.now()) fails.set(ip, { n: 1, until: Date.now() + 15 * 60e3 }); else f.n++; }

app.get('/api/status', wrap(async (req, res) => {
  const r = await query('select count(*)::int as n from users');
  const s = await getSettings();
  const rs = (await query('select name from residences order by created_at limit 2')).rows;
  res.json({ needsSetup: r.rows[0].n === 0, name: rs.length === 1 ? rs[0].name : '', demo: !!s.demo, auth0: a0On(), auth0Only: a0On() && A0.only });
}));

// first start: the platform administrator, who then creates the residences and the agencies
app.post('/api/setup', wrap(async (req, res) => {
  const r = await query('select count(*)::int as n from users');
  if (r.rows[0].n > 0) throw forbid();
  const name = str(req.body.name, 80), username = uname(req.body.username), password = req.body.password;
  if (!name) throw bad();
  if (!isUsername(username)) throw bad('bad_username');
  if (typeof password !== 'string' || password.length < 8) throw bad('weak_password');
  const uid = id();
  await query('insert into users (id,username,name,role,password_hash) values ($1,$2,$3,$4,$5)', [uid, username, name, 'admin', await bcrypt.hash(password, 10)]);
  await SEC.secLog('setup', { req, user: { id: uid, name, role: 'admin' }, meta: { username } });
  setSession(res, uid);
  res.json({ ok: true });
}));
async function defaultTemplate(rid) {
  await query('insert into templates (id,name,description,fields,residence_id) values ($1,$2,$3,$4,$5)', [id(), 'Feuille de temps, personnel d’agence', 'À remplir à la fin de chaque quart', JSON.stringify([
    { id: 'unite', label: 'Unité / étage', type: 'select', req: true, opts: ['1er étage', '2e étage', '3e étage'] },
    { id: 'remplace', label: 'Remplace (nom de l’employé absent)', type: 'text', req: false },
    { id: 'remarques', label: 'Remarques', type: 'textarea', req: false },
  ]), rid]);
}

app.post('/api/login', wrap(async (req, res) => {
  const ip = req.ip;
  const username = str(req.body.username, 120).toLowerCase(), password = typeof req.body.password === 'string' ? req.body.password : '';
  if (limited(ip)) { SEC.secLog('login_blocked', { req, status: 429, meta: { username: username.slice(0, 40) } }); return res.status(429).json({ error: 'too_many_attempts' }); }
  const r = await query('select * from users where username = $1', [username]);
  const u = r.rows[0];
  // a new hire whose sign-up the agente administrative has not approved yet
  if (!u) {
    const su = (await query('select status, password_hash from signups where username = $1', [username])).rows[0];
    if (su?.status === 'attente' && su.password_hash && (await bcrypt.compare(password, su.password_hash))) return res.status(403).json({ error: 'hire_pending' });
  }
  // with AUTH0_ONLY=true, everyone signs in with Auth0; the platform admin keeps the password as a way back in
  if (u && a0On() && A0.only && u.role !== 'admin') return res.status(403).json({ error: 'use_auth0' });
  // the username tried is kept (never the password), to spot password guessing on one account
  if (!u || !(await bcrypt.compare(password, u.password_hash))) { failed(ip); await SEC.secLog('login_fail', { req, status: 401, meta: { username: username.slice(0, 40), known: !!u } }); return res.status(401).json({ error: 'bad_credentials' }); }
  if (u.disabled_at) { await SEC.secLog('login_disabled', { req, user: u, status: 401 }); return res.status(401).json({ error: 'account_disabled' }); }
  fails.delete(ip);
  await SEC.secLog('login_ok', { req, user: u });
  setSession(res, u.id);
  // moving to Auth0: the first sign-in with the password creates the same account in Auth0 (same username and
  // password), so the person then signs in there with MFA. A password Auth0 finds too weak is skipped quietly.
  if (a0On() && !u.auth0_sub && process.env.AUTH0_MIGRATE !== 'false') {
    a0CreateUser({ username: u.username, password, name: u.name, meta: { pp_uid: u.id } })
      .then(sub => query('update users set auth0_sub = $1 where id = $2 and auth0_sub is null', [sub, u.id]))
      .then(() => SEC.secLog('auth0_link', { user: u }))
      .catch(e => console.log('auth0 migrate skipped', u.username, e.message));
  }
  await logAct(u, 'login');
  res.json({ ok: true });
}));

app.post('/api/logout', wrap(async (req, res) => {
  let uid = null, via = null;
  try { ({ uid, via } = jwt.verify(req.cookies[COOKIE] || '', JWT_SECRET)); } catch (e) { /* already signed out */ }
  if (uid) { const u = (await query('select id, name, role, residence_id from users where id = $1', [uid])).rows[0]; if (u) await SEC.secLog('logout', { req, user: u }); }
  // signed in with Auth0: the browser also goes through Auth0's sign-out
  res.clearCookie(COOKIE, { path: '/' }); res.json({ ok: true, ...(via === 'a0' && a0On() ? { redirect: '/auth/logout' } : {}) });
}));

/* ---------- availability: the agency employee says when the agency can call them ---------- */
const SLOTS = ['jour', 'soir', 'nuit'];
const slotList = a => Array.isArray(a) ? SLOTS.filter(x => a.includes(x)) : [];
function cleanAvail(b, okRes) {
  const week = {}, dates = {};
  for (let d = 0; d < 7; d++) { const sl = slotList(b?.week?.[d]); if (sl.length) week[d] = sl; }
  const min = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
  const ds = Object.entries(b?.dates && typeof b.dates === 'object' ? b.dates : {}).filter(([k]) => isDate(k) && k >= min).sort().slice(0, 120);
  for (const [k, v] of ds) {
    const e = { off: !!v?.off, slots: v?.off ? [] : slotList(v?.slots) };
    if (!e.off && isTime(v?.start) && isTime(v?.end)) { e.start = v.start; e.end = v.end; }
    dates[k] = e;
  }
  const residences = (Array.isArray(b?.residences) ? b.residences : []).filter(x => okRes.has(x)).slice(0, 20);
  return { week, dates, residences, note: str(b?.note, 300), updatedAt: now() };
}
app.put('/api/me/availability', auth, need('agence_employe'), wrap(async (req, res) => {
  const u = req.user;
  const ok = new Set((await query('select residence_id from partners where agency_id = $1', [u.agency_id])).rows.map(r => r.residence_id));
  const av = cleanAvail(req.body.avail || {}, ok);
  await query('update users set avail = $1, phone = $2 where id = $3', [JSON.stringify(av), str(req.body.phone, 30), u.id]);
  res.json({ ok: true, avail: av });
}));

/* ---------- end-of-shift presence code ---------- */
// the code holder's screen: their personal code for the current 15 minutes
app.get('/api/me/code', auth, need(...PC.CODE_ROLES), wrap(async (req, res) => {
  const u = req.user;
  let secret = u.code_secret;
  if (!secret) {
    secret = PC.newSecret();
    await query('update users set code_secret = $1 where id = $2 and code_secret is null', [secret, u.id]);
    secret = (await query('select code_secret from users where id = $1', [u.id])).rows[0].code_secret;
  }
  res.json({ ...PC.current(secret), graceMs: PC.GRACE_MS, now: new Date().toISOString() });
}));
// checks the code an employee typed against every code holder of the residence; returns who validated
async function checkPresenceCode(u, rid, code) {
  const holders = (await query('select id, name, code_secret from users where residence_id = $1 and role = any($2)', [rid, PC.CODE_ROLES])).rows;
  if (!holders.length) return null; // nobody shows codes in this residence: no code needed
  const fresh = (await query('select code_fails, code_lock from users where id = $1', [u.id])).rows[0];
  if (fresh.code_lock && new Date(fresh.code_lock) > new Date()) throw new HttpError(429, 'code_locked', { until: new Date(fresh.code_lock).toISOString() });
  const c = String(code ?? '').replace(/\D/g, '');
  if (c.length !== 6) throw new HttpError(400, 'code_required');
  const who = holders.find(h => h.code_secret && PC.matches(h.code_secret, c));
  if (who) { await query('update users set code_fails = 0, code_lock = null where id = $1', [u.id]); return who; }
  const fails = (fresh.code_fails || 0) + 1;
  if (fails >= PC.MAX_TRIES) {
    const until = new Date(Date.now() + PC.LOCK_MS);
    await query('update users set code_fails = 0, code_lock = $1 where id = $2', [until.toISOString(), u.id]);
    await logAct(u, 'code_lock', { type: 'user', id: u.id, agencyId: u.agency_id, residenceId: rid, meta: { emp: u.name } });
    throw new HttpError(429, 'code_locked', { until: until.toISOString() });
  }
  await query('update users set code_fails = $1 where id = $2', [fails, u.id]);
  throw new HttpError(400, 'code_bad', { left: PC.MAX_TRIES - fails });
}

app.post('/api/me/password', auth, wrap(async (req, res) => {
  const { current, password } = req.body;
  if (typeof password !== 'string' || password.length < 8) throw bad('weak_password');
  if (!(await bcrypt.compare(String(current || ''), req.user.password_hash))) throw new HttpError(400, 'bad_credentials');
  await query('update users set password_hash = $1 where id = $2', [await bcrypt.hash(password, 10), req.user.id]);
  await logAct(req.user, 'pw_change', { type: 'user', id: req.user.id, meta: { name: req.user.name } });
  res.json({ ok: true });
}));

// the first-login tutorial was seen (or skipped): it does not open by itself again on this account
app.post('/api/me/tour', auth, wrap(async (req, res) => {
  await query('update users set tour_at = coalesce(tour_at, now()) where id = $1', [req.user.id]);
  res.json({ ok: true });
}));

/* ---------- data for the current user ---------- */
// Residence staff see their residence only. Agency people see their agency's work in every residence it works with.
app.get('/api/data', auth, wrap(async (req, res) => {
  const u = req.user;
  const ord = 'order by date desc, created_at desc';
  const [allAg, settings] = await Promise.all([query('select * from agencies order by name'), getSettings()]);
  let users = [], sheets = [], templates = [], invoices = [], agencies = [], residences = [], assignments = [], orgs = [];
  // the security analyst works in the security console only: no sheets, no files, no people's information here
  if (u.role === 'securite') return res.json({ me: userOut(u, true), console: '/securite', settings: {}, agencies: [], users: [], templates: [], sheets: [], invoices: [], residences: [], assignments: [], hrDocs: [], notifs: [], unread: 0 });
  if (u.role === 'admin') {
    // the platform: every residence and agency, and the people who run them
    residences = (await query('select * from residences order by name')).rows;
    const prs = (await query('select residence_id, agency_id from partners')).rows;
    const emps = (await query(`select agency_id, count(*)::int as n from users where role = 'agence_employe' group by agency_id`)).rows;
    agencies = allAg.rows.map(a => ({ ...agOut(a, true, null), partnerOf: prs.filter(p => p.agency_id === a.id).map(p => p.residence_id), employees: emps.find(e => e.agency_id === a.id)?.n || 0 }));
    users = (await query(`select * from users where role in ('admin','siege','directeur','agence_proprio','securite') order by name`)).rows.map(r => userOut(r, true));
    orgs = (await query('select * from orgs order by name')).rows.map(orgOut);
  } else if (u.role === 'siege') {
    // the head office: every residence of the group, the people who run them and their employees (for training and announcements)
    orgs = u.org_id ? (await query('select * from orgs where id = $1', [u.org_id])).rows.map(orgOut) : [];
    residences = (await query('select * from residences where org_id = $1 order by name', [u.org_id || ''])).rows;
    users = (await query(`select * from users where (residence_id = any($1) and (role = 'employe' or role = any($2))) or (org_id = $3 and role = 'siege') order by name`,
      [residences.map(r => r.id), RES_ROLES, u.org_id || ''])).rows.map(r => ({ ...userOut(r, false, false), ...(r.role === 'employe' ? { hr: { service: r.hr?.service || '', poste: r.hr?.poste || '', secteur: r.hr?.secteur || '' } } : {}) }));
  } else if (u.role === 'employe') {
    // the residence's own employee: their residence, the people who sign their forms, and their own forms (below)
    residences = (await query('select * from residences where id = $1', [u.residence_id])).rows;
    // plus their colleagues with the same job (to swap a shift with) and the people on the swaps they are part of
    users = (await query(`select * from users where id = $1 or (residence_id = $2 and role = any($3))
      or (residence_id = $2 and role = 'employe' and $4 <> '' and hr->>'poste' = $4)
      or id in (select employee_id from hr_docs where peer_id = $1) or id in (select peer_id from hr_docs where employee_id = $1) order by name`,
      [u.id, u.residence_id, RES_ROLES, hrProfile(u).poste || ''])).rows.map(r => userOut(r, r.id === u.id, r.id === u.id));
  } else if (isStaff(u)) {
    const rid = myRes(u), dir = u.role === 'directeur', files = dir || u.role === 'agente_admin';
    const prs = new Map((await query('select * from partners where residence_id = $1', [rid])).rows.map(p => [p.agency_id, p]));
    residences = (await query('select * from residences where id = $1', [rid])).rows;
    agencies = allAg.rows.filter(a => dir || prs.has(a.id)).map(a => agOut(a, dir, prs.get(a.id)));
    const agIds = [...prs.keys()];
    users = (await query(`select * from users where residence_id = $1 or (agency_id = any($2) and role like 'agence%') order by name`, [rid, agIds])).rows
      .map(r => userOut(r, files && r.residence_id === rid, r.residence_id === rid && u.role !== 'coordonnateur'));
    // names of people who signed sheets here but no longer appear above (agency no longer a partner...)
    sheets = (await query(`select * from sheets where residence_id = $1 ${ord}`, [rid])).rows;
    templates = (await query('select * from templates where residence_id = $1 order by created_at', [rid])).rows;
    assignments = (await query('select * from assignments where residence_id = $1 order by date_from desc', [rid])).rows;
    if (dir) invoices = (await query(`select * from invoices where residence_id = $1 and status <> 'brouillon' order by created_at desc`, [rid])).rows;
  } else {
    const aid = u.agency_id, own = u.role === 'agence_proprio';
    const prs = (await query('select * from partners where agency_id = $1', [aid])).rows;
    sheets = (await query(`select * from sheets where ${own ? 'agency_id' : 'employee_id'} = $1 ${ord}`, [own ? aid : u.id])).rows;
    assignments = (await query(`select * from assignments where ${own ? 'agency_id' : 'employee_id'} = $1 order by date_from desc`, [own ? aid : u.id])).rows;
    // residences: the ones the agency works with, plus any where this person has a sheet or an assignment
    const rids = [...new Set([...prs.map(p => p.residence_id), ...sheets.map(s => s.residence_id), ...assignments.map(a => a.residence_id)].filter(Boolean))];
    residences = (await query('select * from residences where id = any($1) order by name', [rids])).rows;
    const ag = allAg.rows.find(a => a.id === aid);
    agencies = ag ? [{ ...agOut(ag, own, prs[0]), ...(own ? { agreedBy: Object.fromEntries(prs.map(p => [p.residence_id, p.rates || {}])), partnerOf: prs.map(p => p.residence_id) } : {}) }] : [];
    users = (await query(`select * from users where ${own ? 'agency_id' : 'id'} = $1 or (residence_id = any($2) and role in ('directeur','coordonnateur','agent_horaire')) order by name`, [own ? aid : u.id, rids])).rows
      .map(r => userOut(r, own ? r.agency_id === aid : r.id === u.id));
    if (own) invoices = (await query('select * from invoices where agency_id = $1 order by created_at desc', [aid])).rows;
    // the employee gets the forms of the residences they are assigned to now (or soon)
    const soon = new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10), past = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10);
    const active = [...new Set(assignments.filter(a => a.date_from <= soon && (!a.date_to || a.date_to >= past)).map(a => a.residence_id))];
    templates = (await query('select * from templates where residence_id = any($1) and active = true order by created_at', [own ? [] : active])).rows;
  }
  const res0 = residences.map(resOut);
  // agency people: which residences ask for a presence code (they have someone who shows codes)
  if (!isStaff(u) && !['admin', 'employe', 'siege'].includes(u.role) && res0.length) {
    const h = new Set((await query('select distinct residence_id from users where role = any($1) and residence_id = any($2)', [PC.CODE_ROLES, res0.map(r => r.id)])).rows.map(r => r.residence_id));
    res0.forEach(r => { r.needsCode = h.has(r.id); });
  }
  const mine = isStaff(u) || u.role === 'employe' ? res0[0] : null;
  // residence people: the name of the group their residence belongs to (and who is at its head office)
  if (mine?.orgId && !orgs.length) {
    orgs = (await query('select * from orgs where id = $1', [mine.orgId])).rows.map(orgOut);
    if (u.role === 'directeur') users.push(...(await query(`select * from users where org_id = $1 and role = 'siege' order by name`, [mine.orgId])).rows.map(r => userOut(r, false, false)));
  }
  const hr = await hrData(u), announcements = await annData(u), sched = await schedData(u), training = await trainData(u), hiring = await hiringPending(u);
  // a residence employee: the sister residences of the group they can offer to help (renfort)
  const renfort = u.role === 'employe' ? await renfortMine(u) : null;
  const notifs = (await query(`select n.id as nid, n.read_at, a.* from notifications n join activity a on a.id = n.act_id where n.user_id = $1 order by n.at desc, n.id desc limit 50`, [u.id])).rows;
  const unread = (await query('select count(*)::int as n from notifications where user_id = $1 and read_at is null', [u.id])).rows[0].n;
  res.json({
    notifs: notifs.map(r => ({ id: String(r.nid), read: !!r.read_at, at: r.at, actorId: r.actor_id, actorName: r.actor_name, actorRole: r.actor_role, action: r.action, targetType: r.target_type, targetId: r.target_id, agencyId: r.agency_id, residenceId: r.residence_id, meta: r.meta || {} })), unread,
    hiring, me: { ...userOut(u, true, true), showsCode: PC.CODE_ROLES.includes(u.role), tour: !!u.tour_at, ...(u.role === 'employe' ? { hasPin: !!u.pin_hash, pinPw: !!u.pin_hash && !String(u.password_hash).startsWith('!a0:') } : {}) }, hr, announcements, sched, training, renfort, settings: { ...(mine || {}), demo: !!settings.demo }, residences: res0, agencies, orgs,
    templates: templates.map(tplOut), users, sheets: sheets.map(sheetOut), invoices: invoices.map(invOut), assignments: assignments.map(asgOut),
  });
}));

/* ---------- notifications: mark as read (some, or all) ---------- */
app.post('/api/notifs/read', auth, wrap(async (req, res) => {
  const b = req.body || {};
  if (b.all === true) await query('update notifications set read_at = now() where user_id = $1 and read_at is null', [req.user.id]);
  else {
    const list = Array.isArray(b.ids) ? b.ids.filter(x => /^\d{1,18}$/.test(String(x))).slice(0, 200).map(String) : [];
    if (!list.length) throw bad('ids');
    await query('update notifications set read_at = now() where user_id = $1 and read_at is null and id = any($2::bigint[])', [req.user.id, list]);
  }
  const unread = (await query('select count(*)::int as n from notifications where user_id = $1 and read_at is null', [req.user.id])).rows[0].n;
  res.json({ ok: true, unread });
}));

/* ---------- the residence (its name and job list) ---------- */
app.put('/api/settings', auth, need('directeur'), wrap(async (req, res) => {
  const rid = myRes(req.user), cur = await loadResidence(rid);
  const professions = Array.isArray(req.body.professions) ? req.body.professions.map(p => str(p, 80)).filter(Boolean).slice(0, 50) : cur.professions;
  const name = str(req.body.name, 80) || cur.name;
  await query('update residences set name = $1, professions = $2 where id = $3', [name, JSON.stringify(professions), rid]);
  await logAct(req.user, 'settings_update', { type: 'settings', meta: { name } });
  res.json({ ok: true });
}));

/* ---------- residences on the platform (administrators) ---------- */
app.get('/api/residences', auth, needAdmin, wrap(async (req, res) => {
  const r = await query(`select r.*, (select count(*)::int from users u where u.residence_id = r.id) as staff,
    (select count(*)::int from partners p where p.residence_id = r.id) as agencies, (select count(*)::int from sheets s where s.residence_id = r.id) as sheets,
    (select string_agg(u.name, ', ') from users u where u.residence_id = r.id and u.role = 'directeur') as directors
    from residences r order by r.name`);
  res.json({ residences: r.rows.map(x => ({ ...resOut(x), staff: x.staff, agencies: x.agencies, sheets: x.sheets, directors: x.directors || '', createdAt: x.created_at })) });
}));
// a new residence, with its director's account and a starter form
app.post('/api/residences', auth, needAdmin, wrap(async (req, res) => {
  const name = str(req.body.name, 80), d = req.body.director || {};
  const dname = str(d.name, 80), username = uname(d.username);
  if (!name || !dname) throw bad();
  if (!isUsername(username)) throw bad('bad_username');
  if (typeof d.password !== 'string' || d.password.length < 8) throw bad('weak_password');
  if ((await query('select 1 from users where username = $1', [username])).rows[0]) throw new HttpError(409, 'username_taken');
  const rid = 'res-' + crypto.randomBytes(5).toString('hex'), uid = id();
  await query('insert into residences (id, name, address, professions) values ($1, $2, $3, $4)', [rid, name, str(req.body.address, 200), JSON.stringify(DEFPROF)]);
  await query('insert into users (id,username,name,role,residence_id,password_hash) values ($1,$2,$3,$4,$5,$6)', [uid, username, dname, 'directeur', rid, await bcrypt.hash(d.password, 10)]);
  await defaultTemplate(rid);
  await logAct(req.user, 'res_create', { type: 'residence', id: rid, residenceId: rid, meta: { name, director: dname } });
  res.json({ ok: true, id: rid });
}));

// the residence's logo, at the top left of its sheets and internal forms: the platform admin, or the residence's director
app.put('/api/residences/:id/logo', auth, need('admin', 'directeur'), wrap(async (req, res) => {
  const r = await loadResidence(req.params.id);
  if (req.user.role === 'directeur' && req.user.residence_id !== r.id) throw forbid();
  const logo = await logoIn(req.body.logo ?? null, null);
  await query('update residences set logo = $1 where id = $2', [logo, r.id]);
  await logAct(req.user, 'settings_update', { type: 'settings', residenceId: r.id, meta: { name: r.name } });
  res.json({ ok: true, logo: logoUrl(logo) });
}));

// paid modules (the internal schedule): only the platform admin switches them on or off for a residence
app.put('/api/residences/:id/features', auth, needAdmin, wrap(async (req, res) => {
  const r = await loadResidence(req.params.id);
  const f = { ...(r.features || {}), horaire: req.body?.horaire === true };
  await query('update residences set features = $1 where id = $2', [JSON.stringify(f), r.id]);
  await logAct(req.user, 'settings_update', { type: 'settings', residenceId: r.id, meta: { name: r.name } });
  res.json({ ok: true, features: f });
}));

/* ---------- groups: the business that owns several residences, and its head office (siège social) ----------
   The platform admin creates the group, puts its residences in it and opens its head-office accounts (role 'siege'). */
app.post('/api/orgs', auth, needAdmin, wrap(async (req, res) => {
  const name = str(req.body?.name, 80);
  if (!name) throw bad('org_name');
  const oid = 'org-' + crypto.randomBytes(5).toString('hex');
  await query('insert into orgs (id, name) values ($1, $2)', [oid, name]);
  await logAct(req.user, 'org_create', { type: 'org', id: oid, meta: { name } }, null, { notify: false });
  res.json({ ok: true, id: oid });
}));
app.put('/api/orgs/:id', auth, needAdmin, wrap(async (req, res) => {
  const o = (await query('select * from orgs where id = $1', [req.params.id])).rows[0];
  if (!o) throw notFound();
  const name = str(req.body?.name, 80);
  if (!name) throw bad('org_name');
  await query('update orgs set name = $1 where id = $2', [name, o.id]);
  await logAct(req.user, 'org_update', { type: 'org', id: o.id, meta: { name } }, null, { notify: false });
  res.json({ ok: true });
}));
// the group a residence belongs to ('' takes it out of its group)
app.put('/api/residences/:id/org', auth, needAdmin, wrap(async (req, res) => {
  const r = await loadResidence(req.params.id), oid = str(req.body?.orgId, 80) || null;
  if (oid && !(await query('select 1 from orgs where id = $1', [oid])).rows[0]) throw bad('org');
  await query('update residences set org_id = $1 where id = $2', [oid, r.id]);
  await logAct(req.user, 'org_update', { type: 'org', id: oid || '', residenceId: r.id, meta: { name: r.name } }, null, { notify: false });
  res.json({ ok: true });
}));

/* ---------- assignments: the agency owner sends an employee to a residence ---------- */
async function asgInput(req) {
  const u = req.user, b = req.body;
  const emp = (await query(`select * from users where id = $1 and role = 'agence_employe' and agency_id = $2`, [str(b.employeeId, 80), u.agency_id])).rows[0];
  if (!emp) throw bad('asg_employee');
  const rid = str(b.residenceId, 80);
  if (!(await partnerOf(rid, u.agency_id))) throw bad('asg_residence');
  if (!isDate(b.from) || (b.to && !isDate(b.to)) || (b.to && b.to < b.from)) throw bad('period');
  return { emp, rid, from: b.from, to: b.to || null, note: str(b.note, 200) };
}
app.post('/api/assignments', auth, need('agence_proprio'), wrap(async (req, res) => {
  const v = await asgInput(req), aid = id();
  await query('insert into assignments (id,residence_id,agency_id,employee_id,date_from,date_to,note,created_by) values ($1,$2,$3,$4,$5,$6,$7,$8)',
    [aid, v.rid, req.user.agency_id, v.emp.id, v.from, v.to, v.note, req.user.id]);
  const rn = (await loadResidence(v.rid)).name;
  await logAct(req.user, 'asg_create', { type: 'assignment', id: aid, residenceId: v.rid, userId: v.emp.id, meta: { name: v.emp.name, residence: rn, from: v.from, to: v.to || '' } });
  res.json({ ok: true, id: aid });
}));
app.put('/api/assignments/:id', auth, need('agence_proprio'), wrap(async (req, res) => {
  const a = (await query('select * from assignments where id = $1 and agency_id = $2', [req.params.id, req.user.agency_id])).rows[0];
  if (!a) throw notFound();
  const v = await asgInput(req);
  await query('update assignments set residence_id=$1, employee_id=$2, date_from=$3, date_to=$4, note=$5 where id=$6', [v.rid, v.emp.id, v.from, v.to, v.note, a.id]);
  const rn = (await loadResidence(v.rid)).name;
  await logAct(req.user, 'asg_update', { type: 'assignment', id: a.id, residenceId: v.rid, userId: v.emp.id, meta: { name: v.emp.name, residence: rn, from: v.from, to: v.to || '' } });
  res.json({ ok: true });
}));
app.delete('/api/assignments/:id', auth, need('agence_proprio'), wrap(async (req, res) => {
  const a = (await query(`select a.*, u.name as emp, r.name as res from assignments a join users u on u.id = a.employee_id join residences r on r.id = a.residence_id where a.id = $1 and a.agency_id = $2`, [req.params.id, req.user.agency_id])).rows[0];
  if (!a) throw notFound();
  await query('delete from assignments where id = $1', [a.id]);
  await logAct(req.user, 'asg_delete', { type: 'assignment', id: a.id, residenceId: a.residence_id, userId: a.employee_id, meta: { name: a.emp, residence: a.res } });
  res.json({ ok: true });
}));

/* ---------- agencies (marketplace) ---------- */
// The director invites an agency (optionally with its owner's account) and adds or removes it from the residence.
// The agency owner keeps their own profile and listed hourly rates up to date.
const isUrl = v => typeof v === 'string' && /^https?:\/\/[^\s<>"']{3,200}$/i.test(v);
function ratesIn(obj) {
  const rates = {};
  for (const [k, v] of Object.entries(obj || {}).slice(0, 50)) {
    const n = Number(v);
    if (str(k, 80) && Number.isFinite(n) && n > 0 && n < 1000) rates[str(k, 80)] = cents(n);
  }
  return rates;
}
function profileIn(b, cur = {}) {
  const regions = (Array.isArray(b.regions) ? b.regions : String(b.regions || '').split(',')).map(x => str(x, 40)).filter(Boolean).slice(0, 12);
  const website = str(b.website, 200);
  return {
    ...cur, about: str(b.about, 1200), email: str(b.email, 120), website: isUrl(website) ? website : '', regions,
    avail247: !!b.avail247, notice: str(b.notice, 60),
  };
}
// a director may edit an agency's details only while nobody runs it (no owner account yet)
async function ownedAgency(aid) { return !!(await query(`select 1 from users where agency_id = $1 and role = 'agence_proprio' limit 1`, [aid])).rows[0]; }
app.post('/api/agencies', auth, needAdmin, wrap(async (req, res) => {
  const name = str(req.body.name, 80); if (!name) throw bad();
  const o = req.body.owner;
  let owner = null;
  if (o && (o.username || o.name)) {
    owner = { name: str(o.name, 80), username: uname(o.username), password: o.password };
    if (!owner.name) throw bad();
    if (!isUsername(owner.username)) throw bad('bad_username');
    if (typeof owner.password !== 'string' || owner.password.length < 8) throw bad('weak_password');
    if ((await query('select 1 from users where username = $1', [owner.username])).rows[0]) throw new HttpError(409, 'username_taken');
  }
  const aid = id();
  await query('insert into agencies (id,name,phone,profile) values ($1,$2,$3,$4)', [aid, name, str(req.body.phone, 30), JSON.stringify(profileIn({ email: req.body.email }))]);
  await logAct(req.user, 'ag_invite', { type: 'agency', id: aid, agencyId: aid, meta: { name } });
  if (owner) {
    const uid = id();
    await query('insert into users (id,username,name,role,agency_id,password_hash) values ($1,$2,$3,$4,$5,$6)', [uid, owner.username, owner.name, 'agence_proprio', aid, await bcrypt.hash(owner.password, 10)]);
    await logAct(req.user, 'user_create', { type: 'user', id: uid, agencyId: aid, meta: { name: owner.name, role: 'agence_proprio' } });
  }
  res.json({ ok: true, id: aid });
}));
app.put('/api/agencies/:id', auth, need('directeur', 'admin'), wrap(async (req, res) => {
  const a = await loadAgency(req.params.id);
  if (req.user.role !== 'admin' && await ownedAgency(a.id)) throw new HttpError(409, 'agency_owned');
  const name = str(req.body.name, 80); if (!name) throw bad();
  await query('update agencies set name=$1, phone=$2 where id=$3', [name, str(req.body.phone, 30), a.id]);
  await logAct(req.user, 'ag_update', { type: 'agency', id: a.id, agencyId: a.id, meta: { name } });
  res.json({ ok: true });
}));
// add the agency to the residence, or take it off (its employees can no longer send new sheets here)
app.post('/api/agencies/:id/partner', auth, need('directeur'), wrap(async (req, res) => {
  const rid = myRes(req.user), a = await loadAgency(req.params.id), on = !!req.body.partner;
  const cur = await partnerOf(rid, a.id);
  if (on === !!cur) return res.json({ ok: true });
  if (on) await query('insert into partners (residence_id, agency_id) values ($1, $2)', [rid, a.id]);
  else await query('delete from partners where residence_id = $1 and agency_id = $2', [rid, a.id]);
  await logAct(req.user, on ? 'ag_partner_add' : 'ag_partner_remove', { type: 'agency', id: a.id, agencyId: a.id, meta: { name: a.name } });
  res.json({ ok: true });
}));
// the agency's public profile and listed rates (its owner, or the director while nobody runs it)
app.put('/api/agencies/:id/profile', auth, need('directeur', 'agence_proprio'), wrap(async (req, res) => {
  const a = await loadAgency(req.params.id);
  if (req.user.role === 'agence_proprio' && req.user.agency_id !== a.id) throw forbid();
  if (req.user.role === 'directeur' && await ownedAgency(a.id)) throw new HttpError(409, 'agency_owned');
  const name = str(req.body.name, 80) || a.name;
  const profile = profileIn(req.body, a.profile || {});
  const rates = req.body.rates ? ratesIn(req.body.rates) : (a.rates || {});
  const logo = 'logo' in req.body ? await logoIn(req.body.logo, a.logo) : a.logo;
  await query('update agencies set name=$1, phone=$2, profile=$3, rates=$4, logo=$5 where id=$6', [name, str(req.body.phone, 30), JSON.stringify(profile), JSON.stringify(rates), logo, a.id]);
  await logAct(req.user, 'ag_profile', { type: 'agency', id: a.id, agencyId: a.id, meta: { name } });
  res.json({ ok: true });
}));
// logos: null or '' removes it, a data URL (PNG or JPEG) replaces it, anything else (the current URL) keeps it
async function logoIn(v, cur) {
  if (v === null || v === '') return null;
  if (typeof v === 'string' && v.startsWith('data:')) { const l = parseLogo(v); if (!l) throw bad('logo_invalid'); return storeLogo(l); }
  return cur || null;
}
// the agency's logo, at the top of its invoices: the platform admin, or the agency's owner
app.put('/api/agencies/:id/logo', auth, need('admin', 'agence_proprio'), wrap(async (req, res) => {
  const a = await loadAgency(req.params.id);
  if (req.user.role === 'agence_proprio' && req.user.agency_id !== a.id) throw forbid();
  const logo = await logoIn(req.body.logo ?? null, null);
  await query('update agencies set logo = $1 where id = $2', [logo, a.id]);
  await logAct(req.user, 'ag_profile', { type: 'agency', id: a.id, agencyId: a.id, meta: { name: a.name } });
  res.json({ ok: true, logo: logoUrl(logo) });
}));
app.delete('/api/agencies/:id', auth, needAdmin, wrap(async (req, res) => {
  const a = await loadAgency(req.params.id);
  const r = await query('select count(*)::int as n from users where agency_id = $1', [a.id]);
  if (r.rows[0].n > 0) throw new HttpError(409, 'agency_has_users');
  if ((await query('select 1 from sheets where agency_id = $1 limit 1', [a.id])).rows[0]) throw new HttpError(409, 'agency_has_sheets');
  await query('delete from agencies where id = $1', [a.id]);
  await logAct(req.user, 'ag_delete', { type: 'agency', id: a.id, meta: { name: a.name } });
  res.json({ ok: true });
}));

/* ---------- users ---------- */
// The admin creates directors (for a residence) and agency owners (for an agency).
// A director creates the residence's supervisors and scheduling agents; an agency owner creates their employees.
const DIR_CREATES = ['coordonnateur', 'agent_horaire', 'agente_admin', 'chef_unite', 'chef_maint', 'employe'];
async function userInput(req, existing) {
  const me = req.user;
  const name = str(req.body.name, 80), username = uname(req.body.username);
  let role = req.body.role, agencyId = null, residenceId = null, orgId = null;
  if (me.role === 'agence_proprio') { role = 'agence_employe'; agencyId = me.agency_id; }
  else if (me.role === 'agente_admin') { role = 'employe'; residenceId = me.residence_id; } // the administrative agent opens the employees' accounts
  else if (me.role === 'admin') {
    if (existing?.role === 'admin') { role = 'admin'; }
    else if (role === 'directeur') { residenceId = existing?.residence_id || str(req.body.residenceId, 80); if (!(await loadResidence(residenceId).catch(() => null))) throw bad('residence'); }
    else if (role === 'agence_proprio') { agencyId = existing?.agency_id || str(req.body.agencyId, 80); if (!(await query('select 1 from agencies where id = $1', [agencyId])).rows[0]) throw bad('agency'); }
    // a head-office director of a group (Directrice RH, Directeur des soins RI-RPA...): their title goes in profession
    else if (role === 'siege') { orgId = existing?.org_id || str(req.body.orgId, 80); if (!(await query('select 1 from orgs where id = $1', [orgId])).rows[0]) throw bad('org'); }
    // the security analyst: the security console only (journal, accounts, incident register), no residence or agency
    else if (role === 'securite') { /* no residence, no agency */ }
    else throw bad('role');
  } else {
    // a director keeps an existing director as director, but only creates the roles below
    if (!(DIR_CREATES.includes(role) || (role === 'directeur' && existing?.role === 'directeur'))) throw bad('role');
    residenceId = me.residence_id;
  }
  if (!name) throw bad();
  if (!isUsername(username)) throw bad('bad_username');
  if (existing && existing.id === me.id && role !== me.role) throw bad('cannot_change_own_role');
  const password = req.body.password;
  if (!existing || password) { if (typeof password !== 'string' || password.length < 8) throw bad('weak_password'); }
  // the security analyst's account opens the whole security journal: a longer password (PCI-DSS 8.3.6: 12 characters)
  if (role === 'securite' && password && String(password).length < 12) throw bad('weak_password');
  // a residence employee's file: number, service, job (kept with what the employee already gave, like a second phone)
  const hr = role === 'employe' && req.body.hr && typeof req.body.hr === 'object'
    ? { ...hrProfile(existing || {}), ...Object.fromEntries(['empNo', 'service', 'poste', 'secteur'].map(k => [k, str(req.body.hr[k], 60)])) } : null;
  if (hr && !SECTEURS.includes(hr.secteur)) hr.secteur = '';
  return { name, username, role, agencyId, residenceId, orgId, profession: str(req.body.profession, 80), phone: req.body.phone === undefined && existing ? existing.phone || '' : str(req.body.phone, 30), password, hr };
}
function canManage(me, target) {
  if (me.role === 'admin') return ['directeur', 'agence_proprio', 'siege', 'securite'].includes(target.role) || target.id === me.id;
  if (me.role === 'directeur') return (isStaff(target) || target.role === 'employe') && target.residence_id === me.residence_id;
  if (me.role === 'agente_admin') return target.role === 'employe' && target.residence_id === me.residence_id;
  return me.role === 'agence_proprio' && target.role === 'agence_employe' && target.agency_id === me.agency_id;
}
app.post('/api/users', auth, need('admin', 'directeur', 'agence_proprio', 'agente_admin'), wrap(async (req, res) => {
  const v = await userInput(req, null), nu = id();
  try {
    await query('insert into users (id,username,name,role,agency_id,residence_id,profession,password_hash,phone,hr,org_id) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)',
      [nu, v.username, v.name, v.role, v.agencyId, v.residenceId, v.profession, await bcrypt.hash(v.password, 10), v.phone, JSON.stringify(v.hr || {}), v.orgId]);
  } catch (e) { if (String(e.code) === '23505' || /unique/i.test(e.message)) throw new HttpError(409, 'username_taken'); throw e; }
  await logAct(req.user, 'user_create', { type: 'user', id: nu, agencyId: v.agencyId, meta: { name: v.name, role: v.role } });
  res.json({ ok: true });
}));
app.put('/api/users/:id', auth, need('admin', 'directeur', 'agence_proprio', 'agente_admin'), wrap(async (req, res) => {
  const t = (await query('select * from users where id = $1', [req.params.id])).rows[0];
  if (!t) throw notFound();
  if (!canManage(req.user, t)) throw forbid();
  const v = await userInput(req, t);
  try {
    await query('update users set username=$1, name=$2, role=$3, profession=$4, phone=$5 where id=$6', [v.username, v.name, v.role, v.profession, v.phone, t.id]);
  } catch (e) { if (String(e.code) === '23505' || /unique/i.test(e.message)) throw new HttpError(409, 'username_taken'); throw e; }
  if (v.password) await query('update users set password_hash=$1 where id=$2', [await bcrypt.hash(v.password, 10), t.id]);
  if (v.hr) await query('update users set hr=$1 where id=$2', [JSON.stringify(v.hr), t.id]);
  await logAct(req.user, 'user_update', { type: 'user', id: t.id, agencyId: v.agencyId, meta: { name: v.name, role: v.role, ...(t.role !== v.role ? { from: t.role } : {}), ...(v.password ? { pw: true } : {}) } });
  res.json({ ok: true });
}));
app.delete('/api/users/:id', auth, need('admin', 'directeur', 'agence_proprio', 'agente_admin'), wrap(async (req, res) => {
  const t = (await query('select * from users where id = $1', [req.params.id])).rows[0];
  if (!t) throw notFound();
  if (t.id === req.user.id || !canManage(req.user, t)) throw forbid();
  await query('delete from users where id = $1', [t.id]);
  await query('delete from notifications where user_id = $1', [t.id]);
  await logAct(req.user, 'user_delete', { type: 'user', id: t.id, agencyId: t.agency_id, meta: { name: t.name, role: t.role } });
  res.json({ ok: true });
}));

/* ---------- uploaded PDF sheets ---------- */
app.post('/api/files', auth, need('directeur'), express.raw({ type: 'application/pdf', limit: '12mb' }), wrap(async (req, res) => {
  const buf = req.body;
  if (!Buffer.isBuffer(buf) || buf.length < 100 || buf.subarray(0, 5).toString() !== '%PDF-') throw bad('pdf_invalid');
  const pages = await inspectPdf(buf);
  if (!pages) throw bad('pdf_invalid');
  const fid = crypto.createHash('sha256').update(buf).digest('hex').slice(0, 32);
  await query('insert into files (id,mime,name,data,pages) values ($1,$2,$3,$4,$5) on conflict (id) do nothing',
    [fid, 'application/pdf', str(req.get('x-file-name') ? decodeURIComponent(req.get('x-file-name')) : '', 120), buf.toString('base64'), JSON.stringify(pages)]);
  res.json({ ok: true, id: fid, pages });
}));
async function fileBuf(fid) {
  const r = await query('select data from files where id = $1', [fid]);
  if (!r.rows[0]) throw notFound();
  return SEC.decData(r.rows[0].data);
}
app.get('/api/files/:id', auth, wrap(async (req, res) => {
  const r = (await query('select mime, data, name from files where id = $1', [req.params.id])).rows[0];
  if (!r) throw notFound();
  // a void cheque of a hiring file: only the employee and the people who keep the files
  if (!(await canOpenFile(req.user, r.name))) throw notFound();
  const buf = SEC.decData(r.data);
  // a hiring-file document (bank details, tax forms): who opened it goes to the security journal
  if (SEC.sensitiveFile(r.name)) await SEC.secLog('sensitive_file_open', { req, target: { type: 'file', id: req.params.id }, meta: { owner: r.name.slice(4), self: r.name.slice(4) === req.user.id } });
  // uploaded PDF sheets, generated forms, and logos (PNG or JPEG)
  res.set('Content-Type', /^image\/(png|jpeg|webp)$/.test(r.mime) ? r.mime : 'application/pdf');
  res.set('Cache-Control', String(r.name || '').startsWith('onb:') ? 'private, no-store' : 'private, max-age=31536000, immutable'); // the id is a hash of the content
  res.send(buf);
}));

/* ---------- templates (custom forms) ---------- */
const frac = v => { const n = Number(v); if (!Number.isFinite(n)) throw bad('field_box'); return Math.round(Math.min(1, Math.max(0, n)) * 10000) / 10000; };
async function tplInput(b) {
  const name = str(b.name, 80); if (!name) throw bad();
  const kind = b.kind === 'pdf' ? 'pdf' : 'form';
  let pdf = null;
  if (kind === 'pdf') {
    const fr = await query('select id, pages from files where id = $1', [str(b.pdf?.fileId, 80)]);
    if (!fr.rows[0]) throw bad('pdf_missing');
    pdf = { fileId: fr.rows[0].id, pages: fr.rows[0].pages };
  }
  const ids = new Set();
  const fields = (Array.isArray(b.fields) ? b.fields : []).slice(0, kind === 'pdf' ? 150 : 40).map(f => {
    let fid = /^[a-zA-Z0-9_-]{1,40}$/.test(f.id) ? f.id : 'c' + crypto.randomBytes(4).toString('hex');
    if (ids.has(fid)) fid = 'c' + crypto.randomBytes(4).toString('hex');
    ids.add(fid);
    if (kind === 'form') {
      const label = str(f.label, 80), type = FTYPES.includes(f.type) ? f.type : 'text';
      if (!label) throw bad('field_label');
      return { id: fid, label, type, req: !!f.req, ...(type === 'select' ? { opts: (Array.isArray(f.opts) ? f.opts : []).map(o => str(o, 80)).filter(Boolean).slice(0, 40) } : {}) };
    }
    // position in the phone form (set by dragging in the editor)
    const ord = Number.isInteger(f.ord) && f.ord >= 0 && f.ord < 1000 ? { ord: f.ord } : {};
    if (f.type === 'head') {
      const label = str(f.label, 80); if (!label) throw bad('field_label');
      return { id: fid, type: 'head', label, role: FROLES.includes(f.role) ? f.role : 'employe', ...ord };
    }
    // a field placed on the PDF
    const type = ['data', 'check', 'sig', ...FILL_TYPES].includes(f.type) ? f.type : 'text';
    const page = Math.max(0, Math.min(pdf.pages.length - 1, parseInt(f.page, 10) || 0));
    const box = { page, x: frac(f.x), y: frac(f.y), w: frac(f.w), h: frac(f.h) };
    if (box.w < 0.005 || box.h < 0.004) throw bad('field_box');
    const label = str(f.label, 80);
    if (type === 'sig') return { id: fid, type, label, ...box, src: SIGS.includes(f.src) ? f.src : 'sig_emp' };
    if (type === 'data' || type === 'check') {
      const src = SOURCES.includes(f.src) || (/^f:[a-zA-Z0-9_-]{1,40}$/.test(f.src || '')) ? f.src : 'profession';
      return { id: fid, type, label, ...box, src, ...(type === 'check' ? { match: str(f.match, 80), mark: f.mark === 'circle' ? 'circle' : 'x' } : {}) };
    }
    if (!label) throw bad('field_label');
    return { id: fid, type, label, ...box, ...ord, role: FROLES.includes(f.role) ? f.role : 'employe', req: !!f.req,
      ...(type === 'select' ? { opts: (Array.isArray(f.opts) ? f.opts : []).map(o => str(o, 80)).filter(Boolean).slice(0, 40) } : {}) };
  });
  return { name, desc: str(b.desc, 160), active: b.active !== false, fields, kind, pdf };
}
async function myTemplate(req) {
  const t = (await query('select * from templates where id = $1 and residence_id = $2', [req.params.id, myRes(req.user)])).rows[0];
  if (!t) throw notFound();
  return t;
}
app.post('/api/templates', auth, need('directeur'), wrap(async (req, res) => {
  const v = await tplInput(req.body), tid = id();
  await query('insert into templates (id,name,description,active,fields,kind,pdf,residence_id) values ($1,$2,$3,$4,$5,$6,$7,$8)', [tid, v.name, v.desc, v.active, JSON.stringify(v.fields), v.kind, v.pdf && JSON.stringify(v.pdf), myRes(req.user)]);
  await logAct(req.user, 'tpl_create', { type: 'template', id: tid, meta: { name: v.name, n: v.fields.length } });
  res.json({ ok: true, id: tid });
}));
app.put('/api/templates/:id', auth, need('directeur'), wrap(async (req, res) => {
  await myTemplate(req);
  const v = await tplInput(req.body);
  await query('update templates set name=$1, description=$2, active=$3, fields=$4, kind=$5, pdf=$6 where id=$7', [v.name, v.desc, v.active, JSON.stringify(v.fields), v.kind, v.pdf && JSON.stringify(v.pdf), req.params.id]);
  await logAct(req.user, 'tpl_update', { type: 'template', id: req.params.id, meta: { name: v.name, n: v.fields.length } });
  res.json({ ok: true });
}));
app.delete('/api/templates/:id', auth, need('directeur'), wrap(async (req, res) => {
  const t = await myTemplate(req);
  await query('delete from templates where id = $1', [t.id]);
  if (t) await logAct(req.user, 'tpl_delete', { type: 'template', id: req.params.id, meta: { name: t.name } });
  res.json({ ok: true });
}));

/* ---------- sheets (the workflow) ---------- */
async function loadSheet(sid) {
  const r = await query('select * from sheets where id = $1', [sid]);
  if (!r.rows[0]) throw notFound();
  return r.rows[0];
}
function sheetFields(b, fields) {
  const profession = str(b.profession, 80), date = b.date, start = b.start, end = b.end;
  const pause = Math.max(0, Math.min(240, parseInt(b.pause, 10) || 0));
  if (!profession) throw bad('profession');
  if (!isDate(date) || !isTime(start) || !isTime(end)) throw bad('time');
  const vals = fieldValues(b.values, fieldsFor(fields, 'employe'));
  const d = sig(b.signature);
  if (!d) throw bad('signature');
  return { profession, date, start, end, pause, vals, hours: calcHours(start, end, pause), d };
}
// values typed in for the given fields (the employee's, or on a PDF sheet the coordinator's or director's)
function fieldValues(values, fields) {
  const vals = {};
  for (const f of fields) {
    const raw = values?.[f.id];
    if (f.type === 'checkbox') { if (f.req && !raw) throw bad('required:' + f.label); vals[f.id] = !!raw; }
    else {
      const v = str(raw == null ? '' : String(raw), 1000);
      if (f.req && !v) throw bad('required:' + f.label);
      if (f.type === 'select' && v && !(f.opts || []).includes(v)) throw bad('option');
      vals[f.id] = v;
    }
  }
  return vals;
}

// an employee may send a sheet to a residence only if their agency works there and they are assigned to it that day
async function canWorkThere(u, rid, date) {
  if (!rid || !(await partnerOf(rid, u.agency_id))) throw new HttpError(403, 'agency_inactive');
  if (!(await assignmentFor(u.id, rid, date))) throw new HttpError(403, 'not_assigned');
}
app.post('/api/sheets', auth, need('agence_employe'), wrap(async (req, res) => {
  const u = req.user;
  const t = (await query('select * from templates where id = $1 and active = true', [req.body.templateId])).rows[0];
  if (!t) throw bad('template');
  if (!isDate(req.body.date)) throw bad('date');
  await canWorkThere(u, t.residence_id, req.body.date); // before the fields: a form that is not theirs gets a clear answer
  const v = sheetFields(req.body, t.fields);
  const who = await checkPresenceCode(u, t.residence_id, req.body.code); // last step before saving: the coordinator's code
  const at = now(), sid = id();
  await query(`insert into sheets (id,employee_id,emp_name,agency_id,template_id,tpl_name,tpl_desc,tpl_fields,profession,date,start_time,end_time,pause,hours,vals,status,sig_emp,history,tpl_pdf,residence_id,code_by,code_at)
    values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,'a_confirmer',$16,$17,$18,$19,$20,$21)`,
  [sid, u.id, u.name, u.agency_id, t.id, t.name, t.description, JSON.stringify(t.fields), v.profession, v.date, v.start, v.end, v.pause, v.hours, JSON.stringify(v.vals),
    JSON.stringify({ d: v.d, at, by: u.id }), JSON.stringify([{ at, by: u.id, action: 'submit' }]), t.kind === 'pdf' && t.pdf ? JSON.stringify(t.pdf) : null, t.residence_id, who?.id || null, who ? at : null]);
  if (who) await logAct(u, 'code_ok', { type: 'sheet', id: sid, agencyId: u.agency_id, residenceId: t.residence_id, meta: { emp: u.name, coord: who.name, date: v.date } }, at);
  await logAct(u, 'sheet_submit', { type: 'sheet', id: sid, agencyId: u.agency_id, residenceId: t.residence_id, meta: { emp: u.name, date: v.date, profession: v.profession } }, at);
  res.json({ ok: true, id: sid });
}));

app.put('/api/sheets/:id', auth, need('agence_employe'), wrap(async (req, res) => {
  const s = await loadSheet(req.params.id);
  if (s.employee_id !== req.user.id) throw forbid();
  if (!['retourne', 'a_confirmer'].includes(s.status)) throw new HttpError(409, 'locked');
  let fields = s.tpl_fields, tpl = { id: s.template_id, name: s.tpl_name, description: s.tpl_desc, kind: s.tpl_pdf ? 'pdf' : 'form', pdf: s.tpl_pdf };
  if (req.body.templateId && req.body.templateId !== s.template_id) {
    const t = (await query('select * from templates where id = $1 and active = true and residence_id = $2', [req.body.templateId, s.residence_id])).rows[0];
    if (!t) throw bad('template');
    fields = t.fields; tpl = t;
  }
  const v = sheetFields(req.body, fields), at = now();
  await canWorkThere(req.user, s.residence_id, v.date);
  const history = [...(s.history || []), { at, by: req.user.id, action: 'resubmit' }];
  await query(`update sheets set template_id=$1, tpl_name=$2, tpl_desc=$3, tpl_fields=$4, profession=$5, date=$6, start_time=$7, end_time=$8, pause=$9, hours=$10, vals=$11,
    status='a_confirmer', sig_emp=$12, sig_coord=null, sig_dir=null, sig_agency=null, history=$13, tpl_pdf=$14, updated_at=now() where id=$15`,
  [tpl.id, tpl.name, tpl.description, JSON.stringify(fields), v.profession, v.date, v.start, v.end, v.pause, v.hours, JSON.stringify(v.vals), JSON.stringify({ d: v.d, at, by: req.user.id }), JSON.stringify(history),
    tpl.kind === 'pdf' && tpl.pdf ? JSON.stringify(tpl.pdf) : null, s.id]);
  await logAct(req.user, 'sheet_resubmit', { type: 'sheet', id: s.id, agencyId: s.agency_id, residenceId: s.residence_id, meta: { emp: s.emp_name, date: v.date, profession: v.profession } }, at);
  res.json({ ok: true, id: s.id });
}));

app.post('/api/sheets/:id/:action(confirm|approve|return)', auth, need('coordonnateur', 'directeur'), wrap(async (req, res) => {
  const s = await loadSheet(req.params.id), u = req.user, action = req.params.action, at = now();
  const note = str(req.body.note, 500);
  if (s.residence_id !== myRes(u)) throw notFound();
  const expected = u.role === 'coordonnateur' ? 'a_confirmer' : 'a_verifier';
  if (s.status !== expected) throw new HttpError(409, 'wrong_status');
  if (action === 'confirm' && u.role !== 'coordonnateur') throw forbid();
  if (action === 'approve' && u.role !== 'directeur') throw forbid();
  const history = JSON.stringify([...(s.history || []), { at, by: u.id, action, ...(note ? { note } : {}) }]);
  if (action === 'return') {
    if (!note) throw bad('note_required');
    await query(`update sheets set status='retourne', sig_coord=null, sig_dir=null, history=$1, updated_at=now() where id=$2`, [history, s.id]);
  } else {
    const d = sig(req.body.signature); if (!d) throw bad('signature');
    // on a PDF sheet the coordinator and the director may have their own fields to fill in (initials, notes...)
    const vals = JSON.stringify({ ...(s.vals || {}), ...fieldValues(req.body.values, fieldsFor(s.tpl_fields, action === 'confirm' ? 'coord' : 'dir')) });
    if (action === 'confirm') await query(`update sheets set status='a_verifier', sig_coord=$1, history=$2, vals=$3, updated_at=now() where id=$4`, [JSON.stringify({ d, at, by: u.id }), history, vals, s.id]);
    else await query(`update sheets set status='approuve', sig_dir=$1, history=$2, vals=$3, updated_at=now() where id=$4`, [JSON.stringify({ d, at, by: u.id }), history, vals, s.id]);
  }
  await logAct(u, 'sheet_' + action, { type: 'sheet', id: s.id, agencyId: s.agency_id, residenceId: s.residence_id, meta: { ...sheetMeta(s), ...(note ? { note: note.slice(0, 200) } : {}) } }, at);
  res.json({ ok: true });
}));

// last step: the employee's agency owner validates the approved sheet (it becomes billable), or returns it to the employee
app.post('/api/sheets/:id/agency/:action(validate|return)', auth, need('agence_proprio'), wrap(async (req, res) => {
  const s = await loadSheet(req.params.id), u = req.user, action = req.params.action, at = now();
  if (s.agency_id !== u.agency_id) throw notFound();
  if (s.status !== 'approuve') throw new HttpError(409, 'wrong_status');
  const note = str(req.body.note, 500);
  const hAction = action === 'validate' ? 'validate' : 'agreturn';
  const history = JSON.stringify([...(s.history || []), { at, by: u.id, action: hAction, ...(note ? { note } : {}) }]);
  if (action === 'return') {
    if (!note) throw bad('note_required');
    await query(`update sheets set status='retourne', sig_coord=null, sig_dir=null, sig_agency=null, history=$1, updated_at=now() where id=$2`, [history, s.id]);
  } else {
    await query(`update sheets set status='valide', sig_agency=$1, history=$2, updated_at=now() where id=$3`, [JSON.stringify({ at, by: u.id, ...(note ? { note } : {}) }), history, s.id]);
  }
  await logAct(u, 'sheet_' + hAction, { type: 'sheet', id: s.id, agencyId: s.agency_id, residenceId: s.residence_id, meta: { ...sheetMeta(s), ...(note ? { note: note.slice(0, 200) } : {}) } }, at);
  res.json({ ok: true });
}));

// the completed sheet, stamped on the residence's PDF
app.get('/api/sheets/:id/pdf', auth, wrap(async (req, res) => {
  const s = await loadSheet(req.params.id), u = req.user;
  if (u.role === 'agence_employe' && s.employee_id !== u.id) throw notFound();
  if (u.role === 'agence_proprio' && s.agency_id !== u.agency_id) throw notFound();
  if (isStaff(u) && s.residence_id !== u.residence_id) throw notFound();
  if (!s.tpl_pdf?.fileId) throw notFound();
  const names = new Map((await query('select id, name from users where id = any($1)', [[s.sig_coord?.by, s.sig_dir?.by, s.employee_id].filter(Boolean)])).rows.map(r => [r.id, r.name]));
  const ag = s.agency_id ? (await query('select name from agencies where id = $1', [s.agency_id])).rows[0] : null;
  const ctx = { profession: s.profession, date: s.date, start: s.start_time, end: s.end_time, pause: s.pause, hours: Number(s.hours), values: s.vals,
    empName: names.get(s.employee_id) || s.emp_name, agency: ag?.name || '', coordName: names.get(s.sig_coord?.by) || '', dirName: names.get(s.sig_dir?.by) || '',
    sigEmp: s.sig_emp, sigCoord: s.sig_coord, sigDir: s.sig_dir,
    logo: await logoBytes((await query('select logo from residences where id = $1', [s.residence_id])).rows[0]?.logo) };
  const out = await stampPdf(await fileBuf(s.tpl_pdf.fileId), s.tpl_fields, ctx);
  const fname = `feuille-${s.date}-${(s.emp_name || 'employe').normalize('NFD').replace(/[^a-zA-Z0-9]+/g, '-').toLowerCase()}.pdf`;
  res.set('Content-Type', 'application/pdf');
  res.set('Content-Disposition', `${req.query.dl ? 'attachment' : 'inline'}; filename="${fname}"`);
  res.send(Buffer.from(out));
}));

app.delete('/api/sheets/:id', auth, need('directeur'), wrap(async (req, res) => {
  const s = await loadSheet(req.params.id);
  if (s.residence_id !== myRes(req.user)) throw notFound();
  await query('delete from sheets where id = $1', [s.id]);
  await logAct(req.user, 'sheet_delete', { type: 'sheet', id: s.id, agencyId: s.agency_id, residenceId: s.residence_id, meta: sheetMeta(s) });
  res.json({ ok: true });
}));

/* ---------- agency billing (rates agreed with the residence, invoice details) ---------- */
async function loadAgency(aid) {
  const r = await query('select * from agencies where id = $1', [aid]);
  if (!r.rows[0]) throw notFound();
  return r.rows[0];
}
// the director sets the hourly rate agreed with the residence for each profession (overrides the agency's listed rate)
app.put('/api/agencies/:id/rates', auth, need('directeur'), wrap(async (req, res) => {
  const rid = myRes(req.user), a = await loadAgency(req.params.id);
  if (!(await partnerOf(rid, a.id))) throw new HttpError(409, 'not_partner');
  const rates = ratesIn(req.body.rates);
  await query('update partners set rates = $1 where residence_id = $2 and agency_id = $3', [JSON.stringify(rates), rid, a.id]);
  await logAct(req.user, 'ag_rates', { type: 'agency', id: a.id, agencyId: a.id, meta: { name: a.name } });
  res.json({ ok: true });
}));
// the agency owner fills in what goes on the invoice header
app.put('/api/agencies/:id/billing', auth, need('agence_proprio'), wrap(async (req, res) => {
  const a = await loadAgency(req.params.id);
  if (req.user.agency_id !== a.id) throw forbid();
  const b = { ...(a.billing || {}), address: str(req.body.address, 300), tps: str(req.body.tps, 40), tvq: str(req.body.tvq, 40), email: str(req.body.email, 120) };
  await query('update agencies set billing = $1 where id = $2', [JSON.stringify(b), a.id]);
  await logAct(req.user, 'ag_billing', { type: 'agency', id: a.id, agencyId: a.id, meta: { name: a.name } });
  res.json({ ok: true });
}));

// the template the agency's next invoices are printed with
app.put('/api/agencies/:id/invoice-style', auth, need('agence_proprio'), wrap(async (req, res) => {
  const a = await loadAgency(req.params.id), style = styleIn(req.body);
  if (req.user.agency_id !== a.id) throw forbid();
  if (!style) throw bad('inv_style');
  await query('update agencies set billing = $1 where id = $2', [JSON.stringify({ ...(a.billing || {}), style }), a.id]);
  res.json({ ok: true });
}));

/* ---------- invoices ---------- */
// brouillon (draft) -> envoyee (sent) -> approuvee -> payee
//                         \-> a_corriger (director's comments) -> envoyee again ...
async function loadInvoice(iid, u) {
  const r = await query('select * from invoices where id = $1', [iid]);
  const v = r.rows[0];
  if (!v) throw notFound();
  if (u.role === 'agence_proprio' && v.agency_id !== u.agency_id) throw notFound();
  if (u.role === 'directeur' && (v.status === 'brouillon' || v.residence_id !== u.residence_id)) throw notFound();
  if (!['directeur', 'agence_proprio'].includes(u.role)) throw forbid();
  return v;
}
// sheets already on another invoice that is not a draft (so a shift is never billed twice)
async function billedElsewhere(agencyId, invoiceId) {
  const r = await query(`select id, lines from invoices where agency_id = $1 and id <> $2 and status <> 'brouillon'`, [agencyId, invoiceId || '']);
  const set = new Set();
  for (const v of r.rows) for (const l of v.lines || []) if (l.sheetId) set.add(l.sheetId);
  return set;
}
async function nextNumber(agencyId) {
  const y = new Date().getFullYear();
  const r = await query('select number from invoices where agency_id = $1', [agencyId]);
  let max = 0;
  for (const { number } of r.rows) { const m = String(number).match(new RegExp('^' + y + '-(\\d+)$')); if (m) max = Math.max(max, +m[1]); }
  return `${y}-${String(max + 1).padStart(3, '0')}`;
}
async function logInv(u, action, v, note) {
  const ag = (await query('select name from agencies where id = $1', [v.agency_id])).rows[0];
  await logAct(u, action, { type: 'invoice', id: v.id, agencyId: v.agency_id, residenceId: v.residence_id, meta: { ...invMeta(v, ag?.name), ...(note ? { note: String(note).slice(0, 200) } : {}) } });
}
const hist = (v, entry) => JSON.stringify([...(v.history || []), { at: now(), ...entry }]);

app.post('/api/invoices', auth, need('agence_proprio'), wrap(async (req, res) => {
  const u = req.user, from = req.body.from, to = req.body.to, rid = str(req.body.residenceId, 80);
  if (!isDate(from) || !isDate(to) || from > to) throw bad('period');
  const pr = await partnerOf(rid, u.agency_id);
  if (!pr) throw bad('inv_residence');
  const ag = await loadAgency(u.agency_id);
  const taken = await billedElsewhere(u.agency_id, null);
  const sh = (await query(`select * from sheets where agency_id = $1 and residence_id = $2 and status = 'valide' and date >= $3 and date <= $4 order by date, start_time`, [u.agency_id, rid, from, to])).rows;
  const lines = sh.filter(s => !taken.has(s.id)).map(s => lineFromSheet(s, { ...(ag.rates || {}), ...(pr.rates || {}) }));
  const t = totals(lines, true), iid = id();
  await query(`insert into invoices (id,agency_id,number,period_from,period_to,status,lines,taxable,subtotal,tps,tvq,total,history,created_by,residence_id)
    values ($1,$2,$3,$4,$5,'brouillon',$6,true,$7,$8,$9,$10,$11,$12,$13)`,
  [iid, u.agency_id, await nextNumber(u.agency_id), from, to, JSON.stringify(lines), t.subtotal, t.tps, t.tvq, t.total, JSON.stringify([{ at: now(), by: u.id, action: 'create' }]), u.id, rid]);
  res.json({ ok: true, id: iid });
}));

app.put('/api/invoices/:id', auth, need('agence_proprio'), wrap(async (req, res) => {
  const v = await loadInvoice(req.params.id, req.user);
  if (!['brouillon', 'a_corriger'].includes(v.status)) throw new HttpError(409, 'inv_locked');
  const b = req.body, from = b.from, to = b.to;
  if (!isDate(from) || !isDate(to) || from > to) throw bad('period');
  const ids = new Set();
  const lines = (Array.isArray(b.lines) ? b.lines : []).slice(0, 400).map(l => {
    const hours = Number(l.hours), rate = Number(l.rate);
    if (!Number.isFinite(hours) || hours < 0 || hours > 1000 || !Number.isFinite(rate) || rate < 0 || rate > 10000) throw bad('inv_line');
    const lid = /^[a-zA-Z0-9_-]{1,60}$/.test(l.id) ? l.id : 'l-' + crypto.randomBytes(5).toString('hex');
    if (ids.has(lid)) throw bad('inv_line'); ids.add(lid);
    if (l.kind === 'shift') {
      if (typeof l.sheetId !== 'string') throw bad('inv_line');
      return { id: lid, kind: 'shift', sheetId: l.sheetId, date: isDate(l.date) ? l.date : '', empName: str(l.empName, 80), profession: str(l.profession, 80), hours: cents(hours), rate: cents(rate), desc: str(l.desc, 200) };
    }
    const desc = str(l.desc, 200); if (!desc) throw bad('inv_desc');
    return { id: lid, kind: 'extra', date: isDate(l.date) ? l.date : '', desc, hours: cents(hours), rate: cents(rate) };
  });
  // shift lines must point to sheets of this agency; names and professions come from the sheet, not from the client
  const sids = lines.filter(l => l.kind === 'shift').map(l => l.sheetId);
  if (sids.length) {
    const r = await query('select id, agency_id, residence_id, emp_name, profession, date from sheets where id = any($1)', [sids]);
    const m = new Map(r.rows.map(x => [x.id, x]));
    for (const l of lines) if (l.kind === 'shift') {
      const s = m.get(l.sheetId);
      if (!s || s.agency_id !== v.agency_id || s.residence_id !== v.residence_id) throw bad('inv_sheet');
      Object.assign(l, { empName: s.emp_name, profession: s.profession, date: s.date });
    }
  }
  const taxable = b.taxable !== false, t = totals(lines, taxable);
  await query(`update invoices set number=$1, period_from=$2, period_to=$3, lines=$4, taxable=$5, subtotal=$6, tps=$7, tvq=$8, total=$9, notes=$10, updated_at=now() where id=$11`,
    [str(b.number, 40) || v.number, from, to, JSON.stringify(lines), taxable, t.subtotal, t.tps, t.tvq, t.total, str(b.notes, 1000), v.id]);
  res.json({ ok: true });
}));

// another template for this invoice only, while the agency can still edit it
app.put('/api/invoices/:id/style', auth, need('agence_proprio'), wrap(async (req, res) => {
  const v = await loadInvoice(req.params.id, req.user), style = styleIn(req.body);
  if (!['brouillon', 'a_corriger'].includes(v.status)) throw new HttpError(409, 'inv_locked');
  if (!style) throw bad('inv_style');
  await query('update invoices set style = $1, updated_at = now() where id = $2', [JSON.stringify(style), v.id]);
  res.json({ ok: true });
}));

app.delete('/api/invoices/:id', auth, need('agence_proprio'), wrap(async (req, res) => {
  const v = await loadInvoice(req.params.id, req.user);
  if (v.status !== 'brouillon') throw new HttpError(409, 'inv_locked');
  await query('delete from invoices where id = $1', [v.id]);
  res.json({ ok: true });
}));

// the agency sends (or sends again after corrections). Hard rules are checked here, not only in the browser.
app.post('/api/invoices/:id/send', auth, need('agence_proprio'), wrap(async (req, res) => {
  const u = req.user, v = await loadInvoice(req.params.id, u);
  if (!['brouillon', 'a_corriger'].includes(v.status)) throw new HttpError(409, 'inv_locked');
  const lines = v.lines || [];
  if (!lines.length) throw bad('inv_empty');
  const sids = lines.filter(l => l.kind === 'shift').map(l => l.sheetId);
  if (new Set(sids).size !== sids.length) throw bad('inv_dup');
  if (sids.length) {
    const r = await query('select id, status, agency_id, residence_id from sheets where id = any($1)', [sids]);
    const m = new Map(r.rows.map(x => [x.id, x]));
    if (sids.some(sid => m.get(sid)?.status !== 'valide' || m.get(sid)?.agency_id !== v.agency_id || m.get(sid)?.residence_id !== v.residence_id)) throw bad('inv_not_approved');
    const taken = await billedElsewhere(v.agency_id, v.id);
    if (sids.some(sid => taken.has(sid))) throw bad('inv_dup');
  }
  const note = str(req.body.note, 1000);
  // the template is kept with the invoice from here on: changing the usual one later does not change what was sent
  const style = v.status === 'brouillon' ? styleOf(v, (await loadAgency(v.agency_id)).billing) : styleIn(v.style) || INV_STYLE;
  await query(`update invoices set status='envoyee', history=$1, style=$3, updated_at=now() where id=$2`,
    [hist(v, { by: u.id, action: v.status === 'a_corriger' ? 'resend' : 'send', ...(note ? { note } : {}) }), v.id, JSON.stringify(style)]);
  await logInv(u, v.status === 'a_corriger' ? 'inv_resend' : 'inv_send', v, note);
  res.json({ ok: true });
}));

// the director returns the invoice with an overall note and/or comments on specific lines
app.post('/api/invoices/:id/return', auth, need('directeur'), wrap(async (req, res) => {
  const v = await loadInvoice(req.params.id, req.user);
  if (v.status !== 'envoyee') throw new HttpError(409, 'wrong_status');
  const lineIds = new Set((v.lines || []).map(l => l.id));
  const comments = (Array.isArray(req.body.comments) ? req.body.comments : []).slice(0, 400)
    .map(c => ({ lineId: String(c.lineId || ''), text: str(c.text, 500) })).filter(c => c.text && lineIds.has(c.lineId));
  const note = str(req.body.note, 1000);
  if (!note && !comments.length) throw bad('note_required');
  await query(`update invoices set status='a_corriger', history=$1, updated_at=now() where id=$2`,
    [hist(v, { by: req.user.id, action: 'return', ...(note ? { note } : {}), ...(comments.length ? { comments } : {}) }), v.id]);
  await logInv(req.user, 'inv_return', v, note || comments[0]?.text);
  res.json({ ok: true });
}));

app.post('/api/invoices/:id/approve', auth, need('directeur'), wrap(async (req, res) => {
  const v = await loadInvoice(req.params.id, req.user);
  if (v.status !== 'envoyee') throw new HttpError(409, 'wrong_status');
  const note = str(req.body.note, 1000);
  await query(`update invoices set status='approuvee', history=$1, updated_at=now() where id=$2`, [hist(v, { by: req.user.id, action: 'approve', ...(note ? { note } : {}) }), v.id]);
  await logInv(req.user, 'inv_approve', v, note);
  res.json({ ok: true });
}));

app.post('/api/invoices/:id/paid', auth, need('directeur'), wrap(async (req, res) => {
  const v = await loadInvoice(req.params.id, req.user);
  if (v.status !== 'approuvee') throw new HttpError(409, 'wrong_status');
  const note = str(req.body.note, 200);
  await query(`update invoices set status='payee', history=$1, updated_at=now() where id=$2`, [hist(v, { by: req.user.id, action: 'paid', ...(note ? { note } : {}) }), v.id]);
  await logInv(req.user, 'inv_paid', v, note);
  res.json({ ok: true });
}));

// a message in the invoice conversation, without changing its status
app.post('/api/invoices/:id/message', auth, need('directeur', 'agence_proprio'), wrap(async (req, res) => {
  const v = await loadInvoice(req.params.id, req.user);
  const note = str(req.body.note, 1000);
  if (!note) throw bad('note_required');
  await query(`update invoices set history=$1, updated_at=now() where id=$2`, [hist(v, { by: req.user.id, action: 'message', note }), v.id]);
  if (v.status !== 'brouillon') await logInv(req.user, 'inv_message', v, note);
  res.json({ ok: true });
}));

/* ---------- activity log (director) ---------- */
app.get('/api/activity', auth, need('directeur'), wrap(async (req, res) => {
  const q = req.query, where = [], p = [];
  const add = (sql, v) => { p.push(v); where.push(sql.replace('?', '$' + p.length)); };
  // this residence's events, plus what the agencies working here did on their own side (profile, rates...)
  const rid = myRes(req.user);
  p.push(rid); where.push(`(residence_id = $${p.length} or (residence_id is null and agency_id in (select agency_id from partners where residence_id = $${p.length})))`);
  if (CATS.includes(q.cat)) add('cat = ?', q.cat);
  if (typeof q.actor === 'string' && q.actor) add('actor_id = ?', str(q.actor, 80));
  if (typeof q.role === 'string' && q.role) add('actor_role = ?', str(q.role, 40));
  if (typeof q.agency === 'string' && q.agency) add('agency_id = ?', str(q.agency, 80));
  if (typeof q.target === 'string' && q.target) add('target_id = ?', str(q.target, 80));
  if (typeof q.action === 'string' && ACTIONS[q.action]) add('action = ?', q.action);
  if (isDate(q.from)) add('at >= ?::timestamptz', q.from + 'T00:00:00');
  if (isDate(q.to)) add('at < (?::date + 1)::timestamptz', q.to);
  const base = where.length ? 'where ' + where.join(' and ') : '';
  const counts = (await query(`select action, count(*)::int as n from activity ${base} group by action`, p)).rows;
  // next page: everything older than the last row shown ("<iso time>|<id>")
  const bm = typeof q.before === 'string' && q.before.match(/^([0-9T:.\-+Z]{10,40})\|(\d{1,18})$/);
  if (bm && !isNaN(Date.parse(bm[1]))) { p.push(bm[1], bm[2]); where.push(`(at, id) < ($${p.length - 1}::timestamptz, $${p.length}::bigint)`); }
  const limit = Math.min(200, Math.max(10, parseInt(q.limit, 10) || 80));
  const rows = (await query(`select * from activity ${where.length ? 'where ' + where.join(' and ') : ''} order by at desc, id desc limit ${limit + 1}`, p)).rows;
  res.json({
    items: rows.slice(0, limit).map(r => ({ id: String(r.id), at: r.at, cursor: new Date(r.at).toISOString() + '|' + r.id, actorId: r.actor_id, actorName: r.actor_name, actorRole: r.actor_role, action: r.action, cat: r.cat, targetType: r.target_type, targetId: r.target_id, agencyId: r.agency_id, meta: r.meta })),
    more: rows.length > limit, counts: Object.fromEntries(counts.map(c => [c.action, c.n])),
  });
}));

/* ---------- internal HR forms of the residences ---------- */
hrRoutes(app, { auth, need, wrap, bad, forbid, notFound, HttpError, str, isDate, isTime, sig, now, id });
annRoutes(app, { auth, need, wrap, bad, notFound, HttpError, str, id });
schedRoutes(app, { auth, need, wrap, bad, notFound, HttpError, str, isDate, id });
repartRoutes(app, { auth, need, wrap, bad, notFound, HttpError, str, isDate, id });
trainRoutes(app, { auth, need, wrap, bad, forbid, notFound, HttpError, str, sig });
renfortRoutes(app, { auth, need, wrap, bad, str });
punchRoutes(app, { auth, need, wrap, bad, forbid, notFound, HttpError, str, id });
securityRoutes(app, { auth, need, wrap, bad, notFound, HttpError, str });
hiringRoutes(app, { auth, need, wrap, bad, notFound, HttpError, str, id });
auth0Routes(app, {
  secret: JWT_SECRET, prod: PROD, wrap,
  // the app's account for an Auth0 sign-in: linked by Auth0's id, or by username the first time (sign-ups on the
  // Auth0 side are turned off, so only this app creates usernames there)
  async findUser(sub, username) {
    let u = (await query('select * from users where auth0_sub = $1', [sub])).rows[0];
    if (!u && username) {
      u = (await query('select * from users where username = $1 and auth0_sub is null', [username])).rows[0];
      if (u) { await query('update users set auth0_sub = $1 where id = $2', [sub, u.id]); await SEC.secLog('auth0_link', { user: u }); }
    }
    if (u) return u;
    const su = (await query('select status from signups where auth0_sub = $1', [sub])).rows[0];
    return su ? { pending: su.status === 'attente', refused: su.status === 'refuse' } : null;
  },
  async startSession(res, u, req) {
    await SEC.secLog('login_ok', { req, user: u, meta: { via: 'auth0' } });
    setSession(res, u.id, 'a0');
    await logAct(u, 'login');
  },
});

/* ---------- security: start-up checks, encryption of old files, retention, anchor of the journal ---------- */
async function seedSecurityDemo() {
  if ((await query(`select 1 from users where role = 'securite' limit 1`)).rows[0]) return false;
  if ((await query(`select 1 from users where username = 'securite'`)).rows[0]) return false;
  await query('insert into users (id,username,name,role,profession,password_hash) values ($1,$2,$3,$4,$5,$6)', ['u-sec', 'securite', 'Analyste sécurité', 'securite', 'Analyste en sécurité de l’information', await bcrypt.hash('demo1234', 10)]);
  return true;
}
async function securityStart() {
  const n = await SEC.encryptSensitiveFiles();
  if (n) console.log(`Sécurité : ${n} document(s) du dossier d’embauche chiffré(s) (AES-256-GCM).`);
  await SEC.purgeOld();
  const bad = (await SEC.configFindings()).filter(f => !f.ok);
  await SEC.secLog('app_start', { meta: { node: process.version, findings: bad.map(f => f.id) } });
  for (const f of bad.filter(f => f.level === 'critical')) { console.warn(`Sécurité : à corriger avant la production : ${f.id}`); }
  if (!SEC.KEYS.dataSet || !SEC.KEYS.logSet) await SEC.secLog('config_warning', { meta: { missing: [!SEC.KEYS.dataSet && 'DATA_ENCRYPTION_KEY', !SEC.KEYS.logSet && 'SECURITY_LOG_KEY'].filter(Boolean) } });
  // the latest hash, written to the server's own logs (kept by the host): cutting rows off the end of the journal shows up against it
  const anchor = async () => { const l = (await query('select id, hash from security_events order by id desc limit 1')).rows[0]; if (l) console.log(`Ancre du journal de sécurité : #${l.id} ${l.hash}`); };
  await anchor();
  setInterval(() => { SEC.purgeOld(); anchor(); }, 24 * 3600e3).unref();
}

/* ---------- static front end ---------- */
app.use('/api', (req, res) => res.status(404).json({ error: 'not_found' }));
app.use('/vendor/pdfjs', express.static(path.join(__dirname, '..', 'node_modules', 'pdfjs-dist', 'legacy', 'build'), { maxAge: '7d' }));
// index.html points to the current version of the CSS and JS, so a new release shows up without a hard refresh
const PUB = path.join(__dirname, '..', 'public');
const VERSION = crypto.createHash('sha1').update(['css/styles.css', 'js/app.js', 'js/fieldmap.mjs', 'js/hrforms.mjs', 'js/sched.mjs', 'js/tour.mjs', 'js/tour-text.mjs', 'js/invoice-doc.mjs'].map(f => fs.readFileSync(path.join(PUB, f))).join('')).digest('hex').slice(0, 10);
const INDEX = fs.readFileSync(path.join(PUB, 'index.html'), 'utf8').replace('/css/styles.css', `/css/styles.css?v=${VERSION}`).replace('/js/app.js', `/js/app.js?v=${VERSION}`);
const sendIndex = (req, res) => { res.set('Cache-Control', 'no-cache'); res.type('html').send(INDEX); };
app.get(['/', '/index.html'], sendIndex);
app.get(['/securite', '/confidentialite', '/embauche'], (req, res) => { res.set('Cache-Control', 'no-cache'); res.sendFile(path.join(PUB, req.path.slice(1) + '.html')); });
app.use(express.static(PUB, { extensions: ['html'], index: false, setHeaders: (res, p) => { if (/\.(css|m?js)$/.test(p)) res.set('Cache-Control', 'no-cache'); } }));
app.get('*', sendIndex);

app.use((err, req, res, next) => {
  if (err instanceof HttpError) return res.status(err.status).json({ error: err.code, ...(err.extra || {}) });
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'invalid_json' });
  console.error(err);
  res.status(500).json({ error: 'server_error' });
});

await initDb();
await SEC.migrateSecurity();
if (process.env.SEED_DEMO === 'true') {
  const r = await query('select count(*)::int as n from users');
  if (r.rows[0].n === 0) { await seedDemo(); console.log('Données de démo ajoutées (SEED_DEMO=true).'); }
}
// a demo database made before the internal HR forms: add their demo accounts and forms once
if ((await getSettings()).demo && await seedHrDemo()) console.log('Démo : formulaires internes (manon, lina, eric, sarah, yves) ajoutés.');
if ((await getSettings()).demo && await seedHrMore()) console.log('Démo : feuilles bleues et mauves ajoutées.');
if ((await getSettings()).demo && await seedAnnDemo()) console.log('Démo : annonces de la directrice ajoutées.');
if ((await getSettings()).demo && await seedSchedDemo()) console.log('Démo : horaire, capsules de formation et dossiers d’embauche ajoutés.');
if ((await getSettings()).demo && await seedRepartDemo()) console.log('Démo : feuille de répartition ajoutée.');
if ((await getSettings()).demo && await seedOrgDemo()) console.log('Démo : siège social et chefs de section ajoutés.');
if ((await getSettings()).demo && await renameDemoUsers()) console.log('Démo : comptes renommés (camille, stephanie, josee, gwladys, esther, johanne, valerie, mohamed, carma, simon).');
if ((await getSettings()).demo && await seedRenfortDemo()) console.log('Démo : groupe Excelsoins, Résidence Les Écluses Saint-Lambert et renfort entre résidences ajoutés.');
if ((await getSettings()).demo && await seedTrainDemo()) console.log('Démo : calendrier de formation et registre de synthèse ajoutés.');
if ((await getSettings()).demo && await upgradeDemoSheet()) console.log('Démo : feuille rose avec l’emplacement du logo de la résidence.');
if ((await getSettings()).demo && await seedAnnSigs()) console.log('Démo : annonces signées par leur auteur.');
if ((await getSettings()).demo && await seedPunchDemo()) console.log('Démo : borne de poinçon, NIP 2468 et poinçons des deux dernières semaines ajoutés.');
await backfillActivity();
if ((await getSettings()).demo && await seedSecurityDemo()) console.log('Démo : compte « securite » (analyste sécurité) ajouté.');
await securityStart();
app.listen(PORT, () => console.log(`Présence+ : http://localhost:${PORT}`));
