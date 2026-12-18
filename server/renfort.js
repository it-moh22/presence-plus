// Renfort entre résidences du groupe (user's ask, 2026-12-18): an employee of one residence of the group can say they are
// available to work at a sister residence (Le Bellagio and Résidence Les Écluses Saint-Lambert, both of Excelsoins).
//   - The employee sets it in their account: which residences, which quarts, which days of the week, a short note.
//     It is kept in users.hr.renfort { res: [rid], quarts: ['jour'|'soir'|'nuit'], days: [0..6] (Sunday = 0), note, at }.
//   - The agente aux horaires of the other residence sees them in "Qui appeler" with their home residence, and can put them
//     on a post of her sheet. The usual checks apply, counting the shifts they already have at home (overlap, weekly hours, rest).
//   - The employee sees that shift in "Mon horaire" with the residence's name; their home scheduling agent is told.
import { query } from './db.js';
import { logAct } from './activity.js';
import { hrProfile } from './hr.js';
import { watchedOf } from './training.js';
import { QUARTS } from '../public/js/sched.mjs';

// the other residences of the same group
export async function sistersOf(rid) {
  if (!rid) return [];
  return (await query(`select id, name, address from residences where id <> $1 and org_id is not null and org_id = (select org_id from residences where id = $1) order by name`, [rid])).rows;
}
export const renfortOf = hr => {
  const r = hr?.renfort || {};
  return { res: Array.isArray(r.res) ? r.res : [], quarts: Array.isArray(r.quarts) ? r.quarts : [], days: Array.isArray(r.days) ? r.days : [], note: r.note || '', at: r.at || null };
};
// may this employee be put on a shift at residence rid (their own, or a sister residence they offered to help)?
export async function canWorkAt(emp, rid) {
  if (!emp || emp.role !== 'employe') return false;
  if (emp.residence_id === rid) return true;
  if (!renfortOf(emp.hr).res.includes(rid)) return false;
  return (await sistersOf(emp.residence_id)).some(r => r.id === rid);
}

// the hiring file, without what is private (only the dates count for the checks)
const onbDates = hr => Object.fromEntries(Object.entries(hr?.onb || {}).map(([k, v]) => [k, { at: v?.at || null }]));
const extShift = (r, names) => ({ id: r.id, userId: r.user_id, date: r.date, quart: r.quart, tasks: r.tasks || [], status: r.status, slot: '', kind: r.kind || 'reg',
  residenceId: r.residence_id, resName: names[r.residence_id] || '' });

// for the staff of residence rid: the employees of sister residences who offered to help here, and the shifts that the
// checks need but that are not on this residence's sheet (theirs at home, and ours at a sister residence)
export async function renfortData(rid, from, to) {
  const sis = await sistersOf(rid);
  if (!sis.length) return { renforts: [], ext: [], sisters: [] };
  const names = Object.fromEntries(sis.map(r => [r.id, r.name]));
  const rows = (await query(`select * from users where role = 'employe' and residence_id = any($1) and coalesce(hr->'renfort'->'res', '[]'::jsonb) @> jsonb_build_array($2::text) order by name`,
    [sis.map(r => r.id), rid])).rows;
  const renforts = [];
  for (const r of rows) {
    const p = hrProfile(r);
    renforts.push({ id: r.id, name: r.name, role: 'employe', residenceId: r.residence_id, resName: names[r.residence_id] || '', phone: r.phone || '', renfort: renfortOf(r.hr), ext: true,
      hr: { service: p.service, poste: p.poste, secteur: p.secteur, onb: onbDates(p) }, watched: await watchedOf(r.id) });
  }
  const ext = (await query(`select s.* from shifts s join users u on u.id = s.user_id where s.date >= $3 and s.date <= $4 and s.residence_id <> $1
      and (s.user_id = any($2) or u.residence_id = $1)`, [rid, renforts.map(x => x.id), from, to])).rows.map(r => extShift(r, names));
  return { renforts, ext, sisters: sis.map(r => ({ id: r.id, name: r.name })) };
}

// for the employee: the sister residences they can offer, and the names of the residences where they have a shift
export async function renfortMine(u) {
  const sis = await sistersOf(u.residence_id);
  return { sisters: sis.map(r => ({ id: r.id, name: r.name, address: r.address || '' })), mine: renfortOf(u.hr) };
}

export function renfortRoutes(app, h) {
  const { auth, need, wrap, bad, str } = h;
  // PUT /api/me/renfort { res: [rid], quarts: [...], days: [0..6], note }; an empty res list means "not available"
  app.put('/api/me/renfort', auth, need('employe'), wrap(async (req, res) => {
    const u = req.user, b = req.body || {};
    const sis = await sistersOf(u.residence_id), ok = new Set(sis.map(r => r.id));
    const list = Array.isArray(b.res) ? [...new Set(b.res.filter(x => typeof x === 'string'))] : [];
    if (list.some(x => !ok.has(x))) throw bad('renfort_res');
    const quarts = Array.isArray(b.quarts) ? QUARTS.filter(q => b.quarts.includes(q)) : [];
    const days = Array.isArray(b.days) ? [0, 1, 2, 3, 4, 5, 6].filter(d => b.days.includes(d)) : [];
    if (list.length && (!quarts.length || !days.length)) throw bad('renfort_when');
    const before = renfortOf(u.hr);
    const p = { ...hrProfile(u), renfort: { res: list, quarts, days, note: str(b.note, 200), at: new Date().toISOString() } };
    await query('update users set hr = $1 where id = $2', [JSON.stringify(p), u.id]);
    // the scheduling agents of the residences newly offered hear about it
    const added = list.filter(x => !before.res.includes(x));
    for (const rid of added) await logAct(u, 'renfort_set', { type: 'user', id: u.id, residenceId: rid, meta: { name: u.name, from: (await query('select name from residences where id = $1', [u.residence_id])).rows[0]?.name || '', quarts: quarts.join(', ') } });
    res.json({ ok: true });
  }));
}
