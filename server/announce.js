// Announcements: the directrice shares information with the residence's own employees (Interne).
// She sends one to everyone, to one sector (CHSLD or RPA), to one or more services (Ménage, Soins, Maintenance...), or both.
// Employees see the ones meant for them, get a notification, and the directrice sees how many have read each one.
import { query } from './db.js';
import { logAct } from './activity.js';
import { SERVICES, inSector } from '../public/js/hrforms.mjs';

// audience: { sector: '' | 'CHSLD' | 'RPA', services: [] }; empty means everyone
export const cleanAudience = a => {
  const sector = ['CHSLD', 'RPA'].includes(a?.sector) ? a.sector : '';
  const services = Array.isArray(a?.services) ? [...new Set(a.services.filter(s => SERVICES.includes(s)))] : [];
  return { sector, services };
};
export const forUser = (aud, u) => {
  if (u.role !== 'employe') return false;
  const hr = u.hr || {}, a = cleanAudience(aud);
  if (a.sector && !inSector(hr.secteur, a.sector)) return false;
  if (a.services.length && !a.services.includes(hr.service)) return false;
  return true;
};
const employeesOf = async rid => (await query(`select id, role, hr from users where residence_id = $1 and role = 'employe'`, [rid])).rows;
export async function annRecipients(annId) {
  const a = (await query('select * from announcements where id = $1', [annId])).rows[0];
  if (!a) return [];
  return (await employeesOf(a.residence_id)).filter(u => forUser(a.audience, u)).map(u => u.id);
}

const annOut = r => ({ id: r.id, title: r.title, body: r.body, audience: cleanAudience(r.audience), important: r.important, authorId: r.author_id || '', authorName: r.author_name, createdAt: r.created_at });

// what each person sees in /api/data
export async function annData(u) {
  if (!u.residence_id) return null;
  if (u.role === 'directeur') {
    const rows = (await query('select * from announcements where residence_id = $1 order by created_at desc limit 300', [u.residence_id])).rows;
    if (!rows.length) return [];
    const emps = await employeesOf(u.residence_id);
    const reads = (await query('select ann_id, user_id from announcement_reads where ann_id = any($1)', [rows.map(r => r.id)])).rows;
    return rows.map(r => {
      const to = new Set(emps.filter(e => forUser(r.audience, e)).map(e => e.id));
      return { ...annOut(r), sentTo: to.size, readBy: reads.filter(x => x.ann_id === r.id && to.has(x.user_id)).length };
    });
  }
  if (u.role === 'employe') {
    const rows = (await query('select * from announcements where residence_id = $1 order by created_at desc limit 300', [u.residence_id])).rows.filter(r => forUser(r.audience, u));
    const read = new Set((await query('select ann_id from announcement_reads where user_id = $1', [u.id])).rows.map(r => r.ann_id));
    return rows.map(r => ({ ...annOut(r), read: read.has(r.id) }));
  }
  return null;
}

export function annRoutes(app, h) {
  const { auth, need, wrap, bad, notFound, str, id } = h;
  app.post('/api/announcements', auth, need('directeur'), wrap(async (req, res) => {
    const u = req.user, b = req.body || {};
    const title = str(b.title, 120), body = str(b.body, 4000), audience = cleanAudience(b.audience);
    if (!title) throw bad('ann_title');
    if (!body) throw bad('ann_body');
    const nid = id();
    await query('insert into announcements (id, residence_id, author_id, author_name, title, body, audience, important) values ($1,$2,$3,$4,$5,$6,$7,$8)',
      [nid, u.residence_id, u.id, u.name, title, body, JSON.stringify(audience), !!b.important]);
    await logAct(u, 'ann_post', { type: 'announcement', id: nid, meta: { title, ...(audience.sector ? { sector: audience.sector } : {}), ...(audience.services.length ? { services: audience.services.join(', ') } : {}) } });
    res.json({ ok: true, id: nid, sentTo: (await annRecipients(nid)).length });
  }));
  app.delete('/api/announcements/:id', auth, need('directeur'), wrap(async (req, res) => {
    const a = (await query('select * from announcements where id = $1 and residence_id = $2', [req.params.id, req.user.residence_id])).rows[0];
    if (!a) throw notFound();
    await query('delete from announcements where id = $1', [a.id]);
    await logAct(req.user, 'ann_delete', { type: 'announcement', id: a.id, meta: { title: a.title } });
    res.json({ ok: true });
  }));
  // the employee opened their announcements
  app.post('/api/announcements/read', auth, need('employe'), wrap(async (req, res) => {
    const list = Array.isArray(req.body?.ids) ? req.body.ids.map(String).slice(0, 300) : [];
    if (!list.length) throw bad('ids');
    const mine = (await annData(req.user)).filter(a => list.includes(a.id) && !a.read);
    for (const a of mine) await query('insert into announcement_reads (ann_id, user_id) values ($1, $2) on conflict do nothing', [a.id, req.user.id]);
    // the matching notifications are read too
    if (mine.length) await query(`update notifications set read_at = now() where user_id = $1 and read_at is null and act_id in (select id from activity where target_type = 'announcement' and target_id = any($2))`, [req.user.id, mine.map(a => a.id)]);
    res.json({ ok: true });
  }));
}

