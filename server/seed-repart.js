// Demo for the feuille de répartition at Bellagio: the same sheet the scheduling agents keep in Excel (Soins jour, soir,
// nuit, and the general one), filled for five weeks. Fictional staff hold the posts; each has a feuille orange
// (availability) so the recommendations have something to go on. The days around today show what the agent deals with:
// a sick call with no replacement yet, one already replaced, posts held by agencies, two open posts, additions and a
// CNESST temporary assignment. Runs once (when no shift of Bellagio is on a post yet); every demo account uses demo1234.
import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import { query } from './db.js';
import { CAPSULES, DEFAULT_SLOTS, checkShift, leavesFrom, addDays, weekStart, rulesOf, fitsSlot, slotNeeded, dow } from '../public/js/sched.mjs';
import { gridKey } from '../public/js/hrforms.mjs';

const J = v => JSON.stringify(v);
const RID = 'res-bellagio';
const SIG = 'M20 70L70 25L110 70L160 30L230 60';
const FIRST = ['Annie', 'Benoît', 'Carole', 'Daniel', 'Émilie', 'François', 'Geneviève', 'Hélène', 'Isabelle', 'Jacques', 'Kim', 'Louise', 'Mathieu', 'Nathalie', 'Olivier', 'Pascale',
  'Québec', 'Roxanne', 'Stéphane', 'Thérèse', 'Valérie', 'Yannick', 'Zoé', 'Alexis', 'Brigitte', 'Cédric', 'Diane', 'Étienne', 'Fanny', 'Guillaume', 'Hugo', 'Inès', 'Julien',
  'Karine', 'Léa', 'Martin', 'Noémie', 'Patrick', 'Rémi', 'Sophie', 'Tania', 'Vincent', 'Wendy', 'Xavier', 'Yasmine', 'Mélissa', 'Sylvain', 'Gabrielle', 'Joël', 'Marise',
  'Ariane', 'Bruno', 'Chantale', 'Denise', 'Éric', 'Félix', 'Ginette', 'Henri', 'Ismaël', 'Jasmine'].filter(n => n !== 'Québec');
const LAST = ['Arsenault', 'Beaulieu', 'Caron', 'Desjardins', 'Émond', 'Fournier', 'Girard', 'Hébert', 'Jolicoeur', 'Lacasse', 'Michaud', 'Nadeau', 'Ouimet', 'Paradis', 'Quirion',
  'Rioux', 'Simard', 'Thibault', 'Vachon', 'Bergeron', 'Cloutier', 'Dufour', 'Gauthier', 'Lemieux', 'Martel', 'Poirier', 'Raymond', 'Savard', 'Turcotte', 'Vaillancourt',
  'Boucher', 'Côté', 'Fortier', 'Gosselin', 'Lachance', 'Mercier', 'Pépin', 'Richard', 'St-Pierre', 'Tardif', 'Allard', 'Bélisle', 'Charron', 'Dion', 'Lévesque', 'Morissette',
  'Plante', 'Roberge', 'Sauvé', 'Trudel', 'Bisson', 'Champagne', 'Drouin', 'Lambert', 'Ménard', 'Proulx', 'Rousseau', 'Séguin', 'Thériault', 'Vézina'];

export async function seedRepartDemo() {
  if (!(await query(`select 1 from users where id = 'u-r1' and residence_id = $1`, [RID])).rows[0]) return false;
  if ((await query(`select 1 from shifts where residence_id = $1 and slot is not null limit 1`, [RID])).rows[0]) return false;
  // dates and times are the residence's (the server may run in UTC): "today" and "6 h 52" are Montréal's
  const TZ = process.env.APP_TZ || 'America/Toronto';
  const wall = new Date(new Date().toLocaleString('en-US', { timeZone: TZ }));
  const off = Date.UTC(wall.getFullYear(), wall.getMonth(), wall.getDate(), wall.getHours(), wall.getMinutes(), wall.getSeconds()) - Date.now();
  const now = new Date(wall.getFullYear(), wall.getMonth(), wall.getDate());
  const day = n => { const d = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate() + n)); return d.toISOString().slice(0, 10); };
  const at = (n, h, m = 0) => new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate() + n, h, m, 11) - off).toISOString();
  const hash = await bcrypt.hash('demo1234', 10);
  const taken = new Set((await query('select username from users')).rows.map(r => r.username));
  const usedNames = new Set((await query('select name from users')).rows.map(r => r.name));

  // the demo shows the schedule module (a paid option the platform admin can switch off on the Résidences page)
  await query(`update residences set features = coalesce(features, '{}'::jsonb) || '{"horaire": true}'::jsonb where id = $1`, [RID]);
  /* the staff: [service, poste, secteur, preferred quart, how many] */
  const MIX = [
    ['Soins', 'Loi 90', 'RPA', 'jour', 8], ['Soins', 'Loi 90', 'RPA', 'soir', 7],
    ['Soins', 'PAB', 'RPA', 'jour', 5], ['Soins', 'PAB', 'RPA', 'soir', 6], ['Soins', 'PAB', 'RPA', 'nuit', 4], ['Soins', 'PAB', 'CHSLD', 'jour', 2], ['Soins', 'PAB', 'CHSLD', 'soir', 2],
    ['Soins', 'Inf.', 'RPA et CHSLD', 'jour', 2], ['Soins', 'Inf.', 'RPA et CHSLD', 'soir', 2], ['Soins', 'Inf.', 'RPA et CHSLD', 'nuit', 2], ['Soins', 'Coord.', 'RPA et CHSLD', 'soir', 2], ['Soins', 'Coord.', 'RPA et CHSLD', 'nuit', 2],
    ['Administration', '', 'RPA et CHSLD', 'jour', 7], ['Administration', '', 'RPA et CHSLD', 'soir', 2], ['Buanderie', '', 'RPA et CHSLD', 'jour', 4], ['Buanderie', '', 'RPA et CHSLD', 'soir', 1],
    ['Serv. alimentaire', '', 'RPA et CHSLD', 'jour', 6], ['Serv. alimentaire', '', 'RPA et CHSLD', 'soir', 2], ['Ménage', '', 'RPA et CHSLD', 'jour', 9], ['Ménage', '', 'RPA et CHSLD', 'soir', 2],
    ['Maintenance', '', 'RPA et CHSLD', 'jour', 3],
  ];
  const pref = {}, added = [];
  let k = 0;
  for (const [service, poste, secteur, q, n] of MIX) for (let i = 0; i < n; i++) {
    let name, un;
    do { name = FIRST[k % FIRST.length] + ' ' + LAST[(k * 7 + Math.floor(k / FIRST.length)) % LAST.length]; k++; } while (usedNames.has(name));
    usedNames.add(name);
    un = name.split(' ')[0].normalize('NFD').replace(/[^a-zA-Z]/g, '').toLowerCase() + '.' + name.split(' ').slice(-1)[0].normalize('NFD').replace(/[^a-zA-Z]/g, '').toLowerCase().slice(0, 3);
    while (taken.has(un)) un += '1';
    taken.add(un);
    const id = 'u-s' + (added.length + 1), hr = { empNo: String(20100 + added.length), service, poste, secteur };
    await query(`insert into users (id,username,name,role,residence_id,password_hash,hr,phone,created_at) values ($1,$2,$3,'employe',$4,$5,$6,$7,$8) on conflict do nothing`,
      [id, un, name, RID, hash, J(hr), '514-555-' + String(2100 + added.length), at(-200 - added.length * 3, 9)]);
    pref[id] = q;
    added.push(id);
  }
  // everyone added has a complete hiring file and the capsules of their job
  const reg = (e, kind, ref, title, when) => query(`insert into training_log (id, residence_id, user_id, user_name, role, poste, service, kind, ref, title, by_id, by_name, at) values ($1,$2,$3,$4,'employe',$5,$6,$7,$8,$9,$3,$4,$10)`,
    [crypto.randomUUID(), RID, e.id, e.name, e.hr?.poste || '', e.hr?.service || '', kind, ref, title, when]);
  const ONB_T = { urgence: 'Personne à joindre en cas d’urgence', impots: 'Formulaires d’impôt (TD1 et TP-1015.3)', confid: 'Entente de confidentialité', cheque: 'Spécimen de chèque (dépôt direct)' };
  const all = (await query(`select * from users where residence_id = $1 and role = 'employe' order by id`, [RID])).rows;
  const E = Object.fromEntries(all.map(e => [e.id, e]));
  for (const [i, id] of added.entries()) {
    const e = E[id], hire = -150 - i * 4, onb = {};
    for (const [j, s] of ['urgence', 'impots', 'confid', 'cheque'].entries()) {
      const when = at(hire, 9 + j, 10);
      onb[s] = s === 'urgence' ? { nom: 'Contact de ' + e.name.split(' ')[0], lien: 'Famille', tel: '514-555-0199', at: when } : s === 'impots' ? { fed: 'base', qc: 'base', at: when }
        : s === 'confid' ? { sig: SIG, version: 1, at: when } : { paper: true, at: when };
      await reg(e, s === 'confid' ? 'policy' : 'onboard', 'onb:' + s, ONB_T[s], when);
    }
    e.hr = { ...e.hr, onb, bank: { vac: 10 + (i % 6), mal: 2 } };
    await query('update users set hr = $1 where id = $2', [J(e.hr), id]);
    const caps = CAPSULES.filter(c => (!c.services.length || c.services.includes(e.hr.service)) && (!c.postes?.length || c.postes.includes(e.hr.poste)));
    for (const [j, c] of caps.entries()) await reg(e, 'capsule', c.id, c.title, at(hire + 3 + j, 13, j * 5));
  }
  // what each employee has watched (the checks need it)
  const W = {};
  for (const r of (await query(`select user_id, ref, at from training_log where residence_id = $1 and kind = 'capsule'`, [RID])).rows) (W[r.user_id] ||= {})[r.ref] = r.at;

  /* the posts: each line gets its regular employee; the rest are floaters (volantes) */
  const slots = DEFAULT_SLOTS.filter(s => !s.opt);
  // two CHSLD day posts and one evening post are held by the agencies every day
  const agencySlots = ['j-pabchsld4e-4', 'j-pabchsld4e-5', 's-pabchsld4e-4'];
  const holder = {}, used = new Set(['u-r4']); // Yves's file is not complete
  const old = { 'u-r1': 'j-pabri2e-3', 'u-r5': 'j-pabchsld4e-1', 'u-r6': 's-pabchsld4e-1', 'u-r9': 'n-pabchsld-1', 'u-r10': 'n-pabri5e-1', 'u-r8': 'j-pabrpa6e-2', 'u-r11': 'j-pabri5e-1',
    'u-r17': 's-pabchsld4e-2', 'u-r2': 'j-infaux', 'u-r12': 's-infaux', 'u-r15': 'j-inf', 'u-r7': 'n-pabri2e-1', 'u-r3': 'g-alim-serv' };
  for (const [uid, sid] of Object.entries(old)) if (E[uid]) { holder[sid] = uid; used.add(uid); }
  for (const sl of slots) {
    if (holder[sl.id] || agencySlots.includes(sl.id)) continue;
    const c = all.find(e => !used.has(e.id) && fitsSlot(sl, e.hr) && (pref[e.id] || 'jour') === sl.quart && (!sl.secteur || (e.hr.secteur || '').includes(sl.secteur)))
      || all.find(e => !used.has(e.id) && fitsSlot(sl, e.hr) && pref[e.id] === sl.quart);
    if (c) { holder[sl.id] = c.id; used.add(c.id); }
  }
  const slotOf = Object.fromEntries(Object.entries(holder).map(([s, u]) => [u, s]));

  /* availability (feuille orange): the regular days of the post, plus "on call" on the other quarts of a few days */
  const start = addDays(weekStart(day(0)), -7), semOf = new Set(slots.filter(s => s.when === 'sem').map(s => holder[s.id]));
  const offOf = uid => { if (semOf.has(uid)) return [0, 6]; const n = +String(uid).replace(/\D/g, '') || 0; return [(n * 3) % 7, (n * 3 + 1) % 7]; };
  const hor = (await query(`select id, name from users where residence_id = $1 and role = 'agent_horaire' limit 1`, [RID])).rows[0];
  const hasDispo = new Set((await query(`select employee_id from hr_docs where residence_id = $1 and type in ('dispo_rpa','dispo_chsld')`, [RID])).rows.map(r => r.employee_id));
  for (const e of all) {
    if (hasDispo.has(e.id) || e.id === 'u-r4') continue;
    const sl = slots.find(s => s.id === slotOf[e.id]), q = sl?.quart || pref[e.id] || 'jour', n = +e.id.replace(/\D/g, '') || 0, off = offOf(e.id);
    const v = { date: day(-40), valide_du: start, tel: e.phone || '', poste: e.hr?.poste || '', service: e.hr?.service || '', fds: n % 3 ? 'Non' : 'Oui', petit: n % 4 ? 'Non' : 'Oui',
      statut: sl ? 'Temps plein' : 'Temps partiel', jours: sl ? '5' : '3', ts: n % 2 ? 'Oui' : 'Non', emp_date: day(-40), hor_name: hor?.name || '', hor_date: day(-39), hor_ini: 'JL', recu_le: day(-39) };
    if (v.ts === 'Oui') v['ts_' + q] = true;
    for (const w of [1, 2]) for (let d = 0; d < 7; d++) {
      if (sl ? !off.includes(d) : (d + n + w) % 3 !== 0) v[gridKey('g1', w, d, q)] = true;
      for (const o of ['jour', 'soir', 'nuit']) if (o !== q && (d + n) % 4 === w) v[gridKey('g2', w, d, o)] = true;
    }
    const type = (e.hr?.secteur || '') === 'CHSLD' ? 'dispo_chsld' : 'dispo_rpa';
    await query(`insert into hr_docs (id,residence_id,employee_id,emp_name,type,status,vals,sigs,history,created_at,updated_at) values ($1,$2,$3,$4,$5,'recu',$6,$7,$8,$9,$10) on conflict (id) do nothing`,
      ['hr-dispo-' + e.id, RID, e.id, e.name, type, J(v), J({ emp: { d: SIG, at: at(-40, 20), by: e.id } }),
        J([{ at: at(-40, 20), by: e.id, action: 'submit' }, { at: at(-39, 10), by: hor?.id, action: 'sign', step: 'hor' }]), at(-40, 20), at(-39, 10)]);
  }

  /* five weeks of shifts, built with the safeguards: the regular employee on their days, a floater on the days off */
  await query('delete from shifts where residence_id = $1', [RID]);
  const docs = (await query(`select * from hr_docs where residence_id = $1 and type = 'jaune'`, [RID])).rows;
  const leaves = leavesFrom(docs), rules = rulesOf({}), caps = CAPSULES, shifts = [];
  const ok = (e, sh) => !checkShift(sh, { hr: e.hr, shifts, leaves, caps, watched: W[e.id] || {}, rules }).length;
  const put = (uid, date, sl, extra = {}) => { const s = { id: crypto.randomUUID(), userId: uid, date, quart: sl ? sl.quart : extra.quart, tasks: sl?.tasks || [], status: 'prevu', slot: sl?.id || null, kind: 'reg', ...extra }; shifts.push(s); return s; };
  const floaters = all.filter(e => !slotOf[e.id] && e.id !== 'u-r4');
  const wk = (uid, date) => { const w = weekStart(date); return shifts.filter(s => s.userId === uid && s.date >= w && s.date <= date).length; };
  for (let i = 0; i < 35; i++) {
    const date = addDays(start, i), d = dow(date);
    for (const sl of slots) {
      if (!slotNeeded(sl, date) || agencySlots.includes(sl.id)) continue;
      const uid = holder[sl.id], e = E[uid];
      const sh = { id: '-', userId: uid, date, quart: sl.quart, tasks: sl.tasks, status: 'prevu' };
      if (e && !offOf(uid).includes(d) && ok(e, sh)) { put(uid, date, sl); continue; }
      const f = [...floaters, ...all.filter(x => slotOf[x.id] && offOf(x.id).includes(d))].filter(x => fitsSlot(sl, x.hr) && ok(x, { ...sh, userId: x.id }))
        .sort((a, b) => (pref[b.id] === sl.quart) - (pref[a.id] === sl.quart) || wk(a.id, date) - wk(b.id, date) || shifts.filter(s => s.userId === a.id).length - shifts.filter(s => s.userId === b.id).length)[0];
      if (f) put(f.id, date, sl);
    }
  }
  const find = (date, sid) => shifts.find(s => s.date === date && s.slot === sid && s.kind === 'reg');
  const drop = s => s && shifts.splice(shifts.indexOf(s), 1);
  // the swap Lina asked Sarah for needs both shifts on the schedule
  for (const [uid, n] of [['u-r1', 5], ['u-r3', 8]]) if (!shifts.some(s => s.userId === uid && s.date === day(n) && s.quart === 'jour')) {
    const sid = slotOf[uid], s = find(day(n), sid);
    if (s) s.userId = uid; else put(uid, day(n), slots.find(x => x.id === sid));
  }
  // today: a PAB called in sick at 5:40 and nobody replaces her yet; the evening Loi 90 is sick too, replaced from inside
  const sick = find(day(0), 'j-pabri5e-3') || find(day(0), 'j-pabri5e-1');
  if (sick) Object.assign(sick, { status: 'absent', absence: 'maladie', note: 'Appel à 5 h 40', updatedAt: at(0, 5, 41) });
  const sick2 = find(day(0), 's-pabri2e-1');
  if (sick2) {
    Object.assign(sick2, { status: 'absent', absence: 'maladie', note: 'Appel à 10 h 15', updatedAt: at(0, 10, 15) });
    const sl = slots.find(x => x.id === 's-pabri2e-1');
    const r = all.find(x => x.hr?.poste === 'Loi 90' && ok(x, { id: '-', userId: x.id, date: day(0), quart: 'soir', tasks: sl.tasks, status: 'prevu' }));
    if (r) put(r.id, day(0), sl, { kind: 'repl', replOf: sick2.id, updatedAt: at(0, 10, 40) });
  }
  // tomorrow and the day after: two posts nobody holds yet (shown in red, with the people to call)
  drop(find(day(1), 's-pabri5e-3')); drop(find(day(2), 'n-pabri2e-1'));
  // the night: the RDC PAB is off sick and an agency sent someone at the last minute
  const nsick = find(day(0), 'n-pabrirdc-1');
  if (nsick) Object.assign(nsick, { status: 'absent', absence: 'maladie', note: 'Appel à 18 h 05', updatedAt: at(0, 18, 5) });
  for (const s of shifts) {
    await query(`insert into shifts (id, residence_id, user_id, date, quart, tasks, status, absence, note, forced, created_by, updated_by, created_at, updated_at, slot, kind, repl_of) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$11,$12,$13,$14,$15,$16)`,
      [s.id, RID, s.userId, s.date, s.quart, J(s.tasks), s.status, s.absence || '', s.note || '', s.forced ? J(s.forced) : null, hor?.id || null, at(-12, 10), s.updatedAt || at(-12, 10), s.slot, s.kind, s.replOf || null]);
  }
  const lc = shifts.find(s => s.userId === 'u-r1' && s.date > day(0) && s.date !== day(5));
  if (lc) await query(`update shifts set updated_at = $1 where id = $2`, [at(-1, 15), lc.id]);

  /* the sheet of each day: building managers, agencies on the CHSLD posts, signatures, additions, CNESST, notes */
  const ag = (await query(`select u.id, u.name, a.id as aid, a.name as aname from users u join agencies a on a.id = u.agency_id where u.role = 'agence_employe' and u.id in ('u-e1','u-e3','u-e6')`)).rows;
  const coords = (await query(`select name from users where residence_id = $1 and role in ('coordonnateur','directeur') order by id`, [RID])).rows.map(r => r.name);
  for (let i = 0; i < 35; i++) {
    const date = addDays(start, i), n = i - 7 - dow(day(0)), past = date < day(0), d = {};
    const coordOn = q => { const s = shifts.find(x => x.date === date && x.slot === (q === 'soir' ? 's-coord' : 'n-coord') && x.status !== 'absent'); return s ? E[s.userId]?.name : ''; };
    d.resp = { jour: coords[i % Math.max(1, coords.length)] || '', soir: coordOn('soir') || '', nuit: coordOn('nuit') || '' };
    d.ag = {};
    for (const [j, sid] of agencySlots.entries()) {
      const a = ag[j % Math.max(1, ag.length)];
      if (a && date <= day(14)) d.ag[sid] = { plan: 'p', name: a.name, agency: a.aname, agencyId: a.aid, empId: a.id, sig: past || (date === day(0) && sid[0] === 'j') ? { at: at(n, sid[0] === 'j' ? 6 : 14, 55), by: a.name } : null, req: { at: at(n - 6, 11), by: hor?.name || '' } };
    }
    if (date === day(0) && nsick) d.ag['n-pabrirdc-1'] = { plan: 'np', name: 'Marie-Soleil Grenier', agency: ag[1]?.aname || 'Agence', agencyId: ag[1]?.aid || '', empId: '', sig: null, req: { at: at(0, 18, 20), by: hor?.name || '' } };
    d.sig = {};
    for (const s of shifts) if (s.date === date && s.status !== 'absent' && (past || (date === day(0) && s.quart === 'jour' && s.userId !== 'u-r1'))) d.sig[s.id] = { at: s.quart === 'jour' ? at(n, 6, 48 + (s.id.charCodeAt(0) % 11)) : s.quart === 'soir' ? at(n, 14, 47 + (s.id.charCodeAt(0) % 12)) : at(n, 22, 45 + (s.id.charCodeAt(0) % 14)), by: E[s.userId]?.name || '' };
    if (date === day(0)) {
      const helper = all.find(x => x.hr?.poste === 'PAB' && !shifts.some(s => s.userId === x.id && s.date === date) && !slotOf[x.id]);
      d.ajouts = [{ id: 'aj-1', sec: 'jour', name: helper?.name || 'Ajout interne', userId: '', shiftId: '', heures: '6 h 30 – 14 h 30', poste: 'AJOUT-PAB 3 - RI-RPA', siAgence: false, motifs: ['acc_ri'], rehaus: 'interne', agency: '', at: at(-1, 15), by: hor?.name || '' },
        { id: 'aj-2', sec: 'soir', name: ag[0]?.name || 'Remplaçant agence', userId: '', shiftId: '', heures: '14 h 30 – 22 h', poste: '1/1 ch. 412', siAgence: true, motifs: ['acc_chsld'], rehaus: 'agence', agency: ag[0]?.aname || '', at: at(-1, 15, 20), by: hor?.name || '' },
        { id: 'aj-3', sec: 'gen', name: 'Stagiaire cuisine', userId: '', shiftId: '', heures: '8 h – 12 h', poste: 'Cuisine, avec la technicienne', siAgence: false, motifs: ['orientation'], rehaus: '', agency: '', at: at(-2, 9), by: hor?.name || '' }];
      if (helper) {
        const s = put(helper.id, date, null, { quart: 'jour', kind: 'ajout', note: 'AJOUT-PAB 3 - RI-RPA' });
        await query(`insert into shifts (id, residence_id, user_id, date, quart, tasks, status, created_by, updated_by, created_at, updated_at, kind, note) values ($1,$2,$3,$4,'jour','[]','prevu',$5,$5,$6,$6,'ajout',$7)`, [s.id, RID, s.userId, date, hor?.id || null, at(-1, 15), s.note]);
        Object.assign(d.ajouts[0], { userId: helper.id, shiftId: s.id });
      }
      const cn = all.find(x => x.hr?.poste === 'PAB' && x.hr?.service === 'Soins' && !shifts.some(s => s.userId === x.id && s.date === date && s.kind === 'reg'));
      d.cnesst = { nuit: cn ? [{ name: cn.name, poste: 'Travaux légers à la réception, 23 h – 3 h' }] : [] };
      d.notes = { nuit: 'Éclosion au 4e : chambres 410 à 418 en isolement, EPI complets.', jour: 'Visite de la pharmacie à 10 h au 5e.' };
    }
    if (Object.keys(d.ag).length || Object.keys(d.sig).length || d.ajouts) await query('insert into repart (residence_id, date, data, updated_by, updated_at) values ($1,$2,$3,$4,now()) on conflict (residence_id, date) do nothing', [RID, date, J(d), hor?.id || null]);
  }
  return true;
}
