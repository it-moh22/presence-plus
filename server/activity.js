// Activity log: who did what, and when, in the residence. Shown to the director under "Activité".
import { query } from './db.js';

// action -> category (used by the filters)
export const ACTIONS = {
  sheet_submit: 'sheets', sheet_resubmit: 'sheets', sheet_confirm: 'sheets', sheet_approve: 'sheets', sheet_return: 'sheets', sheet_validate: 'sheets', sheet_agreturn: 'sheets', sheet_delete: 'sheets', sheet_pdf: 'sheets',
  inv_send: 'invoices', inv_resend: 'invoices', inv_return: 'invoices', inv_approve: 'invoices', inv_paid: 'invoices', inv_message: 'invoices',
  tpl_create: 'forms', tpl_update: 'forms', tpl_delete: 'forms', settings_update: 'forms',
  user_create: 'users', user_update: 'users', user_delete: 'users', pw_change: 'users',
  ag_invite: 'agencies', ag_update: 'agencies', ag_partner_add: 'agencies', ag_partner_remove: 'agencies', ag_rates: 'agencies', ag_profile: 'agencies', ag_billing: 'agencies', ag_delete: 'agencies',
  login: 'logins', res_create: 'forms', code_ok: 'sheets', code_lock: 'sheets',
  asg_create: 'assignments', asg_update: 'assignments', asg_delete: 'assignments',
};
export const CATS = ['sheets', 'assignments', 'invoices', 'agencies', 'forms', 'users', 'logins'];

// target: { type: 'sheet'|'invoice'|'user'|'template'|'agency'|'assignment', id, agencyId, residenceId, meta: { short display details } }
// residenceId defaults to the actor's residence (directors, coordinators); agency-only actions have none.
export async function logAct(user, action, target = {}, at) {
  if (!ACTIONS[action]) throw new Error('unknown action ' + action);
  try {
    await query(`insert into activity (at, actor_id, actor_name, actor_role, action, cat, target_type, target_id, agency_id, residence_id, meta)
      values (coalesce($1::timestamptz, now()), $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
    [at || null, user?.id || null, user?.name || '', user?.role || '', action, ACTIONS[action], target.type || '', target.id || '', target.agencyId || user?.agency_id || null,
      target.residenceId || user?.residence_id || null, JSON.stringify(target.meta || {})]);
  } catch (e) { console.error('activity log failed', e.message); } // never block the real action
}

export const sheetMeta = s => ({ emp: s.emp_name, date: s.date, profession: s.profession });
export const invMeta = (v, agName) => ({ number: v.number, agency: agName || '', total: Number(v.total) });

// Databases from before the log existed: rebuild it from the history kept on sheets and invoices.
export async function backfillActivity() {
  const n = (await query('select count(*)::int as n from activity')).rows[0].n;
  if (n > 0) return;
  const users = new Map((await query('select * from users')).rows.map(u => [u.id, u]));
  const ags = new Map((await query('select id, name from agencies')).rows.map(a => [a.id, a.name]));
  const SH = { submit: 'sheet_submit', resubmit: 'sheet_resubmit', confirm: 'sheet_confirm', approve: 'sheet_approve', return: 'sheet_return', validate: 'sheet_validate', agreturn: 'sheet_agreturn' };
  const IV = { send: 'inv_send', resend: 'inv_resend', return: 'inv_return', approve: 'inv_approve', paid: 'inv_paid', message: 'inv_message' };
  let k = 0;
  for (const s of (await query('select * from sheets')).rows) for (const h of s.history || []) {
    if (!SH[h.action]) continue;
    const u = users.get(h.by) || { id: h.by, name: h.by === s.employee_id ? s.emp_name : '', role: '' };
    await logAct(u, SH[h.action], { type: 'sheet', id: s.id, agencyId: s.agency_id, residenceId: s.residence_id, meta: { ...sheetMeta(s), ...(h.note ? { note: h.note.slice(0, 200) } : {}) } }, h.at); k++;
  }
  for (const v of (await query('select * from invoices')).rows) for (const h of v.history || []) {
    if (!IV[h.action]) continue;
    const u = users.get(h.by) || { id: h.by, name: '', role: '' };
    await logAct(u, IV[h.action], { type: 'invoice', id: v.id, agencyId: v.agency_id, residenceId: v.residence_id, meta: { ...invMeta(v, ags.get(v.agency_id)), ...(h.note ? { note: h.note.slice(0, 200) } : {}) } }, h.at); k++;
  }
  if (k) console.log(`Journal d’activité : ${k} événements repris de l’historique des feuilles et des factures.`);
}
