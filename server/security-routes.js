// The security console (role 'securite', the security analyst) and the privacy routes every person can use.
// The analyst sees the security journal, the accounts and their access, the configuration findings, and keeps the
// register of confidentiality incidents (Loi 25, art. 3.8). They do NOT see sheets, HR forms, files or schedules:
// least privilege. Everything they look at is itself written to the journal.
import crypto from 'node:crypto';
import { query } from './db.js';
import { secLog, verifyChain, configFindings, EVENTS, FAMILIES, RETENTION_DAYS, KEYS } from './security.js';

const INC_KINDS = ['acces', 'utilisation', 'communication', 'perte', 'autre']; // Loi 25, art. 3.6: unauthorised access, use, communication, or loss
const INC_RISK = ['a_evaluer', 'faible', 'serieux']; // risk of serious injury
const INC_STATUS = ['ouvert', 'en_cours', 'clos'];
const ROLE_LIST = ['admin', 'siege', 'directeur', 'coordonnateur', 'agent_horaire', 'agente_admin', 'chef_unite', 'chef_maint', 'employe', 'agence_proprio', 'agence_employe', 'securite'];

const evOut = r => ({ id: String(r.id), at: r.at, event: r.event, severity: r.severity, family: EVENTS[r.event]?.[1] || 'system', actorId: r.actor_id || '', actorName: r.actor_name, actorRole: r.actor_role,
  residenceId: r.residence_id || '', ip: r.ip, ua: r.ua, method: r.method, path: r.path, status: r.status, targetType: r.target_type, targetId: r.target_id, meta: r.meta, hash: r.hash });
const incOut = r => ({ id: r.id, ref: r.ref, title: r.title, discoveredAt: r.discovered_at, occurredAt: r.occurred_at, description: r.description, dataTypes: r.data_types, people: r.people,
  residences: r.residences, kind: r.kind, risk: r.risk, riskWhy: r.risk_why, caiAt: r.cai_at, peopleAt: r.people_at, measures: r.measures, status: r.status, closedAt: r.closed_at,
  history: r.history, createdBy: r.created_by, createdAt: r.created_at, updatedAt: r.updated_at });

// what Présence+ holds about people, why, who sees it and how long it is kept (Loi 25 art. 3.2 / PIPEDA principle 4.8)
export const INVENTORY = [
  { cat: 'Identité et compte', data: 'Nom, nom d’utilisateur, rôle, résidence ou agence, téléphone', why: 'Ouvrir une session, savoir qui signe', who: 'La personne, sa direction, l’administrateur', keep: 'Durée de l’emploi + 1 an' },
  { cat: 'Mot de passe et NIP', data: 'Empreintes bcrypt seulement (jamais le mot de passe en clair)', why: 'Authentification, borne de poinçon', who: 'Personne (non lisible)', keep: 'Tant que le compte existe' },
  { cat: 'Feuilles de temps', data: 'Date, heures, pause, signatures dessinées, remarques', why: 'Paie et facturation de l’agence', who: 'Employé, coordination, direction, agence', keep: '6 ans (lois fiscales)' },
  { cat: 'Dossier d’employé', data: 'No d’employé, service, poste, secteur, courriel, 2e téléphone, banque de congés', why: 'Gestion des ressources humaines', who: 'Employé, direction, agente administrative', keep: 'Durée de l’emploi + 6 ans' },
  { cat: 'Dossier d’embauche', data: 'Spécimen de chèque, formulaires TD1 / TP-1015.3, entente de confidentialité, contact d’urgence', why: 'Dépôt direct et retenues à la source', who: 'Employé, direction, agente administrative', keep: 'Durée de l’emploi + 6 ans · chiffré (AES-256-GCM)' },
  { cat: 'Formulaires RH internes', data: 'Demandes de congé, échanges de quart, disponibilités, paie', why: 'Gestion des horaires', who: 'Employé, signataires du formulaire', keep: 'Durée de l’emploi + 6 ans' },
  { cat: 'Poinçons', data: 'Heure d’entrée et de sortie, borne utilisée', why: 'Temps travaillé', who: 'Employé, agente aux horaires, agente administrative, direction', keep: '6 ans' },
  { cat: 'Formation', data: 'Capsules vues, présences, échéances', why: 'Obligations de formation', who: 'Employé, direction, siège social', keep: 'Durée de l’emploi + 6 ans' },
  { cat: 'Journal de sécurité', data: 'Événements de sécurité, adresse IP, navigateur', why: 'Détecter et enquêter sur les incidents', who: 'Analyste sécurité', keep: `${RETENTION_DAYS} jours minimum, non modifiable` },
  { cat: 'Cartes de paiement', data: 'Aucune : refusées et jamais conservées', why: 'Hors du périmètre PCI-DSS', who: '—', keep: '—' },
];

export function securityRoutes(app, { auth, need, wrap, bad, notFound, HttpError, str }) {
  const sec = need('securite');
  const isDate = v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);
  const settings = async () => (await query('select data from settings where id = 1')).rows[0]?.data || {};

  /* ---------- public: privacy notice (Loi 25 art. 3.2, 8; PIPEDA principle 4.8) ---------- */
  app.get('/api/privacy', wrap(async (req, res) => {
    const p = (await settings()).privacy || {};
    res.json({ officer: { name: p.officer?.name || '', title: p.officer?.title || 'Responsable de la protection des renseignements personnels', email: p.officer?.email || '', phone: p.officer?.phone || '' },
      org: p.org || '', updatedAt: p.updatedAt || '', inventory: INVENTORY, retentionDays: RETENTION_DAYS });
  }));

  /* ---------- every person: a copy of their own information (Loi 25 art. 27, portability; PIPEDA principle 4.9) ---------- */
  app.get('/api/me/export', auth, wrap(async (req, res) => {
    const u = req.user;
    const pick = async (sql, p) => (await query(sql, p).catch(() => ({ rows: [] }))).rows;
    const out = {
      generatedAt: new Date().toISOString(),
      notice: 'Copie de vos renseignements personnels conservés par Présence+ (Loi 25, art. 27).',
      account: { id: u.id, username: u.username, name: u.name, role: u.role, profession: u.profession, phone: u.phone || '', residenceId: u.residence_id || '', agencyId: u.agency_id || '', createdAt: u.created_at, availability: u.avail || {},
        file: Object.fromEntries(Object.entries(u.hr || {}).filter(([k]) => k !== 'onb')), hiringFile: Object.fromEntries(Object.entries(u.hr?.onb || {}).map(([k, v]) => [k, { done: !!v, at: v?.at || null }])) },
      sheets: await pick('select id, date, start_time, end_time, pause, hours, profession, status, vals, created_at from sheets where employee_id = $1 order by date', [u.id]),
      hrForms: await pick('select id, type, status, vals, created_at, updated_at from hr_docs where employee_id = $1 order by created_at', [u.id]),
      shifts: await pick('select date, quart, status, absence, note from shifts where user_id = $1 order by date', [u.id]),
      punches: await pick('select at, kind, source, kiosk_name, reason, void_at from punches where user_id = $1 order by at', [u.id]),
      training: await pick('select at, kind, ref, title from training_log where user_id = $1 order by at', [u.id]),
      signIns: (await pick(`select at, event, ip, ua from security_events where actor_id = $1 and event in ('login_ok','login_fail','logout') order by at desc limit 200`, [u.id])),
    };
    await secLog('personal_export', { req, target: { type: 'user', id: u.id } });
    res.set('Content-Disposition', `attachment; filename="mes-renseignements-${u.username}.json"`);
    res.type('application/json').send(JSON.stringify(out, null, 2));
  }));

  /* ---------- the security console ---------- */
  app.get('/api/security/summary', auth, sec, wrap(async (req, res) => {
    const c = async (sql, p = []) => (await query(sql, p)).rows;
    const [d1] = await c(`select count(*) filter (where event = 'login_fail')::int as fails, count(*) filter (where event = 'login_ok')::int as logins,
      count(*) filter (where event = 'access_denied')::int as denied, count(*) filter (where severity in ('high','critical'))::int as high,
      count(*) filter (where event = 'login_blocked')::int as blocked, count(*) filter (where event = 'card_data_refused')::int as pan
      from security_events where at > now() - interval '24 hours'`);
    const byDay = await c(`select to_char(date_trunc('day', at), 'YYYY-MM-DD') as day, count(*) filter (where event = 'login_fail')::int as fails, count(*) filter (where event = 'access_denied')::int as denied,
      count(*) filter (where event = 'login_ok')::int as logins from security_events where at > now() - interval '14 days' group by 1 order by 1`);
    const ips = await c(`select ip, count(*)::int as n, max(at) as last from security_events where event in ('login_fail','login_blocked','kiosk_pair_fail') and at > now() - interval '7 days' and ip <> '' group by ip order by n desc limit 10`);
    const tried = await c(`select meta->>'username' as username, count(*)::int as n, max(at) as last from security_events where event = 'login_fail' and at > now() - interval '7 days' group by 1 order by n desc limit 10`);
    const open = (await c(`select count(*)::int as n from privacy_incidents where status <> 'clos'`))[0].n;
    const total = (await c('select count(*)::int as n, min(at) as since from security_events'))[0];
    await secLog('sec_view', { req, meta: { page: 'summary' } });
    res.json({ last24: d1, byDay, ips, tried, openIncidents: open, total: total.n, since: total.since, findings: await configFindings(), retentionDays: RETENTION_DAYS, keys: KEYS });
  }));

  app.get('/api/security/events', auth, sec, wrap(async (req, res) => {
    const q = req.query, where = [], p = [];
    const add = (sql, v) => { p.push(v); where.push(sql.replaceAll('?', '$' + p.length)); };
    if (typeof q.event === 'string' && EVENTS[q.event]) add('event = ?', q.event);
    if (FAMILIES.includes(q.family)) add('event = any(?)', Object.keys(EVENTS).filter(k => EVENTS[k][1] === q.family));
    if (['info', 'warning', 'high', 'critical'].includes(q.severity)) add('severity = ?', q.severity);
    if (q.min === 'warning') where.push(`severity in ('warning','high','critical')`);
    if (q.min === 'high') where.push(`severity in ('high','critical')`);
    if (typeof q.actor === 'string' && q.actor) add('actor_id = ?', str(q.actor, 80));
    if (typeof q.ip === 'string' && q.ip) add('ip = ?', str(q.ip, 64));
    if (typeof q.q === 'string' && q.q.trim()) add(`(actor_name ilike ? or path ilike ? or ip ilike ? or meta::text ilike ?)`, '%' + str(q.q, 80).replace(/[%_\\]/g, '\\$&') + '%');
    if (isDate(q.from)) add('at >= ?::timestamptz', q.from + 'T00:00:00');
    if (isDate(q.to)) add('at < (?::date + 1)::timestamptz', q.to);
    const csv = q.format === 'csv';
    if (!csv && /^\d{1,18}$/.test(String(q.before || ''))) add('id < ?::bigint', String(q.before));
    const limit = csv ? 50000 : Math.min(200, Math.max(10, parseInt(q.limit, 10) || 100));
    const rows = (await query(`select * from security_events ${where.length ? 'where ' + where.join(' and ') : ''} order by id desc limit ${limit + 1}`, p)).rows;
    if (csv) {
      await secLog('sec_export', { req, meta: { rows: Math.min(rows.length, limit), filters: Object.fromEntries(Object.entries(q).filter(([k]) => k !== 'format').map(([k, v]) => [k, String(v).slice(0, 80)])) } });
      const cell = v => { let s = String(v ?? ''); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; }; // no formula injection in Excel
      const head = ['id', 'at', 'event', 'severity', 'actor_id', 'actor_name', 'actor_role', 'residence_id', 'ip', 'user_agent', 'method', 'path', 'status', 'target_type', 'target_id', 'meta', 'hash'];
      const lines = [head.join(';'), ...rows.slice(0, limit).map(r => [r.id, new Date(r.at).toISOString(), r.event, r.severity, r.actor_id, r.actor_name, r.actor_role, r.residence_id, r.ip, r.ua, r.method, r.path, r.status, r.target_type, r.target_id, JSON.stringify(r.meta), r.hash].map(cell).join(';'))];
      res.set('Content-Disposition', `attachment; filename="journal-securite-${new Date().toISOString().slice(0, 10)}.csv"`);
      return res.type('text/csv').send('\ufeff' + lines.join('\r\n'));
    }
    res.json({ items: rows.slice(0, limit).map(evOut), more: rows.length > limit, events: EVENTS, families: FAMILIES });
  }));

  app.post('/api/security/verify', auth, sec, wrap(async (req, res) => {
    const r = await verifyChain();
    await secLog('sec_verify', { req, severity: r.ok ? 'info' : 'critical', meta: { ok: r.ok, rows: r.rows, problems: r.problems.length } });
    res.json(r);
  }));

  // the accounts, how they sign in, and what to review (no personal file, no HR data)
  app.get('/api/security/accounts', auth, sec, wrap(async (req, res) => {
    const users = (await query(`select u.id, u.username, u.name, u.role, u.residence_id, u.agency_id, u.org_id, u.created_at, u.disabled_at, u.disabled_reason, u.pin_lock, u.pin_hash is not null as has_pin,
      r.name as res_name, a.name as ag_name,
      (select max(at) from security_events e where e.actor_id = u.id and e.event = 'login_ok') as last_login,
      (select count(*)::int from security_events e where e.event = 'login_fail' and e.meta->>'username' = u.username and e.at > now() - interval '30 days') as fails30,
      (select count(*)::int from security_events e where e.actor_id = u.id and e.event = 'access_denied' and e.at > now() - interval '30 days') as denied30
      from users u left join residences r on r.id = u.residence_id left join agencies a on a.id = u.agency_id order by u.role, u.name`)).rows;
    const demo = !!(await settings()).demo;
    await secLog('sec_view', { req, meta: { page: 'accounts' } });
    res.json({ demo, items: users.map(u => ({ id: u.id, username: u.username, name: u.name, role: u.role, residence: u.res_name || '', agency: u.ag_name || '', createdAt: u.created_at,
      disabledAt: u.disabled_at, disabledReason: u.disabled_reason, pinLocked: !!(u.pin_lock && new Date(u.pin_lock) > new Date()), hasPin: u.has_pin, lastLogin: u.last_login, fails30: u.fails30, denied30: u.denied30 })) });
  }));

  // suspend an account during an incident (any account but the platform admin's and the analyst's own)
  app.post('/api/security/accounts/:id/disable', auth, sec, wrap(async (req, res) => {
    const t = (await query('select * from users where id = $1', [req.params.id])).rows[0];
    if (!t) throw notFound();
    if (t.id === req.user.id || t.role === 'admin') throw new HttpError(403, 'forbidden');
    const reason = str(req.body?.reason, 300);
    if (!reason) throw bad('reason_required');
    await query('update users set disabled_at = now(), disabled_reason = $1 where id = $2', [reason, t.id]);
    await secLog('account_disabled', { req, target: { type: 'user', id: t.id, residenceId: t.residence_id }, meta: { username: t.username, role: t.role, reason } });
    res.json({ ok: true });
  }));
  app.post('/api/security/accounts/:id/enable', auth, sec, wrap(async (req, res) => {
    const t = (await query('select * from users where id = $1', [req.params.id])).rows[0];
    if (!t) throw notFound();
    await query(`update users set disabled_at = null, disabled_reason = '' where id = $1`, [t.id]);
    await secLog('account_enabled', { req, target: { type: 'user', id: t.id, residenceId: t.residence_id }, meta: { username: t.username, role: t.role } });
    res.json({ ok: true });
  }));

  /* ---------- the register of confidentiality incidents ---------- */
  const incInput = b => {
    const o = {
      title: str(b.title, 160), discoveredAt: isDate(b.discoveredAt) ? b.discoveredAt : '', occurredAt: isDate(b.occurredAt) ? b.occurredAt : '',
      description: str(b.description, 4000), dataTypes: str(b.dataTypes, 400), people: Number.isInteger(+b.people) && +b.people >= 0 && String(b.people).trim() !== '' ? +b.people : null,
      kind: INC_KINDS.includes(b.kind) ? b.kind : 'autre', risk: INC_RISK.includes(b.risk) ? b.risk : 'a_evaluer', riskWhy: str(b.riskWhy, 2000),
      caiAt: isDate(b.caiAt) ? b.caiAt : '', peopleAt: isDate(b.peopleAt) ? b.peopleAt : '', measures: str(b.measures, 4000), status: INC_STATUS.includes(b.status) ? b.status : 'ouvert',
    };
    if (!o.title || !o.discoveredAt) throw bad('required');
    // a risk of serious injury must be reported to the Commission d'accès à l'information and to the people concerned (art. 3.5)
    if (o.status === 'clos' && o.risk === 'serieux' && (!o.caiAt || !o.peopleAt)) throw bad('inc_notify_first');
    if (o.status === 'clos' && o.risk === 'a_evaluer') throw bad('inc_assess_first');
    return o;
  };
  app.get('/api/security/incidents', auth, sec, wrap(async (req, res) => {
    res.json({ items: (await query('select * from privacy_incidents order by discovered_at desc, created_at desc')).rows.map(incOut), kinds: INC_KINDS, risks: INC_RISK, statuses: INC_STATUS });
  }));
  app.post('/api/security/incidents', auth, sec, wrap(async (req, res) => {
    const o = incInput(req.body || {}), nid = crypto.randomUUID();
    const y = new Date().getFullYear(), n = (await query(`select count(*)::int as n from privacy_incidents where ref like $1`, [`INC-${y}-%`])).rows[0].n + 1;
    const ref = `INC-${y}-${String(n).padStart(3, '0')}`;
    await query(`insert into privacy_incidents (id, ref, title, discovered_at, occurred_at, description, data_types, people, kind, risk, risk_why, cai_at, people_at, measures, status, closed_at, history, created_by)
      values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18)`,
    [nid, ref, o.title, o.discoveredAt, o.occurredAt, o.description, o.dataTypes, o.people, o.kind, o.risk, o.riskWhy, o.caiAt, o.peopleAt, o.measures, o.status, o.status === 'clos' ? new Date().toISOString().slice(0, 10) : '',
      JSON.stringify([{ at: new Date().toISOString(), by: req.user.name, action: 'create' }]), req.user.id]);
    await secLog('incident_create', { req, target: { type: 'incident', id: nid }, meta: { ref, risk: o.risk, kind: o.kind } });
    res.json({ ok: true, id: nid, ref });
  }));
  // incidents are never deleted: the register is kept (5 years after closing, Règlement sur les incidents de confidentialité)
  app.put('/api/security/incidents/:id', auth, sec, wrap(async (req, res) => {
    const cur = (await query('select * from privacy_incidents where id = $1', [req.params.id])).rows[0];
    if (!cur) throw notFound();
    const o = incInput(req.body || {});
    const changed = Object.entries({ title: 'title', discoveredAt: 'discovered_at', occurredAt: 'occurred_at', description: 'description', dataTypes: 'data_types', people: 'people', kind: 'kind', risk: 'risk', riskWhy: 'risk_why', caiAt: 'cai_at', peopleAt: 'people_at', measures: 'measures', status: 'status' })
      .filter(([k, c]) => String(o[k] ?? '') !== String(cur[c] ?? '')).map(([k]) => k);
    const hist = [...(cur.history || []), { at: new Date().toISOString(), by: req.user.name, action: 'update', fields: changed, note: str(req.body?.note, 400) }];
    await query(`update privacy_incidents set title=$1, discovered_at=$2, occurred_at=$3, description=$4, data_types=$5, people=$6, kind=$7, risk=$8, risk_why=$9, cai_at=$10, people_at=$11, measures=$12, status=$13,
      closed_at=$14, history=$15, updated_at=now() where id=$16`,
    [o.title, o.discoveredAt, o.occurredAt, o.description, o.dataTypes, o.people, o.kind, o.risk, o.riskWhy, o.caiAt, o.peopleAt, o.measures, o.status,
      o.status === 'clos' ? (cur.closed_at || new Date().toISOString().slice(0, 10)) : '', JSON.stringify(hist), cur.id]);
    await secLog('incident_update', { req, target: { type: 'incident', id: cur.id }, meta: { ref: cur.ref, fields: changed, status: o.status } });
    res.json({ ok: true });
  }));

  /* ---------- privacy officer and notice ---------- */
  app.put('/api/security/privacy', auth, sec, wrap(async (req, res) => {
    const b = req.body || {}, s = await settings();
    const email = str(b.email, 120);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw bad('bad_email');
    const privacy = { ...(s.privacy || {}), officer: { name: str(b.name, 80), title: str(b.title, 120), email, phone: str(b.phone, 40) }, org: str(b.org, 120), updatedAt: new Date().toISOString() };
    await query(`insert into settings (id, data) values (1, $1) on conflict (id) do update set data = settings.data || $1`, [JSON.stringify({ privacy })]);
    await secLog('privacy_update', { req, meta: { officer: privacy.officer.name } });
    res.json({ ok: true });
  }));

  app.get('/api/security/me', auth, sec, wrap(async (req, res) => {
    res.json({ id: req.user.id, name: req.user.name, username: req.user.username, tour: !!req.user.tour_at, roles: ROLE_LIST, privacy: (await settings()).privacy || {} });
  }));
}
