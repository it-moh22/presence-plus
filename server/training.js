// Training capsules, "must watch" refreshers, the hiring file and the training register of a residence.
// - Each employee sees only the capsules of their service and job (a cook gets food hygiene, not nursing protocols).
// - The head office (siège social: Directrice RH, Directeur des soins RI-RPA) pushes the training (user's rule, 2026-12-18):
//   it writes short capsules for some or all of the group's residences, and makes any capsule a "must watch" for the
//   employees it is for, who see it before anything else the next time they open the app. Each residence follows completion.
// - The hiring file (emergency contact, tax forms, confidentiality agreement, void cheque) must be complete before the
//   scheduling agent can put the employee on the schedule.
// - Every capsule watched, policy signed and hiring form completed is written to training_log with the employee's name,
//   job and the exact time: the register shown during an RPA certification visit.
import crypto from 'node:crypto';
import { query } from './db.js';
import { encB64, secLog } from './security.js';
import { logAct } from './activity.js';
import { hrProfile, RES_ROLES } from './hr.js';
import { SERVICES } from '../public/js/hrforms.mjs';
import { CAPSULES, capFor, ONB, ready, CONFID_TEXT, TRAIN_TYPES, ttype } from '../public/js/sched.mjs';

export const FILE_ROLES = ['directeur', 'agente_admin'];
const ICONS = ['bolt', 'hands', 'tray', 'alert', 'shield', 'chef', 'lift', 'pill', 'flask', 'moon', 'heart', 'lock', 'hand'];
const COLORS = ['#d92d20', '#d4520c', '#16803c', '#1a62d6', '#6a3fd4', '#0b7a70', '#b0306a', '#475569'];
const cleanServices = a => (Array.isArray(a) ? [...new Set(a.filter(s => SERVICES.includes(s)))] : []);

const capOut = r => ({ id: r.id, title: r.title, body: r.body, cat: r.cat || 'Capsule éclair', dur: r.dur, icon: r.icon, color: r.color, services: r.services || [], locks: [], custom: true,
  hq: !!r.org_id, targets: r.targets || [], authorName: r.author_name, createdAt: r.created_at });
// a residence's capsules: the built-in ones, its own (written before the head office took training over) and the group's meant for it
export async function allCaps(rid) {
  const own = rid ? (await query(`select * from capsules where residence_id = $1
    or (residence_id is null and org_id = (select org_id from residences where id = $1) and (jsonb_array_length(targets) = 0 or targets @> jsonb_build_array($1::text)))
    order by created_at desc`, [rid])).rows.map(capOut) : [];
  return [...own, ...CAPSULES];
}
// the head office: the group's capsules and the built-in ones
export async function orgCaps(oid) {
  const own = oid ? (await query('select * from capsules where residence_id is null and org_id = $1 order by created_at desc', [oid])).rows.map(capOut) : [];
  return [...own, ...CAPSULES];
}
const orgResIds = async oid => oid ? (await query('select id from residences where org_id = $1 order by name', [oid])).rows.map(r => r.id) : [];
const pushOut = r => ({ id: r.id, residenceId: r.residence_id, capId: r.capsule_id, services: r.services || [], note: r.note, authorName: r.author_name, hq: !!r.org_id, at: r.created_at });
// { capId: latest time watched }
export async function watchedOf(uid) {
  const rows = (await query(`select ref, max(at) as at from training_log where user_id = $1 and kind = 'capsule' group by ref`, [uid])).rows;
  return Object.fromEntries(rows.map(r => [r.ref, r.at]));
}
// the pushes an employee still has to watch
export function mustFor(hr, caps, pushes, watched) {
  return pushes.filter(p => {
    const c = caps.find(x => x.id === p.capId);
    if (!c || !capFor(c, hr) || (p.services.length && !p.services.includes(hr?.service))) return false;
    const w = watched[p.capId];
    return !w || new Date(w) < new Date(p.at);
  });
}
// the capsules an employee sees: their service and job, plus any pushed to them
export const capsFor = (hr, caps, must) => caps.filter(c => capFor(c, hr) || must.some(m => m.capId === c.id));

export async function trainData(u) {
  if (u.role === 'siege') {
    // every residence of the group: the capsules, the pushes and who watched what
    const rids = await orgResIds(u.org_id);
    const pushes = (await query('select * from capsule_pushes where residence_id = any($1) order by created_at desc limit 400', [rids])).rows.map(pushOut);
    const rows = (await query(`select user_id, ref, max(at) as at from training_log where residence_id = any($1) and kind = 'capsule' group by user_id, ref`, [rids])).rows;
    const watched = {};
    for (const r of rows) (watched[r.user_id] ||= {})[r.ref] = r.at;
    return { caps: await orgCaps(u.org_id), pushes, watched, sessions: await sessionsOf(rids), confidText: CONFID_TEXT, canPush: true, canPlan: true };
  }
  const rid = u.residence_id;
  if (!rid || !(RES_ROLES.includes(u.role) || u.role === 'employe')) return null;
  const caps = await allCaps(rid);
  const pushes = (await query('select * from capsule_pushes where residence_id = $1 order by created_at desc limit 200', [rid])).rows.map(pushOut);
  if (u.role === 'employe') {
    const hr = hrProfile(u), watched = await watchedOf(u.id), must = mustFor(hr, caps, pushes, watched);
    // the sessions they are invited to, with their own attendance only
    const sessions = (await sessionsOf([rid])).filter(x => x.invited.includes(u.id)).map(x => ({ ...x, invited: [u.id], attendance: x.attendance[u.id] ? { [u.id]: x.attendance[u.id] } : {} }));
    return { caps: capsFor(hr, caps, must), watched, must, sessions, confidText: CONFID_TEXT };
  }
  // staff: who watched what (the schedule's training locks, and the completion of each capsule)
  const rows = (await query(`select user_id, ref, max(at) as at from training_log where residence_id = $1 and kind = 'capsule' group by user_id, ref`, [rid])).rows;
  const watched = {};
  for (const r of rows) (watched[r.user_id] ||= {})[r.ref] = r.at;
  return { caps, pushes, watched, sessions: await sessionsOf([rid]), confidText: CONFID_TEXT, canPlan: PLAN_ROLES.includes(u.role) };
}

/* ---------- the training calendar (classroom and external sessions) ---------- */
// who plans the sessions and takes attendance: the residence's director and administrative agent, and the head office
export const PLAN_ROLES = ['directeur', 'agente_admin', 'siege'];
const sessOut = r => ({ id: r.id, residenceId: r.residence_id, type: r.type, title: r.title, date: r.date, start: r.t_start, end: r.t_end, place: r.place, trainer: r.trainer,
  valid: r.valid_months, notes: r.notes, invited: r.invited || [], attendance: r.attendance || {}, authorName: r.author_name, createdAt: r.created_at });
async function sessionsOf(rids) {
  if (!rids.length) return [];
  return (await query('select * from training_sessions where residence_id = any($1) order by date, t_start limit 2000', [rids])).rows.map(sessOut);
}

/* ---------- the register ---------- */
export async function logTraining(emp, kind, ref, title, by, at) {
  const hr = hrProfile(emp);
  await query(`insert into training_log (id, residence_id, user_id, user_name, role, poste, service, kind, ref, title, by_id, by_name, at) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,coalesce($13::timestamptz, now()))`,
    [crypto.randomUUID(), emp.residence_id, emp.id, emp.name, emp.role, hr.poste || '', hr.service || '', kind, ref, title, by?.id || emp.id, by?.name || emp.name, at || null]);
}
const ONB_TITLE = { urgence: 'Personne à joindre en cas d’urgence', impots: 'Formulaires d’impôt (TD1 et TP-1015.3)', confid: 'Entente de confidentialité', cheque: 'Spécimen de chèque (dépôt direct)' };
export { ONB_TITLE };

export function trainRoutes(app, h) {
  const { auth, need, wrap, bad, forbid, notFound, HttpError, str, sig } = h;

  async function empOf(req, uid) {
    const t = (await query('select * from users where id = $1', [uid])).rows[0];
    if (!t || t.role !== 'employe' || t.residence_id !== req.user.residence_id) throw notFound();
    return t;
  }

  // the residences of the head office's group it sends to: the ones chosen, or all of them
  async function targetsOf(u, list) {
    const all = await orgResIds(u.org_id);
    if (!all.length) throw bad('org');
    const want = Array.isArray(list) && list.length ? all.filter(r => list.includes(r)) : all;
    if (!want.length) throw bad('cap_residences');
    return { all, want, targets: want.length === all.length ? [] : want };
  }
  // the head office writes a short capsule (a 60-second refresher) for some or all residences, and may make it a must-watch
  app.post('/api/capsules', auth, need('siege'), wrap(async (req, res) => {
    const u = req.user, b = req.body || {};
    const { want, targets } = await targetsOf(u, b.residences);
    const title = str(b.title, 120), body = str(b.body, 2000), services = cleanServices(b.services);
    if (!title) throw bad('cap_title');
    const dur = Math.min(600, Math.max(15, Math.round(+b.dur || 60)));
    const icon = ICONS.includes(b.icon) ? b.icon : 'bolt', color = COLORS.includes(b.color) ? b.color : COLORS[0];
    const cid = 'cx-' + crypto.randomUUID().slice(0, 12);
    await query('insert into capsules (id, residence_id, org_id, targets, title, body, cat, services, dur, icon, color, author_id, author_name) values ($1,null,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)',
      [cid, u.org_id, JSON.stringify(targets), title, body, 'Capsule éclair', JSON.stringify(services), dur, icon, color, u.id, u.name]);
    await logAct(u, 'cap_new', { type: 'capsule', id: cid, meta: { title } }, null, { notify: false });
    let n = 0;
    if (b.must) for (const rid of want) { await push(u, rid, cid, title, services, str(b.note, 300)); n++; }
    res.json({ ok: true, id: cid, pushed: n });
  }));
  // one must-watch in one residence (the head office sends one to each residence it chose)
  async function push(u, rid, cid, title, services, note) {
    const pid = crypto.randomUUID(), who = u.profession ? `${u.name} (${u.profession})` : u.name;
    await query('insert into capsule_pushes (id, residence_id, org_id, capsule_id, services, note, author_id, author_name) values ($1,$2,$3,$4,$5,$6,$7,$8)',
      [pid, rid, u.org_id || null, cid, JSON.stringify(services), note, u.id, who]);
    await logAct(u, 'cap_push', { type: 'capsule', id: pid, residenceId: rid, meta: { title, ...(services.length ? { services: services.join(', ') } : {}) } });
    return pid;
  }
  // any capsule becomes a must-watch for the employees it is for (in some or all residences, for some services only)
  app.post('/api/capsules/:id/push', auth, need('siege'), wrap(async (req, res) => {
    const u = req.user, { want } = await targetsOf(u, req.body?.residences);
    const c = (await orgCaps(u.org_id)).find(x => x.id === req.params.id);
    if (!c) throw notFound();
    const services = cleanServices(req.body?.services), note = str(req.body?.note, 300);
    // a capsule meant for some residences only is pushed there only
    const to = c.targets?.length ? want.filter(r => c.targets.includes(r)) : want;
    if (!to.length) throw bad('cap_residences');
    for (const rid of to) await push(u, rid, c.id, c.title, services, note);
    res.json({ ok: true, residences: to.length });
  }));
  app.delete('/api/capsules/:id', auth, need('siege'), wrap(async (req, res) => {
    const r = (await query('select * from capsules where id = $1 and residence_id is null and org_id = $2', [req.params.id, req.user.org_id])).rows[0];
    if (!r) throw notFound();
    await query('delete from capsule_pushes where capsule_id = $1', [r.id]);
    await query('delete from capsules where id = $1', [r.id]);
    await logAct(req.user, 'cap_delete', { type: 'capsule', id: r.id, meta: { title: r.title } }, null, { notify: false });
    res.json({ ok: true });
  }));
  // the employee watched a capsule (the video is a thumbnail for now: they confirm at the end)
  app.post('/api/capsules/:id/watch', auth, need('employe'), wrap(async (req, res) => {
    const u = req.user, d = await trainData(u), c = d.caps.find(x => x.id === req.params.id);
    if (!c) throw notFound();
    await logTraining(u, 'capsule', c.id, c.title);
    // the matching notifications are read too
    await query(`update notifications set read_at = now() where user_id = $1 and read_at is null and act_id in (select id from activity where action = 'cap_push' and target_id in (select id from capsule_pushes where capsule_id = $2))`, [u.id, c.id]);
    res.json({ ok: true });
  }));

  // the register, for the directrice and the administrative agent (and as a CSV file for the inspectors)
  app.get('/api/training/log', auth, need(...FILE_ROLES, 'siege'), wrap(async (req, res) => {
    const q = req.query, u = req.user;
    // the head office reads the register of one of its residences, or of all of them
    const rids = u.role === 'siege' ? (await orgResIds(u.org_id)).filter(r => !q.residence || r === q.residence) : [u.residence_id];
    const p = [rids], w = ['residence_id = any($1)'];
    if (q.user) { p.push(String(q.user)); w.push(`user_id = $${p.length}`); }
    if (['capsule', 'policy', 'onboard', 'session'].includes(q.kind)) { p.push(q.kind); w.push(`kind = $${p.length}`); }
    const rows = (await query(`select * from training_log where ${w.join(' and ')} order by at desc limit 5000`, p)).rows;
    const items = rows.map(r => ({ id: r.id, residenceId: r.residence_id, userId: r.user_id, name: r.user_name, role: r.role, poste: r.poste, service: r.service, kind: r.kind, ref: r.ref, title: r.title, byName: r.by_name, byOther: !!r.by_id && r.by_id !== r.user_id, at: r.at }));
    if (q.format !== 'csv') return res.json({ items });
    const TZ = process.env.APP_TZ || 'America/Toronto';
    const fmt = d => new Intl.DateTimeFormat('fr-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(new Date(d));
    const KIND = { capsule: 'Capsule visionnée', policy: 'Politique signée', onboard: 'Dossier d’embauche', session: 'Formation suivie' };
    const cell = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const lines = [['Date et heure', 'Employé(e)', 'Rôle', 'Poste', 'Service', 'Type', 'Élément', 'Inscrit par'].map(cell).join(';'),
      ...items.map(i => [fmt(i.at), i.name, i.role === 'employe' ? 'Employé(e)' : i.role, i.poste, i.service, KIND[i.kind] || i.kind, i.title, i.byOther ? i.byName + ' (papier reçu)' : i.byName].map(cell).join(';'))];
    res.set('Content-Type', 'text/csv; charset=utf-8');
    res.set('Content-Disposition', `attachment; filename="registre-formation-${new Date().toISOString().slice(0, 10)}.csv"`);
    res.send('\ufeff' + lines.join('\r\n'));
  }));

  /* ---------- the training calendar ---------- */
  const TZ = () => process.env.APP_TZ || 'America/Toronto';
  const todayHere = () => new Intl.DateTimeFormat('en-CA', { timeZone: TZ(), year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  const hhmm = v => (typeof v === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(v) ? v : '');
  function sessFields(b) {
    const type = TRAIN_TYPES.some(x => x.id === b.type) ? b.type : 'autre';
    const date = typeof b.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(b.date) && !isNaN(Date.parse(b.date)) ? b.date : '';
    if (!date) throw bad('ts_date');
    const title = str(b.title, 140) || ttype(type).label;
    const v = b.valid === '' || b.valid == null ? null : Math.round(+b.valid);
    if (v != null && !(v >= 0 && v <= 120)) throw bad('number');
    return { type, title, date, start: hhmm(b.start), end: hhmm(b.end), place: str(b.place, 120), trainer: str(b.trainer, 120), valid: v, notes: str(b.notes, 1000) };
  }
  // the employees of one residence among the ones asked for
  async function empIds(rid, list) {
    if (!Array.isArray(list) || !list.length) return [];
    const ok = new Set((await query(`select id from users where residence_id = $1 and role = 'employe'`, [rid])).rows.map(r => r.id));
    return [...new Set(list.map(String).filter(x => ok.has(x)))];
  }
  async function sessOf(req) {
    const r = (await query('select * from training_sessions where id = $1', [req.params.id])).rows[0];
    if (!r) throw notFound();
    const u = req.user, mine = u.role === 'siege' ? (await orgResIds(u.org_id)).includes(r.residence_id) : r.residence_id === u.residence_id;
    if (!mine) throw notFound();
    return r;
  }
  const who = u => u.profession ? `${u.name} (${u.profession})` : u.name;
  // plan a session: the head office for one or more of its residences (one session in each), a residence for itself
  app.post('/api/training/sessions', auth, need(...PLAN_ROLES), wrap(async (req, res) => {
    const u = req.user, b = req.body || {}, f = sessFields(b);
    const rids = u.role === 'siege' ? (await targetsOf(u, b.residences)).want : [u.residence_id];
    const ids = [];
    for (const rid of rids) {
      const invited = await empIds(rid, b.invited);
      if (u.role === 'siege' && rids.length > 1 && !invited.length && Array.isArray(b.invited) && b.invited.length) continue; // nobody of this residence was invited
      const id = 'ts-' + crypto.randomUUID().slice(0, 12);
      await query(`insert into training_sessions (id, residence_id, org_id, type, title, date, t_start, t_end, place, trainer, valid_months, notes, invited, author_id, author_name)
        values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)`,
        [id, rid, u.org_id || null, f.type, f.title, f.date, f.start, f.end, f.place, f.trainer, f.valid, f.notes, JSON.stringify(invited), u.id, who(u)]);
      await logAct(u, 'ts_new', { type: 'training', id, residenceId: rid, invited, meta: { title: f.title, date: f.date } });
      ids.push(id);
    }
    if (!ids.length) throw bad('ts_nobody');
    res.json({ ok: true, ids });
  }));
  app.put('/api/training/sessions/:id', auth, need(...PLAN_ROLES), wrap(async (req, res) => {
    const r = await sessOf(req), b = req.body || {}, f = sessFields(b), invited = await empIds(r.residence_id, b.invited);
    // the people already marked present stay invited
    const att = r.attendance || {};
    for (const k of Object.keys(att)) if (att[k] === 'present' && !invited.includes(k)) invited.push(k);
    await query(`update training_sessions set type=$2, title=$3, date=$4, t_start=$5, t_end=$6, place=$7, trainer=$8, valid_months=$9, notes=$10, invited=$11 where id = $1`,
      [r.id, f.type, f.title, f.date, f.start, f.end, f.place, f.trainer, f.valid, f.notes, JSON.stringify(invited)]);
    if (f.title !== r.title) await query(`update training_log set title = $2 where kind = 'session' and ref = $1`, [r.id, f.title]);
    const moved = f.date !== r.date || f.start !== r.t_start || f.place !== r.place;
    const added = invited.filter(x => !(r.invited || []).includes(x));
    await logAct(req.user, 'ts_update', { type: 'training', id: r.id, residenceId: r.residence_id, invited: moved ? invited : added, meta: { title: f.title, date: f.date } }, null, { notify: moved || added.length > 0 });
    res.json({ ok: true });
  }));
  // a session someone attended stays in the register: it cannot be deleted
  app.delete('/api/training/sessions/:id', auth, need(...PLAN_ROLES), wrap(async (req, res) => {
    const r = await sessOf(req);
    if (Object.values(r.attendance || {}).includes('present')) throw bad('ts_has_presence');
    await query('delete from training_sessions where id = $1', [r.id]);
    await logAct(req.user, 'ts_delete', { type: 'training', id: r.id, residenceId: r.residence_id, invited: r.date >= todayHere() ? r.invited || [] : [], meta: { title: r.title, date: r.date } });
    res.json({ ok: true });
  }));
  // attendance, once the session has started: present (written to the register, with the session's date and time) or absent
  app.put('/api/training/sessions/:id/attendance', auth, need(...PLAN_ROLES), wrap(async (req, res) => {
    const r = await sessOf(req), b = req.body || {}, v = ['present', 'absent'].includes(b.v) ? b.v : '';
    if (r.date > todayHere()) throw bad('ts_future');
    const users = Array.isArray(b.users) ? b.users.map(String) : [];
    const invited = r.invited || [], att = { ...(r.attendance || {}) };
    const list = users.filter(x => invited.includes(x));
    if (!list.length) throw bad('ts_nobody');
    const at = (await query(`select ($1::timestamp at time zone $2) as at`, [`${r.date} ${r.t_start || '09:00'}:00`, TZ()])).rows[0].at;
    let n = 0;
    for (const uid of list) {
      if ((att[uid] || '') === v) continue;
      const emp = (await query('select * from users where id = $1', [uid])).rows[0];
      if (!emp) continue;
      await query(`delete from training_log where kind = 'session' and ref = $1 and user_id = $2`, [r.id, uid]);
      if (v === 'present') await logTraining(emp, 'session', r.id, r.title, req.user, at);
      if (v) att[uid] = v; else delete att[uid];
      n++;
    }
    await query('update training_sessions set attendance = $2 where id = $1', [r.id, JSON.stringify(att)]);
    if (n) await logAct(req.user, 'ts_presence', { type: 'training', id: r.id, residenceId: r.residence_id, meta: { title: r.title, date: r.date, n } }, null, { notify: false });
    res.json({ ok: true, changed: n });
  }));

  /* ---------- the hiring file ---------- */
  async function saveStep(emp, step, data, by) {
    const hr = hrProfile(emp), was = ready(hr), at = new Date().toISOString();
    hr.onb = { ...(hr.onb || {}), [step]: { ...data, at, ...(by ? { paper: true, by: by.name } : {}) } };
    await query('update users set hr = $1 where id = $2', [JSON.stringify(hr), emp.id]);
    await logTraining(emp, step === 'confid' ? 'policy' : 'onboard', 'onb:' + step, ONB_TITLE[step], by);
    if (!was && ready(hr)) await logAct(by || emp, 'onb_done', { type: 'user', id: emp.id, residenceId: emp.residence_id, meta: { name: emp.name } });
    return hr;
  }
  // the employee completes one step of their hiring file
  app.put('/api/onboard/:step', auth, need('employe'), wrap(async (req, res) => {
    const u = req.user, step = req.params.step, b = req.body || {};
    if (!ONB.includes(step)) throw notFound();
    let data;
    if (step === 'urgence') {
      data = { nom: str(b.nom, 80), lien: str(b.lien, 40), tel: str(b.tel, 30), tel2: str(b.tel2, 30) };
      if (!data.nom || !data.lien || !/\d{3}.*\d{4}/.test(data.tel)) throw bad('onb_urgence');
    } else if (step === 'impots') {
      const fed = b.fed === 'autre' ? 'autre' : 'base', qc = b.qc === 'autre' ? 'autre' : 'base';
      const amt = v => { const n = Number(String(v || '').replace(/\s/g, '').replace(',', '.')); return Number.isFinite(n) && n >= 0 && n < 1e6 ? Math.round(n * 100) / 100 : null; };
      data = { fed, qc, fedMontant: fed === 'autre' ? amt(b.fedMontant) : null, qcMontant: qc === 'autre' ? amt(b.qcMontant) : null };
      if ((fed === 'autre' && data.fedMontant == null) || (qc === 'autre' && data.qcMontant == null) || b.atteste !== true) throw bad('onb_impots');
    } else if (step === 'confid') {
      const d = sig(b.signature); if (!d) throw bad('signature');
      data = { sig: d, version: 1 };
    } else {
      const m = typeof b.file === 'string' && b.file.length < 900 * 1024 && /^data:(image\/(?:png|jpeg)|application\/pdf);base64,([A-Za-z0-9+/=]+)$/.exec(b.file);
      if (!m) throw bad('onb_cheque');
      const buf = Buffer.from(m[2], 'base64');
      const okSig = m[1] === 'application/pdf' ? buf.subarray(0, 4).toString() === '%PDF' : m[1] === 'image/png' ? buf[0] === 0x89 : buf[0] === 0xff && buf[1] === 0xd8;
      if (!okSig || buf.length < 100) throw bad('onb_cheque');
      const fid = crypto.createHash('sha256').update(buf).digest('hex').slice(0, 32);
      // name 'onb:<user>': only the employee and the people who keep the files may open it (see /api/files/:id)
      await query('insert into files (id,mime,name,data,pages) values ($1,$2,$3,$4,$5) on conflict (id) do nothing', [fid, m[1], 'onb:' + u.id, encB64(m[2]), '[]']); // encrypted at rest (AES-256-GCM)
      await secLog('sensitive_file_upload', { user: u, target: { type: 'file', id: fid }, meta: { step } });
      data = { file: fid, mime: m[1], fname: str(b.fname, 120) };
    }
    const hr = await saveStep(u, step, data);
    res.json({ ok: true, ready: ready(hr) });
  }));
  // the directrice or the administrative agent records a form received on paper
  app.post('/api/onboard/:uid/:step/paper', auth, need(...FILE_ROLES), wrap(async (req, res) => {
    const emp = await empOf(req, req.params.uid), step = req.params.step;
    if (!ONB.includes(step)) throw notFound();
    const hr = await saveStep(emp, step, {}, req.user);
    res.json({ ok: true, ready: ready(hr) });
  }));
  // the leave bank of an employee (vacation and sick days for the year)
  app.put('/api/hr/bank/:uid', auth, need(...FILE_ROLES), wrap(async (req, res) => {
    const emp = await empOf(req, req.params.uid), hr = hrProfile(emp), b = req.body || {};
    const n = v => { const x = Number(String(v).replace(',', '.')); if (!Number.isFinite(x) || x < 0 || x > 60) throw bad('number'); return Math.round(x * 2) / 2; };
    hr.bank = { vac: n(b.vac), mal: n(b.mal) };
    await query('update users set hr = $1 where id = $2', [JSON.stringify(hr), emp.id]);
    await logAct(req.user, 'hr_profile', { type: 'user', id: emp.id, meta: { name: emp.name } }, null, { notify: false });
    res.json({ ok: true });
  }));
  void forbid; void HttpError;
}

// who may open a file kept for a hiring file
export async function canOpenFile(u, name) {
  if (!String(name || '').startsWith('onb:')) return true;
  const uid = name.slice(4);
  if (u.id === uid) return true;
  if (!FILE_ROLES.includes(u.role)) return false;
  return !!(await query('select 1 from users where id = $1 and residence_id = $2', [uid, u.residence_id])).rows[0];
}
