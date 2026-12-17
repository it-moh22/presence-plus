// Who must watch a capsule that was pushed (kept apart from training.js so the activity log can import it without a cycle).
import { query } from './db.js';
import { CAPSULES, capFor } from '../public/js/sched.mjs';

export async function pushRecipients(pushId) {
  const p = (await query('select * from capsule_pushes where id = $1', [pushId])).rows[0];
  if (!p) return [];
  const c = CAPSULES.find(x => x.id === p.capsule_id) || (await query('select services from capsules where id = $1', [p.capsule_id])).rows[0];
  if (!c) return [];
  const svc = p.services || [];
  const emps = (await query(`select id, hr from users where residence_id = $1 and role = 'employe'`, [p.residence_id])).rows;
  return emps.filter(e => capFor({ services: c.services || [], postes: c.postes }, e.hr) && (!svc.length || svc.includes(e.hr?.service))).map(e => e.id);
}
