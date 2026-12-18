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

// Demo announcements carry a drawn signature (the printed notice is signed by its author) and the author's title.
// Runs on every start of a demo database; only fills what is empty.
const ANN_SIGS = ['M40 60L42 60L43 59L45 59L46 58L48 57L50 55L51 54L52 52L54 50L55 48L56 46L57 44L58 41L58 39L59 37L59 35L59 33L59 32L58 30L58 29L57 28L56 27L56 26L55 26L54 26L53 26L51 27L50 28L49 29L48 30L47 32L46 33L45 35L44 37L44 39L43 41L43 44L43 46L43 48L43 50L44 52L44 54L45 55L46 57L47 58L48 59L49 59L51 60L52 60M55 62L55 62L54 62L54 61L54 61L54 60L54 59L54 58L55 57L56 56L57 55L58 54L59 53L61 52L63 51L65 51L67 50L69 50L70 50L72 50L74 50L76 50L78 51L79 51L80 52L81 53L82 54L83 55L83 56L83 57L83 58L83 59L83 60L82 61L82 61L81 62L81 62L80 62L80 62L80 61L79 61L79 60L80 59L80 58L80 57L81 56L82 55L83 54L85 52L86 51L88 50L90 50L92 49L94 49L95 48L97 48L99 49L101 49L103 49L104 50L105 51L107 52L107 53L108 54L109 55L109 57L109 58L109 59L109 60L108 60L108 61L107 62L107 62L106 62L106 62L105 62L105 61L105 60L105 60L105 59L106 58L107 56L107 55L108 54L110 53L111 52L113 51L115 50L116 49L118 48L120 48L122 47L124 47L126 48L128 48L129 49L131 49L132 50L133 52L134 53L134 54L135 55L135 56L135 58L135 59L134 60L134 61L133 61L133 62L132 62L132 62L131 62L131 61L131 61L131 60L131 59L131 57L132 56L133 55L134 53L135 52L137 51L138 49L140 48L142 47L144 46L146 46L148 46L149 45L151 46L153 46L155 47L156 47L157 48L159 50L159 51L160 52L160 54L161 55L161 57L161 58L160 59L160 60L159 61L159 61L158 62L158 62L157 62L157 62L157 61L157 60L157 59L157 58L157 57L158 56L159 55L160 53L161 52L163 51L164 50L166 50L168 49L170 49L171 49L173 49L175 49L177 49L179 50L180 51L182 52L183 53L184 54L185 55L185 56L186 57L186 58L186 59L186 60L185 61L185 61L185 62L184 62L184 62L183 62L183 62L182 62L182 61L182 61L182 60L182 59L183 59L183 58L184 57L185 56L187 56L188 55L190 54L191 54L193 54L195 53L197 53L199 53L201 53L203 54L204 54L206 54L207 55L208 56L209 56L210 57L211 58L211 59L211 59L211 60L211 61L211 61L211 61L210 62L210 62L209 62M56 80L116 77L196 74L256 69', 'M40 60L42 60L43 59L45 59L46 58L48 57L50 55L51 54L52 52L54 50L55 48L56 46L57 44L58 41L58 39L59 37L59 35L59 33L59 32L58 30L58 29L57 28L56 27L56 26L55 26L54 26L53 26L51 27L50 28L49 29L48 30L47 32L46 33L45 35L44 37L44 39L43 41L43 44L43 46L43 48L43 50L44 52L44 54L45 55L46 57L47 58L48 59L49 59L51 60L52 60M55 62L54 62L54 61L53 61L53 59L53 58L54 57L55 55L57 54L58 52L60 51L63 49L65 49L67 48L70 48L72 48L74 48L76 49L78 51L79 52L79 54L80 55L80 57L80 58L79 60L78 61L77 62L76 62L76 62L75 61L75 61L74 59L75 58L75 56L76 54L78 52L79 50L81 49L83 47L86 46L88 45L91 45L93 45L95 46L97 47L99 48L100 50L101 51L101 53L101 55L101 57L100 59L100 60L99 61L98 62L97 62L96 62L96 61L96 60L96 58L96 56L97 54L98 53L100 51L102 49L104 47L106 46L108 46L111 45L113 45L115 46L117 47L119 48L120 50L121 51L122 53L122 55L122 57L122 59L121 60L120 61L119 62L118 62L118 62L117 61L117 60L117 59L117 58L117 56L118 54L120 53L122 51L124 50L126 48L128 48L131 47L133 47L135 47L137 48L139 49L141 50L142 52L143 54L143 55L143 57L143 58L142 60L142 61L141 62L140 62L139 62L138 62L138 61L138 60L138 58L138 57L139 55L140 53L142 51L144 50L146 48L149 47L151 46L153 46L156 46L158 46L160 47L162 48L163 50L164 52L164 53L164 55L164 57L164 59L163 60L162 61L161 62L160 62L160 62L159 61L159 60L159 58L159 57L160 55L161 53L163 51L165 49L167 47L169 46L172 45L174 45L176 45L179 45L181 46L182 47L184 49L185 51L185 53L186 55L185 56L185 58L184 60L184 61L183 62L182 62L181 62L180 61L180 60L180 59L180 58L181 56L182 54L183 53L185 51L187 50L189 49L191 48L193 48L196 48L198 48L200 49L202 50L203 51L205 53L205 54L206 56L206 58L206 59L205 60L205 61L204 62L203 62L202 62L202 62L201 61L201 60L201 60L201 58L202 57L203 56L204 55L206 54L208 53L210 53L212 52L215 52L217 52L219 53L221 53L223 54L225 55L226 56L226 57L227 58L227 59L227 60L226 61L225 62L225 62L224 62M54 80L114 77L194 74L254 69', 'M40 60L42 60L43 59L45 59L46 58L48 57L50 55L51 54L52 52L54 50L55 48L56 46L57 44L58 41L58 39L59 37L59 35L59 33L59 32L58 30L58 29L57 28L56 27L56 26L55 26L54 26L53 26L51 27L50 28L49 29L48 30L47 32L46 33L45 35L44 37L44 39L43 41L43 44L43 46L43 48L43 50L44 52L44 54L45 55L46 57L47 58L48 59L49 59L51 60L52 60M55 62L54 62L54 62L54 61L53 60L53 59L54 58L54 57L55 56L57 55L58 54L60 53L62 53L64 52L66 51L68 51L70 51L72 51L74 52L76 53L78 53L79 54L80 55L81 56L81 57L81 58L81 59L81 60L81 61L80 61L79 62L79 62L78 62L77 62L77 61L77 61L77 60L77 59L78 58L79 56L80 55L81 54L83 53L85 51L87 50L89 50L91 49L94 49L96 49L98 49L100 50L101 50L103 51L104 52L104 54L105 55L105 56L105 58L105 59L104 60L104 61L103 62L102 62L102 62L101 62L101 61L100 60L100 59L101 58L101 56L102 55L103 54L105 52L106 51L108 50L110 49L112 48L114 48L117 48L119 48L121 49L122 49L124 50L125 51L127 53L127 54L128 55L128 57L128 58L128 59L128 60L127 61L127 62L126 62L125 62L125 62L124 61L124 61L124 60L124 59L124 58L125 57L126 55L127 54L129 53L131 52L133 51L135 50L137 50L139 49L141 49L143 49L145 50L147 51L148 51L150 53L151 54L151 55L152 56L152 58L152 59L151 60L151 61L150 61L149 62L149 62L148 62L148 62L147 61L147 60L147 59L148 58L148 56L149 55L151 54L152 52L154 51L156 50L158 49L160 48L162 48L164 48L167 48L168 48L170 49L172 50L173 51L174 52L175 54L175 55L175 57L175 58L175 59L174 60L174 61L173 62L172 62L172 62L171 62L171 61L171 60L171 59L171 58L172 57L172 55L174 54L175 52L177 51L179 50L181 49L183 49L185 48L187 48L189 49L191 49L193 50L194 51L196 52L197 53L198 54L198 56L199 57L199 58L198 59L198 60L197 61L197 62L196 62L195 62L195 62L194 61L194 61L194 60L194 59L195 57L195 56L197 54L198 53L200 51L202 50L204 49L206 48L208 47L210 47L212 46L215 47L216 47L218 48L220 49L221 50L222 51L222 53L222 55L222 56L222 58L222 59L221 60L220 61L220 62L219 62M63 80L123 77L203 74L263 69'];
export async function seedAnnSigs() {
  const rows = (await query(`select a.id, a.author_id, a.author_title, u.profession from announcements a left join users u on u.id = a.author_id where a.author_sig is null or a.author_title = ''`)).rows;
  for (const r of rows) {
    const k = [...String(r.author_id || r.id)].reduce((s, c) => s + c.charCodeAt(0), 0) % ANN_SIGS.length;
    await query(`update announcements set author_sig = coalesce(author_sig, $1), author_title = case when author_title = '' then $2 else author_title end where id = $3`, [ANN_SIGS[k], r.profession || '', r.id]);
  }
  await query(`update announcements set cc = 'Chefs d’unité, agente aux horaires' where id = 'ann-demo3' and cc = ''`);
  return rows.length > 0;
}
