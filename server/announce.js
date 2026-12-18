// Announcements: information shared with a residence's own employees (Interne).
// - The residence's directrice writes one and it goes out at once: to everyone, to one sector (CHSLD or RPA), to one or more
//   services (Ménage, Soins, Maintenance...), or both.
// - A head-office director (siège social: Directrice RH, Directeur des soins RI-RPA...) writes one for some or all of the
//   group's residences. Each residence gets its own copy, 'a_approuver': the residence's directrice approves it before her
//   employees see it, or refuses it with a reason (user's rule, 2026-12-18). The head office sees where it stands everywhere.
// Employees see the published ones meant for them, get a notification, and the directrice sees how many have read each one.
import crypto from 'node:crypto';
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
  if (!a || a.status !== 'publiee') return [];
  return (await employeesOf(a.residence_id)).filter(u => forUser(a.audience, u)).map(u => u.id);
}
const audMeta = audience => ({ ...(audience.sector ? { sector: audience.sector } : {}), ...(audience.services.length ? { services: audience.services.join(', ') } : {}) });

const annOut = r => ({ id: r.id, residenceId: r.residence_id, title: r.title, body: r.body, audience: cleanAudience(r.audience), important: r.important, authorId: r.author_id || '', authorName: r.author_name,
  authorTitle: r.author_title || '', cc: r.cc || '', sig: r.author_sig || '', fromHq: !!r.org_post, post: r.org_post || '', status: r.status || 'publiee', createdAt: r.published_at || r.created_at, writtenAt: r.created_at,
  decidedName: r.decided_name || '', decidedAt: r.decided_at || null, refuseNote: r.refuse_note || '' });
// how many of the employees it is for have read it
async function withReads(rows, emps) {
  if (!rows.length) return [];
  const reads = (await query('select ann_id, user_id from announcement_reads where ann_id = any($1)', [rows.map(r => r.id)])).rows;
  return rows.map(r => {
    const to = new Set(emps(r.residence_id).filter(e => forUser(r.audience, e)).map(e => e.id));
    return { ...annOut(r), sentTo: to.size, readBy: r.status === 'publiee' ? reads.filter(x => x.ann_id === r.id && to.has(x.user_id)).length : 0 };
  });
}

// what each person sees in /api/data
export async function annData(u) {
  if (u.role === 'siege') {
    if (!u.org_id) return [];
    const rows = (await query(`select a.* from announcements a join residences r on r.id = a.residence_id where r.org_id = $1 and a.org_post is not null order by a.created_at desc limit 600`, [u.org_id])).rows;
    const emps = (await query(`select u.id, u.role, u.hr, u.residence_id from users u join residences r on r.id = u.residence_id where r.org_id = $1 and u.role = 'employe'`, [u.org_id])).rows;
    return withReads(rows, rid => emps.filter(e => e.residence_id === rid));
  }
  if (!u.residence_id) return null;
  if (u.role === 'directeur') {
    const rows = (await query('select * from announcements where residence_id = $1 order by created_at desc limit 300', [u.residence_id])).rows;
    const emps = await employeesOf(u.residence_id);
    return withReads(rows, () => emps);
  }
  if (u.role === 'employe') {
    const rows = (await query(`select * from announcements where residence_id = $1 and status = 'publiee' order by coalesce(published_at, created_at) desc limit 300`, [u.residence_id])).rows.filter(r => forUser(r.audience, u));
    const read = new Set((await query('select ann_id from announcement_reads where user_id = $1', [u.id])).rows.map(r => r.ann_id));
    return rows.map(r => ({ ...annOut(r), read: read.has(r.id) }));
  }
  return null;
}

export function annRoutes(app, h) {
  const { auth, need, wrap, bad, notFound, str, id, HttpError } = h;
  const input = b => {
    const title = str(b.title, 120), body = str(b.body, 4000), audience = cleanAudience(b.audience);
    if (!title) throw bad('ann_title');
    if (!body) throw bad('ann_body');
    // the notice is signed by whoever writes it (drawn on the pad, like the HR forms)
    const sig = typeof b.sig === 'string' && b.sig.length > 3 && b.sig.length < 40000 && /^[ML0-9. -]+$/.test(b.sig) ? b.sig : null;
    if (!sig) throw bad('ann_sig');
    return { title, body, audience, important: !!b.important, cc: str(b.cc, 300), sig };
  };
  // the residence's directrice: published at once
  app.post('/api/announcements', auth, need('directeur'), wrap(async (req, res) => {
    const u = req.user, { title, body, audience, important, cc, sig } = input(req.body || {});
    const nid = id();
    await query(`insert into announcements (id, residence_id, author_id, author_name, author_title, title, body, audience, important, status, published_at, cc, author_sig) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,'publiee',now(),$10,$11)`,
      [nid, u.residence_id, u.id, u.name, u.profession || '', title, body, JSON.stringify(audience), important, cc, sig]);
    await logAct(u, 'ann_post', { type: 'announcement', id: nid, meta: { title, ...audMeta(audience) } });
    res.json({ ok: true, id: nid, sentTo: (await annRecipients(nid)).length });
  }));
  // the head office: one copy per chosen residence, each waiting for that residence's directrice
  app.post('/api/org/announcements', auth, need('siege'), wrap(async (req, res) => {
    const u = req.user, b = req.body || {}, { title, body, audience, important, cc, sig } = input(b);
    if (!u.org_id) throw bad('org');
    const mine = (await query('select id, name from residences where org_id = $1 order by name', [u.org_id])).rows;
    const want = Array.isArray(b.residences) && b.residences.length ? mine.filter(r => b.residences.includes(r.id)) : mine;
    if (!want.length) throw bad('ann_residences');
    const post = 'hq-' + crypto.randomUUID().slice(0, 12);
    for (const r of want) {
      const nid = id();
      await query(`insert into announcements (id, residence_id, author_id, author_name, author_title, title, body, audience, important, status, org_post, cc, author_sig) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,'a_approuver',$10,$11,$12)`,
        [nid, r.id, u.id, u.name, u.profession || '', title, body, JSON.stringify(audience), important, post, cc, sig]);
      await logAct(u, 'ann_submit', { type: 'announcement', id: nid, residenceId: r.id, meta: { title, residence: r.name, ...audMeta(audience) } });
    }
    res.json({ ok: true, post, residences: want.length });
  }));
  // the residence's directrice approves a head-office announcement (it goes out to her employees) or refuses it with a reason
  app.post('/api/announcements/:id/:action(approve|refuse)', auth, need('directeur'), wrap(async (req, res) => {
    const u = req.user, a = (await query('select * from announcements where id = $1 and residence_id = $2', [req.params.id, u.residence_id])).rows[0];
    if (!a) throw notFound();
    if (a.status !== 'a_approuver') throw new HttpError(409, 'wrong_status');
    const rname = (await query('select name from residences where id = $1', [a.residence_id])).rows[0]?.name || '';
    if (req.params.action === 'refuse') {
      const note = str(req.body?.note, 500);
      if (!note) throw bad('ann_reason');
      await query(`update announcements set status = 'refusee', decided_by = $1, decided_name = $2, decided_at = now(), refuse_note = $3 where id = $4`, [u.id, u.name, note, a.id]);
      await logAct(u, 'ann_refuse', { type: 'announcement', id: a.id, userId: a.author_id, meta: { title: a.title, residence: rname, note } });
      return res.json({ ok: true });
    }
    // she may set who gets it in her residence before it goes out
    const audience = req.body?.audience ? cleanAudience(req.body.audience) : cleanAudience(a.audience);
    await query(`update announcements set status = 'publiee', published_at = now(), audience = $1, decided_by = $2, decided_name = $3, decided_at = now() where id = $4`, [JSON.stringify(audience), u.id, u.name, a.id]);
    await logAct(u, 'ann_approve', { type: 'announcement', id: a.id, userId: a.author_id, meta: { title: a.title, residence: rname } });
    await logAct(u, 'ann_post', { type: 'announcement', id: a.id, meta: { title: a.title, from: a.author_name, ...audMeta(audience) } });
    res.json({ ok: true, sentTo: (await annRecipients(a.id)).length });
  }));
  app.delete('/api/announcements/:id', auth, need('directeur'), wrap(async (req, res) => {
    const a = (await query('select * from announcements where id = $1 and residence_id = $2', [req.params.id, req.user.residence_id])).rows[0];
    if (!a) throw notFound();
    await query('delete from announcements where id = $1', [a.id]);
    await logAct(req.user, 'ann_delete', { type: 'announcement', id: a.id, meta: { title: a.title } });
    res.json({ ok: true });
  }));
  // the head office withdraws one of its announcements, from every residence
  app.delete('/api/org/announcements/:post', auth, need('siege'), wrap(async (req, res) => {
    const rows = (await query(`select a.* from announcements a join residences r on r.id = a.residence_id where a.org_post = $1 and r.org_id = $2`, [req.params.post, req.user.org_id])).rows;
    if (!rows.length) throw notFound();
    await query('delete from announcements where org_post = $1', [req.params.post]);
    for (const a of rows) await logAct(req.user, 'ann_delete', { type: 'announcement', id: a.id, residenceId: a.residence_id, meta: { title: a.title } }, null, { notify: false });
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
