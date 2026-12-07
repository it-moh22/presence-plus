// Database access.
// - If DATABASE_URL is set, connects to PostgreSQL (Render, Neon, Supabase, Railway, local Postgres...).
// - Otherwise uses PGlite, a real PostgreSQL engine embedded in Node, saved in ./.data/pglite.
//   That lets you run `npm install && npm run dev` with no database to install.
import pg from 'pg';
import fs from 'node:fs';

let run = null;

export async function initDb() {
  if (process.env.DATABASE_URL) {
    const ssl = process.env.DATABASE_SSL === 'true' ? { rejectUnauthorized: false } : undefined;
    const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, ssl, max: 10 });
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
     role text not null check (role in ('directeur','coordonnateur','agence_proprio','agence_employe')),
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
     status text not null check (status in ('a_confirmer','a_verifier','approuve','retourne')),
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
  `create index if not exists activity_actor_idx on activity(actor_id)`,
  `create index if not exists activity_target_idx on activity(target_id)`,
  `create index if not exists invoices_status_idx on invoices(status)`,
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
  for (const s of SCHEMA) await query(s);
}

export async function dropAll() {
  for (const t of ['activity', 'invoices', 'files', 'sheets', 'users', 'templates', 'agencies', 'settings']) await query(`drop table if exists ${t} cascade`);
}
