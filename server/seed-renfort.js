// Demo for the renfort between the residences of the group (user's names, 2026-12-18):
//   the group is Excelsoins; Le Bellagio and Résidence Les Écluses Saint-Lambert (it takes the place of the demo's
//   "Les Jardins du Fleuve", with its director isabelle and its scheduling agent genevieve) are near each other.
//   Four employees of Les Écluses, three of whom offer to help at Bellagio, and two Bellagio employees (mohamed, amelie)
//   who offer to help at Les Écluses. The schedule is switched on at Les Écluses too, so it works both ways.
// Runs once, for new and old demo databases. Every demo account uses the password demo1234.
import bcrypt from 'bcryptjs';
import crypto from 'node:crypto';
import { query } from './db.js';
import { logAct } from './activity.js';
import { allCaps } from './training.js';

const J = v => JSON.stringify(v);
const SIG = 'M20 70L70 25L110 70L160 30L230 60';
const EC = 'res-jardins', BE = 'res-bellagio';
export const ECLUSES = 'Résidence Les Écluses Saint-Lambert';

export async function seedRenfortDemo() {
  if (!(await query(`select 1 from users where id = 'u-r1' and residence_id = $1`, [BE])).rows[0]) return false;
  if (!(await query(`select 1 from residences where id = $1`, [EC])).rows[0]) return false;
  if ((await query(`select 1 from users where id = 'u-ec1'`)).rows[0]) return false;
  const hash = await bcrypt.hash('demo1234', 10);
  const now = new Date();
  const at = (d, h, m = 10) => new Date(now.getFullYear(), now.getMonth(), now.getDate() - d, h, m, 0).toISOString();

  // the names: the group, and the sister residence
  await query(`update orgs set name = 'Excelsoins' where id = 'org-bellagio' and name = 'Groupe Bellagio'`);
  await query(`update residences set name = $1, address = '1, avenue Victoria, Saint-Lambert', org_id = coalesce(org_id, 'org-bellagio') where id = $2`, [ECLUSES, EC]);
  for (const [from, to] of [['Les Jardins du Fleuve', ECLUSES], ['Jardins du Fleuve', 'Les Écluses Saint-Lambert'], ['Groupe Bellagio', 'Excelsoins']]) {
    for (const [t, c] of [['templates', 'name'], ['sheets', 'tpl_name'], ['announcements', 'body']]) await query(`update ${t} set ${c} = replace(${c}, $1, $2) where position($1 in ${c}) > 0`, [from, to]).catch(() => {});
    await query(`update activity set meta = replace(meta::text, $1, $2)::jsonb where position($1 in meta::text) > 0`, [from, to]).catch(() => {});
  }
  await query(`update residences set features = coalesce(features, '{}'::jsonb) || '{"horaire": true}'::jsonb where id = $1`, [EC]);

  // Les Écluses' own employees (complete hiring files)
  const onb = d => ({ urgence: { nom: 'Contact', lien: 'Conjoint(e)', tel: '450-555-0199', at: at(d, 9) }, impots: { fed: 'base', qc: 'base', at: at(d, 9, 20) },
    confid: { sig: SIG, version: 1, at: at(d, 9, 40) }, cheque: { paper: true, by: 'Agente administrative', at: at(d, 10) } });
  const wk = [1, 2, 3, 4, 5], we = [0, 6], all = [0, 1, 2, 3, 4, 5, 6];
  // [id, username, name, poste, secteur, renfort at Bellagio or null, days ago it was set]
  const ec = [
    ['u-ec1', 'sandrine', 'Sandrine Côté', 'PAB', 'RPA et CHSLD', { quarts: ['jour', 'soir'], days: all, note: 'Je peux venir à Bellagio, j’habite à 10 minutes.' }, 3],
    ['u-ec2', 'patrick', 'Patrick Morin', 'Loi 90', 'RPA', { quarts: ['soir', 'nuit'], days: all, note: 'Disponible le soir et la nuit, même à la dernière minute.' }, 6],
    ['u-ec3', 'aminata', 'Aminata Diop', 'Inf. Aux.', 'RPA et CHSLD', { quarts: ['jour'], days: wk, note: 'Formée pour la distribution des médicaments.' }, 1],
    ['u-ec4', 'nicolas', 'Nicolas Pelletier', 'PAB', 'RPA', null, 0],
  ];
  // the required capsules (nights, medication) and the head office's must-watch capsule
  const caps = (await allCaps(EC)).filter(c => (c.locks || []).length || c.id === 'cx-hq-chutes');
  for (const [i, [uid, un, name, poste, secteur, rf, d]] of ec.entries()) {
    const hr = { empNo: String(20100 + i), service: 'Soins', poste, secteur, onb: onb(150 + i * 20), ...(rf ? { renfort: { res: [BE], ...rf, at: at(d, 19) } } : {}) };
    await query(`insert into users (id,username,name,role,residence_id,password_hash,hr,phone) values ($1,$2,$3,'employe',$4,$5,$6,$7) on conflict do nothing`,
      [uid, un, name, EC, hash, J(hr), '450-555-01' + String(60 + i)]);
    for (const c of caps) await query(`insert into training_log (id, residence_id, user_id, user_name, role, poste, service, kind, ref, title, by_id, by_name, at) values ($1,$2,$3,$4,'employe',$5,'Soins','capsule',$6,$7,$3,$4,$8)`,
      [crypto.randomUUID(), EC, uid, name, poste, c.id, c.title, at(1, 10 + i)]);
    if (rf) await logAct({ id: uid, name, role: 'employe', residence_id: EC }, 'renfort_set', { type: 'user', id: uid, residenceId: BE, meta: { name, from: ECLUSES, quarts: rf.quarts.join(', ') } }, at(d, 19));
  }
  // two Bellagio employees offer to help at Les Écluses
  for (const [uid, rf, d] of [['u-r1', { quarts: ['jour', 'soir'], days: we, note: 'Les fins de semaine seulement.' }, 2], ['u-r5', { quarts: ['jour'], days: all, note: '' }, 5]]) {
    const e = (await query('select * from users where id = $1', [uid])).rows[0];
    if (!e) continue;
    await query('update users set hr = $1 where id = $2', [J({ ...(e.hr || {}), renfort: { res: [EC], ...rf, at: at(d, 18) } }), uid]);
    await logAct(e, 'renfort_set', { type: 'user', id: uid, residenceId: EC, meta: { name: e.name, from: 'Résidence Bellagio', quarts: rf.quarts.join(', ') } }, at(d, 18));
  }
  return true;
}
