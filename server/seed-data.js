// Demo data: a residence, 3 agencies, 13 accounts and ~5 weeks of shifts ending today.
// Every demo account uses the password: demo1234
import bcrypt from 'bcryptjs';
import { query } from './db.js';
import { totals, lineFromSheet } from './billing.js';
import { demoSheet } from './demo-sheet.js';
import crypto from 'node:crypto';
import { backfillActivity, logAct } from './activity.js';
import { seedHrDemo, seedHrMore, seedAnnDemo } from './seed-hr.js';
import { seedSchedDemo } from './seed-sched.js';
import { seedRepartDemo } from './seed-repart.js';
import { seedOrgDemo } from './seed-org.js';
import { renameDemoUsers } from './demo-rename.js';
import { seedRenfortDemo } from './seed-renfort.js';

export const DEMO_PASSWORD = 'demo1234';
const J = v => JSON.stringify(v);
const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const mins = s => +s.slice(0, 2) * 60 + +s.slice(3);
const hours = (a, b, p) => { let d = mins(b) - mins(a); if (d <= 0) d += 1440; return (d - p) / 60; };

export async function seedDemo() {
  const professions = ['Préposé(e) aux bénéficiaires (PAB)', 'Infirmier(ère) auxiliaire', 'Infirmier(ère)', 'Aide de service', 'Cuisinier(ère)', 'Entretien ménager'];
  await query(`insert into settings (id, data) values (1, $1) on conflict (id) do update set data = excluded.data`, [J({ demo: true })]);
  // three residences on the platform; Bellagio has the most history
  const RES = [['res-bellagio', 'Résidence Bellagio', '2100, boul. Saint-Joseph, Montréal'], ['res-jardins', 'Les Jardins du Fleuve', '45, rue du Quai, Longueuil'], ['res-manoir', 'Manoir Saint-Laurent', '310, rue Notre-Dame, Québec']];
  for (const [rid, name, address] of RES) await query('insert into residences (id,name,address,professions) values ($1,$2,$3,$4) on conflict (id) do nothing', [rid, name, address, J(professions)]);
  const fields = [
    { id: 'unite', label: 'Unité / étage', type: 'select', req: true, opts: ['1er étage', '2e étage', '3e étage', 'Soins (unité prothétique)'] },
    { id: 'remplace', label: 'Remplace (nom de l’employé absent)', type: 'text', req: false },
    { id: 'remarques', label: 'Remarques', type: 'textarea', req: false },
  ];
  const tpl = { id: 'tpl-rose', name: 'Feuille de temps, personnel d’agence', desc: 'À remplir à la fin de chaque quart' };
  await query('insert into templates (id,name,description,fields) values ($1,$2,$3,$4) on conflict (id) do nothing', [tpl.id, tpl.name, tpl.desc, J(fields)]);
  // the residence's own PDF sheet with fields placed on it (shown first, so employees get it by default)
  const pdfDemo = await demoSheet('Résidence Bellagio', professions);
  const pdfBuf = Buffer.from(pdfDemo.bytes), pdfId = crypto.createHash('sha256').update(pdfBuf).digest('hex').slice(0, 32);
  await query('insert into files (id,mime,name,data,pages) values ($1,$2,$3,$4,$5) on conflict (id) do nothing', [pdfId, 'application/pdf', 'feuille-rose.pdf', pdfBuf.toString('base64'), J(pdfDemo.pages)]);
  const tplPdf = { id: 'tpl-pdf', name: 'Feuille rose (PDF de la résidence)', desc: 'Un formulaire par quart remplacé', pdf: { fileId: pdfId, pages: pdfDemo.pages } };
  await query(`insert into templates (id,name,description,fields,kind,pdf,created_at) values ($1,$2,$3,$4,'pdf',$5,'2020-01-01') on conflict (id) do nothing`, [tplPdf.id, tplPdf.name, tplPdf.desc, J(pdfDemo.fields), J(tplPdf.pdf)]);
  const agencies = [['ag-soins', 'Soins Plus Montréal', '514 555-0141'], ['ag-relais', 'Relais Santé Laval', '450 555-0177'], ['ag-aide', 'Aide Pro Québec', '418 555-0193']];
  for (const a of agencies) await query('insert into agencies (id,name,phone) values ($1,$2,$3) on conflict (id) do nothing', a);
  const hash = await bcrypt.hash(DEMO_PASSWORD, 10);
  const users = [
    ['u-dir', 'sylvie', 'Sylvie Gagnon', 'directeur', null, ''],
    ['u-coord1', 'karine', 'Karine Lavoie', 'coordonnateur', null, ''],
    ['u-coord2', 'marc', 'Marc-André Roy', 'coordonnateur', null, ''],
    ['u-own1', 'nadia', 'Nadia Benali', 'agence_proprio', 'ag-soins', ''],
    ['u-own2', 'luc', 'Luc Bergeron', 'agence_proprio', 'ag-relais', ''],
    ['u-own3', 'sophie', 'Sophie Côté', 'agence_proprio', 'ag-aide', ''],
    ['u-e1', 'fatou', 'Fatou Diallo', 'agence_employe', 'ag-soins', professions[0]],
    ['u-e2', 'jp', 'Jean-Philippe Morin', 'agence_employe', 'ag-soins', professions[1]],
    ['u-e3', 'rosa', 'Rosa Martinez', 'agence_employe', 'ag-relais', professions[0]],
    ['u-e4', 'kevin', 'Kevin Pelletier', 'agence_employe', 'ag-relais', professions[3]],
    ['u-e5', 'amira', 'Amira Haddad', 'agence_employe', 'ag-aide', professions[2]],
    ['u-e6', 'olivier', 'Olivier Fortin', 'agence_employe', 'ag-aide', professions[0]],
    ['u-e7', 'melanie', 'Mélanie Ouellet', 'agence_employe', 'ag-soins', professions[4]],
  ];
  for (const u of users) await query('insert into users (id,username,name,role,agency_id,profession,password_hash) values ($1,$2,$3,$4,$5,$6,$7) on conflict (id) do nothing', [...u, hash]);

  const emps = users.filter(u => u[3] === 'agence_employe');
  const shifts = [['07:00', '15:00', 30], ['15:00', '23:00', 30], ['23:00', '07:00', 30], ['08:00', '16:00', 45]];
  const sigs = ['M20 70L70 25L110 70L160 30L230 60', 'M25 55L60 30L100 65L150 35L240 50', 'M30 65L80 30L120 60L180 40L250 60'];
  const today = new Date();
  for (let k = 0; k < 40; k++) {
    const back = 34 - Math.floor(k * 34 / 40); // days before today (34 .. 1)
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - back);
    const date = ymd(d), e = emps[(k * 5) % emps.length], sh = shifts[(k * 3) % 4];
    const at = (h) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), h).toISOString();
    const coord = k % 2 ? 'u-coord1' : 'u-coord2';
    let status = 'approuve';
    if (back <= 2) status = k % 2 ? 'a_confirmer' : 'a_verifier';
    else if (back <= 5) status = ['a_confirmer', 'a_verifier', 'approuve'][k % 3];
    else if (k === 13) status = 'retourne';
    const hist = [{ at: at(16), by: e[0], action: 'submit' }];
    let sc = null, sd = null;
    if (status === 'a_verifier' || status === 'approuve') { sc = { d: sigs[1], at: at(17), by: coord }; hist.push({ at: at(17), by: coord, action: 'confirm' }); }
    if (status === 'approuve') { sd = { d: sigs[2], at: at(20), by: 'u-dir' }; hist.push({ at: at(20), by: 'u-dir', action: 'approve' }); }
    if (status === 'retourne') hist.push({ at: at(17), by: coord, action: 'return', note: 'L’heure de fin ne correspond pas au registre de présence. Merci de corriger.' });
    // the agency owner validates approved sheets the next morning (the last few wait for them)
    let sa = null;
    if (status === 'approuve' && back > 9) { const ow = { 'ag-soins': 'u-own1', 'ag-relais': 'u-own2', 'ag-aide': 'u-own3' }[e[4]]; const t9 = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 9).toISOString(); sa = { at: t9, by: ow }; hist.push({ at: t9, by: ow, action: 'validate' }); status = 'valide'; }
    const usePdf = k >= 22;
    const vals = usePdf ? { urgence: true, ...(status === 'approuve' || status === 'valide' ? { paie: true, note: k % 3 === 0 ? 'Arrivée à l’heure, bon travail.' : '' } : {}) }
      : { unite: fields[0].opts[k % 4], remplace: k % 4 === 1 ? 'Line Beaulieu' : '', remarques: k % 5 === 2 ? 'Résident chambre 214 : chute sans blessure, rapport rempli.' : '' };
    const T = usePdf ? { ...tplPdf, fields: pdfDemo.fields } : { ...tpl, fields };
    await query(`insert into sheets (id,employee_id,emp_name,agency_id,template_id,tpl_name,tpl_desc,tpl_fields,profession,date,start_time,end_time,pause,hours,vals,status,sig_emp,sig_coord,sig_dir,history,created_at,updated_at,tpl_pdf,sig_agency)
      values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$21,$22,$23) on conflict (id) do nothing`,
    ['demo-' + String(k + 1).padStart(3, '0'), e[0], e[2], e[4], T.id, T.name, T.desc, J(T.fields), e[5], date, sh[0], sh[1], sh[2], hours(sh[0], sh[1], sh[2]),
      J(vals), status, J({ d: sigs[0], at: at(16), by: e[0] }), sc && J(sc), sd && J(sd), J(hist), at(16), usePdf ? J(tplPdf.pdf) : null, sa && J(sa)]);
  }

  // agreed hourly rates and invoice details per agency
  const base = { [professions[0]]: 38.5, [professions[1]]: 52, [professions[2]]: 68, [professions[3]]: 32, [professions[4]]: 34, [professions[5]]: 30 };
  const billing = {
    'ag-soins': { rates: base, address: '1200, rue Sherbrooke Est, Montréal (Québec) H2L 1M1', tps: '123456789 RT0001', tvq: '1234567890 TQ0001', email: 'facturation@soinsplus.example' },
    'ag-relais': { rates: { ...base, [professions[0]]: 39.75 }, address: '455, boul. des Laurentides, Laval (Québec) H7G 2T7', tps: '987654321 RT0001', tvq: '9876543210 TQ0001', email: 'comptes@relaissante.example' },
    'ag-aide': { rates: { ...base, [professions[2]]: 70 }, address: '88, rue Saint-Joseph Est, Québec (Québec) G1K 3A6', tps: '555444333 RT0001', tvq: '5554443330 TQ0001', email: 'admin@aidepro.example' },
  };
  for (const [aid, b] of Object.entries(billing)) await query('update agencies set billing = $1 where id = $2', [J(b), aid]);
  // public profiles and listed rates (what each agency shows in the marketplace)
  const profiles = {
    'ag-soins': [{ about: 'Préposé(e)s et infirmier(ère)s auxiliaires pour les résidences privées et les CHSLD de Montréal. Remplacements de dernière minute, 7 jours sur 7.', email: 'info@soinsplus.example', website: 'https://soinsplus.example', regions: ['Montréal', 'Laval'], avail247: true, notice: '2 heures' }, base],
    'ag-relais': [{ about: 'Agence familiale de Laval spécialisée en soins aux aînés. Personnel formé PDSB et RCR.', email: 'bonjour@relaissante.example', website: 'https://relaissante.example', regions: ['Laval', 'Laurentides', 'Montréal'], avail247: false, notice: '24 heures' }, { ...base, [professions[0]]: 39.75 }],
    'ag-aide': [{ about: 'Infirmier(ère)s et PAB d’expérience à Québec et Lévis. Équipes stables pour les résidences qui veulent revoir les mêmes visages.', email: 'admin@aidepro.example', website: 'https://aidepro.example', regions: ['Québec', 'Chaudière-Appalaches'], avail247: true, notice: '4 heures' }, { ...base, [professions[2]]: 70 }],
  };
  for (const [aid, [pr, rates]] of Object.entries(profiles)) await query('update agencies set profile = $1, rates = $2, partner = true, partner_since = $3 where id = $4', [J(pr), J(rates), new Date(today.getFullYear() - 1, 3, 1).toISOString(), aid]);
  // agencies on the marketplace that do not work in this residence yet
  const market = [
    ['ag-vigie', 'Vigie Soins Rive-Sud', '450 555-0110', { about: 'Préposé(e)s, aides de service et entretien ménager sur la Rive-Sud. Contrats courts ou longs.', email: 'contact@vigiesoins.example', regions: ['Montérégie', 'Montréal'], avail247: true, notice: '3 heures' },
      { [professions[0]]: 36.9, [professions[1]]: 50.5, [professions[3]]: 30.5, [professions[5]]: 28.75 }],
    ['ag-estrie', 'Bras Ouverts Santé', '819 555-0162', { about: 'Agence de l’Estrie : infirmier(ère)s, infirmier(ère)s auxiliaires et PAB. Personnel bilingue.', email: 'equipe@brasouverts.example', website: 'https://brasouverts.example', regions: ['Estrie', 'Montérégie'], avail247: false, notice: '12 heures' },
      { [professions[0]]: 37.25, [professions[1]]: 49.9, [professions[2]]: 66.5, [professions[3]]: 31 }],
    ['ag-mauricie', 'Équipe Santé Mauricie', '819 555-0188', { about: 'Cuisinier(ère)s, aides de service et PAB pour les résidences de la Mauricie et du Centre-du-Québec.', email: 'rh@equipesante.example', regions: ['Mauricie', 'Centre-du-Québec'], avail247: true, notice: '6 heures' },
      { [professions[0]]: 35.5, [professions[3]]: 29.9, [professions[4]]: 32.5, [professions[5]]: 27.5 }],
  ];
  for (const [aid, name, phone, pr, rates] of market) await query('insert into agencies (id,name,phone,profile,rates,partner) values ($1,$2,$3,$4,$5,false) on conflict (id) do nothing', [aid, name, phone, J(pr), J(rates)]);

  // three invoices showing each step: paid, waiting for the director, returned with comments
  const cutoff = ymd(new Date(today.getFullYear(), today.getMonth(), today.getDate() - 14));
  const atDays = (n, h = 10) => new Date(today.getFullYear(), today.getMonth(), today.getDate() - n, h).toISOString();
  const plan = [
    ['inv-demo-1', 'ag-soins', 'u-own1', 'payee'],
    ['inv-demo-2', 'ag-relais', 'u-own2', 'envoyee'],
    ['inv-demo-3', 'ag-aide', 'u-own3', 'a_corriger'],
  ];
  for (const [iid, aid, owner, status] of plan) {
    const sh = (await query(`select * from sheets where agency_id = $1 and status = 'valide' and date <= $2 order by date, start_time`, [aid, cutoff])).rows;
    if (!sh.length) continue;
    const lines = sh.map(x => lineFromSheet(x, billing[aid].rates));
    const history = [{ at: atDays(12), by: owner, action: 'create' }, { at: atDays(12, 11), by: owner, action: 'send' }];
    if (status === 'envoyee') lines[lines.length - 1].hours += 0.5; // billed half an hour more than the approved sheet: flagged automatically
    if (status === 'a_corriger') {
      lines[0].rate = 72; // above the agreed rate: flagged automatically
      history.push({ at: atDays(10), by: 'u-dir', action: 'return', note: 'Merci d’utiliser le taux convenu et d’ajouter la prime de nuit séparément.', comments: [{ lineId: lines[0].id, text: 'Le taux convenu pour cette profession est de 70 $/h.' }] });
      history.push({ at: atDays(9), by: owner, action: 'message', note: 'Bien reçu, je corrige aujourd’hui.' });
    }
    if (status === 'payee') {
      history.push({ at: atDays(10), by: 'u-dir', action: 'approve' });
      history.push({ at: atDays(5), by: 'u-dir', action: 'paid', note: 'Virement no 40211' });
    }
    const tt = totals(lines, true);
    await query(`insert into invoices (id,agency_id,number,period_from,period_to,status,lines,taxable,subtotal,tps,tvq,total,history,created_by,created_at,updated_at)
      values ($1,$2,$3,$4,$5,$6,$7,true,$8,$9,$10,$11,$12,$13,$14,$14) on conflict (id) do nothing`,
    [iid, aid, `${today.getFullYear()}-00${plan.findIndex(p => p[0] === iid) + 1}`, sh[0].date, cutoff, status, J(lines), tt.subtotal, tt.tps, tt.tvq, tt.total, J(history), owner, atDays(12)]);
  }
  // everything above happened at Bellagio
  for (const t of ['templates', 'sheets', 'invoices']) await query(`update ${t} set residence_id = 'res-bellagio' where residence_id is null`);
  await query(`update users set residence_id = 'res-bellagio' where id in ('u-dir','u-coord1','u-coord2')`);
  // the platform administrator: the only one who creates residences and agencies
  await query('insert into users (id,username,name,role,password_hash) values ($1,$2,$3,$4,$5) on conflict (id) do nothing', ['u-admin', 'admin', 'Administration Présence+', 'admin', hash]);
  // the other residences' staff
  const staff = [['u-dir2', 'isabelle', 'Isabelle Tremblay', 'directeur', 'res-jardins'], ['u-coord3', 'hugo', 'Hugo Gauthier', 'coordonnateur', 'res-jardins'], ['u-dir3', 'chantal', 'Chantal Leblanc', 'directeur', 'res-manoir'],
    ['u-hor1', 'julie', 'Julie Lavoie', 'agent_horaire', 'res-bellagio'], ['u-hor2', 'genevieve', 'Geneviève Bouchard', 'agent_horaire', 'res-jardins']];
  for (const [uid, un, name, role, rid] of staff) await query('insert into users (id,username,name,role,residence_id,password_hash) values ($1,$2,$3,$4,$5,$6) on conflict (id) do nothing', [uid, un, name, role, rid, hash]);
  // which agency works where (Bellagio keeps the rates it agreed on)
  const P = [['res-bellagio', 'ag-soins'], ['res-bellagio', 'ag-relais'], ['res-bellagio', 'ag-aide'], ['res-jardins', 'ag-soins'], ['res-jardins', 'ag-relais'], ['res-jardins', 'ag-vigie'], ['res-manoir', 'ag-aide'], ['res-manoir', 'ag-estrie']];
  for (const [rid, aid] of P) await query('insert into partners (residence_id, agency_id, since, rates) values ($1,$2,$3,$4) on conflict do nothing', [rid, aid, atDays(rid === 'res-bellagio' ? 400 : 60), J(rid === 'res-bellagio' ? billing[aid]?.rates || {} : {})]);
  // each agency owner sends employees to residences: most stay at Bellagio, some also go to Les Jardins or the Manoir
  const A = [['u-e1', 'res-bellagio', 60, null], ['u-e1', 'res-jardins', 10, 14], ['u-e2', 'res-bellagio', 60, null], ['u-e3', 'res-bellagio', 60, null], ['u-e3', 'res-jardins', 12, null],
    ['u-e4', 'res-bellagio', 60, null], ['u-e4', 'res-jardins', 8, 6], ['u-e5', 'res-bellagio', 60, null], ['u-e5', 'res-manoir', 3, 20], ['u-e6', 'res-bellagio', 60, null], ['u-e7', 'res-bellagio', 60, null]];
  const dayStr = n => ymd(new Date(today.getFullYear(), today.getMonth(), today.getDate() + n));
  for (const [eid, rid, back, ahead] of A) {
    const e = users.find(x => x[0] === eid);
    await query('insert into assignments (id,residence_id,agency_id,employee_id,date_from,date_to,created_by,created_at) values ($1,$2,$3,$4,$5,$6,$7,$8) on conflict (id) do nothing',
      [`as-${eid}-${rid}`, rid, e[4], eid, dayStr(-back), ahead == null ? null : dayStr(ahead), users.find(x => x[3] === 'agence_proprio' && x[4] === e[4])[0], atDays(back + 1)]);
  }
  // simple forms for the two other residences, and a few shifts at Les Jardins
  const jf = [{ id: 'aile', label: 'Aile', type: 'select', req: true, opts: ['Aile Est', 'Aile Ouest', 'Soins continus'] }, { id: 'remarques', label: 'Remarques', type: 'textarea', req: false }];
  await query('insert into templates (id,name,description,fields,residence_id) values ($1,$2,$3,$4,$5) on conflict (id) do nothing', ['tpl-jardins', 'Feuille de présence – Jardins du Fleuve', 'Une feuille par quart', J(jf), 'res-jardins']);
  await query('insert into templates (id,name,description,fields,residence_id) values ($1,$2,$3,$4,$5) on conflict (id) do nothing', ['tpl-manoir', 'Feuille de temps – Manoir', 'À remplir avant de partir', J([{ id: 'etage', label: 'Étage', type: 'select', req: true, opts: ['RDC', '1er', '2e'] }]), 'res-manoir']);
  const J2 = [['u-e1', 6, 'a_verifier'], ['u-e1', 3, 'a_confirmer'], ['u-e3', 9, 'approuve'], ['u-e3', 5, 'approuve'], ['u-e3', 2, 'a_confirmer'], ['u-e4', 7, 'approuve'], ['u-e4', 4, 'a_verifier']];
  for (const [k, [eid, back, status]] of J2.entries()) {
    const e = users.find(x => x[0] === eid), d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - back), date = ymd(d);
    const at = h => new Date(d.getFullYear(), d.getMonth(), d.getDate(), h).toISOString();
    const hist = [{ at: at(16), by: eid, action: 'submit' }];
    let sc = null, sd = null;
    if (status !== 'a_confirmer') { sc = { d: sigs[1], at: at(17), by: 'u-coord3' }; hist.push({ at: at(17), by: 'u-coord3', action: 'confirm' }); }
    if (status === 'approuve') { sd = { d: sigs[2], at: at(19), by: 'u-dir2' }; hist.push({ at: at(19), by: 'u-dir2', action: 'approve' }); }
    await query(`insert into sheets (id,employee_id,emp_name,agency_id,template_id,tpl_name,tpl_desc,tpl_fields,profession,date,start_time,end_time,pause,hours,vals,status,sig_emp,sig_coord,sig_dir,history,created_at,updated_at,residence_id)
      values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$21,'res-jardins') on conflict (id) do nothing`,
    ['jdf-' + String(k + 1).padStart(3, '0'), eid, e[2], e[4], 'tpl-jardins', 'Feuille de présence – Jardins du Fleuve', 'Une feuille par quart', J(jf), e[5], date, '07:00', '15:00', 30, 7.5,
      J({ aile: jf[0].opts[k % 3], remarques: '' }), status, J({ d: sigs[0], at: at(16), by: eid }), sc && J(sc), sd && J(sd), J(hist), at(16)]);
  }

  // availability: each agency employee says when they can work (weekly pattern + a few exceptions)
  const more = [['u-e8', 'nathalie', 'Nathalie Roy', 'agence_employe', 'ag-soins', professions[0]], ['u-e9', 'samuel', 'Samuel Côté', 'agence_employe', 'ag-soins', professions[1]]];
  for (const [uid, un, name, role, aid, prof] of more) await query('insert into users (id,username,name,role,agency_id,profession,password_hash) values ($1,$2,$3,$4,$5,$6,$7) on conflict (id) do nothing', [uid, un, name, role, aid, prof, hash]);
  const W = (days, sl) => Object.fromEntries(days.map(d => [d, sl]));
  const AV = {
    'u-e1': [{ ...W([1, 2, 3, 4, 5], ['jour']), 6: ['jour', 'soir'] }, { 2: { off: true }, 5: { off: false, slots: ['nuit'] } }, ['res-bellagio', 'res-jardins'], 'Pas de nuit en semaine, sauf urgence.', '514-555-0141'],
    'u-e2': [W([0, 4, 5, 6], ['soir', 'nuit']), { 1: { off: false, slots: ['jour'], start: '09:00', end: '13:00' } }, ['res-bellagio'], '', '438-555-0172'],
    'u-e7': [W([1, 2, 3, 4, 5], ['jour']), { 3: { off: true }, 4: { off: true } }, ['res-bellagio'], 'Cuisine seulement.', '514-555-0119'],
    'u-e8': [{ ...W([0, 6], ['jour', 'soir', 'nuit']), ...W([3, 4], ['nuit']) }, {}, ['res-jardins'], 'Disponible pour les remplacements de dernière minute.', '450-555-0188'],
    'u-e9': [W([1, 3, 5], ['jour', 'soir']), { 0: { off: false, slots: ['jour'] } }, [], '', '514-555-0164'],
    'u-e3': [W([1, 2, 3, 4], ['jour', 'soir']), {}, ['res-jardins'], '', '514-555-0133'],
    'u-e5': [W([2, 4, 6], ['nuit']), {}, ['res-manoir'], '', '418-555-0105'],
  };
  for (const [eid, [week, ex, res, note, phone]] of Object.entries(AV)) {
    const dates = Object.fromEntries(Object.entries(ex).map(([n, v]) => [dayStr(+n), { slots: [], ...v }]));
    await query('update users set avail = $1, phone = $2 where id = $3', [J({ week, dates, residences: res, note, updatedAt: atDays(1) }), phone, eid]);
  }

  // the coordinator whose presence code each sheet was validated with
  await query(`update sheets set code_by = case when residence_id = 'res-jardins' then 'u-coord3' when (hours::int % 2) = 0 then 'u-coord2' else 'u-coord1' end, code_at = created_at`);
  // the activity log, rebuilt from the sheets and invoices above, plus a few other things people did
  await backfillActivity(5);
  const U = Object.fromEntries(users.map(u => [u[0], { id: u[0], name: u[2], role: u[3], agency_id: u[4], residence_id: ['u-dir', 'u-coord1', 'u-coord2'].includes(u[0]) ? 'res-bellagio' : null }]));
  await logAct(U['u-dir'], 'tpl_update', { type: 'template', id: 'tpl-pdf', meta: { name: tplPdf.name, n: pdfDemo.fields.length } }, atDays(20, 9));
  await logAct(U['u-dir'], 'ag_rates', { type: 'agency', id: 'ag-aide', agencyId: 'ag-aide', meta: { name: 'Aide Pro Québec' } }, atDays(18, 14));
  await logAct(U['u-own1'], 'user_create', { type: 'user', id: 'u-e7', agencyId: 'ag-soins', meta: { name: 'Mélanie Ouellet', role: 'agence_employe' } }, atDays(16, 11));
  await logAct(U['u-own2'], 'ag_profile', { type: 'agency', id: 'ag-relais', agencyId: 'ag-relais', meta: { name: 'Relais Santé Laval' } }, atDays(8, 15));
  await logAct(U['u-dir'], 'user_update', { type: 'user', id: 'u-coord2', meta: { name: 'Marc-André Roy', role: 'coordonnateur', pw: true } }, atDays(3, 9));
  // the residence's internal HR forms (feuille verte, jaune, orange) and its own employees
  await seedHrDemo();
  await seedHrMore();
  await seedAnnDemo();
  await seedSchedDemo();
  await seedRepartDemo();
  await seedOrgDemo();
  await renameDemoUsers();
  await seedRenfortDemo();
}

// Demo databases made before residence logos: the demo PDF sheet gets its new header, with a logo box at the top left.
// Sheets already filled on it move to the new drawing too (same fields, plus the logo).
export async function upgradeDemoSheet() {
  const t = (await query(`select * from templates where id = 'tpl-pdf'`)).rows[0];
  if (!t || (t.fields || []).some(f => f.src === 'logo')) return false;
  const r = (await query('select name, professions from residences where id = $1', [t.residence_id || 'res-bellagio'])).rows[0];
  const professions = r?.professions?.length ? r.professions : null;
  if (!professions) return false;
  const old = t.pdf?.fileId;
  const d = await demoSheet(r.name, professions);
  const buf = Buffer.from(d.bytes), fid = crypto.createHash('sha256').update(buf).digest('hex').slice(0, 32);
  // only the untouched demo sheet: the same boxes as the demo drew, nothing moved or added by the director
  const same = (t.fields || []).length === d.fields.length - 1 && (t.fields || []).every(f => d.fields.some(g => g.id === f.id && g.x === f.x && g.y === f.y));
  if (!same) return false;
  // and still the demo's own drawing, not a PDF the residence uploaded in its place
  if ((await query('select name from files where id = $1', [old])).rows[0]?.name !== 'feuille-rose.pdf') return false;
  await query('insert into files (id,mime,name,data,pages) values ($1,$2,$3,$4,$5) on conflict (id) do nothing', [fid, 'application/pdf', 'feuille-rose.pdf', buf.toString('base64'), J(d.pages)]);
  const pdf = { fileId: fid, pages: d.pages };
  await query('update templates set fields = $1, pdf = $2 where id = $3', [J(d.fields), J(pdf), t.id]);
  await query(`update sheets set tpl_pdf = $1, tpl_fields = $2 where template_id = $3 and tpl_pdf->>'fileId' = $4`, [J(pdf), J(d.fields), t.id, old]);
  return true;
}
