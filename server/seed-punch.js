// Demo for the punch tablet at Bellagio: one borne ("Entrée du personnel", to pair from the Poinçons page),
// the PIN 2468 for every Bellagio employee, and two weeks of punches that follow the répartition: most people on time,
// a few late, one who left early, one punch out forgotten, and one correction by the agente aux horaires.
// Runs once (when Bellagio has no borne yet).
import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import { query } from './db.js';
import { shiftSpan, localDate } from './punch.js';

const RID = 'res-bellagio';
const rnd = (s, n) => crypto.createHash('sha1').update(s).digest().readUInt32BE(0) % n;
const addDays = (s, n) => { const d = new Date(s + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };

export async function seedPunchDemo() {
  if (!(await query(`select 1 from users where id = 'u-r1' and residence_id = $1`, [RID])).rows[0]) return false;
  if ((await query('select 1 from kiosks where residence_id = $1 limit 1', [RID])).rows[0]) return false;
  const by = (await query(`select id from users where residence_id = $1 and role = 'agent_horaire' order by created_at limit 1`, [RID])).rows[0]?.id || null;
  const dir = (await query(`select id from users where residence_id = $1 and role = 'directeur' limit 1`, [RID])).rows[0]?.id || null;
  const kid = 'kiosk-bellagio-1';
  await query(`insert into kiosks (id, residence_id, name, created_by) values ($1,$2,'Entrée du personnel',$3) on conflict (id) do nothing`, [kid, RID, dir]);
  await query(`update users set pin_hash = $1 where residence_id = $2 and role = 'employe' and pin_hash is null`, [await bcrypt.hash('2468', 10), RID]);

  const today = localDate(), now = Date.now();
  const shifts = (await query(`select s.* from shifts s join users u on u.id = s.user_id where s.residence_id = $1 and s.date >= $2 and s.date <= $3 and s.status <> 'absent' and u.role = 'employe'`,
    [RID, addDays(today, -14), today])).rows;
  const rows = [];
  for (const s of shifts) {
    const sp = shiftSpan(s); if (!sp || +sp[0] > now) continue;
    const r = rnd(s.id, 100);
    let a = +sp[0] - (2 + rnd(s.id + 'a', 12)) * 60e3, b = +sp[1] + rnd(s.id + 'b', 9) * 60e3;
    if (r < 6) a = +sp[0] + (7 + rnd(s.id + 'l', 18)) * 60e3; // late
    if (r >= 6 && r < 8) b = +sp[1] - (35 + rnd(s.id + 'e', 60)) * 60e3; // left early
    rows.push([s, 'in', a]);
    const forgot = r >= 8 && r < 10 && s.date < today;
    if (b < now && !forgot) rows.push([s, 'out', b]);
  }
  // one punch out the employee forgot, added by the agente aux horaires with the reason
  const fixed = rows.find(([s, k]) => k === 'in' && s.date === addDays(today, -3) && !rows.some(([t, k2]) => t.id === s.id && k2 === 'out'));
  for (const [s, k, at] of rows) {
    await query(`insert into punches (id, residence_id, user_id, at, kind, source, kiosk_id, kiosk_name, shift_id) values ($1,$2,$3,$4,$5,'borne',$6,'Entrée du personnel',$7)`,
      [crypto.randomUUID(), RID, s.user_id, new Date(at).toISOString(), k, kid, s.id]);
  }
  if (fixed && by) {
    const sp = shiftSpan(fixed[0]);
    await query(`insert into punches (id, residence_id, user_id, at, kind, source, shift_id, reason, by_id) values ($1,$2,$3,$4,'out','manuel',$5,$6,$7)`,
      [crypto.randomUUID(), RID, fixed[0].user_id, new Date(+sp[1] + 4 * 60e3).toISOString(), fixed[0].id, 'Oubli de poinçon, feuille verte signée par la coordonnatrice', by]);
  }
  return true;
}
