// Demo data for the residence's internal HR forms at Bellagio: an administrative agent, four residence employees,
// and green, yellow and orange forms at every step. Every demo account uses the password demo1234.
// Runs with the demo seed, and once on start for a demo database made before the HR forms existed.
import bcrypt from 'bcryptjs';
import { query } from './db.js';
import { gridKey } from '../public/js/hrforms.mjs';

const J = v => JSON.stringify(v);
const SIG = ['M20 70L70 25L110 70L160 30L230 60', 'M25 55L60 30L100 65L150 35L240 50', 'M30 65L80 30L120 60L180 40L250 60', 'M15 60L55 35L95 70L140 28L200 62L250 40'];

export async function seedHrDemo() {
  if (!(await query(`select 1 from residences where id = 'res-bellagio'`)).rows[0]) return false;
  if ((await query(`select 1 from users where role = 'employe' limit 1`)).rows[0]) return false;
  const hash = await bcrypt.hash('demo1234', 10);
  const people = [
    ['u-adm1', 'manon', 'Manon Girard', 'agente_admin', {}, ''],
    ['u-r1', 'lina', 'Lina Bouchard', 'employe', { empNo: '10482', service: 'Soins', poste: 'PAB', email: 'lina.b@exemple.ca' }, '514-555-0110'],
    ['u-r2', 'eric', 'Éric Gagné', 'employe', { empNo: '10517', service: 'Soins', poste: 'Inf. Aux.' }, '514-555-0122'],
    ['u-r3', 'sarah', 'Sarah Pelletier', 'employe', { empNo: '10533', service: 'Serv. alimentaire', poste: 'PAB' }, '438-555-0190'],
    ['u-r4', 'yves', 'Yves Lapointe', 'employe', { empNo: '10561', service: 'Entretien', poste: '' }, '514-555-0157'],
  ];
  for (const [uid, un, name, role, hr, phone] of people) {
    await query('insert into users (id,username,name,role,residence_id,password_hash,hr,phone) values ($1,$2,$3,$4,$5,$6,$7,$8) on conflict (id) do nothing', [uid, un, name, role, 'res-bellagio', hash, J(hr), phone]);
  }
  const P = Object.fromEntries(people.map(p => [p[0], p]));
  const today = new Date();
  const day = n => { const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const at = (n, h) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + n, h, 12).toISOString();
  const head = uid => { const [, , name, , hr] = P[uid]; const parts = name.split(' '); return { nom: parts.slice(-1)[0], prenom: parts.slice(0, -1).join(' '), empno: hr.empNo || '', service: hr.service || '', residence: 'Résidence Bellagio' }; };
  let k = 0;
  const doc = async (uid, type, status, vals, sigs, hist, supId = null) => {
    k++;
    const created = hist[0].at, updated = hist[hist.length - 1].at;
    await query(`insert into hr_docs (id,residence_id,employee_id,emp_name,type,status,vals,sigs,sup_id,history,created_at,updated_at) values ($1,'res-bellagio',$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) on conflict (id) do nothing`,
      ['hr-demo-' + k, uid, P[uid][2], type, status, J({ ...head(uid), ...vals }), J(sigs), supId, J(hist), created, updated]);
  };
  // green forms (missed punch): waiting for Karine, waiting for Julie, done
  await doc('u-r1', 'verte', 'a_signer_sup', { date: day(0), d_punch: day(-1), h_arr: '07:00', h_dep: '15:05', repas: '30', h_tot: '7,5', h_pay: '7,5', repas_paye: 'Non', m_bio: true, emp_date: day(0) },
    { emp: { d: SIG[0], at: at(0, 8), by: 'u-r1' } }, [{ at: at(0, 8), by: 'u-r1', action: 'submit' }], 'u-coord1');
  await doc('u-r2', 'verte', 'a_traiter', { date: day(-2), d_punch: day(-3), h_arr: '15:00', h_dep: '23:40', repas: '30', h_tot: '8,2', h_pay: '8,2', repas_paye: 'Non', m_releve: true, emp_date: day(-2), sup_name: 'Karine Lavoie', sup_date: day(-1) },
    { emp: { d: SIG[1], at: at(-2, 7), by: 'u-r2' }, sup: { d: SIG[2], at: at(-1, 9), by: 'u-coord1' } }, [{ at: at(-2, 7), by: 'u-r2', action: 'submit' }, { at: at(-1, 9), by: 'u-coord1', action: 'sign', step: 'sup' }], 'u-coord1');
  await doc('u-r3', 'verte', 'traite', { date: day(-9), d_punch: day(-10), h_arr: '06:45', h_dep: '15:00', repas: '30', h_tot: '7,75', h_pay: '7,5', repas_paye: 'Non', m_oubli: true, emp_date: day(-9), sup_name: 'Marc-André Roy', sup_date: day(-9), infopunch: true, hor_name: 'Julie Lavoie', hor_date: day(-8), hor_ini: 'JL' },
    { emp: { d: SIG[3], at: at(-9, 7), by: 'u-r3' }, sup: { d: SIG[1], at: at(-9, 11), by: 'u-coord2' } },
    [{ at: at(-9, 7), by: 'u-r3', action: 'submit' }, { at: at(-9, 11), by: 'u-coord2', action: 'sign', step: 'sup' }, { at: at(-8, 10), by: 'u-hor1', action: 'sign', step: 'hor' }], 'u-coord2');
  // yellow forms (absence requests) at each step
  await doc('u-r1', 'jaune', 'a_valider', { date: day(0), du: day(20), au: day(22), nb_total: '3', nb_payes: '3', n_vac: true, j_vac: '3', comm: 'Voyage familial prévu depuis l’été.', emp_date: day(0) },
    { emp: { d: SIG[0], at: at(0, 9), by: 'u-r1' } }, [{ at: at(0, 9), by: 'u-r1', action: 'submit' }]);
  await doc('u-r2', 'jaune', 'a_signer_dir', { date: day(-3), du: day(9), au: day(9), nb_total: '1', nb_payes: '0', n_sanssolde: true, j_sanssolde: '1', emp_date: day(-3), decision: 'Acceptée', hor_comm: 'Remplacement trouvé (Rosa, agence Relais Santé).', inscrit_hor: true, ins_name: 'Julie Lavoie', ins_date: day(-1), hor_name: 'Julie Lavoie', hor_date: day(-1), hor_ini: 'JL' },
    { emp: { d: SIG[1], at: at(-3, 14), by: 'u-r2' } }, [{ at: at(-3, 14), by: 'u-r2', action: 'submit' }, { at: at(-1, 10), by: 'u-hor1', action: 'sign', step: 'hor', decision: 'Acceptée' }]);
  await doc('u-r3', 'jaune', 'a_classer', { date: day(-6), du: day(4), au: day(8), nb_total: '5', nb_payes: '5', n_vac: true, j_vac: '5', emp_date: day(-6), decision: 'Refusée', hor_comm: 'Trois préposées déjà en vacances cette semaine-là. Possible la semaine suivante.', hor_name: 'Julie Lavoie', hor_date: day(-5), dir_comm: 'Je confirme. Reprenez la demande pour la semaine suivante.', dir_name: 'Sylvie Gagnon', dir_date: day(-4) },
    { emp: { d: SIG[3], at: at(-6, 15), by: 'u-r3' }, dir: { d: SIG[2], at: at(-4, 16), by: 'u-dir' } },
    [{ at: at(-6, 15), by: 'u-r3', action: 'submit' }, { at: at(-5, 9), by: 'u-hor1', action: 'sign', step: 'hor', decision: 'Refusée' }, { at: at(-4, 16), by: 'u-dir', action: 'sign', step: 'dir', decision: 'Refusée' }]);
  await doc('u-r2', 'jaune', 'classe', { date: day(-24), du: day(-15), au: day(-14), nb_total: '2', nb_payes: '2', n_maladie: true, j_maladie: '2', emp_date: day(-24), decision: 'Acceptée', hor_name: 'Julie Lavoie', hor_date: day(-23), inscrit_hor: true, ins_name: 'Julie Lavoie', ins_date: day(-23), dir_name: 'Sylvie Gagnon', dir_date: day(-22), informe: true, informe_date: day(-21), infopunch: true, adm_name: 'Manon Girard', adm_date: day(-21) },
    { emp: { d: SIG[1], at: at(-24, 8), by: 'u-r2' }, dir: { d: SIG[2], at: at(-22, 15), by: 'u-dir' } },
    [{ at: at(-24, 8), by: 'u-r2', action: 'submit' }, { at: at(-23, 10), by: 'u-hor1', action: 'sign', step: 'hor', decision: 'Acceptée' }, { at: at(-22, 15), by: 'u-dir', action: 'sign', step: 'dir', decision: 'Acceptée' }, { at: at(-21, 11), by: 'u-adm1', action: 'sign', step: 'adm' }]);
  // orange forms (availability): one waiting for Julie, one received
  const grid = (g, cells) => Object.fromEntries(cells.flatMap(([w, days, sh]) => days.map(d => [gridKey(g, w, d, sh), true])));
  await doc('u-r1', 'dispo_rpa', 'a_recevoir', { date: day(-1), valide_du: day(7), tel: '514-555-0110', courriel: 'lina.b@exemple.ca', poste: 'PAB', service: 'Soins', fds: 'Non', petit: 'Oui', statut: 'Temps partiel', jours: '4', ts: 'Oui', ts_soir: true, emp_date: day(-1),
    ...grid('g1', [[1, [1, 2, 3, 4], 'jour'], [2, [0, 1, 2, 6], 'jour']]), ...grid('g2', [[1, [5], 'soir'], [2, [5], 'soir']]) },
  { emp: { d: SIG[0], at: at(-1, 20), by: 'u-r1' } }, [{ at: at(-1, 20), by: 'u-r1', action: 'submit' }]);
  await doc('u-r3', 'dispo_chsld', 'recu', { date: day(-12), valide_du: day(-5), tel: '438-555-0190', poste: 'PAB', service: 'Serv. alimentaire', fds: 'Oui', petit: 'Non', statut: 'Temps plein', jours: '5', ts: 'Non', emp_date: day(-12), hor_name: 'Julie Lavoie', hor_date: day(-11), hor_ini: 'JL', recu_le: day(-11),
    ...grid('g1', [[1, [0, 1, 2, 3, 6], 'soir'], [2, [1, 2, 3, 4, 5], 'soir']]), ...grid('g2', [[1, [4], 'nuit']]) },
  { emp: { d: SIG[3], at: at(-12, 19), by: 'u-r3' } }, [{ at: at(-12, 19), by: 'u-r3', action: 'submit' }, { at: at(-11, 9), by: 'u-hor1', action: 'sign', step: 'hor' }]);
  return true;
}

// Demo blue (pay adjustment) and purple (shift swap) forms, added once, also to demo databases made before they existed.
export async function seedHrMore() {
  if (!(await query(`select 1 from users where id = 'u-r1' and residence_id = 'res-bellagio'`)).rows[0]) return false;
  if ((await query(`select 1 from hr_docs where type in ('paie','echange') limit 1`)).rows[0]) return false;
  const today = new Date();
  const day = n => { const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const at = (n, h) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + n, h, 12).toISOString();
  const doc = (id, uid, name, type, status, vals, sigs, hist, supId = null, peerId = null) => query(
    `insert into hr_docs (id,residence_id,employee_id,emp_name,type,status,vals,sigs,sup_id,peer_id,history,created_at,updated_at) values ($1,'res-bellagio',$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) on conflict (id) do nothing`,
    [id, uid, name, type, status, J(vals), J(sigs), supId, peerId, J(hist), hist[0].at, hist[hist.length - 1].at]);
  const res = 'Résidence Bellagio';
  // Sarah: missing night premium, waiting for the scheduling agent
  await doc('hr-demo-p1', 'u-r3', 'Sarah Pelletier', 'paie', 'a_valider',
    { nom: 'Pelletier', prenom: 'Sarah', empno: '10533', service: 'Serv. alimentaire', residence: res, date: day(0), a_prime: true, nb_heures: '8', initiales: 'SP', emp_date: day(0) },
    { emp: { d: SIG[3], at: at(0, 10), by: 'u-r3' } }, [{ at: at(0, 10), by: 'u-r3', action: 'submit' }]);
  // Éric: unpaid overtime, validated then authorized by the director
  await doc('hr-demo-p2', 'u-r2', 'Éric Gagné', 'paie', 'traite',
    { nom: 'Gagné', prenom: 'Éric', empno: '10517', service: 'Soins', residence: res, date: day(-7), a_ts: true, nb_heures: '3,5', initiales: 'ÉG', emp_date: day(-7),
      decision: 'Acceptée', hor_comm: 'Heures confirmées avec la feuille de temps du 2e quart.', hor_name: 'Julie Lavoie', hor_date: day(-6), hor_ini: 'JL', dir_name: 'Sylvie Gagnon', dir_date: day(-5) },
    { emp: { d: SIG[1], at: at(-7, 9), by: 'u-r2' }, dir: { d: SIG[2], at: at(-5, 14), by: 'u-dir' } },
    [{ at: at(-7, 9), by: 'u-r2', action: 'submit' }, { at: at(-6, 11), by: 'u-hor1', action: 'sign', step: 'hor', decision: 'Acceptée' }, { at: at(-5, 14), by: 'u-dir', action: 'sign', step: 'dir', decision: 'Acceptée' }]);
  // Lina (PAB) asks Sarah (PAB) to swap a shift: waiting for Sarah
  await doc('hr-demo-e1', 'u-r1', 'Lina Bouchard', 'echange', 'a_accepter',
    { nom: 'Bouchard', prenom: 'Lina', empno: '10482', service: 'Soins', residence: res, date: day(0),
      dem_prevu: day(5), dem_prevu_q: 'Jour', dem_trav: day(8), dem_trav_q: 'Jour', rem_prevu: day(8), rem_prevu_q: 'Jour', rem_trav: day(5), rem_trav_q: 'Jour',
      rem_nom: 'Pelletier', rem_prenom: 'Sarah', rem_empno: '10533', rem_service: 'Serv. alimentaire', rem_poste: 'PAB', emp_date: day(0) },
    { emp: { d: SIG[0], at: at(0, 11), by: 'u-r1' } }, [{ at: at(0, 11), by: 'u-r1', action: 'submit' }], null, 'u-r3');
  return true;
}

// Announcements from the directrice (Sylvie) to the Bellagio employees: everyone, the CHSLD sector, the care staff.
// Also gives the demo employees a sector in their file. Runs once, for new and old demo databases.
export async function seedAnnDemo() {
  if (!(await query(`select 1 from users where id = 'u-r1' and residence_id = 'res-bellagio'`)).rows[0]) return false;
  if ((await query(`select 1 from announcements where residence_id = 'res-bellagio' limit 1`)).rows[0]) return false;
  for (const [uid, secteur, service] of [['u-r1', 'CHSLD'], ['u-r2', 'RPA et CHSLD'], ['u-r3', 'RPA'], ['u-r4', 'RPA', 'Maintenance']]) {
    await query(`update users set hr = hr || $1::jsonb where id = $2 and coalesce(hr->>'secteur', '') = ''`, [J({ secteur, ...(service ? { service } : {}) }), uid]);
  }
  const dir = (await query(`select id, name from users where residence_id = 'res-bellagio' and role = 'directeur' order by created_at limit 1`)).rows[0];
  if (!dir) return false;
  const now = Date.now(), at = (d, h) => { const x = new Date(now - d * 864e5); x.setHours(h, 5, 0, 0); return x.toISOString(); };
  const list = [
    ['ann-demo1', 'Party de Noël des employés', 'Le party de Noël aura lieu le vendredi 19 décembre à 18 h à la salle communautaire. Conjoints bienvenus ! Merci de confirmer votre présence à Manon d’ici le 17.', {}, false, at(4, 10)],
    ['ann-demo2', 'Visite d’inspection au CHSLD', 'Une visite d’inspection du ministère est prévue cette semaine au CHSLD. Assurez-vous que les dossiers de soins sont à jour et que les chariots sont rangés à la fin de chaque quart.', { sector: 'CHSLD', services: [] }, true, at(2, 8)],
    ['ann-demo3', 'Formation PDSB obligatoire', 'Une formation PDSB (principes de déplacement sécuritaire des bénéficiaires) est offerte le 8 janvier, de 9 h à 16 h. Inscrivez-vous auprès de l’agente aux horaires. Les heures sont payées.', { sector: '', services: ['Soins'] }, false, at(1, 14)],
  ];
  for (const [id, title, body, aud, imp, ts] of list) {
    await query('insert into announcements (id, residence_id, author_id, author_name, title, body, audience, important, created_at) values ($1,$2,$3,$4,$5,$6,$7,$8,$9) on conflict do nothing',
      [id, 'res-bellagio', dir.id, dir.name, title, body, J(aud), imp, ts]);
  }
  // Lina has already read the Christmas party one
  await query(`insert into announcement_reads (ann_id, user_id, read_at) values ('ann-demo1', 'u-r1', $1) on conflict do nothing`, [at(3, 12)]);
  return true;
}
