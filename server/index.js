import 'dotenv/config';
import express from 'express';
import cookieParser from 'cookie-parser';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { initDb, query } from './db.js';
import { seedDemo } from './seed-data.js';
import { totals, lineFromSheet, cents } from './billing.js';
import { inspectPdf, stampPdf } from './pdf.js';
import { logAct, backfillActivity, sheetMeta, invMeta, ACTIONS, CATS } from './activity.js';
import { SOURCES, SIGS, FILL_TYPES, ROLES as FROLES, fieldsFor } from '../public/js/fieldmap.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;
const PROD = process.env.NODE_ENV === 'production';
const JWT_SECRET = process.env.JWT_SECRET || (PROD ? null : 'dev-secret-change-me');
if (!JWT_SECRET) { console.error('JWT_SECRET is required in production. Set it in your environment.'); process.exit(1); }
const COOKIE = 'ft_session';

const ROLES = ['directeur', 'coordonnateur', 'agence_proprio', 'agence_employe'];
const FTYPES = ['text', 'textarea', 'number', 'select', 'checkbox', 'date', 'time'];
const DEFPROF = ['Préposé(e) aux bénéficiaires (PAB)', 'Infirmier(ère) auxiliaire', 'Infirmier(ère)', 'Aide de service', 'Cuisinier(ère)', 'Entretien ménager'];

const app = express();
app.set('trust proxy', 1);
app.disable('x-powered-by');
app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());
app.use((req, res, next) => {
  res.set('X-Content-Type-Options', 'nosniff');
  res.set('X-Frame-Options', 'DENY');
  res.set('Referrer-Policy', 'same-origin');
  next();
});

/* ---------- helpers ---------- */
class HttpError extends Error { constructor(status, code) { super(code); this.status = status; this.code = code; } }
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
  id: r.id, employeeId: r.employee_id, empName: r.emp_name, agencyId: r.agency_id, templateId: r.template_id,
  tplName: r.tpl_name, tplDesc: r.tpl_desc, tplFields: r.tpl_fields, profession: r.profession, date: r.date,
  start: r.start_time, end: r.end_time, pause: r.pause, hours: Number(r.hours), values: r.vals, status: r.status,
  sigEmp: r.sig_emp, sigCoord: r.sig_coord, sigDir: r.sig_dir, history: r.history, createdAt: r.created_at, updatedAt: r.updated_at, tplPdf: r.tpl_pdf || null,
});
const userOut = (r, withLogin) => ({ id: r.id, name: r.name, role: r.role, agencyId: r.agency_id || '', profession: r.profession, ...(withLogin ? { username: r.username } : {}) });
const tplOut = r => ({ id: r.id, name: r.name, desc: r.description, active: r.active, fields: r.fields, kind: r.kind || 'form', pdf: r.pdf || null, createdAt: r.created_at });
// full: the director (every agency, to browse and compare) or the agency owner (their own)
const agOut = (r, full) => ({ id: r.id, name: r.name, phone: r.phone, partner: r.partner !== false, createdAt: r.created_at,
  ...(full ? { billing: r.billing || {}, profile: r.profile || {}, rates: r.rates || {}, partnerSince: r.partner_since } : {}) });
const invOut = r => ({
  id: r.id, agencyId: r.agency_id, number: r.number, from: r.period_from, to: r.period_to, status: r.status, lines: r.lines, taxable: r.taxable,
  subtotal: Number(r.subtotal), tps: Number(r.tps), tvq: Number(r.tvq), total: Number(r.total), notes: r.notes, history: r.history,
  createdBy: r.created_by, createdAt: r.created_at, updatedAt: r.updated_at,
});

async function getSettings() {
  const r = await query('select data from settings where id = 1');
  return r.rows[0]?.data || { name: '', professions: DEFPROF };
}

/* ---------- auth ---------- */
function setSession(res, uid) {
  const token = jwt.sign({ uid }, JWT_SECRET, { expiresIn: '14d' });
  res.cookie(COOKIE, token, { httpOnly: true, sameSite: 'lax', secure: PROD, maxAge: 14 * 864e5, path: '/' });
}
async function auth(req, res, next) {
  try {
    const t = req.cookies[COOKIE];
    if (!t) throw 0;
    const { uid } = jwt.verify(t, JWT_SECRET);
    const r = await query('select * from users where id = $1', [uid]);
    if (!r.rows[0]) throw 0;
    req.user = r.rows[0];
    next();
  } catch (e) { res.status(401).json({ error: 'unauthenticated' }); }
}
const need = (...roles) => (req, res, next) => (roles.includes(req.user.role) ? next() : res.status(403).json({ error: 'forbidden' }));

// very small login rate limit: 10 failed attempts per IP per 15 minutes
const fails = new Map();
function limited(ip) { const f = fails.get(ip); return f && f.n >= 10 && f.until > Date.now(); }
function failed(ip) { const f = fails.get(ip); if (!f || f.until < Date.now()) fails.set(ip, { n: 1, until: Date.now() + 15 * 60e3 }); else f.n++; }

app.get('/api/status', wrap(async (req, res) => {
  const r = await query('select count(*)::int as n from users');
  const s = await getSettings();
  res.json({ needsSetup: r.rows[0].n === 0, name: s.name || '', demo: !!s.demo });
}));

app.post('/api/setup', wrap(async (req, res) => {
  const r = await query('select count(*)::int as n from users');
  if (r.rows[0].n > 0) throw forbid();
  const residence = str(req.body.residence, 80), name = str(req.body.name, 80), username = uname(req.body.username), password = req.body.password;
  if (!residence || !name) throw bad();
  if (!isUsername(username)) throw bad('bad_username');
  if (typeof password !== 'string' || password.length < 8) throw bad('weak_password');
  await query(`insert into settings (id, data) values (1, $1) on conflict (id) do update set data = excluded.data`, [JSON.stringify({ name: residence, professions: DEFPROF })]);
  const uid = id();
  await query('insert into users (id,username,name,role,password_hash) values ($1,$2,$3,$4,$5)', [uid, username, name, 'directeur', await bcrypt.hash(password, 10)]);
  const t = await query('select count(*)::int as n from templates');
  if (t.rows[0].n === 0) {
    await query('insert into templates (id,name,description,fields) values ($1,$2,$3,$4)', [id(), 'Feuille de temps, personnel d’agence', 'À remplir à la fin de chaque quart', JSON.stringify([
      { id: 'unite', label: 'Unité / étage', type: 'select', req: true, opts: ['1er étage', '2e étage', '3e étage'] },
      { id: 'remplace', label: 'Remplace (nom de l’employé absent)', type: 'text', req: false },
      { id: 'remarques', label: 'Remarques', type: 'textarea', req: false },
    ])]);
  }
  setSession(res, uid);
  res.json({ ok: true });
}));

app.post('/api/login', wrap(async (req, res) => {
  const ip = req.ip;
  if (limited(ip)) return res.status(429).json({ error: 'too_many_attempts' });
  const username = str(req.body.username, 120).toLowerCase(), password = typeof req.body.password === 'string' ? req.body.password : '';
  const r = await query('select * from users where username = $1', [username]);
  const u = r.rows[0];
  if (!u || !(await bcrypt.compare(password, u.password_hash))) { failed(ip); return res.status(401).json({ error: 'bad_credentials' }); }
  fails.delete(ip);
  setSession(res, u.id);
  await logAct(u, 'login');
  res.json({ ok: true });
}));

app.post('/api/logout', (req, res) => { res.clearCookie(COOKIE, { path: '/' }); res.json({ ok: true }); });

app.post('/api/me/password', auth, wrap(async (req, res) => {
  const { current, password } = req.body;
  if (typeof password !== 'string' || password.length < 8) throw bad('weak_password');
  if (!(await bcrypt.compare(String(current || ''), req.user.password_hash))) throw new HttpError(400, 'bad_credentials');
  await query('update users set password_hash = $1 where id = $2', [await bcrypt.hash(password, 10), req.user.id]);
  await logAct(req.user, 'pw_change', { type: 'user', id: req.user.id, meta: { name: req.user.name } });
  res.json({ ok: true });
}));

/* ---------- data for the current user ---------- */
app.get('/api/data', auth, wrap(async (req, res) => {
  const u = req.user;
  const [settings, ag, tp] = await Promise.all([getSettings(), query('select * from agencies order by name'), query('select * from templates order by created_at')]);
  let users, sheets;
  if (u.role === 'directeur') {
    users = (await query('select * from users order by name')).rows.map(r => userOut(r, true));
    sheets = (await query('select * from sheets order by date desc, created_at desc')).rows;
  } else if (u.role === 'coordonnateur') {
    users = (await query('select * from users order by name')).rows.map(r => userOut(r, false));
    sheets = (await query('select * from sheets order by date desc, created_at desc')).rows;
  } else if (u.role === 'agence_proprio') {
    users = (await query(`select * from users where agency_id = $1 or role in ('directeur','coordonnateur') order by name`, [u.agency_id])).rows
      .map(r => userOut(r, r.agency_id === u.agency_id));
    sheets = (await query('select * from sheets where agency_id = $1 order by date desc, created_at desc', [u.agency_id])).rows;
  } else {
    users = (await query(`select * from users where id = $1 or role in ('directeur','coordonnateur') order by name`, [u.id])).rows.map(r => userOut(r, r.id === u.id));
    sheets = (await query('select * from sheets where employee_id = $1 order by date desc, created_at desc', [u.id])).rows;
  }
  // invoices: the director sees every invoice that was sent (drafts stay private to the agency); an agency owner sees their own
  let invoices = [];
  if (u.role === 'directeur') invoices = (await query(`select * from invoices where status <> 'brouillon' order by created_at desc`)).rows;
  else if (u.role === 'agence_proprio') invoices = (await query('select * from invoices where agency_id = $1 order by created_at desc', [u.agency_id])).rows;
  res.json({
    me: userOut(u, true), settings, agencies: ag.rows.map(r => agOut(r, u.role === 'directeur' || (u.role === 'agence_proprio' && r.id === u.agency_id))),
    templates: tp.rows.map(tplOut), users, sheets: sheets.map(sheetOut), invoices: invoices.map(invOut),
  });
}));

/* ---------- settings ---------- */
app.put('/api/settings', auth, need('directeur'), wrap(async (req, res) => {
  const cur = await getSettings();
  const professions = Array.isArray(req.body.professions) ? req.body.professions.map(p => str(p, 80)).filter(Boolean).slice(0, 50) : cur.professions;
  const data = { ...cur, name: str(req.body.name, 80) || cur.name, professions };
  await query(`insert into settings (id, data) values (1, $1) on conflict (id) do update set data = excluded.data`, [JSON.stringify(data)]);
  await logAct(req.user, 'settings_update', { type: 'settings', meta: { name: data.name } });
  res.json({ ok: true });
}));

/* ---------- agencies (marketplace) ---------- */
// The director invites an agency (optionally with its owner's account) and adds or removes it from the residence.
// The agency owner keeps their own profile and listed hourly rates up to date.
const isLogo = v => typeof v === 'string' && v.length < 140000 && /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(v);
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
    logo: b.logo === null || b.logo === '' ? '' : isLogo(b.logo) ? b.logo : (cur.logo || ''),
  };
}
app.post('/api/agencies', auth, need('directeur'), wrap(async (req, res) => {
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
  const aid = id(), partner = req.body.partner !== false;
  await query('insert into agencies (id,name,phone,profile,partner,partner_since) values ($1,$2,$3,$4,$5,$6)',
    [aid, name, str(req.body.phone, 30), JSON.stringify(profileIn({ email: req.body.email })), partner, partner ? now() : null]);
  await logAct(req.user, 'ag_invite', { type: 'agency', id: aid, agencyId: aid, meta: { name } });
  if (owner) {
    const uid = id();
    await query('insert into users (id,username,name,role,agency_id,password_hash) values ($1,$2,$3,$4,$5,$6)', [uid, owner.username, owner.name, 'agence_proprio', aid, await bcrypt.hash(owner.password, 10)]);
    await logAct(req.user, 'user_create', { type: 'user', id: uid, agencyId: aid, meta: { name: owner.name, role: 'agence_proprio' } });
  }
  res.json({ ok: true, id: aid });
}));
app.put('/api/agencies/:id', auth, need('directeur'), wrap(async (req, res) => {
  const name = str(req.body.name, 80); if (!name) throw bad();
  const r = await query('update agencies set name=$1, phone=$2 where id=$3', [name, str(req.body.phone, 30), req.params.id]);
  if (!r.rowCount && !r.affectedRows) throw notFound();
  await logAct(req.user, 'ag_update', { type: 'agency', id: req.params.id, agencyId: req.params.id, meta: { name } });
  res.json({ ok: true });
}));
// add the agency to the residence, or take it off (its employees can no longer send new sheets)
app.post('/api/agencies/:id/partner', auth, need('directeur'), wrap(async (req, res) => {
  const a = await loadAgency(req.params.id), on = !!req.body.partner;
  if (on === (a.partner !== false)) return res.json({ ok: true });
  await query('update agencies set partner=$1, partner_since=$2 where id=$3', [on, on ? now() : null, a.id]);
  await logAct(req.user, on ? 'ag_partner_add' : 'ag_partner_remove', { type: 'agency', id: a.id, agencyId: a.id, meta: { name: a.name } });
  res.json({ ok: true });
}));
// the agency's public profile and listed rates (its owner, or the director)
app.put('/api/agencies/:id/profile', auth, need('directeur', 'agence_proprio'), wrap(async (req, res) => {
  const a = await loadAgency(req.params.id);
  if (req.user.role === 'agence_proprio' && req.user.agency_id !== a.id) throw forbid();
  const name = str(req.body.name, 80) || a.name;
  const profile = profileIn(req.body, a.profile || {});
  const rates = req.body.rates ? ratesIn(req.body.rates) : (a.rates || {});
  await query('update agencies set name=$1, phone=$2, profile=$3, rates=$4 where id=$5', [name, str(req.body.phone, 30), JSON.stringify(profile), JSON.stringify(rates), a.id]);
  await logAct(req.user, 'ag_profile', { type: 'agency', id: a.id, agencyId: a.id, meta: { name } });
  res.json({ ok: true });
}));
app.delete('/api/agencies/:id', auth, need('directeur'), wrap(async (req, res) => {
  const a = await loadAgency(req.params.id);
  const r = await query('select count(*)::int as n from users where agency_id = $1', [a.id]);
  if (r.rows[0].n > 0) throw new HttpError(409, 'agency_has_users');
  await query('delete from agencies where id = $1', [a.id]);
  await logAct(req.user, 'ag_delete', { type: 'agency', id: a.id, meta: { name: a.name } });
  res.json({ ok: true });
}));

/* ---------- users ---------- */
async function userInput(req, existing) {
  const me = req.user;
  const name = str(req.body.name, 80), username = uname(req.body.username);
  let role = req.body.role, agencyId = str(req.body.agencyId, 80) || null;
  if (me.role === 'agence_proprio') { role = 'agence_employe'; agencyId = me.agency_id; }
  if (!name || !ROLES.includes(role)) throw bad();
  if (!isUsername(username)) throw bad('bad_username');
  if (role.startsWith('agence')) {
    if (!agencyId) throw bad('agency_required');
    const a = await query('select id from agencies where id = $1', [agencyId]);
    if (!a.rows[0]) throw bad('agency_required');
  } else agencyId = null;
  if (existing && existing.id === me.id && role !== me.role) throw bad('cannot_change_own_role');
  const password = req.body.password;
  if (!existing || password) { if (typeof password !== 'string' || password.length < 8) throw bad('weak_password'); }
  return { name, username, role, agencyId, profession: str(req.body.profession, 80), password };
}
function canManage(me, target) {
  if (me.role === 'directeur') return true;
  return me.role === 'agence_proprio' && target.role === 'agence_employe' && target.agency_id === me.agency_id;
}
app.post('/api/users', auth, need('directeur', 'agence_proprio'), wrap(async (req, res) => {
  const v = await userInput(req, null), nu = id();
  try {
    await query('insert into users (id,username,name,role,agency_id,profession,password_hash) values ($1,$2,$3,$4,$5,$6,$7)',
      [nu, v.username, v.name, v.role, v.agencyId, v.profession, await bcrypt.hash(v.password, 10)]);
  } catch (e) { if (String(e.code) === '23505' || /unique/i.test(e.message)) throw new HttpError(409, 'username_taken'); throw e; }
  await logAct(req.user, 'user_create', { type: 'user', id: nu, agencyId: v.agencyId, meta: { name: v.name, role: v.role } });
  res.json({ ok: true });
}));
app.put('/api/users/:id', auth, need('directeur', 'agence_proprio'), wrap(async (req, res) => {
  const t = (await query('select * from users where id = $1', [req.params.id])).rows[0];
  if (!t) throw notFound();
  if (!canManage(req.user, t)) throw forbid();
  const v = await userInput(req, t);
  try {
    await query('update users set username=$1, name=$2, role=$3, agency_id=$4, profession=$5 where id=$6', [v.username, v.name, v.role, v.agencyId, v.profession, t.id]);
  } catch (e) { if (String(e.code) === '23505' || /unique/i.test(e.message)) throw new HttpError(409, 'username_taken'); throw e; }
  if (v.password) await query('update users set password_hash=$1 where id=$2', [await bcrypt.hash(v.password, 10), t.id]);
  await logAct(req.user, 'user_update', { type: 'user', id: t.id, agencyId: v.agencyId, meta: { name: v.name, role: v.role, ...(t.role !== v.role ? { from: t.role } : {}), ...(v.password ? { pw: true } : {}) } });
  res.json({ ok: true });
}));
app.delete('/api/users/:id', auth, need('directeur', 'agence_proprio'), wrap(async (req, res) => {
  const t = (await query('select * from users where id = $1', [req.params.id])).rows[0];
  if (!t) throw notFound();
  if (t.id === req.user.id || !canManage(req.user, t)) throw forbid();
  await query('delete from users where id = $1', [t.id]);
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
  return Buffer.from(r.rows[0].data, 'base64');
}
app.get('/api/files/:id', auth, wrap(async (req, res) => {
  const buf = await fileBuf(req.params.id);
  res.set('Content-Type', 'application/pdf');
  res.set('Cache-Control', 'private, max-age=31536000, immutable'); // the id is a hash of the content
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
app.post('/api/templates', auth, need('directeur'), wrap(async (req, res) => {
  const v = await tplInput(req.body), tid = id();
  await query('insert into templates (id,name,description,active,fields,kind,pdf) values ($1,$2,$3,$4,$5,$6,$7)', [tid, v.name, v.desc, v.active, JSON.stringify(v.fields), v.kind, v.pdf && JSON.stringify(v.pdf)]);
  await logAct(req.user, 'tpl_create', { type: 'template', id: tid, meta: { name: v.name, n: v.fields.length } });
  res.json({ ok: true, id: tid });
}));
app.put('/api/templates/:id', auth, need('directeur'), wrap(async (req, res) => {
  const v = await tplInput(req.body);
  await query('update templates set name=$1, description=$2, active=$3, fields=$4, kind=$5, pdf=$6 where id=$7', [v.name, v.desc, v.active, JSON.stringify(v.fields), v.kind, v.pdf && JSON.stringify(v.pdf), req.params.id]);
  await logAct(req.user, 'tpl_update', { type: 'template', id: req.params.id, meta: { name: v.name, n: v.fields.length } });
  res.json({ ok: true });
}));
app.delete('/api/templates/:id', auth, need('directeur'), wrap(async (req, res) => {
  const t = (await query('select name from templates where id = $1', [req.params.id])).rows[0];
  await query('delete from templates where id = $1', [req.params.id]);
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

app.post('/api/sheets', auth, need('agence_employe'), wrap(async (req, res) => {
  const u = req.user;
  const ag = (await query('select partner from agencies where id = $1', [u.agency_id])).rows[0];
  if (ag && ag.partner === false) throw new HttpError(403, 'agency_inactive');
  const t = (await query('select * from templates where id = $1 and active = true', [req.body.templateId])).rows[0];
  if (!t) throw bad('template');
  const v = sheetFields(req.body, t.fields);
  const at = now(), sid = id();
  await query(`insert into sheets (id,employee_id,emp_name,agency_id,template_id,tpl_name,tpl_desc,tpl_fields,profession,date,start_time,end_time,pause,hours,vals,status,sig_emp,history,tpl_pdf)
    values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,'a_confirmer',$16,$17,$18)`,
  [sid, u.id, u.name, u.agency_id, t.id, t.name, t.description, JSON.stringify(t.fields), v.profession, v.date, v.start, v.end, v.pause, v.hours, JSON.stringify(v.vals),
    JSON.stringify({ d: v.d, at, by: u.id }), JSON.stringify([{ at, by: u.id, action: 'submit' }]), t.kind === 'pdf' && t.pdf ? JSON.stringify(t.pdf) : null]);
  await logAct(u, 'sheet_submit', { type: 'sheet', id: sid, agencyId: u.agency_id, meta: { emp: u.name, date: v.date, profession: v.profession } }, at);
  res.json({ ok: true, id: sid });
}));

app.put('/api/sheets/:id', auth, need('agence_employe'), wrap(async (req, res) => {
  const s = await loadSheet(req.params.id);
  if (s.employee_id !== req.user.id) throw forbid();
  if (!['retourne', 'a_confirmer'].includes(s.status)) throw new HttpError(409, 'locked');
  let fields = s.tpl_fields, tpl = { id: s.template_id, name: s.tpl_name, description: s.tpl_desc, kind: s.tpl_pdf ? 'pdf' : 'form', pdf: s.tpl_pdf };
  if (req.body.templateId && req.body.templateId !== s.template_id) {
    const t = (await query('select * from templates where id = $1 and active = true', [req.body.templateId])).rows[0];
    if (!t) throw bad('template');
    fields = t.fields; tpl = t;
  }
  const v = sheetFields(req.body, fields), at = now();
  const history = [...(s.history || []), { at, by: req.user.id, action: 'resubmit' }];
  await query(`update sheets set template_id=$1, tpl_name=$2, tpl_desc=$3, tpl_fields=$4, profession=$5, date=$6, start_time=$7, end_time=$8, pause=$9, hours=$10, vals=$11,
    status='a_confirmer', sig_emp=$12, sig_coord=null, sig_dir=null, history=$13, tpl_pdf=$14, updated_at=now() where id=$15`,
  [tpl.id, tpl.name, tpl.description, JSON.stringify(fields), v.profession, v.date, v.start, v.end, v.pause, v.hours, JSON.stringify(v.vals), JSON.stringify({ d: v.d, at, by: req.user.id }), JSON.stringify(history),
    tpl.kind === 'pdf' && tpl.pdf ? JSON.stringify(tpl.pdf) : null, s.id]);
  await logAct(req.user, 'sheet_resubmit', { type: 'sheet', id: s.id, agencyId: s.agency_id, meta: { emp: s.emp_name, date: v.date, profession: v.profession } }, at);
  res.json({ ok: true, id: s.id });
}));

app.post('/api/sheets/:id/:action(confirm|approve|return)', auth, need('coordonnateur', 'directeur'), wrap(async (req, res) => {
  const s = await loadSheet(req.params.id), u = req.user, action = req.params.action, at = now();
  const note = str(req.body.note, 500);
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
  await logAct(u, 'sheet_' + action, { type: 'sheet', id: s.id, agencyId: s.agency_id, meta: { ...sheetMeta(s), ...(note ? { note: note.slice(0, 200) } : {}) } }, at);
  res.json({ ok: true });
}));

// the completed sheet, stamped on the residence's PDF
app.get('/api/sheets/:id/pdf', auth, wrap(async (req, res) => {
  const s = await loadSheet(req.params.id), u = req.user;
  if (u.role === 'agence_employe' && s.employee_id !== u.id) throw notFound();
  if (u.role === 'agence_proprio' && s.agency_id !== u.agency_id) throw notFound();
  if (!s.tpl_pdf?.fileId) throw notFound();
  const names = new Map((await query('select id, name from users where id = any($1)', [[s.sig_coord?.by, s.sig_dir?.by, s.employee_id].filter(Boolean)])).rows.map(r => [r.id, r.name]));
  const ag = s.agency_id ? (await query('select name from agencies where id = $1', [s.agency_id])).rows[0] : null;
  const ctx = { profession: s.profession, date: s.date, start: s.start_time, end: s.end_time, pause: s.pause, hours: Number(s.hours), values: s.vals,
    empName: names.get(s.employee_id) || s.emp_name, agency: ag?.name || '', coordName: names.get(s.sig_coord?.by) || '', dirName: names.get(s.sig_dir?.by) || '',
    sigEmp: s.sig_emp, sigCoord: s.sig_coord, sigDir: s.sig_dir };
  const out = await stampPdf(await fileBuf(s.tpl_pdf.fileId), s.tpl_fields, ctx);
  const fname = `feuille-${s.date}-${(s.emp_name || 'employe').normalize('NFD').replace(/[^a-zA-Z0-9]+/g, '-').toLowerCase()}.pdf`;
  res.set('Content-Type', 'application/pdf');
  res.set('Content-Disposition', `${req.query.dl ? 'attachment' : 'inline'}; filename="${fname}"`);
  res.send(Buffer.from(out));
}));

app.delete('/api/sheets/:id', auth, need('directeur'), wrap(async (req, res) => {
  const s = await loadSheet(req.params.id);
  await query('delete from sheets where id = $1', [s.id]);
  await logAct(req.user, 'sheet_delete', { type: 'sheet', id: s.id, agencyId: s.agency_id, meta: sheetMeta(s) });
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
  const a = await loadAgency(req.params.id);
  const rates = ratesIn(req.body.rates);
  await query('update agencies set billing = $1 where id = $2', [JSON.stringify({ ...(a.billing || {}), rates }), a.id]);
  await logAct(req.user, 'ag_rates', { type: 'agency', id: a.id, agencyId: a.id, meta: { name: a.name } });
  res.json({ ok: true });
}));
// the agency owner fills in what goes on the invoice header
app.put('/api/agencies/:id/billing', auth, need('directeur', 'agence_proprio'), wrap(async (req, res) => {
  const a = await loadAgency(req.params.id);
  if (req.user.role === 'agence_proprio' && req.user.agency_id !== a.id) throw forbid();
  const b = { ...(a.billing || {}), address: str(req.body.address, 300), tps: str(req.body.tps, 40), tvq: str(req.body.tvq, 40), email: str(req.body.email, 120) };
  await query('update agencies set billing = $1 where id = $2', [JSON.stringify(b), a.id]);
  await logAct(req.user, 'ag_billing', { type: 'agency', id: a.id, agencyId: a.id, meta: { name: a.name } });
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
  if (u.role === 'directeur' && v.status === 'brouillon') throw notFound();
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
  await logAct(u, action, { type: 'invoice', id: v.id, agencyId: v.agency_id, meta: { ...invMeta(v, ag?.name), ...(note ? { note: String(note).slice(0, 200) } : {}) } });
}
const hist = (v, entry) => JSON.stringify([...(v.history || []), { at: now(), ...entry }]);

app.post('/api/invoices', auth, need('agence_proprio'), wrap(async (req, res) => {
  const u = req.user, from = req.body.from, to = req.body.to;
  if (!isDate(from) || !isDate(to) || from > to) throw bad('period');
  const ag = await loadAgency(u.agency_id);
  const taken = await billedElsewhere(u.agency_id, null);
  const sh = (await query(`select * from sheets where agency_id = $1 and status = 'approuve' and date >= $2 and date <= $3 order by date, start_time`, [u.agency_id, from, to])).rows;
  const lines = sh.filter(s => !taken.has(s.id)).map(s => lineFromSheet(s, { ...(ag.rates || {}), ...(ag.billing?.rates || {}) }));
  const t = totals(lines, true), iid = id();
  await query(`insert into invoices (id,agency_id,number,period_from,period_to,status,lines,taxable,subtotal,tps,tvq,total,history,created_by)
    values ($1,$2,$3,$4,$5,'brouillon',$6,true,$7,$8,$9,$10,$11,$12)`,
  [iid, u.agency_id, await nextNumber(u.agency_id), from, to, JSON.stringify(lines), t.subtotal, t.tps, t.tvq, t.total, JSON.stringify([{ at: now(), by: u.id, action: 'create' }]), u.id]);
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
    const r = await query('select id, agency_id, emp_name, profession, date from sheets where id = any($1)', [sids]);
    const m = new Map(r.rows.map(x => [x.id, x]));
    for (const l of lines) if (l.kind === 'shift') {
      const s = m.get(l.sheetId);
      if (!s || s.agency_id !== v.agency_id) throw bad('inv_sheet');
      Object.assign(l, { empName: s.emp_name, profession: s.profession, date: s.date });
    }
  }
  const taxable = b.taxable !== false, t = totals(lines, taxable);
  await query(`update invoices set number=$1, period_from=$2, period_to=$3, lines=$4, taxable=$5, subtotal=$6, tps=$7, tvq=$8, total=$9, notes=$10, updated_at=now() where id=$11`,
    [str(b.number, 40) || v.number, from, to, JSON.stringify(lines), taxable, t.subtotal, t.tps, t.tvq, t.total, str(b.notes, 1000), v.id]);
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
    const r = await query('select id, status, agency_id from sheets where id = any($1)', [sids]);
    const m = new Map(r.rows.map(x => [x.id, x]));
    if (sids.some(sid => m.get(sid)?.status !== 'approuve' || m.get(sid)?.agency_id !== v.agency_id)) throw bad('inv_not_approved');
    const taken = await billedElsewhere(v.agency_id, v.id);
    if (sids.some(sid => taken.has(sid))) throw bad('inv_dup');
  }
  const note = str(req.body.note, 1000);
  await query(`update invoices set status='envoyee', history=$1, updated_at=now() where id=$2`,
    [hist(v, { by: u.id, action: v.status === 'a_corriger' ? 'resend' : 'send', ...(note ? { note } : {}) }), v.id]);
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

/* ---------- static front end ---------- */
app.use('/api', (req, res) => res.status(404).json({ error: 'not_found' }));
app.use('/vendor/pdfjs', express.static(path.join(__dirname, '..', 'node_modules', 'pdfjs-dist', 'legacy', 'build'), { maxAge: '7d' }));
// index.html points to the current version of the CSS and JS, so a new release shows up without a hard refresh
const PUB = path.join(__dirname, '..', 'public');
const VERSION = crypto.createHash('sha1').update(['css/styles.css', 'js/app.js', 'js/fieldmap.mjs'].map(f => fs.readFileSync(path.join(PUB, f))).join('')).digest('hex').slice(0, 10);
const INDEX = fs.readFileSync(path.join(PUB, 'index.html'), 'utf8').replace('/css/styles.css', `/css/styles.css?v=${VERSION}`).replace('/js/app.js', `/js/app.js?v=${VERSION}`);
const sendIndex = (req, res) => { res.set('Cache-Control', 'no-cache'); res.type('html').send(INDEX); };
app.get(['/', '/index.html'], sendIndex);
app.use(express.static(PUB, { extensions: ['html'], index: false, setHeaders: (res, p) => { if (/\.(css|m?js)$/.test(p)) res.set('Cache-Control', 'no-cache'); } }));
app.get('*', sendIndex);

app.use((err, req, res, next) => {
  if (err instanceof HttpError) return res.status(err.status).json({ error: err.code });
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'invalid_json' });
  console.error(err);
  res.status(500).json({ error: 'server_error' });
});

await initDb();
if (process.env.SEED_DEMO === 'true') {
  const r = await query('select count(*)::int as n from users');
  if (r.rows[0].n === 0) { await seedDemo(); console.log('Données de démo ajoutées (SEED_DEMO=true).'); }
}
await backfillActivity();
app.listen(PORT, () => console.log(`Présence+ : http://localhost:${PORT}`));
