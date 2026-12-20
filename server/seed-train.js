// Demo for the training calendar and the summary register (user's ask, 2026-12-20: the Directrice des soins RI-RPA wants
// to see every training an employee has done, a "registre de synthèse de formation" and a "calendrier de formation").
// Past sessions with attendance taken (RCR, PDSB, PAB base training, mistreatment, fire safety), one whose attendance is
// still to take, and upcoming sessions for the people whose training is due. Every name is fictional. Runs once.
import crypto from 'node:crypto';
import { query } from './db.js';
import { ttReq, ttype } from '../public/js/sched.mjs';

const J = v => JSON.stringify(v);
const BE = 'res-bellagio', EC = 'res-jardins';
const hash = s => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % 100; };

export async function seedTrainDemo() {
  if (!(await query(`select 1 from residences where id = $1`, [BE])).rows[0]) return false;
  if ((await query(`select 1 from training_sessions limit 1`)).rows[0]) return false;
  const now = new Date();
  const day = n => { const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const mon = n => day(Math.round(-n * 30.4));
  const staff = Object.fromEntries((await query(`select id, name, profession from users where id in ('u-adm1', 'u-hq2', 'u-dir2')`)).rows.map(r => [r.id, r]));
  const by = id => staff[id] ? { id, name: staff[id].profession ? `${staff[id].name} (${staff[id].profession})` : staff[id].name } : { id: null, name: '' };
  const emps = (await query(`select * from users where role = 'employe' and residence_id = any($1) order by name`, [[BE, EC]])).rows;
  const of = rid => emps.filter(e => e.residence_id === rid);

  async function session(rid, type, date, start, end, place, trainer, invited, att, author, extra = {}) {
    const id = 'ts-' + crypto.randomUUID().slice(0, 12), a = by(author), tt = ttype(type), title = extra.title || tt.label;
    await query(`insert into training_sessions (id, residence_id, org_id, type, title, date, t_start, t_end, place, trainer, valid_months, notes, invited, attendance, author_id, author_name, created_at)
      values ($1,$2,'org-bellagio',$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16)`,
      [id, rid, type, title, date, start, end, place, trainer, extra.valid ?? null, extra.notes || '', J(invited.map(e => e.id)), J(att), a.id, a.name, new Date(`${date}T08:00:00`).getTime() > now.getTime() ? new Date(now.getTime() - 3 * 864e5) : new Date(`${date}T08:00:00`)]);
    for (const e of invited) if (att[e.id] === 'present') {
      await query(`insert into training_log (id, residence_id, user_id, user_name, role, poste, service, kind, ref, title, by_id, by_name, at) values ($1,$2,$3,$4,'employe',$5,$6,'session',$7,$8,$9,$10,$11)`,
        [crypto.randomUUID(), rid, e.id, e.name, e.hr?.poste || '', e.hr?.service || '', id, title, a.id, a.name, new Date(`${date}T${start}:00`)]);
    }
    return id;
  }
  const attOf = (list, absentPct = 0, salt = '') => Object.fromEntries(list.map(e => [e.id, hash(e.id + salt) < absentPct ? 'absent' : 'present']));
  const ROOM = 'Salle polyvalente, 2e étage', HQROOM = 'Salle de formation du bureau chef', EXT = 'Formateur accrédité externe';

  for (const rid of [BE, EC]) {
    const all = of(rid), soins = all.filter(e => e.hr?.service === 'Soins');
    if (!all.length) continue;
    const big = rid === BE;
    // RCR and first aid: an old group (some expired), one that expires soon, a recent one, and the rest never done
    const rcrOld = soins.filter(e => hash(e.id + 'r') < 10 && e.id !== 'u-r1'), rcrSoon = soins.filter(e => (hash(e.id + 'r') >= 10 && hash(e.id + 'r') < 45) || e.id === 'u-r1'), rcrNew = soins.filter(e => hash(e.id + 'r') >= 45 && hash(e.id + 'r') < 85 && e.id !== 'u-r1');
    if (rcrOld.length) await session(rid, 'rcr', mon(38), '08:30', '16:30', ROOM, EXT, rcrOld, attOf(rcrOld), 'u-adm1');
    if (rcrSoon.length) await session(rid, 'rcr', mon(34.5), '08:30', '16:30', ROOM, EXT, rcrSoon, attOf(rcrSoon, 6, 'a'), 'u-adm1');
    if (rcrNew.length) await session(rid, 'rcr', mon(13), '08:30', '16:30', ROOM, EXT, rcrNew, attOf(rcrNew, 4, 'b'), 'u-adm1');
    // PDSB, the PAB base training, mistreatment for everyone, fire safety each year
    const pdsb = soins.filter(e => hash(e.id + 'p') < 78 || e.id === 'u-r1');
    await session(rid, 'pdsb', mon(20), '08:00', '16:00', ROOM, 'Camille Lemieux (Directrice des soins RI-RPA)', pdsb, attOf(pdsb, 8, 'p'), 'u-hq2');
    const pab = soins.filter(e => e.hr?.poste === 'PAB' && hash(e.id + 'q') < 85);
    if (pab.length && big) await session(rid, 'aprpa', mon(26), '08:00', '16:00', HQROOM, 'Centre de formation professionnelle', pab, attOf(pab), 'u-hq2');
    const mal = all.filter(e => hash(e.id + 'm') < 88 || e.id === 'u-r1');
    await session(rid, 'maltr', mon(8), '13:30', '15:30', ROOM, 'Camille Lemieux (Directrice des soins RI-RPA)', mal, attOf(mal, 5, 'm'), 'u-hq2');
    const feuA = all.filter(e => hash(e.id + 'f') < 55 || e.id === 'u-r1'), feuB = all.filter(e => !feuA.includes(e) && hash(e.id + 'f') < 92);
    await session(rid, 'feu', mon(11.2), '14:00', '15:00', ROOM, 'Service de sécurité incendie', feuA, attOf(feuA), 'u-adm1', { title: 'Exercice d’évacuation et sécurité incendie' });
    if (feuB.length) await session(rid, 'feu', mon(14), '14:00', '15:00', ROOM, 'Service de sécurité incendie', feuB, attOf(feuB), 'u-adm1', { title: 'Exercice d’évacuation et sécurité incendie' });
    // a session two days ago: attendance not taken yet
    if (big) { const pci = soins.filter(e => hash(e.id + 'c') < 22); await session(rid, 'pci', day(-2), '13:00', '14:30', ROOM, 'Esther Fortin (chef d’unité)', pci, {}, 'u-adm1', { title: 'PCI : port et retrait des EPI (atelier pratique)' }); }

    // upcoming: the people whose training is due or missing
    const rcrDue = soins.filter(e => !rcrNew.includes(e) || e.id === 'u-r1');
    await session(rid, 'rcr', day(9), '08:30', '16:30', ROOM, EXT, rcrDue.slice(0, 16), {}, 'u-adm1', { notes: 'Apportez une tenue confortable. Le dîner est fourni.' });
    if (rcrDue.length > 16) await session(rid, 'rcr', day(30), '08:30', '16:30', ROOM, EXT, rcrDue.slice(16, 32), {}, 'u-adm1', { notes: 'Apportez une tenue confortable. Le dîner est fourni.' });
    const feuDue = all.filter(e => ttReq(ttype('feu'), e.hr)); // the yearly exercise is for everyone
    await session(rid, 'feu', day(16), '14:00', '15:00', ROOM, 'Service de sécurité incendie', feuDue, {}, 'u-adm1', { title: 'Exercice d’évacuation et sécurité incendie' });
    const pdsbDue = soins.filter(e => !pdsb.includes(e));
    if (pdsbDue.length) await session(rid, 'pdsb', day(23), '08:00', '16:00', HQROOM, 'Camille Lemieux (Directrice des soins RI-RPA)', pdsbDue, {}, 'u-hq2');
    const malDue = all.filter(e => !mal.includes(e));
    if (malDue.length) await session(rid, 'maltr', day(37), '13:30', '15:30', ROOM, 'Camille Lemieux (Directrice des soins RI-RPA)', malDue, {}, 'u-hq2');
    if (big) { const meds = soins.filter(e => ['Inf. Aux.', 'Loi 90'].includes(e.hr?.poste)).slice(0, 10); if (meds.length) await session(rid, 'meds', day(44), '09:00', '12:00', HQROOM, 'Camille Lemieux (Directrice des soins RI-RPA)', meds, {}, 'u-hq2', { notes: 'Rappel des actes délégués et de la feuille d’administration des médicaments.' }); }
  }
  return true;
}
