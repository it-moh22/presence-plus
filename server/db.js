// Database access.
// - If DATABASE_URL is set, connects to PostgreSQL (Render, Neon, Supabase, Railway, local Postgres...).
// - Otherwise uses PGlite, a real PostgreSQL engine embedded in Node, saved in ./.data/pglite.
//   That lets you run `npm install && npm run dev` with no database to install.
import pg from 'pg';
import fs from 'node:fs';
import crypto from 'node:crypto';

let run = null;

// the database provider's CA (Supabase: "prod-ca-2021.crt"), for DATABASE_SSL=true:
// DATABASE_SSL_CA = the PEM text (real line breaks or \n), or base64 of it; DATABASE_SSL_CA_FILE = a path to the file
function sslCa() {
  if (process.env.DATABASE_SSL_CA_FILE) return fs.readFileSync(process.env.DATABASE_SSL_CA_FILE, 'utf8');
  let v = (process.env.DATABASE_SSL_CA || '').trim();
  if (!v) return undefined;
  if (!v.includes('-----BEGIN')) { try { const d = Buffer.from(v, 'base64').toString('utf8'); if (d.includes('-----BEGIN')) v = d; } catch (e) { /* not base64 */ } }
  return v.replace(/\\n/g, '\n');
}

export async function initDb() {
  if (process.env.DATABASE_URL) {
    // TLS to the database, with the server's certificate checked (DATABASE_SSL_CA: the provider's CA in PEM, if it is not a public one).
    // DATABASE_SSL=true: TLS with the certificate checked; false: no TLS (a local or private-network database only); DATABASE_SSL=no-verify keeps TLS without the check (not recommended).
    // (unset = as before: TLS only when the URL asks for it with sslmode=...; the security console reports it)
    const mode = process.env.DATABASE_SSL || 'false';
    const ca = sslCa();
    const ssl = mode === 'false' ? undefined : mode === 'no-verify' ? { rejectUnauthorized: false }
      : { rejectUnauthorized: true, ...(ca ? { ca } : {}) };
    // With DATABASE_SSL set, the TLS settings come from here only: an sslmode=... left in the URL (Supabase and Neon
    // add one) would otherwise replace them and drop the CA, and the connection would fail.
    let url = process.env.DATABASE_URL;
    if (process.env.DATABASE_SSL) {
      try { const u = new URL(url); for (const k of ['sslmode', 'ssl', 'sslrootcert', 'sslcert', 'sslkey', 'uselibpqcompat']) u.searchParams.delete(k); url = u.toString(); } catch (e) { /* not a URL: used as is */ }
    }
    const pool = new pg.Pool({ connectionString: url, ssl, max: Number(process.env.DATABASE_POOL_MAX || 10) });
    pool.on('error', e => console.error('PostgreSQL :', e.message)); // a dropped idle connection must not stop the app
    run = (text, params) => pool.query(text, params);
    console.log('Base de données : PostgreSQL (DATABASE_URL)');
  } else {
    const { PGlite } = await import('@electric-sql/pglite');
    const dir = process.env.PGLITE_DIR || './.data/pglite';
    fs.mkdirSync(dir, { recursive: true });
    const db = new PGlite(dir);
    await db.waitReady;
    run = (text, params) => db.query(text, params);
    console.log(`Base de données : PostgreSQL intégré (PGlite) dans ${dir}`);
  }
  await migrate();
}

export async function query(text, params = []) {
  if (!run) throw new Error('Database not initialised');
  return run(text, params);
}

const SCHEMA = [
  `create table if not exists settings (
     id int primary key,
     data jsonb not null default '{}'::jsonb
   )`,
  `create table if not exists agencies (
     id text primary key,
     name text not null,
     phone text not null default '',
     created_at timestamptz not null default now()
   )`,
  `create table if not exists users (
     id text primary key,
     username text not null unique,
     name text not null,
     role text not null,
     agency_id text references agencies(id) on delete restrict,
     profession text not null default '',
     password_hash text not null,
     created_at timestamptz not null default now()
   )`,
  `create table if not exists templates (
     id text primary key,
     name text not null,
     description text not null default '',
     active boolean not null default true,
     fields jsonb not null default '[]'::jsonb,
     created_at timestamptz not null default now()
   )`,
  `create table if not exists sheets (
     id text primary key,
     employee_id text references users(id) on delete set null,
     emp_name text not null default '',
     agency_id text,
     template_id text,
     tpl_name text not null default '',
     tpl_desc text not null default '',
     tpl_fields jsonb not null default '[]'::jsonb,
     profession text not null default '',
     date text not null,
     start_time text not null,
     end_time text not null,
     pause int not null default 0,
     hours double precision not null default 0,
     vals jsonb not null default '{}'::jsonb,
     status text not null,
     sig_emp jsonb,
     sig_coord jsonb,
     sig_dir jsonb,
     history jsonb not null default '[]'::jsonb,
     created_at timestamptz not null default now(),
     updated_at timestamptz not null default now()
   )`,
  `create index if not exists sheets_status_idx on sheets(status)`,
  `create index if not exists sheets_date_idx on sheets(date)`,
  `create index if not exists sheets_agency_idx on sheets(agency_id)`,
  `create index if not exists sheets_employee_idx on sheets(employee_id)`,
  // billing: { rates: { profession: hourly rate agreed with the residence }, address, tps, tvq }
  `alter table agencies add column if not exists billing jsonb not null default '{}'::jsonb`,
  `create table if not exists invoices (
     id text primary key,
     agency_id text not null references agencies(id) on delete cascade,
     number text not null default '',
     period_from text not null,
     period_to text not null,
     status text not null check (status in ('brouillon','envoyee','a_corriger','approuvee','payee')),
     lines jsonb not null default '[]'::jsonb,
     taxable boolean not null default true,
     subtotal double precision not null default 0,
     tps double precision not null default 0,
     tvq double precision not null default 0,
     total double precision not null default 0,
     notes text not null default '',
     history jsonb not null default '[]'::jsonb,
     created_by text,
     created_at timestamptz not null default now(),
     updated_at timestamptz not null default now()
   )`,
  // residence PDF sheets: the uploaded file, and on templates the fields placed on top of it
  `create table if not exists files (
     id text primary key,
     mime text not null,
     name text not null default '',
     data text not null,
     pages jsonb not null default '[]'::jsonb,
     created_at timestamptz not null default now()
   )`,
  `alter table templates add column if not exists kind text not null default 'form'`,
  `alter table templates add column if not exists pdf jsonb`,
  `alter table sheets add column if not exists tpl_pdf jsonb`,
  `create index if not exists invoices_agency_idx on invoices(agency_id)`,
  // agency marketplace: the agency's own public profile and hourly rates; partner = works in this residence.
  // billing.rates stays as the rate agreed with the residence (overrides the listed rate on invoices).
  `alter table agencies add column if not exists profile jsonb not null default '{}'::jsonb`,
  `alter table agencies add column if not exists rates jsonb not null default '{}'::jsonb`,
  `alter table agencies add column if not exists partner boolean not null default true`,
  `alter table agencies add column if not exists partner_since timestamptz`,
  `update agencies set rates = billing->'rates' where rates = '{}'::jsonb and jsonb_typeof(billing->'rates') = 'object'`,
  `update agencies set partner_since = created_at where partner and partner_since is null`,
  // activity log (who did what, when)
  `create table if not exists activity (
     id bigserial primary key,
     at timestamptz not null default now(),
     actor_id text,
     actor_name text not null default '',
     actor_role text not null default '',
     action text not null,
     cat text not null default '',
     target_type text not null default '',
     target_id text not null default '',
     agency_id text,
     meta jsonb not null default '{}'::jsonb
   )`,
  `create index if not exists activity_at_idx on activity(at desc)`,
  `create table if not exists notifications (
     id bigserial primary key,
     user_id text not null,
     act_id bigint not null,
     at timestamptz not null default now(),
     read_at timestamptz
   )`,
  `create index if not exists notif_user_idx on notifications(user_id, at desc)`,
  `create index if not exists activity_actor_idx on activity(actor_id)`,
  `create index if not exists activity_target_idx on activity(target_id)`,
  // several residences on one platform: each has its own staff, forms, sheets, invoices and activity.
  // Agencies are shared; partners links an agency to a residence (with the hourly rates agreed between them).
  // An agency owner assigns each employee to a residence for a period; the employee fills that residence's sheet.
  `create table if not exists residences (
     id text primary key,
     name text not null,
     address text not null default '',
     professions jsonb not null default '[]'::jsonb,
     created_at timestamptz not null default now()
   )`,
  `alter table users add column if not exists residence_id text references residences(id) on delete set null`,
  `alter table users add column if not exists is_admin boolean not null default false`,
  `alter table users add column if not exists phone text not null default ''`,
  // roles: the platform admin and the residence's scheduling agent were added later
  `alter table users drop constraint if exists users_role_check`,
  `alter table users add constraint users_role_check check (role in ('admin','siege','directeur','coordonnateur','agent_horaire','agente_admin','chef_unite','chef_maint','employe','agence_proprio','agence_employe','securite'))`,
  `alter table users add column if not exists avail jsonb not null default '{}'::jsonb`,
  // end-of-shift presence code: each code holder's secret, each employee's wrong tries, and who validated a sheet
  `alter table users add column if not exists code_secret text`,
  `alter table users add column if not exists code_fails int not null default 0`,
  `alter table users add column if not exists code_lock timestamptz`,
  `alter table sheets add column if not exists code_by text`,
  `alter table sheets add column if not exists code_at timestamptz`,
  // after the director's approval, the employee's agency owner validates the sheet (status 'valide'); only then is it billable
  `alter table sheets add column if not exists sig_agency jsonb`,
  `alter table sheets drop constraint if exists sheets_status_check`,
  `alter table sheets add constraint sheets_status_check check (status in ('a_confirmer','a_verifier','approuve','valide','retourne'))`,
  `alter table templates add column if not exists residence_id text`,
  `alter table sheets add column if not exists residence_id text`,
  `alter table invoices add column if not exists residence_id text`,
  `alter table activity add column if not exists residence_id text`,
  `create table if not exists partners (
     residence_id text not null references residences(id) on delete cascade,
     agency_id text not null references agencies(id) on delete cascade,
     since timestamptz not null default now(),
     rates jsonb not null default '{}'::jsonb,
     primary key (residence_id, agency_id)
   )`,
  `create table if not exists assignments (
     id text primary key,
     residence_id text not null references residences(id) on delete cascade,
     agency_id text not null references agencies(id) on delete cascade,
     employee_id text not null references users(id) on delete cascade,
     date_from text not null,
     date_to text,
     note text not null default '',
     created_by text,
     created_at timestamptz not null default now()
   )`,
  `create index if not exists assignments_emp_idx on assignments(employee_id)`,
  `create index if not exists assignments_res_idx on assignments(residence_id)`,
  `create index if not exists sheets_res_idx on sheets(residence_id)`,
  `create index if not exists templates_res_idx on templates(residence_id)`,
  `create index if not exists invoices_res_idx on invoices(residence_id)`,
  // the printed template of this invoice { id, color } (public/js/invoice-doc.mjs); the agency's usual one is agencies.billing.style
  `alter table invoices add column if not exists style jsonb`,
  `create index if not exists activity_res_idx on activity(residence_id)`,
  `create index if not exists invoices_status_idx on invoices(status)`,
  // the residence's own employees and their internal HR forms (feuille verte, jaune, orange): see server/hr.js
  // users.hr: the employee's file { empNo, service, poste, secteur, phone2, email }
  `alter table users add column if not exists hr jsonb not null default '{}'::jsonb`,
  `create table if not exists hr_docs (
     id text primary key,
     residence_id text not null references residences(id) on delete cascade,
     employee_id text references users(id) on delete set null,
     emp_name text not null default '',
     type text not null,
     status text not null,
     vals jsonb not null default '{}'::jsonb,
     sigs jsonb not null default '{}'::jsonb,
     sup_id text,
     history jsonb not null default '[]'::jsonb,
     created_at timestamptz not null default now(),
     updated_at timestamptz not null default now()
   )`,
  `create index if not exists hr_docs_res_idx on hr_docs(residence_id)`,
  `create index if not exists hr_docs_emp_idx on hr_docs(employee_id)`,
  // the colleague asked to take a shift (feuille mauve, échange de quart)
  `alter table hr_docs add column if not exists peer_id text`,
  // logos (files.id): the residence's on its sheets and internal forms, the agency's on its invoices
  `alter table residences add column if not exists logo text`,
  `alter table agencies add column if not exists logo text`,
  // shift swaps no longer go to a supervisor: the scheduling agent approves them (user's rule, 2026-12-15)
  `update hr_docs set status = 'a_valider' where type = 'echange' and status in ('a_signer_sup', 'a_traiter')`,
  // announcements from the directrice to the residence's employees (everyone, a sector, some services): see server/announce.js
  `create table if not exists announcements (
     id text primary key,
     residence_id text not null references residences(id) on delete cascade,
     author_id text references users(id) on delete set null,
     author_name text not null default '',
     title text not null,
     body text not null default '',
     audience jsonb not null default '{}'::jsonb,
     important boolean not null default false,
     created_at timestamptz not null default now()
   )`,
  `create index if not exists announcements_res_idx on announcements(residence_id, created_at desc)`,
  `create table if not exists announcement_reads (
     ann_id text not null references announcements(id) on delete cascade,
     user_id text not null references users(id) on delete cascade,
     read_at timestamptz not null default now(),
     primary key (ann_id, user_id)
   )`,
  // the residence's own schedule (Horaire) and its safeguards: see server/schedule.js and public/js/sched.mjs
  // residences.sched: the rules { maxWeek, minRest, training, ratios: { nuit: { PAB: 2, ... } } }
  `alter table residences add column if not exists sched jsonb not null default '{}'::jsonb`,
  // paid modules switched on per residence by the platform admin: { horaire: true } unlocks the schedule and its safeguards
  `alter table residences add column if not exists features jsonb not null default '{}'::jsonb`,
  `create table if not exists shifts (
     id text primary key,
     residence_id text not null references residences(id) on delete cascade,
     user_id text not null references users(id) on delete cascade,
     date text not null,
     quart text not null,
     tasks jsonb not null default '[]'::jsonb,
     status text not null default 'prevu',
     absence text not null default '',
     note text not null default '',
     forced jsonb,
     swap_doc text,
     created_by text,
     created_at timestamptz not null default now(),
     updated_by text,
     updated_at timestamptz not null default now()
   )`,
  `create index if not exists shifts_res_idx on shifts(residence_id, date)`,
  // the feuille de répartition: the post (slot id from residences.sched.slots) a shift holds, and whether it is the
  // regular employee ('reg'), an internal replacement ('repl', the absence it covers in repl_of) or a temporary addition ('ajout')
  `alter table shifts add column if not exists slot text`,
  `alter table shifts add column if not exists kind text not null default 'reg'`,
  `alter table shifts add column if not exists repl_of text`,
  // one record per residence and date: building managers, agency replacements, contingency, signatures, additions, CNESST, notes
  `create table if not exists repart (
     residence_id text not null references residences(id) on delete cascade,
     date text not null,
     data jsonb not null default '{}'::jsonb,
     updated_by text,
     updated_at timestamptz not null default now(),
     primary key (residence_id, date)
   )`,
  `create index if not exists shifts_user_idx on shifts(user_id, date)`,
  // punch in / punch out on the residence's tablets (server/punch.js). A borne is trusted once paired (hash of its key).
  `create table if not exists kiosks (
     id text primary key,
     residence_id text not null references residences(id) on delete cascade,
     name text not null,
     token_hash text unique,
     pair_hash text,
     pair_exp timestamptz,
     paired_at timestamptz,
     last_seen timestamptz,
     created_by text,
     created_at timestamptz not null default now()
   )`,
  `create table if not exists punches (
     id text primary key,
     residence_id text not null references residences(id) on delete cascade,
     user_id text not null references users(id) on delete cascade,
     at timestamptz not null,
     kind text not null,
     source text not null default 'borne',
     kiosk_id text,
     kiosk_name text,
     shift_id text,
     reason text,
     by_id text,
     void_at timestamptz,
     void_by text,
     void_reason text,
     created_at timestamptz not null default now()
   )`,
  `create index if not exists punches_res_idx on punches(residence_id, at)`,
  `create index if not exists punches_user_idx on punches(user_id, at)`,
  `alter table users add column if not exists pin_hash text`,
  `alter table users add column if not exists pin_fails int not null default 0`,
  `alter table users add column if not exists pin_lock timestamptz`,
  // training capsules written by the residence (the built-in ones are in sched.mjs), and the "must watch" pushes
  `create table if not exists capsules (
     id text primary key,
     residence_id text not null references residences(id) on delete cascade,
     title text not null,
     body text not null default '',
     cat text not null default '',
     services jsonb not null default '[]'::jsonb,
     dur int not null default 60,
     icon text not null default 'bolt',
     color text not null default '#d92d20',
     author_id text,
     author_name text not null default '',
     created_at timestamptz not null default now()
   )`,
  `create table if not exists capsule_pushes (
     id text primary key,
     residence_id text not null references residences(id) on delete cascade,
     capsule_id text not null,
     services jsonb not null default '[]'::jsonb,
     note text not null default '',
     author_id text,
     author_name text not null default '',
     created_at timestamptz not null default now()
   )`,
  // the training register (audit trail for the RPA certification): every capsule watched, policy signed and hiring form completed
  `create table if not exists training_log (
     id text primary key,
     residence_id text,
     user_id text,
     user_name text not null default '',
     role text not null default '',
     poste text not null default '',
     service text not null default '',
     kind text not null,
     ref text not null default '',
     title text not null default '',
     by_id text,
     by_name text not null default '',
     at timestamptz not null default now()
   )`,
  `create index if not exists training_log_res_idx on training_log(residence_id, at desc)`,
  `create index if not exists training_log_user_idx on training_log(user_id)`,
  // a group (the business that owns several residences) and its head office (siège social): see server/org.js.
  // Head-office directors (role 'siege', their title in users.profession) push training to their residences and write
  // announcements that each residence's director approves before the employees see them.
  `create table if not exists orgs (
     id text primary key,
     name text not null,
     created_at timestamptz not null default now()
   )`,
  `alter table residences add column if not exists org_id text references orgs(id) on delete set null`,
  `alter table users add column if not exists org_id text references orgs(id) on delete set null`,
  // announcements: 'publiee' (employees see it), 'a_approuver' (written by the head office, waiting for the residence's director), 'refusee'
  `alter table announcements add column if not exists status text not null default 'publiee'`,
  `alter table announcements add column if not exists org_post text`,
  `alter table announcements add column if not exists author_title text not null default ''`,
  // the printed notice (user's format, 2026-12-18): CC line at the top, the author's drawn signature at the bottom
  `alter table announcements add column if not exists cc text not null default ''`,
  `alter table announcements add column if not exists author_sig text`,
  `alter table announcements add column if not exists published_at timestamptz`,
  `alter table announcements add column if not exists decided_by text`,
  `alter table announcements add column if not exists decided_name text not null default ''`,
  `alter table announcements add column if not exists decided_at timestamptz`,
  `alter table announcements add column if not exists refuse_note text not null default ''`,
  // capsules written by the head office belong to the group (org_id) and go to some or all of its residences (targets, [] = all)
  `alter table capsules alter column residence_id drop not null`,
  `alter table capsules add column if not exists org_id text`,
  `alter table capsules add column if not exists targets jsonb not null default '[]'::jsonb`,
  `alter table capsule_pushes add column if not exists org_id text`,
  // the training calendar: classroom or external sessions (RCR, PDSB...) of one residence, who is invited and who attended
  `create table if not exists training_sessions (
     id text primary key,
     residence_id text not null references residences(id) on delete cascade,
     org_id text,
     type text not null default 'autre',
     title text not null,
     date text not null,
     t_start text not null default '',
     t_end text not null default '',
     place text not null default '',
     trainer text not null default '',
     valid_months int,
     notes text not null default '',
     invited jsonb not null default '[]'::jsonb,
     attendance jsonb not null default '{}'::jsonb,
     author_id text,
     author_name text not null default '',
     created_at timestamptz not null default now()
   )`,
  `create index if not exists training_sessions_res_idx on training_sessions(residence_id, date)`,
  // hiring by QR code: the residence's secret link, the sign-ups waiting for the agente administrative, Auth0 accounts
  `alter table residences add column if not exists join_token text`,
  `create unique index if not exists residences_join_token_idx on residences(join_token)`,
  `alter table users add column if not exists auth0_sub text`,
  `create unique index if not exists users_auth0_sub_idx on users(auth0_sub)`,
  // when the person finished (or skipped) the first-login tutorial
  `alter table users add column if not exists tour_at timestamptz`,
  `create table if not exists signups (
     id text primary key,
     residence_id text not null references residences(id) on delete cascade,
     first_name text not null,
     last_name text not null,
     birth_month int not null,
     username text not null unique,
     phone text not null default '',
     email text not null default '',
     password_hash text,
     auth0_sub text,
     status text not null default 'attente',
     reason text not null default '',
     user_id text references users(id) on delete set null,
     decided_by text,
     decided_name text not null default '',
     decided_at timestamptz,
     created_at timestamptz not null default now()
   )`,
  `create index if not exists signups_res_idx on signups(residence_id, status)`,
];

export async function migrate() {
  // Before the first CREATE: databases made by an older version have users.email instead of users.username.
  const old = await query(`select 1 from information_schema.columns where table_name = 'users' and column_name = 'email'`);
  if (old.rows.length) {
    await query('alter table users rename column email to username');
    // demo accounts like "sylvie@demo.ca" become "sylvie"; other existing accounts keep their old login text as username
    await query(`update users set username = split_part(username, '@', 1) where username like '%@demo.ca'`);
    console.log('Migration : connexion par nom d’utilisateur (ancienne colonne email renommée).');
  }
  // before the agency validation step existed, an approved sheet was final and billable: keep it that way
  const hadSheets = (await query(`select 1 from information_schema.tables where table_name = 'sheets'`)).rows.length;
  const hadAgencyStep = (await query(`select 1 from information_schema.columns where table_name = 'sheets' and column_name = 'sig_agency'`)).rows.length;
  for (const s of SCHEMA) await query(s);
  if (hadSheets && !hadAgencyStep) {
    const r = await query(`update sheets set status = 'valide', sig_agency = jsonb_build_object('at', updated_at, 'by', null, 'auto', true) where status = 'approuve'`);
    const n = r.rowCount ?? r.affectedRows; if (n) console.log(`Migration : ${n} feuille(s) déjà approuvée(s) considérée(s) comme validée(s) par l’agence.`);
  }
  await toMultiResidence();
  await agencyLogos();
  const hasUsers = (await query('select 1 from users limit 1')).rows.length, hasAdmin = (await query(`select 1 from users where role = 'admin' limit 1`)).rows.length;
  if (hasUsers && !hasAdmin) console.log('Aucun compte administrateur : créez-en un avec « npm run make-admin -- <nom_utilisateur> <mot_de_passe> "<Nom complet>" ».');
}

// Agency logos used to be a small data URL in agencies.profile: move them to the files table.
async function agencyLogos() {
  const r = await query(`select id, profile->>'logo' as logo from agencies where logo is null and coalesce(profile->>'logo', '') like 'data:image/%'`);
  for (const a of r.rows) {
    const m = /^data:(image\/(?:png|jpeg|webp));base64,(.+)$/.exec(a.logo);
    if (m) {
      const fid = crypto.createHash('sha256').update(m[2]).digest('hex').slice(0, 32);
      await query('insert into files (id,mime,name,data,pages) values ($1,$2,$3,$4,$5) on conflict (id) do nothing', [fid, m[1], 'logo', m[2], '[]']);
      await query('update agencies set logo = $1 where id = $2', [fid, a.id]);
    }
    await query(`update agencies set profile = profile - 'logo' where id = $1`, [a.id]);
  }
}

// A database from the single-residence version: everything moves under one residence, named as before.
async function toMultiResidence() {
  if ((await query('select 1 from residences limit 1')).rows.length) return;
  if (!(await query('select 1 from users limit 1')).rows.length) return;
  const st = (await query('select data from settings where id = 1')).rows[0]?.data || {};
  const rid = 'res-1';
  await query('insert into residences (id, name, professions) values ($1, $2, $3)', [rid, st.name || 'Ma résidence', JSON.stringify(st.professions || [])]);
  await query(`update users set residence_id = $1 where role in ('directeur', 'coordonnateur') and residence_id is null`, [rid]);
  await query(`update users set is_admin = true where id = (select id from users where role = 'directeur' order by created_at limit 1)`);
  for (const t of ['templates', 'sheets', 'invoices', 'activity']) await query(`update ${t} set residence_id = $1 where residence_id is null`, [rid]);
  await query(`insert into partners (residence_id, agency_id, since, rates)
    select $1, id, coalesce(partner_since, created_at), case when jsonb_typeof(billing->'rates') = 'object' then billing->'rates' else '{}'::jsonb end from agencies where partner
    on conflict do nothing`, [rid]);
  // employees keep working where they worked: an open-ended assignment to the residence
  await query(`insert into assignments (id, residence_id, agency_id, employee_id, date_from)
    select 'as-' || u.id, $1, u.agency_id, u.id, coalesce((select min(date) from sheets where employee_id = u.id), to_char(now(), 'YYYY-MM-DD'))
    from users u where u.role = 'agence_employe' and u.agency_id is not null on conflict do nothing`, [rid]);
  console.log(`Migration : plusieurs résidences. Les données existantes sont rattachées à « ${st.name || 'Ma résidence'} ».`);
}

export async function dropAll() {
  for (const t of ['punches', 'kiosks', 'training_sessions', 'repart', 'training_log', 'capsule_pushes', 'capsules', 'shifts', 'announcement_reads', 'announcements', 'hr_docs', 'notifications', 'assignments', 'partners', 'activity', 'invoices', 'files', 'sheets', 'users', 'templates', 'agencies', 'residences', 'orgs', 'settings']) await query(`drop table if exists ${t} cascade`);
}
