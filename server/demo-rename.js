// The demo accounts carry the names the user chose for presentations (2026-12-18):
//   camille   Directrice des soins RI-RPA (siège social)    stephanie Directrice RH (siège social)
//   josee     Directrice générale, Résidence Bellagio        gwladys   Agente aux horaires, Bellagio
//   esther    Chef d'unité de soins, Bellagio                johanne   Agente administrative, Bellagio
//   valerie   Coordonnatrice, Bellagio                       mohamed   Employé, Bellagio
//   carma     Agence de placement Carma Santé                simon     Employé d'agence (Carma Santé)
// Runs after the demo seed, and once on start for a demo database made before (the deployed one): accounts are found by
// their id and old username, so it never touches a real account. The names written in forms, announcements, the activity
// log, the register and the feuilles de répartition change with them.
import { query } from './db.js';

// [id, old username, new username, old name, new name, new profession (title) or null]
const RENAMES = [
  ['u-r11', 'josee', 'jessica', 'Josée Lambert', 'Jessica Lambert', null], // frees "josee" for the directrice générale
  ['u-cu1', 'stephanie', 'esther', 'Stéphanie Fortin', 'Esther Fortin', null], // frees "stephanie" for the directrice RH
  ['u-dir', 'sylvie', 'josee', 'Sylvie Gagnon', 'Josée Gagnon', 'Directrice générale'],
  ['u-hor1', 'julie', 'gwladys', 'Julie Lavoie', 'Gwladys Lavoie', null],
  ['u-adm1', 'manon', 'johanne', 'Manon Girard', 'Johanne Girard', null],
  ['u-hq1', 'diane', 'stephanie', 'Diane Roy', 'Stéphanie Roy', 'Directrice des ressources humaines'],
  ['u-hq2', 'francois', 'camille', 'François Lemieux', 'Camille Lemieux', 'Directrice des soins RI-RPA'],
  ['u-r1', 'lina', 'mohamed', 'Lina Bouchard', 'Mohamed Bouchard', null],
  ['u-coord1', 'karine', 'valerie', 'Karine Lavoie', 'Valérie Lavoie', null],
  ['u-own1', 'nadia', 'carma', 'Nadia Benali', 'Nadia Benali', null],
  ['u-e1', 'fatou', 'simon', 'Fatou Diallo', 'Simon Diallo', null],
];
const AGENCY = ['ag-soins', 'Soins Plus Montréal', 'Carma Santé'];
// short texts that name someone by first name only
const TEXTS = [['à Manon d’ici', 'à Johanne d’ici'], ['Directeur des soins RI-RPA', 'Directrice des soins RI-RPA'], ['AJOUT-PAB 3 - RPA', 'AJOUT-PAB 3 - RI-RPA'], ['Contact de Lina', 'Contact de Mohamed'], ['lina.b@exemple.ca', 'mohamed.b@exemple.ca']];

const swapText = async (table, col, from, to) => query(`update ${table} set ${col} = replace(${col}, $1, $2) where position($1 in ${col}) > 0`, [from, to]);
const swapJson = async (table, col, from, to) => query(`update ${table} set ${col} = replace(${col}::text, $1, $2)::jsonb where position($1 in ${col}::text) > 0`, [from, to]);

export async function renameDemoUsers() {
  let n = 0;
  const pairs = [];
  for (const [id, oldU, newU, oldN, newN, prof] of RENAMES) {
    const u = (await query('select id from users where id = $1 and username = $2', [id, oldU])).rows[0];
    if (!u) continue;
    if ((await query('select 1 from users where username = $1 and id <> $2', [newU, id])).rows[0]) { console.log(`Démo : « ${newU} » est déjà pris, ${oldU} n’est pas renommé.`); continue; }
    await query(`update users set username = $1, name = $2${prof ? ', profession = $4' : ''} where id = $3`, prof ? [newU, newN, id, prof] : [newU, newN, id]);
    if (oldN !== newN) {
      pairs.push([oldN, newN]);
      // their own forms: the name boxes, and the colleague boxes on a shift swap
      const [first, ...rest] = newN.split(' '), last = rest.join(' ');
      await query(`update hr_docs set vals = vals || $1::jsonb where employee_id = $2`, [JSON.stringify({ prenom: first, nom: last }), id]);
      await query(`update hr_docs set vals = vals || $1::jsonb where peer_id = $2`, [JSON.stringify({ rem_prenom: first, rem_nom: last }), id]);
    }
    n++;
  }
  if (!n) return false;
  const a = (await query('select name from agencies where id = $1', [AGENCY[0]])).rows[0];
  if (a?.name === AGENCY[1]) { await query('update agencies set name = $1 where id = $2', [AGENCY[2], AGENCY[0]]); pairs.push([AGENCY[1], AGENCY[2]]); }
  for (const [from, to] of [...pairs, ...TEXTS]) {
    for (const [t, c] of [['sheets', 'emp_name'], ['hr_docs', 'emp_name'], ['announcements', 'author_name'], ['announcements', 'decided_name'], ['announcements', 'body'], ['announcements', 'author_title'],
      ['capsules', 'author_name'], ['capsule_pushes', 'author_name'], ['activity', 'actor_name'], ['training_log', 'user_name'], ['training_log', 'by_name']]) await swapText(t, c, from, to);
    for (const [t, c] of [['users', 'hr'], ['hr_docs', 'vals'], ['activity', 'meta'], ['repart', 'data'], ['invoices', 'lines']]) await swapJson(t, c, from, to).catch(() => {});
  }
  return true;
}
