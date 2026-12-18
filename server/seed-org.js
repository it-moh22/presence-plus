// Demo for the group and its head office (siège social), and the section heads of a residence (user's org chart, 2026-12-18).
//   Groupe Bellagio owns the three demo residences.
//   Head office: diane (Directrice des ressources humaines) and francois (Directeur des soins RI-RPA). They push training to the
//   residences and write announcements that each residence's director approves before the employees see them.
//   At Bellagio: stephanie (chef d'unité, the care section) and robert (chef de la maintenance: housekeeping and maintenance),
//   with two more employees on the housekeeping and maintenance team (ginette, paul).
// Runs once, for new and old demo databases. Every demo account uses the password demo1234.
import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import { query } from './db.js';
import { logAct } from './activity.js';

const J = v => JSON.stringify(v);
const SIG = 'M20 70L70 25L110 70L160 30L230 60';

export async function seedOrgDemo() {
  if (!(await query(`select 1 from users where id = 'u-r1' and residence_id = 'res-bellagio'`)).rows[0]) return false;
  if ((await query(`select 1 from orgs where id = 'org-bellagio'`)).rows[0]) return false;
  const hash = await bcrypt.hash('demo1234', 10);
  const now = new Date();
  const at = (d, h, m = 10) => { const x = new Date(now.getFullYear(), now.getMonth(), now.getDate() - d, h, m, 0); return x.toISOString(); };

  await query(`insert into orgs (id, name, created_at) values ('org-bellagio', 'Groupe Bellagio', $1)`, [at(90, 9)]);
  await query(`update residences set org_id = 'org-bellagio' where id in ('res-bellagio', 'res-jardins', 'res-manoir')`);

  const people = [
    ['u-hq1', 'diane', 'Diane Roy', 'siege', null, 'Directrice des ressources humaines', {}],
    ['u-hq2', 'francois', 'François Lemieux', 'siege', null, 'Directeur des soins RI-RPA', {}],
    ['u-cu1', 'stephanie', 'Stéphanie Fortin', 'chef_unite', 'res-bellagio', '', {}],
    ['u-cm1', 'robert', 'Robert Ouellet', 'chef_maint', 'res-bellagio', '', {}],
  ];
  for (const [uid, un, name, role, rid, prof] of people) {
    await query('insert into users (id,username,name,role,residence_id,org_id,profession,password_hash) values ($1,$2,$3,$4,$5,$6,$7,$8) on conflict do nothing',
      [uid, un, name, role, rid, role === 'siege' ? 'org-bellagio' : null, prof, hash]);
  }
  // the housekeeping and maintenance team (their hiring files are complete)
  const onb = (d, by) => ({ urgence: { nom: 'Contact', lien: 'Conjoint(e)', tel: '514-555-0199', at: at(d, 9) }, impots: { fed: 'base', qc: 'base', at: at(d, 9, 20) },
    confid: { sig: SIG, version: 1, at: at(d, 9, 40) }, cheque: { paper: true, by, at: at(d, 10) } });
  const team = [
    ['u-r19', 'ginette', 'Ginette Caron', 'Ménage', 'Préposée à l’entretien ménager', 'RPA', 120],
    ['u-r20', 'paul', 'Paul Hébert', 'Maintenance', 'Ouvrier d’entretien', 'RPA et CHSLD', 200],
  ];
  for (const [uid, un, name, service, , secteur, d] of team) {
    await query(`insert into users (id,username,name,role,residence_id,password_hash,hr,phone) values ($1,$2,$3,'employe','res-bellagio',$4,$5,$6) on conflict do nothing`,
      [uid, un, name, hash, J({ empNo: String(10700 + +uid.slice(3)), service, poste: '', secteur, onb: onb(d, 'Manon Girard') }), '514-555-01' + uid.slice(3)]);
  }
  // Yves (maintenance) missed a punch: he asks his chef de maintenance to sign
  await query(`insert into hr_docs (id,residence_id,employee_id,emp_name,type,status,vals,sigs,sup_id,history,created_at,updated_at) values ($1,'res-bellagio','u-r4','Yves Lapointe','verte','a_signer_sup',$2,$3,'u-cm1',$4,$5,$5) on conflict do nothing`,
    ['hr-demo-org1', J({ nom: 'Lapointe', prenom: 'Yves', empno: '10561', service: 'Maintenance', residence: 'Résidence Bellagio', date: at(0, 8).slice(0, 10), d_punch: at(1, 8).slice(0, 10), h_arr: '07:00', h_dep: '15:30', repas: '30', h_tot: '8', h_pay: '8', repas_paye: 'Non', m_bio: true, emp_date: at(0, 8).slice(0, 10) }),
      J({ emp: { d: SIG, at: at(0, 8), by: 'u-r4' } }), J([{ at: at(0, 8), by: 'u-r4', action: 'submit' }]), at(0, 8)]);

  /* head-office announcements: approved, waiting for the residence's director, or refused */
  const U = Object.fromEntries((await query(`select * from users where id in ('u-hq1','u-hq2','u-dir','u-dir2','u-dir3')`)).rows.map(r => [r.id, r]));
  const RN = { 'res-bellagio': 'Résidence Bellagio', 'res-jardins': 'Les Jardins du Fleuve', 'res-manoir': 'Manoir Saint-Laurent' };
  const DIR = { 'res-bellagio': 'u-dir', 'res-jardins': 'u-dir2', 'res-manoir': 'u-dir3' };
  const posts = [
    ['hq-demo-vac', 'u-hq1', 'Choix de vacances 2027', 'Le calendrier des choix de vacances 2027 ouvre le 6 janvier. Les choix se font par ancienneté, par service. Remettez votre feuille de choix à l’agente aux horaires de votre résidence avant le 31 janvier.', {}, false, 1,
      { 'res-bellagio': ['a_approuver'], 'res-jardins': ['publiee', 0.6], 'res-manoir': ['a_approuver'] }],
    ['hq-demo-chutes', 'u-hq2', 'Prévention des chutes : nouveau protocole', 'À partir du 5 janvier, chaque chute d’un résident est suivie d’une surveillance aux 15 minutes pendant 2 heures, notée au dossier. Votre chef d’unité vous présentera le protocole en réunion d’équipe.', { sector: '', services: ['Soins'] }, true, 3,
      { 'res-bellagio': ['publiee', 2.5], 'res-jardins': ['refusee', 2.8, 'Déjà présenté à notre équipe de soins la semaine dernière, avec la même date de départ.'], 'res-manoir': ['a_approuver'] }],
  ];
  for (const [post, aid, title, body, aud, imp, d, per] of posts) {
    const a = U[aid];
    for (const [rid, [status, dd, note]] of Object.entries(per)) {
      const nid = crypto.randomUUID(), dir = U[DIR[rid]];
      await query(`insert into announcements (id, residence_id, author_id, author_name, author_title, title, body, audience, important, status, org_post, created_at, published_at, decided_by, decided_name, decided_at, refuse_note)
        values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17)`,
        [nid, rid, a.id, a.name, a.profession, title, body, J(aud), imp, status, post, at(d, 9), status === 'publiee' ? at(dd, 11) : null,
          status !== 'a_approuver' ? dir?.id : null, status !== 'a_approuver' ? dir?.name || '' : '', status !== 'a_approuver' ? at(dd, 11) : null, note || '']);
      await logAct(a, 'ann_submit', { type: 'announcement', id: nid, residenceId: rid, meta: { title, residence: RN[rid] } }, at(d, 9), { readBefore: status === 'a_approuver' ? null : at(0, 0) });
      if (status === 'refusee') await logAct(dir, 'ann_refuse', { type: 'announcement', id: nid, userId: a.id, meta: { title, residence: RN[rid], note } }, at(dd, 11));
      if (status === 'publiee') {
        await logAct(dir, 'ann_approve', { type: 'announcement', id: nid, userId: a.id, meta: { title, residence: RN[rid] } }, at(dd, 11));
        await logAct(dir, 'ann_post', { type: 'announcement', id: nid, meta: { title, from: a.name } }, at(dd, 11, 1), { notify: false });
      }
    }
  }

  /* head-office training: a capsule written by the Directeur des soins for every residence, pushed as a must-watch */
  const f = U['u-hq2'], who = `${f.name} (${f.profession})`;
  await query(`insert into capsules (id, residence_id, org_id, targets, title, body, cat, services, dur, icon, color, author_id, author_name, created_at) values ('cx-hq-chutes', null, 'org-bellagio', '[]', $1, $2, 'Capsule éclair', $3, 90, 'alert', '#d92d20', $4, $5, $6) on conflict do nothing`,
    ['Chute d’un résident : les 3 premières minutes', 'Ne relevez jamais un résident seul. Appelez l’infirmière, vérifiez douleur et conscience, notez l’heure. Surveillance aux 15 minutes pendant 2 heures.', J(['Soins']), f.id, f.name, at(2, 14)]);
  for (const rid of ['res-bellagio', 'res-jardins', 'res-manoir']) {
    const pid = crypto.randomUUID();
    await query(`insert into capsule_pushes (id, residence_id, org_id, capsule_id, services, note, author_id, author_name, created_at) values ($1,$2,'org-bellagio','cx-hq-chutes','[]',$3,$4,$5,$6)`,
      [pid, rid, 'À visionner avant votre prochain quart.', f.id, who, at(2, 14, 5)]);
    await logAct(f, 'cap_push', { type: 'capsule', id: pid, residenceId: rid, meta: { title: 'Chute d’un résident : les 3 premières minutes' } }, at(2, 14, 5), { readBefore: at(0, 0) });
  }
  // a few care employees at Bellagio already watched it
  const watchers = (await query(`select * from users where residence_id = 'res-bellagio' and role = 'employe' and hr->>'service' = 'Soins' order by id limit 6`)).rows;
  for (const [i, e] of watchers.entries()) {
    if (e.id === 'u-r1') continue; // Lina still has it to watch
    await query(`insert into training_log (id, residence_id, user_id, user_name, role, poste, service, kind, ref, title, by_id, by_name, at) values ($1,'res-bellagio',$2,$3,'employe',$4,$5,'capsule','cx-hq-chutes',$6,$2,$3,$7)`,
      [crypto.randomUUID(), e.id, e.name, e.hr?.poste || '', e.hr?.service || '', 'Chute d’un résident : les 3 premières minutes', at(1, 7 + i)]);
  }
  return true;
}
