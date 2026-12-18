// The residence's internal HR forms (shared by the browser and the server).
// Each form has a workflow: the employee fills it in and signs, then each step's people act on it in turn.
//   verte       Feuille verte, F5 : non-conformité de pointage. Employee signs, the chosen supervisor signs, the scheduling agent records it.
//   jaune       Feuille jaune, F1 : demande d'absence autorisée. Employee asks, the scheduling agent accepts or refuses (with reasons),
//               the director signs off, the administrative agent files it in the employee's file once the employee is informed.
//   paie        Feuille bleue, F4 : demande d'ajustement de paie. Employee asks, the scheduling agent validates or refuses (with reasons),
//               then the director authorizes it and signs.
//   echange     Feuille mauve, F1B : demande d'échange de quart. Employee picks a colleague with the same job (a PAB swaps with a PAB);
//               that colleague accepts and signs, then the scheduling agent approves or refuses it (with reasons), signs and records it.
//   dispo_rpa   Feuille orange, F9 : disponibilités, secteur RI-RPA.  Employee fills it in from their account settings,
//   dispo_chsld Feuille orange, F9 : disponibilités, secteur CHSLD.   the scheduling agent receives it and initials it.
// Values live in doc.vals under the field ids below. The same ids are the boxes of the generated PDF (server/hr-pdf.js).

export const DAYS = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
export const GSHIFTS = ['nuit', 'jour', 'soir'];
// one checkbox per week (1-2), day (0 = Sunday) and shift: g1_* = available, g2_* = on call
export const gridKey = (g, w, d, s) => `${g}_${w}_${d}_${s}`;
export const gridKeys = g => [1, 2].flatMap(w => DAYS.flatMap((_, d) => GSHIFTS.map(s => gridKey(g, w, d, s))));

const YN = ['Oui', 'Non'];
export const POSTES = ['PAB', 'Loi 90', 'Inf. Aux.', 'Coord.', 'Inf.'];
// the five boxes printed on the paper feuille orange
export const FORM_SERVICES = ['Buanderie', 'Entretien', 'Soins', 'Maintenance', 'Serv. alimentaire'];
// every service of the residence (employee files, announcements)
export const SERVICES = ['Administration', 'Buanderie', 'Entretien', 'Maintenance', 'Ménage', 'Serv. alimentaire', 'Soins'];
// the sector(s) an employee works in (users.hr.secteur): used to send announcements to the CHSLD or RPA staff
export const SECTEURS = ['RPA', 'CHSLD', 'RPA et CHSLD'];
export const inSector = (secteur, s) => !!secteur && (secteur === s || secteur === 'RPA et CHSLD');
export const STATUTS = ['Temps plein', 'Temps partiel', 'Sur appel'];
export const DECISIONS = ['Acceptée', 'Refusée'];
export const QUARTS = ['Nuit', 'Jour', 'Soir'];

// who acts at each step: emp = the employee, sup = the supervisor the employee chose,
// rep = the colleague the employee asked to swap a shift with,
// hor = scheduling agents (agent_horaire), dir = director, adm = administrative agents (agente_admin)
export const STEP_ROLES = { hor: ['agent_horaire'], dir: ['directeur'], adm: ['agente_admin'], sup: ['coordonnateur', 'chef_unite', 'chef_maint', 'directeur'], rep: ['employe'] };

// How a residence is run (user's org chart, 2026-12-18): the director leads, with the scheduling agent and the administrative agent.
// The chef d'unité leads the care section (coordinators, PAB, nurses); the chef de maintenance leads housekeeping and maintenance.
// TEAMS: the services each section head is responsible for (their team is the employees of those services).
export const TEAMS = { chef_unite: ['Soins'], chef_maint: ['Entretien', 'Ménage', 'Maintenance', 'Buanderie'] };
// who reads the residence's announcements: its employees and all its staff except the director, who writes them (user's rule, 2026-12-18)
export const ANN_READERS = ['employe', 'coordonnateur', 'agent_horaire', 'agente_admin', 'chef_unite', 'chef_maint'];
// a staff member with no service in their file counts in the services they run; with no sector, in both sectors
const ROLE_SERVICES = { coordonnateur: ['Soins'], agent_horaire: ['Administration'], agente_admin: ['Administration'] };
export const annFor = (aud, role, hr) => {
  if (!ANN_READERS.includes(role)) return false;
  const staff = role !== 'employe', sector = aud?.sector || '', services = aud?.services || [];
  if (sector && !(hr?.secteur ? inSector(hr.secteur, sector) : staff)) return false;
  if (services.length) { const mine = hr?.service ? [hr.service] : staff ? (TEAMS[role] || ROLE_SERVICES[role] || []) : []; if (!mine.some(x => services.includes(x))) return false; }
  return true;
};
export const inTeam = (role, hr) => !TEAMS[role] || TEAMS[role].includes(hr?.service);
// the supervisors an employee may ask to sign a green form: the coordinators, the head of their own section, the director
export const supsFor = (role, hr) => role === 'directeur' || role === 'coordonnateur' || (!!TEAMS[role] && inTeam(role, hr));

const who = [
  { id: 'nom', label: 'Nom', type: 'text', req: true, auto: 'last' },
  { id: 'prenom', label: 'Prénom', type: 'text', req: true, auto: 'first' },
  { id: 'empno', label: 'No d’employé(e)', type: 'text', auto: 'empNo' },
  { id: 'service', label: 'Service', type: 'text', auto: 'service' },
];

export const TYPES = {
  verte: {
    code: 'F5', color: 'verte', title: 'Feuille verte', name: 'Non-conformité de pointage',
    flow: [
      { k: 'emp', to: 'a_signer_sup', sig: true },
      { k: 'sup', from: 'a_signer_sup', to: 'a_traiter', sig: true },
      { k: 'hor', from: 'a_traiter', to: 'traite' },
    ],
    sections: [
      { step: 'emp', title: 'Information sur l’employé(e)', fields: [...who] },
      { step: 'emp', title: 'Information sur le pointage', fields: [
        { id: 'd_punch', label: 'Date du poinçon manqué', type: 'date', req: true },
        { id: 'h_arr', label: 'Heure d’arrivée', type: 'time' },
        { id: 'repas', label: 'Repas (minutes)', type: 'number' },
        { id: 'h_dep', label: 'Heure du départ', type: 'time' },
        { id: 'h_tot', label: 'Heures total', type: 'number' },
        { id: 'h_pay', label: 'Heures total à payer', type: 'number' },
        { id: 'repas_paye', label: 'Temps de repas payé', type: 'select', opts: YN },
      ] },
      { step: 'emp', title: 'Motifs de la non-conformité', need1: 'motif', fields: [
        { id: 'm_bio', label: 'Biométrie ne fonctionne pas', type: 'checkbox', motif: 1 },
        { id: 'm_oubli', label: 'Oubli de poinçonner', type: 'checkbox', motif: 1 },
        { id: 'm_quart', label: 'Quart non standard', type: 'checkbox', motif: 1 },
        { id: 'm_pause', label: 'Pause non prise à la demande du superviseur', type: 'checkbox', motif: 1 },
        { id: 'm_releve', label: 'Attente de la relève', type: 'checkbox', motif: 1 },
        { id: 'm_hors', label: 'Arrivée ou départ hors des heures normales du quart (ex. : retard)', type: 'checkbox', motif: 1 },
        { id: 'm_autre', label: 'Autres', type: 'checkbox', motif: 1 },
        { id: 'm_autre_txt', label: 'Autres (spécifiez)', type: 'text' },
      ] },
      { step: 'hor', title: 'À remplir par le service de la paie', fields: [
        { id: 'infopunch', label: 'Traité, inscrit dans Info Punch', type: 'checkbox', req: true },
      ] },
    ],
  },
  jaune: {
    code: 'F1', color: 'jaune', title: 'Feuille jaune', name: 'Demande d’absence autorisée', decides: true,
    flow: [
      { k: 'emp', to: 'a_valider', sig: true },
      { k: 'hor', from: 'a_valider', to: 'a_signer_dir' },
      { k: 'dir', from: 'a_signer_dir', to: 'a_classer', sig: true },
      { k: 'adm', from: 'a_classer', to: 'classe' },
    ],
    sections: [
      { step: 'emp', title: 'Information sur l’employé(e)', fields: [...who] },
      { step: 'emp', title: 'Période de l’absence', note: 'Maximum de 5 jours par semaine', fields: [
        { id: 'du', label: 'Du', type: 'date', req: true },
        { id: 'au', label: 'Au', type: 'date', req: true },
        { id: 'nb_total', label: 'Nombre de jours total', type: 'number' },
        { id: 'nb_payes', label: 'Nombre de jours payés', type: 'number' },
      ] },
      { step: 'emp', title: 'Nature de l’absence', need1: 'nature', note: 'Toute demande d’absence doit être approuvée par écrit au préalable pour être effective.', fields: [
        { id: 'n_maladie', label: 'Journée de maladie', type: 'checkbox', nature: 'j_maladie' },
        { id: 'n_conge', label: 'Congé (maternité, paternité, parental)', type: 'checkbox', nature: 'j_conge' },
        { id: 'n_vac', label: 'Vacances', type: 'checkbox', nature: 'j_vac' },
        { id: 'n_paievac', label: 'Paiement de vacances (avant départ)', type: 'checkbox', nature: 'paie_date' },
        { id: 'n_sociaux', label: 'Congé sociaux (décès, mariage, autres)', type: 'checkbox', nature: 'j_sociaux' },
        { id: 'n_remun', label: 'Congé rémunéré', type: 'checkbox', nature: 'j_remun' },
        { id: 'n_autre', label: 'Autres (spécifiez)', type: 'checkbox', nature: 'autre_txt' },
        { id: 'n_sanssolde', label: 'Journée sans solde', type: 'checkbox', nature: 'j_sanssolde' },
        { id: 'n_ferie', label: 'Férié(s) (spécifiez)', type: 'checkbox', nature: 'ferie_txt' },
        { id: 'n_banque', label: 'Férié(s) en banque (spécifiez)', type: 'checkbox', nature: 'banque_txt' },
        // details shown under the box they belong to
        { id: 'j_maladie', label: 'Nombre de jours', type: 'number', of: 'n_maladie' },
        { id: 'j_conge', label: 'Nombre de jours', type: 'number', of: 'n_conge' },
        { id: 'j_vac', label: 'Nombre de jours', type: 'number', of: 'n_vac' },
        { id: 'paie_date', label: 'Date de paie', type: 'date', of: 'n_paievac' },
        { id: 'j_sociaux', label: 'Nombre de jours', type: 'number', of: 'n_sociaux' },
        { id: 'j_remun', label: 'Nombre de jours', type: 'number', of: 'n_remun' },
        { id: 'autre_txt', label: 'Précisez', type: 'text', of: 'n_autre' },
        { id: 'j_autre', label: 'Nombre de jours', type: 'number', of: 'n_autre' },
        { id: 'j_sanssolde', label: 'Nombre de jours', type: 'number', of: 'n_sanssolde' },
        { id: 'ferie_txt', label: 'Précisez', type: 'text', of: 'n_ferie' },
        { id: 'banque_txt', label: 'Précisez', type: 'text', of: 'n_banque' },
      ] },
      { step: 'emp', title: 'Commentaires', fields: [{ id: 'comm', label: 'Commentaires', type: 'textarea' }] },
      { step: 'hor', title: 'Autorisation de la demande', fields: [
        { id: 'decision', label: 'Décision', type: 'select', opts: DECISIONS, req: true },
        { id: 'hor_comm', label: 'Raisons et commentaires', type: 'textarea', reqIf: ['decision', 'Refusée'] },
        { id: 'inscrit_hor', label: 'Inscrit à l’horaire', type: 'checkbox' },
      ] },
      { step: 'dir', title: 'Signature de l’administration', fields: [
        { id: 'decision', label: 'Décision', type: 'select', opts: DECISIONS, req: true },
        { id: 'dir_comm', label: 'Commentaire de la direction', type: 'textarea' },
      ] },
      { step: 'adm', title: 'Classement au dossier', note: 'IMPORTANT : ne pas classer avant d’avoir informé l’employé(e).', fields: [
        { id: 'informe', label: 'Employé(e) informé(e)', type: 'checkbox', req: true },
        { id: 'infopunch', label: 'Inscrit dans Info Punch', type: 'checkbox' },
      ] },
    ],
  },
  paie: {
    code: 'F4', color: 'bleue', title: 'Feuille bleue', name: 'Demande d’ajustement de paie', decides: true,
    flow: [
      { k: 'emp', to: 'a_valider', sig: true },
      { k: 'hor', from: 'a_valider', to: 'a_signer_dir' },
      { k: 'dir', from: 'a_signer_dir', to: 'traite', sig: true },
    ],
    sections: [
      { step: 'emp', title: 'Information sur l’employé(e)', fields: [...who] },
      { step: 'emp', title: 'Demande d’ajustement', need1: 'motif', fields: [
        { id: 'a_prime', label: 'Prime soir/nuit manquante', type: 'checkbox', motif: 1 },
        { id: 'a_vac', label: 'Vacances non payées', type: 'checkbox', motif: 1 },
        { id: 'a_ts', label: 'Temps supplémentaire non payé', type: 'checkbox', motif: 1 },
        { id: 'a_autre', label: 'Autres', type: 'checkbox', motif: 1 },
        { id: 'a_autre_txt', label: 'Précisez', type: 'text', of: 'a_autre' },
        { id: 'nb_heures', label: 'Nombre d’heures à corriger et à payer', type: 'number', req: true },
      ] },
      { step: 'emp', title: 'Attestation', note: 'Je certifie que les informations ci-dessus sont exactes et je comprends que mon supérieur fera les vérifications nécessaires à l’appui. Faire une fausse réclamation est une faute grave qui pourrait entraîner un congédiement immédiat. Joignez une copie de votre talon de paie en guise de preuve.', fields: [
        { id: 'initiales', label: 'Initiales', type: 'text', req: true, auto: 'initials' },
      ] },
      { step: 'hor', title: 'Validation de la demande', fields: [
        { id: 'decision', label: 'Décision', type: 'select', opts: DECISIONS, req: true },
        { id: 'hor_comm', label: 'Raisons et commentaires', type: 'textarea', reqIf: ['decision', 'Refusée'] },
      ] },
      { step: 'dir', title: 'Autorisation de la direction', fields: [
        { id: 'decision', label: 'Décision', type: 'select', opts: DECISIONS, req: true },
        { id: 'dir_comm', label: 'Commentaire de la direction', type: 'textarea' },
      ] },
    ],
  },
  echange: {
    code: 'F1B', color: 'mauve', title: 'Feuille mauve', name: 'Demande d’échange de quart', peer: true, decides: 'hor',
    flow: [
      { k: 'emp', to: 'a_accepter', sig: true },
      { k: 'rep', from: 'a_accepter', to: 'a_valider', sig: true },
      { k: 'hor', from: 'a_valider', to: 'traite', sig: true },
    ],
    sections: [
      { step: 'emp', title: 'Information sur le demandeur', fields: [...who] },
      { step: 'emp', title: 'Quart du demandeur', fields: [
        { id: 'dem_prevu', label: 'Date prévue à l’horaire', type: 'date', req: true },
        { id: 'dem_prevu_q', label: 'Quart prévu', type: 'select', opts: QUARTS, req: true },
        { id: 'dem_trav', label: 'Date qui sera travaillée', type: 'date', req: true },
        { id: 'dem_trav_q', label: 'Quart qui sera travaillé', type: 'select', opts: QUARTS, req: true },
      ] },
      { step: 'emp', title: 'Quart du remplaçant', note: 'Politique : sur une base exceptionnelle, deux salarié(e)s d’une même résidence, d’une même classification et d’un même titre d’emploi peuvent échanger entre eux des jours de congé et leur horaire de travail, avec le consentement préalable de leur supérieur. L’échange ne doit pas occasionner de temps supplémentaire.', fields: [
        { id: 'rem_prevu', label: 'Date prévue à l’horaire', type: 'date', req: true },
        { id: 'rem_prevu_q', label: 'Quart prévu', type: 'select', opts: QUARTS, req: true },
        { id: 'rem_trav', label: 'Date qui sera travaillée', type: 'date', req: true },
        { id: 'rem_trav_q', label: 'Quart qui sera travaillé', type: 'select', opts: QUARTS, req: true },
      ] },
      { step: 'hor', title: 'Approbation et service de la paie', fields: [
        { id: 'decision', label: 'Décision', type: 'select', opts: DECISIONS, req: true },
        { id: 'hor_comm', label: 'Raisons et notes', type: 'textarea', reqIf: ['decision', 'Refusée'] },
        { id: 'traite_hor', label: 'Traité par la responsable des horaires', type: 'checkbox', reqIf: ['decision', 'Acceptée'] },
        { id: 'traite_paie', label: 'Traité par le service de paie', type: 'checkbox' },
      ] },
    ],
  },
};

const dispo = (sector, color) => ({
  code: 'F9', color, title: 'Feuille orange', name: 'Formulaire de disponibilités', sector,
  flow: [
    { k: 'emp', to: 'a_recevoir', sig: true },
    { k: 'hor', from: 'a_recevoir', to: 'recu' },
  ],
  sections: [
    { step: 'emp', title: 'Information sur l’employé(e)', fields: [
      { id: 'valide_du', label: 'Valide à partir du', type: 'date', req: true },
      who[0], who[1],
      { id: 'tel', label: 'Téléphone', type: 'text', auto: 'phone' },
      { id: 'tel2', label: 'Téléphone 2', type: 'text', auto: 'phone2' },
      { id: 'courriel', label: 'Courriel', type: 'text', auto: 'email' },
      who[2],
      { id: 'poste', label: 'Poste', type: 'select', opts: POSTES, auto: 'poste' },
      { id: 'service', label: 'Service', type: 'select', opts: SERVICES, auto: 'service' },
    ] },
    { step: 'emp', title: 'Information sur les disponibilités', note: 'Je suis disponible à travailler une fin de semaine sur deux (obligatoire).', fields: [
      { id: 'fds', label: 'Toutes les fins de semaine', type: 'select', opts: YN },
      { id: 'petit', label: 'Petit quart pour accompagnement', type: 'select', opts: YN },
      { id: 'statut', label: 'Titulaire d’un poste ou sans poste officiel', type: 'select', opts: STATUTS },
      { id: 'jours', label: 'Combien de jours', type: 'number' },
    ] },
    { step: 'emp', title: 'Disponibilité', note: 'Cochez les quarts où vous êtes disponible obligatoirement. Si vous êtes titulaire d’un poste, vos disponibilités doivent être égales ou supérieures au nombre de jours de votre poste.', grid: 'g1' },
    { step: 'emp', title: 'Disponibilité sur appel', note: 'Indiquez les moments où vous seriez disposé(e) à travailler sur appel, sans obligation d’accepter.', grid: 'g2' },
    { step: 'emp', title: 'Temps supplémentaire', fields: [
      { id: 'ts', label: 'Je suis disponible pour du temps supplémentaire', type: 'select', opts: YN },
      { id: 'ts_nuit', label: 'Nuit', type: 'checkbox', of: 'ts' },
      { id: 'ts_jour', label: 'Jour', type: 'checkbox', of: 'ts' },
      { id: 'ts_soir', label: 'Soir', type: 'checkbox', of: 'ts' },
    ] },
  ],
});
TYPES.dispo_rpa = dispo('RI-RPA', 'orange');
TYPES.dispo_chsld = dispo('CHSLD', 'saumon');

export const KINDS = Object.keys(TYPES);
export const isDispo = type => type === 'dispo_rpa' || type === 'dispo_chsld';
export const STATUSES = ['a_accepter', 'a_signer_sup', 'a_traiter', 'traite', 'a_valider', 'a_signer_dir', 'a_classer', 'classe', 'a_recevoir', 'recu', 'retourne'];
export const DONE = ['traite', 'classe', 'recu'];

// a form with a decision (yellow, blue, purple) once its last decider has signed it (the director, or the scheduling agent for a swap)
export function decided(doc) {
  const T = TYPES[doc.type];
  if (!T?.decides) return false;
  const i = T.flow.findIndex(s => s.k === (T.decides === true ? 'dir' : T.decides));
  return i >= 0 && T.flow.slice(i).some(s => s.to === doc.status);
}

// the step a document waits for (null when it is done, or back with the employee)
export function stepOf(doc) {
  const T = TYPES[doc.type];
  if (!T || doc.status === 'retourne') return null;
  return T.flow.find(s => s.from === doc.status) || null;
}
// the fields a step fills in (grid boxes included for the employee's step of the availability forms)
export function stepFields(type, step) {
  const T = TYPES[type];
  if (!T) return [];
  const out = [];
  for (const s of T.sections) {
    if (s.step !== step) continue;
    if (s.grid) gridKeys(s.grid).forEach(id => out.push({ id, type: 'checkbox', grid: s.grid }));
    else out.push(...s.fields);
  }
  return out;
}
// can this user act on the document now?
export function canAct(doc, u) {
  const st = stepOf(doc);
  if (!st || !u || u.residenceId !== doc.residenceId && u.residence_id !== doc.residenceId) return false;
  if (st.k === 'sup') return (u.id === doc.supId);
  if (st.k === 'rep') return (u.id === doc.repId);
  return (STEP_ROLES[st.k] || []).includes(u.role);
}

// the values drawn on the PDF: what was typed in, plus a few derived boxes
export function pdfValues(doc, residenceName) {
  const v = { ...(doc.vals || doc.values || {}) };
  if (!v.residence && residenceName) v.residence = residenceName;
  if (TYPES[doc.type]?.sector) v.secteur = TYPES[doc.type].sector;
  if (doc.type === 'paie') {
    v.aut_comm = [v.decision ? 'Demande ' + v.decision.toLowerCase() : '', v.hor_comm ? 'Horaires : ' + v.hor_comm : '', v.dir_comm ? 'Direction : ' + v.dir_comm : ''].filter(Boolean).join(' · ');
    if (v.dir_name) v.aut_par = v.dir_name + ', direction';
  }
  if (doc.type === 'echange') {
    if (residenceName && !v.rem_residence) v.rem_residence = residenceName;
    if (v.hor_name) v.appr = v.hor_name + (v.decision ? ' · demande ' + v.decision.toLowerCase() : '');
    if (v.traite_hor) { v.trh_name = v.hor_name; v.trh_date = v.hor_date; }
  }
  if (doc.type === 'jaune') v.aut_comm = [v.hor_comm, v.dir_comm ? 'Direction : ' + v.dir_comm : ''].filter(Boolean).join(' · ');
  return v;
}
