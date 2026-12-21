// Security layer of Présence+ (Loi 25 du Québec, LPRPDE / PIPEDA, PCI-DSS).
//
// - security_events: an append-only security journal. Every row is chained to the previous one with an HMAC
//   (SECURITY_LOG_KEY), so a row that is changed, removed or slipped in breaks the chain and the check says where.
//   Database triggers refuse UPDATE, TRUNCATE and any DELETE of a row younger than the retention period.
// - Encryption at rest (AES-256-GCM, DATA_ENCRYPTION_KEY) for the most sensitive files: the hiring file's void cheque
//   and tax forms (bank account, social insurance number).
// - Card data guard (PCI-DSS): Présence+ never stores payment card numbers. A request that carries one is refused
//   and logged, so the app stays out of the cardholder data environment.
// - Security headers (CSP, HSTS, Permissions-Policy...) and no caching of API answers.
import crypto from 'node:crypto';
import { AsyncLocalStorage } from 'node:async_hooks';
import { query } from './db.js';

// the request being served, so an event written deep in the code still knows the IP address and the browser
const ctx = new AsyncLocalStorage();
export const context = (req, res, next) => ctx.run(req, next);

const PROD = process.env.NODE_ENV === 'production';
export const RETENTION_DAYS = Math.max(365, parseInt(process.env.SECURITY_LOG_RETENTION_DAYS, 10) || 365); // PCI-DSS 10.5.1: at least 12 months

/* ---------- keys ---------- */
// A key can be given as 64 hex characters or 44 base64 characters (32 bytes). Without one, a key is derived from
// JWT_SECRET so that nothing breaks, and the security console reports it as a finding to fix.
function keyFrom(v) {
  if (!v) return null;
  const s = String(v).trim();
  if (/^[0-9a-f]{64}$/i.test(s)) return Buffer.from(s, 'hex');
  const b = Buffer.from(s, 'base64');
  if (b.length === 32) return b;
  return crypto.createHash('sha256').update(s).digest();
}
const derived = label => crypto.createHmac('sha256', process.env.JWT_SECRET || 'dev-secret-change-me').update('presence-plus:' + label).digest();
export const KEYS = {
  dataSet: !!process.env.DATA_ENCRYPTION_KEY,
  logSet: !!process.env.SECURITY_LOG_KEY,
};
const DATA_KEY = keyFrom(process.env.DATA_ENCRYPTION_KEY) || derived('data');
// older keys stay readable after a rotation: DATA_ENCRYPTION_KEY_OLD="key1,key2", plus the derived key
const OLD_KEYS = [...String(process.env.DATA_ENCRYPTION_KEY_OLD || '').split(',').map(keyFrom).filter(Boolean), derived('data')];
const kid = k => crypto.createHash('sha256').update(k).digest('hex').slice(0, 8);
const RING = new Map([[kid(DATA_KEY), DATA_KEY], ...OLD_KEYS.map(k => [kid(k), k])]);
const LOG_KEY = keyFrom(process.env.SECURITY_LOG_KEY) || derived('security-log');

/* ---------- encryption at rest ---------- */
// base64 text in, "enc1:<key id>:<iv>:<tag>:<ciphertext>" out (all base64)
export function encB64(b64) {
  const iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', DATA_KEY, iv);
  const ct = Buffer.concat([c.update(Buffer.from(b64, 'base64')), c.final()]);
  return ['enc1', kid(DATA_KEY), iv.toString('base64'), c.getAuthTag().toString('base64'), ct.toString('base64')].join(':');
}
export const isEnc = v => typeof v === 'string' && v.startsWith('enc1:');
// stored text (encrypted or not) -> Buffer
export function decData(v) {
  if (!isEnc(v)) return Buffer.from(v || '', 'base64');
  const [, k, iv, tag, ct] = v.split(':');
  const key = RING.get(k);
  if (!key) throw new Error('unknown encryption key ' + k);
  const d = crypto.createDecipheriv('aes-256-gcm', key, Buffer.from(iv, 'base64'));
  d.setAuthTag(Buffer.from(tag, 'base64'));
  return Buffer.concat([d.update(Buffer.from(ct, 'base64')), d.final()]);
}
// hiring-file documents (void cheque, tax forms) are encrypted; old rows are encrypted on start, and rows written with
// an older key are re-encrypted with the current one
export const sensitiveFile = name => String(name || '').startsWith('onb:');
export async function encryptSensitiveFiles() {
  const rows = (await query(`select id, data from files where name like 'onb:%' and (data not like 'enc1:%' or data not like $1)`, ['enc1:' + kid(DATA_KEY) + ':%'])).rows;
  let n = 0;
  for (const r of rows) {
    try { await query('update files set data = $1 where id = $2', [encB64(decData(r.data).toString('base64')), r.id]); n++; } catch (e) { console.error('chiffrement du fichier', r.id, e.message); }
  }
  if (n) await secLog('data_encrypted', { severity: 'info', meta: { files: n } });
  return n;
}

/* ---------- the security journal ---------- */
export const SCHEMA = [
  `create table if not exists security_events (
     id bigserial primary key,
     at timestamptz not null default now(),
     event text not null,
     severity text not null default 'info',
     actor_id text,
     actor_name text not null default '',
     actor_role text not null default '',
     residence_id text,
     ip text not null default '',
     ua text not null default '',
     method text not null default '',
     path text not null default '',
     status int,
     target_type text not null default '',
     target_id text not null default '',
     meta jsonb not null default '{}'::jsonb,
     prev_hash text not null,
     hash text not null
   )`,
  `create index if not exists security_events_at_idx on security_events(at desc)`,
  `create index if not exists security_events_event_idx on security_events(event, at desc)`,
  `create index if not exists security_events_actor_idx on security_events(actor_id, at desc)`,
  `create or replace function pp_security_events_guard() returns trigger language plpgsql as $$
   begin
     if tg_op = 'UPDATE' then raise exception 'security_events is append-only'; end if;
     if tg_op = 'TRUNCATE' then raise exception 'security_events cannot be truncated'; end if;
     if tg_op = 'DELETE' and old.at > now() - make_interval(days => coalesce(nullif(current_setting('pp.sec_retention_days', true), '')::int, ${RETENTION_DAYS})) then
       raise exception 'security_events rows are kept for the retention period';
     end if;
     return old;
   end $$`,
  `drop trigger if exists security_events_no_change on security_events`,
  `create trigger security_events_no_change before update or delete on security_events for each row execute function pp_security_events_guard()`,
  `drop trigger if exists security_events_no_truncate on security_events`,
  `create trigger security_events_no_truncate before truncate on security_events for each statement execute function pp_security_events_guard()`,
  // Loi 25, art. 3.8: the register of confidentiality incidents (kept at least 5 years after the incident is closed)
  `create table if not exists privacy_incidents (
     id text primary key,
     ref text not null,
     title text not null,
     discovered_at text not null,
     occurred_at text not null default '',
     description text not null default '',
     data_types text not null default '',
     people int,
     residences jsonb not null default '[]'::jsonb,
     kind text not null default 'acces',
     risk text not null default 'a_evaluer',
     risk_why text not null default '',
     cai_at text not null default '',
     people_at text not null default '',
     measures text not null default '',
     status text not null default 'ouvert',
     closed_at text not null default '',
     history jsonb not null default '[]'::jsonb,
     created_by text,
     created_at timestamptz not null default now(),
     updated_at timestamptz not null default now()
   )`,
  `alter table users add column if not exists disabled_at timestamptz`,
  `alter table users add column if not exists disabled_reason text not null default ''`,
  `alter table users drop constraint if exists users_role_check`,
  `alter table users add constraint users_role_check check (role in ('admin','siege','directeur','coordonnateur','agent_horaire','agente_admin','chef_unite','chef_maint','employe','agence_proprio','agence_employe','securite'))`,
];
export async function migrateSecurity() { for (const s of SCHEMA) await query(s); }

// events, their severity and their family (for the filters of the console)
export const EVENTS = {
  login_ok: ['info', 'auth'], login_fail: ['warning', 'auth'], login_blocked: ['high', 'auth'], login_disabled: ['warning', 'auth'], logout: ['info', 'auth'],
  session_invalid: ['warning', 'auth'], setup: ['high', 'auth'], pw_change: ['info', 'auth'],
  access_denied: ['warning', 'access'], rate_limited: ['warning', 'access'], kiosk_pair_fail: ['warning', 'access'], kiosk_locked: ['high', 'access'], hire_flood: ['warning', 'access'],
  user_create: ['info', 'accounts'], user_update: ['info', 'accounts'], user_delete: ['warning', 'accounts'], role_change: ['high', 'accounts'], pw_reset: ['warning', 'accounts'],
  account_disabled: ['high', 'accounts'], account_enabled: ['warning', 'accounts'], pin_reset: ['warning', 'accounts'], pin_lock: ['high', 'accounts'], code_lock: ['warning', 'accounts'], hire_qr_new: ['info', 'accounts'], hire_delete: ['warning', 'accounts'], auth0_link: ['info', 'accounts'],
  kiosk_add: ['info', 'devices'], kiosk_del: ['warning', 'devices'], kiosk_pair: ['info', 'devices'],
  sensitive_file_open: ['info', 'privacy'], sensitive_file_upload: ['info', 'privacy'], personal_export: ['info', 'privacy'], data_encrypted: ['info', 'privacy'],
  card_data_refused: ['high', 'pci'],
  sec_view: ['info', 'console'], sec_export: ['warning', 'console'], sec_verify: ['info', 'console'], incident_create: ['high', 'console'], incident_update: ['warning', 'console'], privacy_update: ['warning', 'console'],
  server_error: ['warning', 'system'], app_start: ['info', 'system'], config_warning: ['high', 'system'],
};
export const FAMILIES = ['auth', 'access', 'accounts', 'devices', 'privacy', 'pci', 'console', 'system'];

const clientIp = req => String(req?.ip || '').replace(/^::ffff:/, '').slice(0, 64);
const canon = r => JSON.stringify([String(r.id), new Date(r.at).toISOString(), r.event, r.severity, r.actor_id || '', r.actor_name || '', r.actor_role || '', r.residence_id || '',
  r.ip || '', r.ua || '', r.method || '', r.path || '', r.status ?? null, r.target_type || '', r.target_id || '', r.meta || {}, r.prev_hash]);
const mac = s => crypto.createHmac('sha256', LOG_KEY).update(s).digest('hex');
// a stable JSON form (sorted keys) so the hash does not depend on how the database returns jsonb
const sortKeys = v => Array.isArray(v) ? v.map(sortKeys) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k => [k, sortKeys(v[k])])) : v;
const GENESIS = '0'.repeat(64);

// One writer at a time, so each row is chained to the one before it (the app runs as a single process).
let chain = Promise.resolve();
export function secLog(event, { req, user, severity, target = {}, meta = {}, status } = {}) {
  const [sev0] = EVENTS[event] || ['info'];
  req = req || ctx.getStore();
  const u = user || req?.user || null;
  const job = chain.then(async () => {
    const last = (await query('select hash from security_events order by id desc limit 1')).rows[0];
    const prev = last?.hash || GENESIS;
    const nid = (await query(`select nextval(pg_get_serial_sequence('security_events', 'id')) as id`)).rows[0].id;
    const at = new Date(Math.floor(Date.now()));
    const row = {
      id: nid, at, event, severity: severity || sev0, actor_id: u?.id || null, actor_name: String(u?.name || '').slice(0, 120), actor_role: u?.role || '',
      residence_id: target.residenceId || u?.residence_id || null, ip: clientIp(req), ua: String(req?.get?.('user-agent') || '').slice(0, 200),
      method: req?.method || '', path: String(req?.originalUrl || '').split('?')[0].slice(0, 200), status: status ?? null,
      target_type: target.type || '', target_id: String(target.id || ''), meta: sortKeys(meta || {}), prev_hash: prev,
    };
    row.hash = mac(canon(row));
    await query(`insert into security_events (id, at, event, severity, actor_id, actor_name, actor_role, residence_id, ip, ua, method, path, status, target_type, target_id, meta, prev_hash, hash)
      values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18)`,
    [row.id, row.at.toISOString(), row.event, row.severity, row.actor_id, row.actor_name, row.actor_role, row.residence_id, row.ip, row.ua, row.method, row.path, row.status,
      row.target_type, row.target_id, JSON.stringify(row.meta), row.prev_hash, row.hash]);
  }).catch(e => console.error('journal de sécurité :', e.message)); // never block the real action, but say it
  chain = job;
  return job;
}

// Walk the whole chain: each row must hash to its stored hash and point to the row before it.
// The first row kept may point to a row removed after the retention period: that is reported, not an error.
export async function verifyChain() {
  let prev = null, n = 0, first = null, last = null;
  const problems = [];
  for (let after = 0; ;) {
    const rows = (await query('select * from security_events where id > $1 order by id limit 2000', [after])).rows;
    if (!rows.length) break;
    for (const r of rows) {
      if (!first) first = r;
      if (prev !== null && r.prev_hash !== prev) problems.push({ id: String(r.id), at: r.at, problem: 'chain_broken' });
      if (mac(canon({ ...r, meta: sortKeys(r.meta) })) !== r.hash) problems.push({ id: String(r.id), at: r.at, problem: 'row_altered' });
      prev = r.hash; last = r; n++;
    }
    after = rows[rows.length - 1].id;
    if (problems.length > 50) break;
  }
  return { ok: !problems.length, rows: n, first: first ? { id: String(first.id), at: first.at, genesis: first.prev_hash === GENESIS } : null, last: last ? { id: String(last.id), at: last.at } : null, problems: problems.slice(0, 50), checkedAt: new Date().toISOString() };
}

// rows older than the retention period may go (the trigger refuses anything younger)
export async function purgeOld() {
  try {
    const r = await query(`delete from security_events where at < now() - make_interval(days => $1)`, [RETENTION_DAYS]);
    const n = r.rowCount ?? r.affectedRows ?? 0;
    if (n) console.log(`Journal de sécurité : ${n} événement(s) de plus de ${RETENTION_DAYS} jours retiré(s).`);
  } catch (e) { console.error('purge du journal de sécurité :', e.message); }
}

/* ---------- card data guard (PCI-DSS 3.2 / 3.3: no card numbers, no CVV, ever) ---------- */
const luhn = d => { let s = 0, alt = false; for (let i = d.length - 1; i >= 0; i--) { let n = d.charCodeAt(i) - 48; if (alt) { n *= 2; if (n > 9) n -= 9; } s += n; alt = !alt; } return s % 10 === 0; };
const PAN_RE = /(?:^|[^0-9])((?:\d[ -]?){12,18}\d)(?![0-9])/g;
// the card brands' prefixes (Visa, Mastercard, Amex, Discover, Diners, JCB, UnionPay, Interac debit cards use these too)
const BRAND = /^(4\d{12}(\d{3})?(\d{3})?|5[1-5]\d{14}|2(2[2-9][1-9]|2[3-9]\d|[3-6]\d\d|7[01]\d|720)\d{12}|3[47]\d{13}|6(011|5\d\d|4[4-9]\d)\d{12,15}|3(0[0-5]|[68]\d)\d{11,13}|35(2[89]|[3-8]\d)\d{12,15}|62\d{14,17})$/;
export function findPan(s) {
  if (typeof s !== 'string' || s.length < 13) return false;
  if (/^[ML0-9. -]+$/.test(s) && /[ML]/.test(s)) return false; // a drawn signature (SVG path)
  if (s.startsWith('data:')) return false; // an image or a PDF
  PAN_RE.lastIndex = 0;
  for (let m; (m = PAN_RE.exec(s));) { const d = m[1].replace(/[ -]/g, ''); if (d.length >= 13 && d.length <= 19 && BRAND.test(d) && luhn(d)) return true; }
  return false;
}
function hasPan(v, depth = 0) {
  if (depth > 12) return false;
  if (typeof v === 'string') return findPan(v);
  if (Array.isArray(v)) return v.some(x => hasPan(x, depth + 1));
  if (v && typeof v === 'object') return Object.values(v).some(x => hasPan(x, depth + 1));
  return false;
}
export function cardGuard(req, res, next) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body) && hasPan(req.body)) {
    secLog('card_data_refused', { req, status: 400, meta: { note: 'payment card number refused (not stored)' } });
    return res.status(400).json({ error: 'card_data_refused' });
  }
  next();
}

/* ---------- headers ---------- */
export const CSP = [
  "default-src 'self'", "script-src 'self'", "style-src 'self' 'unsafe-inline'", "img-src 'self' data: blob:", "font-src 'self' data:",
  "connect-src 'self'", "worker-src 'self' blob:", "frame-src 'self' blob:", "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'",
  ...(PROD ? ['upgrade-insecure-requests'] : []),
].join('; ');
export function headers(req, res, next) {
  res.set('X-Content-Type-Options', 'nosniff');
  res.set('X-Frame-Options', 'DENY');
  res.set('Referrer-Policy', 'same-origin');
  res.set('Content-Security-Policy', CSP);
  res.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()');
  res.set('Cross-Origin-Opener-Policy', 'same-origin');
  res.set('Cross-Origin-Resource-Policy', 'same-origin');
  if (PROD) res.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  // personal information must not stay in browser or proxy caches
  if (req.path.startsWith('/api/') && !req.path.startsWith('/api/files/')) res.set('Cache-Control', 'no-store');
  next();
}

// denied requests (403), too many attempts (429) and server errors (500) go to the journal
export function watch(req, res, next) {
  res.on('finish', () => {
    const s = res.statusCode;
    if (!req.path.startsWith('/api/')) return;
    if (s === 403) secLog('access_denied', { req, status: s });
    else if (s === 429) secLog('rate_limited', { req, status: s });
    else if (s >= 500) secLog('server_error', { req, status: s });
  });
  next();
}

/* ---------- configuration findings (shown in the console) ---------- */
export async function configFindings() {
  const f = [];
  const add = (id, level, ok) => f.push({ id, level, ok: !!ok });
  add('jwt_secret', 'critical', !!process.env.JWT_SECRET && process.env.JWT_SECRET.length >= 32);
  add('data_key', 'high', KEYS.dataSet);
  add('log_key', 'high', KEYS.logSet);
  add('https', 'critical', PROD);
  const ssl = process.env.DATABASE_URL ? process.env.DATABASE_SSL === 'true' || /sslmode=(require|verify-ca|verify-full)/.test(process.env.DATABASE_URL) : null;
  add('db_tls', 'high', ssl === null ? true : ssl);
  add('db_managed', 'medium', !!process.env.DATABASE_URL);
  const demo = !!(await query('select data from settings where id = 1')).rows[0]?.data?.demo;
  add('demo_off', 'critical', !demo);
  add('region_ca', 'high', /^(yul|yyz|ca-|canada|northamerica-northeast)/i.test(process.env.DATA_REGION || process.env.FLY_REGION || ''));
  const officer = (await query('select data from settings where id = 1')).rows[0]?.data?.privacy?.officer;
  add('privacy_officer', 'high', !!(officer?.name && officer?.email));
  return f;
}
