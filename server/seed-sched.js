// Demo for the schedule, the training capsules and the hiring files at Bellagio. Runs once, for new and old demo databases.
// More care staff join lina, eric, sarah and yves so the floor can be covered; the schedule of the last, current and next
// week is built with the same safeguards the scheduling agent gets, so the gaps it leaves are real ones (shown in red).
// Every demo account uses the password demo1234.
import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import { query } from './db.js';
import { CAPSULES, QUARTS, checkShift, leavesFrom, addDays, weekStart, rulesOf, coverage } from '../public/js/sched.mjs';

const J = v => JSON.stringify(v);
const SIG = 'M20 70L70 25L110 70L160 30L230 60';
const RID = 'res-bellagio';

export async function seedSchedDemo() {
  if (!(await query(`select 1 from users where id = 'u-r1' and residence_id = $1`, [RID])).rows[0]) return false;
  if ((await query(`select 1 from shifts where residence_id = $1 limit 1`, [RID])).rows[0]) return false;
  const hash = await bcrypt.hash('demo1234', 10);
  // [id, username, name, service, poste, secteur, preferred shift]
  const more = [
    ['u-r5', 'amelie', 'Amélie Côté', 'Soins', 'PAB', 'CHSLD', 'jour'],
    ['u-r6', 'jonathan', 'Jonathan Tremblay', 'Soins', 'PAB', 'CHSLD', 'soir'],
    ['u-r7', 'denis', 'Denis Morin', 'Soins', 'PAB', 'RPA et CHSLD', 'nuit'],
    ['u-r8', 'nadine', 'Nadine Leclerc', 'Soins', 'PAB', 'RPA', 'jour'],
    ['u-r9', 'samira', 'Samira Haddad', 'Soins', 'PAB', 'CHSLD', 'nuit'],
    ['u-r10', 'william', 'William Gagnon', 'Soins', 'PAB', 'CHSLD', 'nuit'],
    ['u-r11', 'josee', 'Josée Lambert', 'Soins', 'PAB', 'RPA', 'jour'],
    ['u-r12', 'fatima', 'Fatima Benali', 'Soins', 'Inf. Aux.', 'CHSLD', 'soir'],
    ['u-r13', 'olga', 'Olga Petrova', 'Soins', 'Inf. Aux.', 'RPA et CHSLD', 'nuit'],
    ['u-r14', 'karim', 'Karim Saadi', 'Soins', 'Inf. Aux.', 'CHSLD', 'jour'],
    ['u-r15', 'marieeve', 'Marie-Ève Roy', 'Soins', 'Inf.', 'RPA et CHSLD', 'jour'],
    ['u-r17', 'maxime', 'Maxime Bélanger', 'Soins', 'PAB', 'CHSLD', 'soir'],
    ['u-r18', 'rachel', 'Rachel Nguyen', 'Soins', 'Inf. Aux.', 'CHSLD', 'soir'],
    ['u-r16', 'chloe', 'Chloé Dubé', 'Serv. alimentaire', '', 'RPA', 'jour'],
  ];
  for (const [uid, un, name, service, poste, secteur] of more) {
    await query(`insert into users (id,username,name,role,residence_id,password_hash,hr,phone) values ($1,$2,$3,'employe',$4,$5,$6,$7) on conflict do nothing`,
      [uid, un, name, RID, hash, J({ empNo: String(10600 + +uid.slice(3)), service, poste, secteur }), '514-555-01' + String(30 + +uid.slice(3))]);
  }
  const pref = { 'u-r1': 'jour', 'u-r2': 'jour', 'u-r3': 'soir', ...Object.fromEntries(more.map(m => [m[0], m[6]])) };
  const emps = (await query(`select * from users where residence_id = $1 and role = 'employe'`, [RID])).rows;
  const staff = Object.fromEntries((await query(`select id, name, role from users where residence_id = $1 and role in ('directeur','agent_horaire','agente_admin') order by created_at`, [RID])).rows.reverse().map(r => [r.role, r]));
  const dir = staff.directeur, hor = staff.agent_horaire, adm = staff.agente_admin;
  const today = new Date(), ymd = d => d.toISOString().slice(0, 10);
  const day = n => { const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const at = (n, h, m = 12) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + n, h, m, 7).toISOString();
  void ymd;
  const reg = (e, kind, ref, title, when, by) => query(`insert into training_log (id, residence_id, user_id, user_name, role, poste, service, kind, ref, title, by_id, by_name, at) values ($1,$2,$3,$4,'employe',$5,$6,$7,$8,$9,$10,$11,$12)`,
    [crypto.randomUUID(), RID, e.id, e.name, e.hr?.poste || '', e.hr?.service || '', kind, ref, title, by?.id || e.id, by?.name || e.name, when]);

  /* hiring files: complete for everyone but Yves (2 of 4) and Chloé, the new cook (1 of 4) */
  const ONB_T = { urgence: 'Personne à joindre en cas d’urgence', impots: 'Formulaires d’impôt (TD1 et TP-1015.3)', confid: 'Entente de confidentialité', cheque: 'Spécimen de chèque (dépôt direct)' };
  const steps = { 'u-r4': ['urgence', 'impots'], 'u-r16': ['urgence'] };
  for (const [i, e] of emps.entries()) {
    const done = steps[e.id] || ['urgence', 'impots', 'confid', 'cheque'], hire = e.id === 'u-r16' ? -1 : -60 - i * 9, onb = {};
    for (const [k, s] of done.entries()) {
      const when = at(hire + (k > 1 ? 1 : 0), 9 + k, 5 + k * 7), paper = k === 3;
      onb[s] = s === 'urgence' ? { nom: 'Contact de ' + e.name.split(' ')[0], lien: 'Conjoint(e)', tel: '514-555-0199', at: when }
        : s === 'impots' ? { fed: 'base', qc: 'base', at: when } : s === 'confid' ? { sig: SIG, version: 1, at: when } : { paper: true, by: adm?.name || '', at: when };
      await reg(e, s === 'confid' ? 'policy' : 'onboard', 'onb:' + s, ONB_T[s], when, paper ? adm : null);
    }
    await query(`update users set hr = hr || $1::jsonb where id = $2`, [J({ onb, bank: { vac: e.id === 'u-r2' ? 15 : 10, mal: 2 } }), e.id]);
    e.hr = { ...(e.hr || {}), onb };
  }

  /* training: who watched what */
  const soins = ['c-pci', 'c-pdsb', 'c-nuit', 'c-confid', 'c-maltr', 'c-simdut', 'c-unite'];
  const watchedBy = {
    'u-r1': soins, 'u-r2': [...soins, 'c-meds'], 'u-r3': ['c-pci', 'c-mapaq', 'c-allerg', 'c-confid', 'c-maltr', 'c-nuit'], 'u-r4': ['c-simdut', 'c-confid'],
    'u-r5': soins, 'u-r6': soins, 'u-r7': soins.filter(c => c !== 'c-unite'), 'u-r8': ['c-pci', 'c-confid', 'c-simdut'], 'u-r9': soins, 'u-r10': soins, 'u-r11': soins,
    'u-r12': [...soins, 'c-meds'], 'u-r13': [...soins, 'c-meds'], 'u-r14': [...soins, 'c-meds'], 'u-r15': [...soins, 'c-meds'], 'u-r17': soins, 'u-r18': [...soins, 'c-meds'], 'u-r16': ['c-mapaq'],
  };
  const W = {};
  for (const e of emps) {
    W[e.id] = {};
    for (const [k, cid] of (watchedBy[e.id] || []).entries()) {
      const c = CAPSULES.find(x => x.id === cid), when = at(-40 + k * 2 - (+e.id.slice(3) || 0), 13 + (k % 6), 10 + k);
      if (e.id === 'u-r16') { await reg(e, 'capsule', cid, c.title, at(-1, 10), null); W[e.id][cid] = at(-1, 10); continue; }
      await reg(e, 'capsule', cid, c.title, when, null); W[e.id][cid] = when;
    }
  }
  // a 60-second refresher written by the directrice after PPE was thrown away the wrong way, pushed to the care staff
  if (dir) {
    await query(`insert into capsules (id, residence_id, title, body, cat, services, dur, icon, color, author_id, author_name, created_at) values ('cx-epi',$1,$2,$3,'Capsule éclair',$4,60,'hands','#d92d20',$5,$6,$7) on conflict do nothing`,
      [RID, 'Retrait des EPI : la bonne séquence', 'Lors de la visite d’hier, des blouses et des gants ont été jetés dans la poubelle de la chambre. Rappel en 60 secondes : gants, hygiène des mains, blouse, hygiène des mains, masque, hygiène des mains. Les EPI vont dans la poubelle à pédale à la sortie de la chambre.', J(['Soins']), dir.id, dir.name, at(-1, 16)]);
    await query(`insert into capsule_pushes (id, residence_id, capsule_id, services, note, author_id, author_name, created_at) values ('push-epi',$1,'cx-epi',$2,$3,$4,$5,$6) on conflict do nothing`,
      [RID, J(['Soins']), 'Erreur observée deux fois cette semaine à l’étage CHSLD.', dir.id, dir.name, at(-1, 16, 5)]);
    await query(`insert into capsule_pushes (id, residence_id, capsule_id, services, note, author_id, author_name, created_at) values ('push-plat',$1,'c-plateaux',$2,$3,$4,$5,$6) on conflict do nothing`,
      [RID, J(['Serv. alimentaire']), 'Deux plateaux sans étiquette d’allergie au dîner de mardi.', dir.id, dir.name, at(-2, 14)]);
    for (const e of emps) if (e.hr?.service === 'Soins' && !['u-r1', 'u-r8', 'u-r6'].includes(e.id)) await reg(e, 'capsule', 'cx-epi', 'Retrait des EPI : la bonne séquence', at(0, 7, 20 + (+e.id.slice(3) || 0)), null);
  }

  /* absence requests: Amélie's approved vacation next week (her dates are locked), and Jonathan asking for the same days as Lina, a few hours later */
  const hd = (id, e, status, vals, hist) => query(`insert into hr_docs (id,residence_id,employee_id,emp_name,type,status,vals,sigs,history,created_at,updated_at) values ($1,$2,$3,$4,'jaune',$5,$6,$7,$8,$9,$10) on conflict (id) do nothing`,
    [id, RID, e.id, e.name, status, J({ nom: e.name.split(' ').slice(-1)[0], prenom: e.name.split(' ')[0], empno: e.hr?.empNo || '', service: e.hr?.service || '', residence: 'Résidence Bellagio', ...vals }), J({ emp: { d: SIG, at: hist[0].at, by: e.id } }), J(hist), hist[0].at, hist[hist.length - 1].at]);
  const E = Object.fromEntries(emps.map(e => [e.id, e]));
  await hd('hr-demo-j5', E['u-r5'], 'classe', { date: day(-10), du: day(8), au: day(10), nb_total: '3', nb_payes: '3', n_vac: true, j_vac: '3', emp_date: day(-10), decision: 'Acceptée', hor_name: hor?.name || '', hor_date: day(-9), inscrit_hor: true, dir_name: dir?.name || '', dir_date: day(-8), informe: true, informe_date: day(-7) },
    [{ at: at(-10, 8), by: 'u-r5', action: 'submit' }, { at: at(-9, 10), by: hor?.id, action: 'sign', step: 'hor', decision: 'Acceptée' }, { at: at(-8, 15), by: dir?.id, action: 'sign', step: 'dir', decision: 'Acceptée' }, { at: at(-7, 11), by: adm?.id, action: 'sign', step: 'adm' }]);
  await hd('hr-demo-j6', E['u-r6'], 'a_valider', { date: day(0), du: day(20), au: day(22), nb_total: '3', nb_payes: '3', n_vac: true, j_vac: '3', emp_date: day(0) }, [{ at: at(0, 13, 41), by: 'u-r6', action: 'submit' }]);

  /* the schedule: last week, this week and next week, built with the safeguards */
  const docs = (await query(`select * from hr_docs where residence_id = $1 and type = 'jaune'`, [RID])).rows;
  const leaves = leavesFrom(docs), rules = rulesOf({}), caps = CAPSULES;
  const shifts = [];
  const put = (e, date, quart, tasks = [], extra = {}) => { const s = { id: crypto.randomUUID(), userId: e.id, date, quart, tasks, status: 'prevu', ...extra }; shifts.push(s); return s; };
  const ok = (e, sh) => !checkShift(sh, { hr: e.hr, shifts, leaves, caps, watched: W[e.id], rules }).length;
  // the swap Lina asked Sarah for needs both shifts on the schedule
  put(E['u-r1'], day(5), 'jour'); put(E['u-r3'], day(8), 'jour');
  const start = addDays(weekStart(day(0)), -7), posteOf = uid => E[uid]?.hr?.poste || '';
  const workers = emps.filter(e => ['PAB', 'Inf. Aux.', 'Inf.'].includes(e.hr?.poste) && e.id !== 'u-r3');
  for (let i = 0; i < 21; i++) {
    const date = addDays(start, i);
    for (const quart of ['nuit', 'jour', 'soir']) {
      const need = { ...rules.ratios[quart], ...(quart === 'jour' && i % 7 > 0 && i % 7 < 6 ? { 'Inf.': 1 } : {}) };
      for (const [poste, n] of Object.entries(need)) {
        let have = shifts.filter(s => s.date === date && s.quart === quart && posteOf(s.userId) === poste).length;
        const cands = workers.filter(e => e.hr.poste === poste).sort((a, b) => (pref[b.id] === quart) - (pref[a.id] === quart) || shifts.filter(s => s.userId === a.id).length - shifts.filter(s => s.userId === b.id).length);
        for (const e of cands) {
          if (have >= n) break;
          // a few days off for everyone: two in a row each week, by person
          const off = ((+e.id.slice(3) || 0) + 2) % 7, dw = i % 7;
          if (dw === off || dw === (off + 1) % 7) continue;
          const tasks = poste !== 'PAB' && quart !== 'nuit' ? ['meds'] : poste === 'PAB' && quart === 'jour' && have === 0 && W[e.id]['c-unite'] ? ['unite'] : [];
          const sh = { id: '-', userId: e.id, date, quart, tasks, status: 'prevu' };
          if (!ok(e, sh)) continue;
          put(e, date, quart, tasks); have++;
        }
      }
    }
  }
  // gaps: the night two days from now loses its second PAB, and this morning's PAB called in sick at 5:40
  const gap = shifts.filter(s => s.date === day(2) && s.quart === 'nuit' && posteOf(s.userId) === 'PAB');
  if (gap.length > 1) shifts.splice(shifts.indexOf(gap[1]), 1);
  const sick = shifts.find(s => s.date === day(0) && s.quart === 'jour' && posteOf(s.userId) === 'PAB' && s.userId !== 'u-r1');
  if (sick) Object.assign(sick, { status: 'absent', absence: 'maladie', note: 'Appel à 5 h 40', updatedAt: at(0, 5, 41) });
  // a sixth shift accepted on purpose (overtime), with its reason
  const ot = shifts.find(s => s.userId === 'u-r11' && s.date >= day(1));
  if (ot) {
    const d6 = [1, 2, 3, 4, 5, 6].map(n => day(n)).find(d => !shifts.some(s => s.userId === 'u-r11' && s.date === d) && !shifts.some(s => s.userId === 'u-r11' && s.date === addDays(d, -1) && s.quart === 'nuit'));
    if (d6) put(E['u-r11'], d6, 'soir', [], { forced: { codes: ['ts'], reason: 'Remplacement de dernière minute, aucune autre PAB disponible.', by: hor?.name || '', at: at(0, 9) } });
  }
  for (const s of shifts) {
    const c = coverage(s.date, s.quart, shifts, posteOf, rules); void c;
    await query(`insert into shifts (id, residence_id, user_id, date, quart, tasks, status, absence, note, forced, created_by, updated_by, created_at, updated_at) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$11,$12,$13)`,
      [s.id, RID, s.userId, s.date, s.quart, J(s.tasks), s.status, s.absence || '', s.note || '', s.forced ? J(s.forced) : null, hor?.id || null, at(-12, 10), s.updatedAt || at(-12, 10)]);
  }
  // Lina's next shift changed yesterday: the employee sees it flagged on her phone
  const lc = shifts.find(s => s.userId === 'u-r1' && s.date > day(0) && s.date !== day(5));
  if (lc) await query(`update shifts set updated_at = $1 where id = $2`, [at(-1, 15), lc.id]);
  void QUARTS;
  return true;
}
