// Internal HR forms of a residence (feuille verte, feuille jaune, feuilles orange) and the employees' files.
// The residence's own employees fill them in and sign on their phone; then each step's people sign, decide or file them,
// the same way as the agency sheets (signature pad, timestamped steps, returns with a comment, notifications, stamped PDF).
import crypto from 'node:crypto';
import { query } from './db.js';
import { decData } from './security.js';
import { hrForm } from './hr-pdf.js';
import { logoBytes } from './logo.js';
import { stampPdf } from './pdf.js';
import { logAct } from './activity.js';
import { applySwap } from './schedule.js';
import { TYPES, KINDS, STEP_ROLES, stepOf, stepFields, canAct, pdfValues, isDispo, DONE, decided, SECTEURS, TEAMS } from '../public/js/hrforms.mjs';

// residence staff: the director, the scheduling and administrative agents, the section heads and the coordinators
export const RES_ROLES = ['directeur', 'coordonnateur', 'agent_horaire', 'agente_admin', 'chef_unite', 'chef_maint'];
const TZ = process.env.APP_TZ || 'America/Toronto';
const localDate = d => new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d || new Date());
const initials = n => String(n || '').split(/[\s-]+/).filter(Boolean).map(w => w[0].toUpperCase()).join('');

export const docOut = r => ({
  id: r.id, residenceId: r.residence_id, employeeId: r.employee_id, empName: r.emp_name, type: r.type, status: r.status,
  values: r.vals || {}, sigs: r.sigs || {}, supId: r.sup_id || '', repId: r.peer_id || '', history: r.history || [], createdAt: r.created_at, updatedAt: r.updated_at,
});
export const hrProfile = r => ({ empNo: '', service: '', poste: '', secteur: '', phone2: '', email: '', ...(r.hr || {}) });

/* ---------- the blank forms of a residence: drawn once, kept in the files table ---------- */
const forms = new Map();
export async function residenceForms(rid) {
  const r = (await query('select name, logo from residences where id = $1', [rid])).rows[0];
  if (!r) return {};
  const key = rid + '|' + r.name + '|' + (r.logo || '');
  if (!forms.has(key)) {
    for (const k of forms.keys()) if (k.startsWith(rid + '|')) forms.delete(k); // the name or the logo changed
    forms.set(key, (async () => {
      const out = {}, logo = await logoBytes(r.logo);
      for (const type of KINDS) {
        const f = await hrForm(type, r.name, logo), buf = Buffer.from(f.bytes);
        const fid = crypto.createHash('sha256').update(buf).digest('hex').slice(0, 32);
        await query('insert into files (id,mime,name,data,pages) values ($1,$2,$3,$4,$5) on conflict (id) do nothing',
          [fid, 'application/pdf', type + '.pdf', buf.toString('base64'), JSON.stringify(f.pages)]);
        out[type] = { fileId: fid, pages: f.pages, fields: f.fields };
      }
      return out;
    })().catch(e => { forms.delete(key); throw e; }));
  }
  return forms.get(key);
}

/* ---------- what each person sees ---------- */
// residence staff: every document of the residence, except coordinators (the green forms they sign)
export async function hrData(u) {
  const rid = u.residence_id;
  if (!rid || !(RES_ROLES.includes(u.role) || u.role === 'employe')) return null;
  let docs;
  // an employee: their own forms, and the shift swaps a colleague asked them to take
  if (u.role === 'employe') docs = (await query('select * from hr_docs where employee_id = $1 or peer_id = $1 order by created_at desc', [u.id])).rows;
  else if (u.role === 'coordonnateur') docs = (await query('select * from hr_docs where residence_id = $1 and sup_id = $2 order by created_at desc', [rid, u.id])).rows;
  // a section head: the forms they sign, and every form of their team (care, or housekeeping and maintenance)
  else if (TEAMS[u.role]) docs = (await query(`select d.* from hr_docs d left join users e on e.id = d.employee_id where d.residence_id = $1 and (d.sup_id = $2 or e.hr->>'service' = any($3)) order by d.created_at desc limit 2000`, [rid, u.id, TEAMS[u.role]])).rows;
  else docs = (await query('select * from hr_docs where residence_id = $1 order by created_at desc limit 2000', [rid])).rows;
  return { forms: await residenceForms(rid), docs: docs.map(docOut) };
}

/* ---------- checking what was typed in ---------- */
export function hrRoutes(app, h) {
  const { auth, need, wrap, bad, forbid, notFound, HttpError, str, isDate, isTime, sig, now, id } = h;

  function stepValues(type, step, input, merged) {
    const out = {};
    const fields = stepFields(type, step);
    for (const f of fields) {
      const raw = input?.[f.id];
      if (f.type === 'checkbox') { out[f.id] = !!raw; continue; }
      let v = str(raw == null ? '' : String(raw), f.type === 'textarea' ? 1000 : 200);
      if (v && f.type === 'date' && !isDate(v)) throw bad('date');
      if (v && f.type === 'time' && !isTime(v)) throw bad('time');
      if (v && f.type === 'number') { const n = Number(v.replace(',', '.')); if (!Number.isFinite(n) || n < 0 || n > 10000) throw bad('number'); v = String(n).replace('.', ','); }
      if (v && f.type === 'select' && !(f.opts || []).includes(v)) throw bad('option');
      out[f.id] = v;
    }
    const all = { ...merged, ...out };
    for (const f of fields) {
      if ((f.req || (f.reqIf && all[f.reqIf[0]] === f.reqIf[1])) && !all[f.id]) throw bad('required:' + f.label);
    }
    for (const s of TYPES[type].sections) {
      if (s.step === step && s.need1 && !s.fields.some(f => f[s.need1] && all[f.id])) throw bad('hr_need1_' + s.need1);
    }
    if (type === 'jaune' && step === 'emp' && all.du && all.au && all.au < all.du) throw bad('period');
    return out;
  }

  async function loadDoc(did) {
    const r = (await query('select * from hr_docs where id = $1', [did])).rows[0];
    if (!r) throw notFound();
    return r;
  }
  // a residence person may see the document; coordinators only the ones they sign
  async function canSee(u, d) {
    if (u.role === 'employe') return d.employee_id === u.id || d.peer_id === u.id;
    if (!RES_ROLES.includes(u.role) || u.residence_id !== d.residence_id) return false;
    if (d.sup_id === u.id) return true;
    if (TEAMS[u.role]) return TEAMS[u.role].includes((await query('select hr from users where id = $1', [d.employee_id])).rows[0]?.hr?.service);
    return u.role !== 'coordonnateur';
  }
  async function supervisorOk(rid, supId) {
    return !!(await query(`select 1 from users where id = $1 and residence_id = $2 and role = any($3)`, [supId, rid, STEP_ROLES.sup])).rows[0];
  }
  // the colleague who takes the shift: an employee of the same residence with the same job (a PAB swaps with a PAB)
  async function peerFor(u, peerId) {
    const poste = hrProfile(u).poste;
    if (!poste) throw bad('hr_no_poste');
    const p = (await query(`select * from users where id = $1 and role = 'employe' and residence_id = $2 and id <> $3`, [str(peerId, 80), u.residence_id, u.id])).rows[0];
    if (!p) throw bad('hr_peer');
    if (hrProfile(p).poste !== poste) throw bad('hr_peer_poste');
    const parts = String(p.name || '').trim().split(/\s+/), hp = hrProfile(p);
    return { id: p.id, vals: { rem_nom: parts.length > 1 ? parts[parts.length - 1] : p.name, rem_prenom: parts.length > 1 ? parts.slice(0, -1).join(' ') : '', rem_empno: hp.empNo || '', rem_service: hp.service || '', rem_poste: hp.poste } };
  }
  const meta = (d, extra = {}) => ({ emp: d.emp_name, type: d.type, ...extra });

  // the employee keeps their contact details from the availability form for next time
  async function keepProfile(u, vals) {
    const p = hrProfile(u);
    for (const [k, from] of [['phone2', 'tel2'], ['email', 'courriel'], ['poste', 'poste'], ['service', 'service'], ['empNo', 'empno']]) if (vals[from]) p[k] = vals[from];
    await query('update users set hr = $1, phone = case when $2 <> \'\' then $2 else phone end where id = $3', [JSON.stringify(p), vals.tel || '', u.id]);
  }

  // the employee fills in a new form and signs it
  app.post('/api/hr/docs', auth, need('employe'), wrap(async (req, res) => {
    const u = req.user, type = req.body.type, T = TYPES[type];
    if (!T) throw bad('type');
    if (!u.residence_id) throw forbid();
    const d = sig(req.body.signature); if (!d) throw bad('signature');
    const today = localDate();
    const vals = { ...stepValues(type, 'emp', req.body.values, {}), emp_date: today };
    if (!vals.date) vals.date = today;
    // a refused request, changed and sent again as a new one (the refused one stays in the employee's file)
    const rep = str(req.body.replaces, 80);
    if (rep) {
      const o = (await query('select * from hr_docs where id = $1 and employee_id = $2', [rep, u.id])).rows[0];
      if (!o || o.type !== type || o.vals?.decision !== 'Refusée' || !decided(docOut(o))) throw bad('replaces');
      vals.replaces = o.id;
    }
    let supId = null, peerId = null;
    if (T.flow.some(s => s.k === 'sup')) { supId = str(req.body.supId, 80); if (!(await supervisorOk(u.residence_id, supId))) throw bad('supervisor'); }
    if (T.peer) { const p = await peerFor(u, req.body.repId); peerId = p.id; Object.assign(vals, p.vals); }
    const at = now(), did = id();
    await query(`insert into hr_docs (id,residence_id,employee_id,emp_name,type,status,vals,sigs,sup_id,peer_id,history) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,
      [did, u.residence_id, u.id, u.name, type, T.flow[0].to, JSON.stringify(vals), JSON.stringify({ emp: { d, at, by: u.id } }), supId, peerId, JSON.stringify([{ at, by: u.id, action: 'submit' }])]);
    if (isDispo(type)) await keepProfile(u, vals);
    await logAct(u, 'hr_submit', { type: 'hrdoc', id: did, residenceId: u.residence_id, meta: meta({ emp_name: u.name, type }) }, at);
    res.json({ ok: true, id: did });
  }));

  // the employee corrects a returned form (or one nobody has acted on yet) and signs it again
  app.put('/api/hr/docs/:id', auth, need('employe'), wrap(async (req, res) => {
    const u = req.user, x = await loadDoc(req.params.id), T = TYPES[x.type];
    if (x.employee_id !== u.id) throw notFound();
    if (!(x.status === 'retourne' || x.status === T.flow[0].to)) throw new HttpError(409, 'locked');
    const d = sig(req.body.signature); if (!d) throw bad('signature');
    const today = localDate();
    const vals = { ...stepValues(x.type, 'emp', req.body.values, {}), emp_date: today };
    if (!vals.date) vals.date = today;
    let supId = x.sup_id, peerId = x.peer_id;
    if (T.flow.some(s => s.k === 'sup')) { supId = str(req.body.supId, 80) || supId; if (!(await supervisorOk(x.residence_id, supId))) throw bad('supervisor'); }
    if (T.peer) { const p = await peerFor(u, str(req.body.repId, 80) || peerId); peerId = p.id; Object.assign(vals, p.vals); }
    const at = now(), history = [...(x.history || []), { at, by: u.id, action: 'resubmit' }];
    await query(`update hr_docs set status=$1, vals=$2, sigs=$3, sup_id=$4, peer_id=$5, history=$6, updated_at=now() where id=$7`,
      [T.flow[0].to, JSON.stringify(vals), JSON.stringify({ emp: { d, at, by: u.id } }), supId, peerId, JSON.stringify(history), x.id]);
    if (isDispo(x.type)) await keepProfile(u, vals);
    await logAct(u, 'hr_resubmit', { type: 'hrdoc', id: x.id, residenceId: x.residence_id, meta: meta(x) }, at);
    res.json({ ok: true, id: x.id });
  }));

  // the next step's person signs, decides or files it (action 'sign'), or sends it back to the employee with a comment ('return')
  app.post('/api/hr/docs/:id/act', auth, wrap(async (req, res) => {
    const u = req.user, x = await loadDoc(req.params.id), T = TYPES[x.type];
    if (!(await canSee(u, x))) throw notFound();
    const doc = docOut(x), st = stepOf(doc);
    if (!st || !canAct(doc, u)) throw new HttpError(409, 'wrong_status');
    const action = req.body.action === 'return' ? 'return' : 'sign', note = str(req.body.note, 500), at = now(), today = localDate();
    const history = [...(x.history || [])];
    if (action === 'return') {
      if (!note) throw bad('note_required');
      history.push({ at, by: u.id, action: 'return', step: st.k, note });
      await query(`update hr_docs set status='retourne', history=$1, updated_at=now() where id=$2`, [JSON.stringify(history), x.id]);
      await logAct(u, 'hr_return', { type: 'hrdoc', id: x.id, residenceId: x.residence_id, meta: meta(x, { note: note.slice(0, 200) }) }, at);
      return res.json({ ok: true });
    }
    const vals = { ...(x.vals || {}) };
    Object.assign(vals, stepValues(x.type, st.k, req.body.values, vals));
    const sigs = { ...(x.sigs || {}) };
    if (st.sig) { const d = sig(req.body.signature); if (!d) throw bad('signature'); sigs[st.k] = { d, at, by: u.id }; }
    // what the paper form shows for this step: who, and when
    if (st.k === 'sup') Object.assign(vals, { sup_name: u.name, sup_date: today });
    if (st.k === 'rep') vals.rep_date = today;
    if (st.k === 'dir') Object.assign(vals, { dir_name: u.name, dir_date: today });
    if (st.k === 'hor') {
      Object.assign(vals, { hor_name: u.name, hor_date: today, hor_ini: initials(u.name) });
      if (isDispo(x.type)) vals.recu_le = today;
      if (vals.inscrit_hor && !vals.ins_date) Object.assign(vals, { ins_name: u.name, ins_date: today });
      if (!vals.inscrit_hor) { delete vals.ins_name; delete vals.ins_date; }
      if (x.type === 'echange') { vals.paie_name = vals.traite_paie ? u.name : ''; vals.paie_d = vals.traite_paie ? today : ''; }
    }
    if (st.k === 'adm') { vals.informe_date = today; if (vals.infopunch) Object.assign(vals, { adm_name: u.name, adm_date: today }); }
    history.push({ at, by: u.id, action: 'sign', step: st.k, ...(note ? { note } : {}), ...(vals.decision && (st.k === 'hor' || st.k === 'dir') ? { decision: vals.decision } : {}) });
    await query(`update hr_docs set status=$1, vals=$2, sigs=$3, history=$4, updated_at=now() where id=$5`, [st.to, JSON.stringify(vals), JSON.stringify(sigs), JSON.stringify(history), x.id]);
    // an approved shift swap moves the two shifts on the schedule
    if (x.type === 'echange' && st.k === 'hor' && vals.decision === 'Acceptée') await applySwap({ ...x, vals }, u);
    await logAct(u, st.to === 'classe' ? 'hr_file' : 'hr_sign', { type: 'hrdoc', id: x.id, residenceId: x.residence_id, meta: meta(x, { step: st.k, ...(vals.decision && T.decides ? { decision: vals.decision } : {}), ...(note ? { note: note.slice(0, 200) } : {}) }) }, at);
    res.json({ ok: true });
  }));

  // the directrice may delete a document (a mistake, a duplicate); the employee may withdraw one nobody has acted on yet
  app.delete('/api/hr/docs/:id', auth, wrap(async (req, res) => {
    const u = req.user, x = await loadDoc(req.params.id);
    if (!(await canSee(u, x))) throw notFound();
    const fresh = x.status === TYPES[x.type].flow[0].to || x.status === 'retourne';
    if (!(u.role === 'directeur' || (u.role === 'employe' && x.employee_id === u.id && fresh))) throw forbid();
    await query('delete from hr_docs where id = $1', [x.id]);
    await logAct(u, 'hr_delete', { type: 'hrdoc', id: x.id, residenceId: x.residence_id, meta: meta(x) });
    res.json({ ok: true });
  }));

  // the completed form, stamped on the residence's PDF
  app.get('/api/hr/docs/:id/pdf', auth, wrap(async (req, res) => {
    const u = req.user, x = await loadDoc(req.params.id);
    if (!(await canSee(u, x))) throw notFound();
    const F = (await residenceForms(x.residence_id))[x.type];
    if (!F) throw notFound();
    const r = (await query('select name from residences where id = $1', [x.residence_id])).rows[0];
    const buf = decData((await query('select data from files where id = $1', [F.fileId])).rows[0].data);
    const out = await stampPdf(buf, F.fields, { values: pdfValues(docOut(x), r?.name), sigs: x.sigs || {} });
    const fname = `${x.type}-${(x.vals?.date || '').replace(/[^0-9-]/g, '')}-${(x.emp_name || 'employe').normalize('NFD').replace(/[^a-zA-Z0-9]+/g, '-').toLowerCase()}.pdf`;
    res.set('Content-Type', 'application/pdf');
    res.set('Content-Disposition', `${req.query.dl ? 'attachment' : 'inline'}; filename="${fname}"`);
    res.send(Buffer.from(out));
  }));

  // the employee's file: number, service, job, contact (the directrice or the administrative agent; the employee for their contact details)
  app.put('/api/hr/profile/:uid', auth, wrap(async (req, res) => {
    const u = req.user, t = (await query('select * from users where id = $1', [req.params.uid])).rows[0];
    if (!t) throw notFound();
    const self = t.id === u.id, staff = ['directeur', 'agente_admin'].includes(u.role) && t.residence_id === u.residence_id && (t.role === 'employe' || RES_ROLES.includes(t.role));
    if (!self && !staff) throw forbid();
    const p = hrProfile(t), b = req.body || {};
    const keys = staff ? ['empNo', 'service', 'poste', 'secteur', 'phone2', 'email'] : ['phone2', 'email'];
    for (const k of keys) if (typeof b[k] === 'string') p[k] = str(b[k], k === 'email' ? 120 : 60);
    if (p.secteur && !SECTEURS.includes(p.secteur)) throw bad('option');
    if (p.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email)) throw bad('email');
    await query('update users set hr = $1, phone = $2 where id = $3', [JSON.stringify(p), typeof b.phone === 'string' ? str(b.phone, 30) : t.phone, t.id]);
    if (!self) await logAct(u, 'hr_profile', { type: 'user', id: t.id, residenceId: t.residence_id, meta: { name: t.name } });
    res.json({ ok: true });
  }));
}

/* ---------- notifications: who acts next ---------- */
const idsOf = async (sql, p) => (await query(sql, p)).rows.map(r => r.id);
export async function hrRecipients(action, t) {
  if (!t.id) return [];
  const d = (await query('select * from hr_docs where id = $1', [t.id])).rows[0];
  if (!d) return [];
  if (action === 'hr_return') return [d.employee_id];
  const step = stepOf(docOut(d));
  let next = [];
  if (step?.k === 'sup') next = d.sup_id ? [d.sup_id] : [];
  else if (step?.k === 'rep') next = d.peer_id ? [d.peer_id] : [];
  else if (step) next = await idsOf('select id from users where residence_id = $1 and role = any($2)', [d.residence_id, STEP_ROLES[step.k]]);
  // the employee hears about the decision (yellow and blue forms signed by the director) and when the form is done
  const tellEmp = DONE.includes(d.status) || decided(docOut(d));
  return [...next, ...(tellEmp && action !== 'hr_submit' && action !== 'hr_resubmit' ? [d.employee_id] : [])];
}
