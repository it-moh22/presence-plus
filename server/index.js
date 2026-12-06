import 'dotenv/config';
import express from 'express';
import cookieParser from 'cookie-parser';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { initDb, query } from './db.js';
import { seedDemo } from './seed-data.js';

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
app.use(express.json({ limit: '300kb' }));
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
  sigEmp: r.sig_emp, sigCoord: r.sig_coord, sigDir: r.sig_dir, history: r.history, createdAt: r.created_at, updatedAt: r.updated_at,
});
const userOut = (r, withLogin) => ({ id: r.id, name: r.name, role: r.role, agencyId: r.agency_id || '', profession: r.profession, ...(withLogin ? { username: r.username } : {}) });
const tplOut = r => ({ id: r.id, name: r.name, desc: r.description, active: r.active, fields: r.fields, createdAt: r.created_at });
const agOut = r => ({ id: r.id, name: r.name, phone: r.phone, createdAt: r.created_at });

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
  res.json({ ok: true });
}));

app.post('/api/logout', (req, res) => { res.clearCookie(COOKIE, { path: '/' }); res.json({ ok: true }); });

app.post('/api/me/password', auth, wrap(async (req, res) => {
  const { current, password } = req.body;
  if (typeof password !== 'string' || password.length < 8) throw bad('weak_password');
  if (!(await bcrypt.compare(String(current || ''), req.user.password_hash))) throw new HttpError(400, 'bad_credentials');
  await query('update users set password_hash = $1 where id = $2', [await bcrypt.hash(password, 10), req.user.id]);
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
  res.json({
    me: userOut(u, true), settings, agencies: ag.rows.map(agOut), templates: tp.rows.map(tplOut), users, sheets: sheets.map(sheetOut),
  });
}));

/* ---------- settings ---------- */
app.put('/api/settings', auth, need('directeur'), wrap(async (req, res) => {
  const cur = await getSettings();
  const professions = Array.isArray(req.body.professions) ? req.body.professions.map(p => str(p, 80)).filter(Boolean).slice(0, 50) : cur.professions;
  const data = { ...cur, name: str(req.body.name, 80) || cur.name, professions };
  await query(`insert into settings (id, data) values (1, $1) on conflict (id) do update set data = excluded.data`, [JSON.stringify(data)]);
  res.json({ ok: true });
}));

/* ---------- agencies ---------- */
app.post('/api/agencies', auth, need('directeur'), wrap(async (req, res) => {
  const name = str(req.body.name, 80); if (!name) throw bad();
  await query('insert into agencies (id,name,phone) values ($1,$2,$3)', [id(), name, str(req.body.phone, 30)]);
  res.json({ ok: true });
}));
app.put('/api/agencies/:id', auth, need('directeur'), wrap(async (req, res) => {
  const name = str(req.body.name, 80); if (!name) throw bad();
  const r = await query('update agencies set name=$1, phone=$2 where id=$3', [name, str(req.body.phone, 30), req.params.id]);
  if (!r.rowCount && !r.affectedRows) throw notFound();
  res.json({ ok: true });
}));
app.delete('/api/agencies/:id', auth, need('directeur'), wrap(async (req, res) => {
  const r = await query('select count(*)::int as n from users where agency_id = $1', [req.params.id]);
  if (r.rows[0].n > 0) throw new HttpError(409, 'agency_has_users');
  await query('delete from agencies where id = $1', [req.params.id]);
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
  const v = await userInput(req, null);
  try {
    await query('insert into users (id,username,name,role,agency_id,profession,password_hash) values ($1,$2,$3,$4,$5,$6,$7)',
      [id(), v.username, v.name, v.role, v.agencyId, v.profession, await bcrypt.hash(v.password, 10)]);
  } catch (e) { if (String(e.code) === '23505' || /unique/i.test(e.message)) throw new HttpError(409, 'username_taken'); throw e; }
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
  res.json({ ok: true });
}));
app.delete('/api/users/:id', auth, need('directeur', 'agence_proprio'), wrap(async (req, res) => {
  const t = (await query('select * from users where id = $1', [req.params.id])).rows[0];
  if (!t) throw notFound();
  if (t.id === req.user.id || !canManage(req.user, t)) throw forbid();
  await query('delete from users where id = $1', [t.id]);
  res.json({ ok: true });
}));

/* ---------- templates (custom forms) ---------- */
function tplInput(b) {
  const name = str(b.name, 80); if (!name) throw bad();
  const fields = (Array.isArray(b.fields) ? b.fields : []).slice(0, 40).map(f => {
    const label = str(f.label, 80), type = FTYPES.includes(f.type) ? f.type : 'text';
    if (!label) throw bad('field_label');
    const fid = /^[a-zA-Z0-9_-]{1,40}$/.test(f.id) ? f.id : 'c' + crypto.randomBytes(4).toString('hex');
    return { id: fid, label, type, req: !!f.req, ...(type === 'select' ? { opts: (Array.isArray(f.opts) ? f.opts : []).map(o => str(o, 80)).filter(Boolean).slice(0, 40) } : {}) };
  });
  return { name, desc: str(b.desc, 160), active: b.active !== false, fields };
}
app.post('/api/templates', auth, need('directeur'), wrap(async (req, res) => {
  const v = tplInput(req.body);
  await query('insert into templates (id,name,description,active,fields) values ($1,$2,$3,$4,$5)', [id(), v.name, v.desc, v.active, JSON.stringify(v.fields)]);
  res.json({ ok: true });
}));
app.put('/api/templates/:id', auth, need('directeur'), wrap(async (req, res) => {
  const v = tplInput(req.body);
  await query('update templates set name=$1, description=$2, active=$3, fields=$4 where id=$5', [v.name, v.desc, v.active, JSON.stringify(v.fields), req.params.id]);
  res.json({ ok: true });
}));
app.delete('/api/templates/:id', auth, need('directeur'), wrap(async (req, res) => {
  await query('delete from templates where id = $1', [req.params.id]);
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
  const vals = {};
  for (const f of fields) {
    const raw = b.values?.[f.id];
    if (f.type === 'checkbox') vals[f.id] = !!raw;
    else {
      const v = str(raw == null ? '' : String(raw), 1000);
      if (f.req && !v) throw bad('required:' + f.label);
      if (f.type === 'select' && v && !(f.opts || []).includes(v)) throw bad('option');
      vals[f.id] = v;
    }
  }
  const d = sig(b.signature);
  if (!d) throw bad('signature');
  return { profession, date, start, end, pause, vals, hours: calcHours(start, end, pause), d };
}

app.post('/api/sheets', auth, need('agence_employe'), wrap(async (req, res) => {
  const u = req.user;
  const t = (await query('select * from templates where id = $1 and active = true', [req.body.templateId])).rows[0];
  if (!t) throw bad('template');
  const v = sheetFields(req.body, t.fields);
  const at = now(), sid = id();
  await query(`insert into sheets (id,employee_id,emp_name,agency_id,template_id,tpl_name,tpl_desc,tpl_fields,profession,date,start_time,end_time,pause,hours,vals,status,sig_emp,history)
    values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,'a_confirmer',$16,$17)`,
  [sid, u.id, u.name, u.agency_id, t.id, t.name, t.description, JSON.stringify(t.fields), v.profession, v.date, v.start, v.end, v.pause, v.hours, JSON.stringify(v.vals),
    JSON.stringify({ d: v.d, at, by: u.id }), JSON.stringify([{ at, by: u.id, action: 'submit' }])]);
  res.json({ ok: true, id: sid });
}));

app.put('/api/sheets/:id', auth, need('agence_employe'), wrap(async (req, res) => {
  const s = await loadSheet(req.params.id);
  if (s.employee_id !== req.user.id) throw forbid();
  if (!['retourne', 'a_confirmer'].includes(s.status)) throw new HttpError(409, 'locked');
  let fields = s.tpl_fields, tpl = { id: s.template_id, name: s.tpl_name, description: s.tpl_desc };
  if (req.body.templateId && req.body.templateId !== s.template_id) {
    const t = (await query('select * from templates where id = $1 and active = true', [req.body.templateId])).rows[0];
    if (!t) throw bad('template');
    fields = t.fields; tpl = t;
  }
  const v = sheetFields(req.body, fields), at = now();
  const history = [...(s.history || []), { at, by: req.user.id, action: 'resubmit' }];
  await query(`update sheets set template_id=$1, tpl_name=$2, tpl_desc=$3, tpl_fields=$4, profession=$5, date=$6, start_time=$7, end_time=$8, pause=$9, hours=$10, vals=$11,
    status='a_confirmer', sig_emp=$12, sig_coord=null, sig_dir=null, history=$13, updated_at=now() where id=$14`,
  [tpl.id, tpl.name, tpl.description, JSON.stringify(fields), v.profession, v.date, v.start, v.end, v.pause, v.hours, JSON.stringify(v.vals), JSON.stringify({ d: v.d, at, by: req.user.id }), JSON.stringify(history), s.id]);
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
    if (action === 'confirm') await query(`update sheets set status='a_verifier', sig_coord=$1, history=$2, updated_at=now() where id=$3`, [JSON.stringify({ d, at, by: u.id }), history, s.id]);
    else await query(`update sheets set status='approuve', sig_dir=$1, history=$2, updated_at=now() where id=$3`, [JSON.stringify({ d, at, by: u.id }), history, s.id]);
  }
  res.json({ ok: true });
}));

app.delete('/api/sheets/:id', auth, need('directeur'), wrap(async (req, res) => {
  await query('delete from sheets where id = $1', [req.params.id]);
  res.json({ ok: true });
}));

/* ---------- static front end ---------- */
app.use('/api', (req, res) => res.status(404).json({ error: 'not_found' }));
app.use(express.static(path.join(__dirname, '..', 'public'), { extensions: ['html'] }));
app.get('*', (req, res) => res.sendFile(path.join(__dirname, '..', 'public', 'index.html')));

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
app.listen(PORT, () => console.log(`Présence+ : http://localhost:${PORT}`));
