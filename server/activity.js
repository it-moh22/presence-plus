// Activity log: who did what, and when, in the residence. Shown to the director under "Activité".
import { query } from './db.js';
import { secLog } from './security.js';
import { hrRecipients } from './hr.js';
import { annRecipients } from './announce.js';
import { pushRecipients } from './training-notify.js';

// action -> category (used by the filters)
export const ACTIONS = {
  sheet_submit: 'sheets', sheet_resubmit: 'sheets', sheet_confirm: 'sheets', sheet_approve: 'sheets', sheet_return: 'sheets', sheet_validate: 'sheets', sheet_agreturn: 'sheets', sheet_delete: 'sheets', sheet_pdf: 'sheets',
  inv_send: 'invoices', inv_resend: 'invoices', inv_return: 'invoices', inv_approve: 'invoices', inv_paid: 'invoices', inv_message: 'invoices',
  tpl_create: 'forms', tpl_update: 'forms', tpl_delete: 'forms', settings_update: 'forms',
  user_create: 'users', user_update: 'users', user_delete: 'users', pw_change: 'users',
  ag_invite: 'agencies', ag_update: 'agencies', ag_partner_add: 'agencies', ag_partner_remove: 'agencies', ag_rates: 'agencies', ag_profile: 'agencies', ag_billing: 'agencies', ag_delete: 'agencies',
  login: 'logins', res_create: 'forms', code_ok: 'sheets', code_lock: 'sheets',
  asg_create: 'assignments', asg_update: 'assignments', asg_delete: 'assignments',
  hr_submit: 'hr', hr_resubmit: 'hr', hr_sign: 'hr', hr_return: 'hr', hr_file: 'hr', hr_delete: 'hr', hr_profile: 'hr', ann_post: 'hr', ann_delete: 'hr', ann_submit: 'hr', ann_approve: 'hr', ann_refuse: 'hr', org_create: 'forms', org_update: 'forms',
  shift_add: 'hr', shift_update: 'hr', shift_delete: 'hr', shift_absent: 'hr', shift_swap: 'hr', sched_rules: 'hr', repart: 'hr',
  cap_new: 'hr', cap_push: 'hr', cap_delete: 'hr', onb_done: 'hr', renfort_set: 'hr', ts_new: 'hr', ts_update: 'hr', ts_delete: 'hr', ts_presence: 'hr',
  hire_signup: 'users', hire_ok: 'users', hire_no: 'users',
  kiosk_add: 'hr', kiosk_del: 'hr', kiosk_pair: 'hr', punch_fix: 'hr', punch_void: 'hr', pin_reset: 'hr', pin_lock: 'hr',
};
const SEC_DIRECT = { user_create: 'user_create', user_delete: 'user_delete', pw_change: 'pw_change', pin_reset: 'pin_reset', pin_lock: 'pin_lock', code_lock: 'code_lock', kiosk_add: 'kiosk_add', kiosk_del: 'kiosk_del', kiosk_pair: 'kiosk_pair' };
const SEC_OF = (action, m) => action === 'user_update' ? (m.from ? 'role_change' : m.pw ? 'pw_reset' : 'user_update') : SEC_DIRECT[action] || null;
// only the short, non-sensitive details (who, which role), never free text
const pickMeta = m => Object.fromEntries(Object.entries(m || {}).filter(([k]) => ['name', 'role', 'from', 'pw', 'borne'].includes(k)).map(([k, v]) => [k, typeof v === 'string' ? v.slice(0, 80) : v]));
export const CATS = ['sheets', 'hr', 'assignments', 'invoices', 'agencies', 'forms', 'users', 'logins'];

// target: { type: 'sheet'|'invoice'|'user'|'template'|'agency'|'assignment', id, agencyId, residenceId, meta: { short display details } }
// residenceId defaults to the actor's residence (directors, coordinators); agency-only actions have none.
export async function logAct(user, action, target = {}, at, opts = {}) {
  if (!ACTIONS[action]) throw new Error('unknown action ' + action);
  // account, PIN and device changes also go to the security journal (tamper-evident, for the security analyst)
  const sec = SEC_OF(action, target.meta || {});
  if (sec) secLog(sec, { user, target: { type: target.type, id: target.id, residenceId: target.residenceId }, meta: { action, ...pickMeta(target.meta) } });
  try {
    const r = await query(`insert into activity (at, actor_id, actor_name, actor_role, action, cat, target_type, target_id, agency_id, residence_id, meta)
      values (coalesce($1::timestamptz, now()), $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) returning id, at`,
    [at || null, user?.id || null, user?.name || '', user?.role || '', action, ACTIONS[action], target.type || '', target.id || '', target.agencyId || user?.agency_id || null,
      target.residenceId || user?.residence_id || null, JSON.stringify(target.meta || {})]);
    if (opts.notify !== false) await notify(r.rows[0], user, action, target, opts.readBefore);
  } catch (e) { console.error('activity log failed', e.message); } // never block the real action
}

/* ---------- in-app notifications ----------
   Each event in the log is sent to the people who now have something to do, or who need to know.
   The dialogue between the residence's director and the agency owner (invoices, returns) matters most. */
const ids = async (sql, p) => (await query(sql, p)).rows.map(r => r.id);
const staffOf = (rid, roles) => rid ? ids(`select id from users where residence_id = $1 and role = any($2)`, [rid, roles]) : [];
const ownersOf = aid => aid ? ids(`select id from users where agency_id = $1 and role = 'agence_proprio'`, [aid]) : [];

export async function recipients(user, action, t = {}) {
  const rid = t.residenceId || user?.residence_id || null, aid = t.agencyId || user?.agency_id || null;
  let sheet = null;
  if (t.type === 'sheet' && t.id) sheet = (await query('select employee_id, history from sheets where id = $1', [t.id])).rows[0] || null;
  const emp = sheet ? [sheet.employee_id] : [];
  if (t.type === 'hrdoc') return hrRecipients(action, t);
  switch (action) {
    case 'sheet_submit': return staffOf(rid, ['coordonnateur']);
    case 'sheet_resubmit': { // to the coordinators, and to whoever sent it back
      const back = [...(sheet?.history || [])].reverse().find(h => h.action === 'return' || h.action === 'agreturn');
      return [...await staffOf(rid, ['coordonnateur']), ...(back?.by ? [back.by] : [])];
    }
    case 'sheet_confirm': return staffOf(rid, ['directeur']);
    case 'sheet_approve': return ownersOf(aid);
    case 'sheet_return': return [...emp, ...await ownersOf(aid)];
    case 'sheet_agreturn': return [...emp, ...await staffOf(rid, ['directeur'])];
    case 'sheet_validate': return [...emp, ...await staffOf(rid, ['directeur'])];
    case 'inv_send': case 'inv_resend': return staffOf(rid, ['directeur']);
    case 'inv_return': case 'inv_approve': case 'inv_paid': return ownersOf(aid);
    case 'inv_message': return user?.role === 'directeur' ? ownersOf(aid) : staffOf(rid, ['directeur']);
    case 'asg_create': case 'asg_update': case 'asg_delete':
      return [...(t.userId ? [t.userId] : []), ...await staffOf(rid, ['agent_horaire', 'coordonnateur'])];
    case 'ag_partner_add': case 'ag_partner_remove': return ownersOf(t.agencyId);
    case 'code_lock': return ownersOf(aid);
    case 'ann_post': return annRecipients(t.id);
    // a head-office announcement waits for the residence's director; the head office hears the answer
    case 'ann_submit': return staffOf(rid, ['directeur']);
    case 'ann_approve': case 'ann_refuse': return t.userId ? [t.userId] : [];
    // the schedule: the employee hears about every change to their shifts; a sick call goes to the scheduling agents
    case 'shift_add': case 'shift_update': case 'shift_delete':
      // a renfort shift at a sister residence: the employee's own scheduling agent hears about it too
      return [...(t.userId ? [t.userId] : []), ...(t.homeRid ? await staffOf(t.homeRid, ['agent_horaire']) : [])];
    // an employee of a sister residence offers to help here
    case 'renfort_set': return staffOf(rid, ['agent_horaire']);
    case 'shift_absent': return [...(t.userId ? [t.userId] : []), ...await staffOf(rid, ['agent_horaire', 'directeur'])];
    case 'shift_swap': return [t.userId, t.userId2].filter(Boolean);
    case 'cap_push': return pushRecipients(t.id);
    case 'ts_new': case 'ts_update': case 'ts_delete': return t.invited || [];
    case 'onb_done': return staffOf(rid, ['agente_admin', 'agent_horaire', 'directeur']);
    // a new hire signed up with the QR code: the people who approve accounts; the approved employee hears it
    case 'hire_signup': return staffOf(rid, ['agente_admin', 'directeur']);
    case 'hire_ok': return t.userId ? [t.userId] : [];
    case 'pin_lock': return staffOf(rid, ['agente_admin', 'agent_horaire']);
    default: return [];
  }
}

async function notify(ev, user, action, target, readBefore) {
  const to = [...new Set(await recipients(user, action, target))].filter(id => id && id !== user?.id);
  for (const uid of to) {
    await query(`insert into notifications (user_id, act_id, at, read_at) values ($1, $2, $3, case when $4::timestamptz is not null and $3::timestamptz < $4::timestamptz then now() end)`,
      [uid, ev.id, ev.at, readBefore || null]);
  }
}

export const sheetMeta = s => ({ emp: s.emp_name, date: s.date, profession: s.profession });
export const invMeta = (v, agName) => ({ number: v.number, agency: agName || '', total: Number(v.total) });

// Databases from before the log existed: rebuild it from the history kept on sheets and invoices.
export async function backfillActivity(readDays = 2) {
  const n = (await query('select count(*)::int as n from activity')).rows[0].n;
  if (n > 0) return;
  const users = new Map((await query('select * from users')).rows.map(u => [u.id, u]));
  const ags = new Map((await query('select id, name from agencies')).rows.map(a => [a.id, a.name]));
  const SH = { submit: 'sheet_submit', resubmit: 'sheet_resubmit', confirm: 'sheet_confirm', approve: 'sheet_approve', return: 'sheet_return', validate: 'sheet_validate', agreturn: 'sheet_agreturn' };
  const IV = { send: 'inv_send', resend: 'inv_resend', return: 'inv_return', approve: 'inv_approve', paid: 'inv_paid', message: 'inv_message' };
  let k = 0;
  const readBefore = new Date(Date.now() - readDays * 864e5).toISOString();
  for (const s of (await query('select * from sheets')).rows) for (const h of s.history || []) {
    if (!SH[h.action]) continue;
    const u = users.get(h.by) || { id: h.by, name: h.by === s.employee_id ? s.emp_name : '', role: '' };
    await logAct(u, SH[h.action], { type: 'sheet', id: s.id, agencyId: s.agency_id, residenceId: s.residence_id, meta: { ...sheetMeta(s), ...(h.note ? { note: h.note.slice(0, 200) } : {}) } }, h.at, { readBefore }); k++;
  }
  for (const v of (await query('select * from invoices')).rows) for (const h of v.history || []) {
    if (!IV[h.action]) continue;
    const u = users.get(h.by) || { id: h.by, name: '', role: '' };
    await logAct(u, IV[h.action], { type: 'invoice', id: v.id, agencyId: v.agency_id, residenceId: v.residence_id, meta: { ...invMeta(v, ags.get(v.agency_id)), ...(h.note ? { note: h.note.slice(0, 200) } : {}) } }, h.at, { readBefore }); k++;
  }
  if (k) console.log(`Journal d’activité : ${k} événements repris de l’historique des feuilles et des factures.`);
}
