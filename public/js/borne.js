// Présence+ · the punch tablet (borne). It knows nothing but its own key (httpOnly cookie, set when it was paired):
// an employee types their employee number, then their PIN, then taps Entrée or Sortie. The time is the server's.
(() => {
'use strict';
const k = document.getElementById('k');
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let L = (() => { try { return localStorage.getItem('pp-borne-lang') === 'en' ? 'en' : 'fr'; } catch (e) { return 'fr'; } })();
const T = {
  fr: { pairT: 'Associer cette tablette', pairH: 'Dans Présence+, la directrice ou l’agente administrative ouvre Poinçons, puis Bornes, et ajoute une borne. Entrez ici le code de 8 caractères affiché (valide 15 minutes).',
    pairBtn: 'Associer', code: 'Code d’association', empT: 'Entrez votre numéro d’employé', pinT: 'Entrez votre NIP', next: 'Suivant', back: 'Retour', cancel: 'Annuler', clear: 'Effacer',
    hello: 'Bonjour {n}', in: 'Entrée', out: 'Sortie', inH: 'Début de quart', outH: 'Fin de quart', noShift: 'Aucun quart prévu pour vous maintenant.',
    shift: 'Quart de {q} · {a} – {b}', q_jour: 'jour', q_soir: 'soir', q_nuit: 'nuit', last: 'Dernier poinçon : {k} à {t}', lastDay: 'Dernier poinçon : {k} le {d} à {t}',
    doneIn: 'Entrée enregistrée', doneOut: 'Sortie enregistrée', dup: 'Déjà enregistré', byeIn: 'Bon quart !', byeOut: 'Bon retour à la maison !',
    late: 'Votre quart commençait à {t}. Prévenez votre coordonnatrice si besoin.', early: 'Votre quart finit à {t}. Si vous partez plus tôt, avisez votre coordonnatrice.',
    e_kiosk_bad: 'Numéro d’employé ou NIP incorrect.', e_kiosk_locked: 'Trop d’essais. Le poinçon est bloqué 15 minutes. L’agente aux horaires a été avisée.', e_kiosk_nopin: 'Vous n’avez pas encore de NIP. Choisissez-le dans Présence+, sous Compte.',
    e_kiosk_code: 'Code invalide ou expiré.', e_too_many: 'Trop d’essais. Attendez une minute.', e_kiosk_ticket: 'Délai dépassé. Recommencez.', e_feature_locked: 'Le module Horaire n’est pas activé pour cette résidence.',
    e_net: 'Pas de connexion. Réessayez dans un instant.', e_err: 'Une erreur est survenue. Réessayez.', locked: 'Le poinçon n’est pas activé pour cette résidence.',
    unpaired: 'Cette tablette a été retirée. Associez-la de nouveau.', secure: 'Borne sécurisée · heure du serveur', lang: 'English' },
  en: { pairT: 'Pair this tablet', pairH: 'In Présence+, the director or the administrative agent opens Punches, then Kiosks, and adds a kiosk. Type the 8-character code shown there (valid 15 minutes).',
    pairBtn: 'Pair', code: 'Pairing code', empT: 'Enter your employee number', pinT: 'Enter your PIN', next: 'Next', back: 'Back', cancel: 'Cancel', clear: 'Clear',
    hello: 'Hello {n}', in: 'Punch in', out: 'Punch out', inH: 'Start of shift', outH: 'End of shift', noShift: 'You have no shift scheduled now.',
    shift: '{q} shift · {a} – {b}', q_jour: 'Day', q_soir: 'Evening', q_nuit: 'Night', last: 'Last punch: {k} at {t}', lastDay: 'Last punch: {k} on {d} at {t}',
    doneIn: 'Punched in', doneOut: 'Punched out', dup: 'Already recorded', byeIn: 'Have a good shift!', byeOut: 'Get home safe!',
    late: 'Your shift started at {t}. Tell your coordinator if needed.', early: 'Your shift ends at {t}. If you leave early, tell your coordinator.',
    e_kiosk_bad: 'Wrong employee number or PIN.', e_kiosk_locked: 'Too many tries. Punching is locked for 15 minutes. The scheduling agent was told.', e_kiosk_nopin: 'You have no PIN yet. Choose one in Présence+, under Account.',
    e_kiosk_code: 'Invalid or expired code.', e_too_many: 'Too many tries. Wait a minute.', e_kiosk_ticket: 'Timed out. Start again.', e_feature_locked: 'The Schedule module is not turned on for this residence.',
    e_net: 'No connection. Try again in a moment.', e_err: 'Something went wrong. Try again.', locked: 'Punching is not turned on for this residence.',
    unpaired: 'This tablet was removed. Pair it again.', secure: 'Secure kiosk · server time', lang: 'Français' },
};
const t = (key, v = {}) => (T[L][key] ?? key).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? '');
const loc = () => (L === 'en' ? 'en-CA' : 'fr-CA');
let skew = 0; // server clock - tablet clock
const now = () => new Date(Date.now() + skew);
const hm = d => { d = new Date(d); return L === 'en' ? d.toLocaleTimeString('en-CA', { hour: 'numeric', minute: '2-digit' }) : `${d.getHours()} h ${String(d.getMinutes()).padStart(2, '0')}`; };
const sameDay = (a, b) => new Date(a).toDateString() === new Date(b).toDateString();

const S = { view: 'load', me: null, emp: '', pin: '', who: null, done: null, err: '', busy: false, code: '' };
let idle = null;
const touch = () => { clearTimeout(idle); if (['pin', 'choose', 'done'].includes(S.view) || (S.view === 'emp' && S.emp)) idle = setTimeout(reset, S.view === 'done' ? 6000 : 25000); };
function reset() { Object.assign(S, { view: S.me ? 'emp' : 'pair', emp: '', pin: '', who: null, done: null, err: '' }); render(); }

async function api(method, url, body) {
  let r;
  try { r = await fetch(url, { method, headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined, credentials: 'same-origin', cache: 'no-store' }); }
  catch (e) { const er = new Error('net'); er.code = 'net'; throw er; }
  let j = {}; try { j = await r.json(); } catch (e) { /* empty */ }
  if (!r.ok) { const er = new Error(j.error || 'err'); er.code = j.error || 'err'; er.status = r.status; throw er; }
  return j;
}
const errOf = e => (T[L]['e_' + e.code] ? t('e_' + e.code) : t('e_err'));

async function boot() {
  try {
    const t0 = Date.now(), me = await api('GET', '/api/kiosk/me');
    skew = new Date(me.now) - (t0 + (Date.now() - t0) / 2);
    const was = S.me; S.me = me;
    if (!was || S.view === 'load' || S.view === 'pair') reset(); else render();
  } catch (e) {
    if (e.status === 401) { const had = !!S.me; S.me = null; Object.assign(S, { view: 'pair', err: had ? t('unpaired') : '' }); render(); }
    else if (S.view === 'load') { S.view = 'pair'; S.err = t('e_net'); render(); }
  }
}

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'clr', '0', 'del'];
const pad = () => `<div class="pad">${KEYS.map(x => x === 'clr' ? `<button class="key alt" data-k="clr">${esc(t('clear'))}</button>`
  : x === 'del' ? `<button class="key alt" data-k="del" aria-label="⌫"><svg viewBox="0 0 24 24"><path d="M21 5H9l-6 7 6 7h12zM18 9l-6 6M12 9l6 6"/></svg></button>` : `<button class="key" data-k="${x}">${x}</button>`).join('')}</div>`;

function side() {
  const n = now(), me = S.me || {};
  return `<aside class="side">
  <div class="brand">${me.logo ? `<img src="${esc(me.logo)}" alt="">` : `<span class="mark">P+</span>`}<div><b>${esc(me.residence || 'Présence+')}</b><span>${esc(me.name || '')}</span></div></div>
  <div class="clock"><b id="ck">${esc(hm(n))}</b><span id="cd">${esc(n.toLocaleDateString(loc(), { weekday: 'long', day: 'numeric', month: 'long' }))}</span></div>
  <div class="foot"><span><svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6zM9 12l2 2 4-4"/></svg>${esc(t('secure'))}</span><button class="lang" data-act="lang">${esc(t('lang'))}</button></div></aside>`;
}

function render() {
  touch();
  if (S.view === 'load') { k.innerHTML = '<div class="load"></div>'; return; }
  if (S.view === 'pair') {
    k.innerHTML = `${side()}<main class="main"><form class="card pair" id="fPair"><h1>${esc(t('pairT'))}</h1><p class="h">${esc(t('pairH'))}</p>
    <label class="lbl" for="pc">${esc(t('code'))}</label><input id="pc" class="code" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${esc(S.code)}" placeholder="ABCD-2345">
    ${S.err ? `<p class="err" role="alert">${esc(S.err)}</p>` : ''}<button class="go" ${S.busy ? 'disabled' : ''}>${esc(t('pairBtn'))}</button></form></main>`;
    return;
  }
  if (S.me && S.me.on === false) { k.innerHTML = `${side()}<main class="main"><div class="card"><h1>${esc(t('locked'))}</h1></div></main>`; return; }
  if (S.view === 'emp' || S.view === 'pin') {
    const pin = S.view === 'pin', v = pin ? S.pin : S.emp;
    k.innerHTML = `${side()}<main class="main"><div class="card entry">
    <div class="steps"><i class="${pin ? 'ok' : 'on'}"></i><i class="${pin ? 'on' : ''}"></i><i></i></div>
    <h1>${esc(pin ? t('pinT') : t('empT'))}</h1>
    <div class="disp${pin ? ' pin' : ''}${S.err ? ' shake' : ''}" aria-live="polite">${pin ? Array.from({ length: 6 }, (_, i) => `<i class="${i < v.length ? 'f' : ''}${i >= 4 ? ' opt' : ''}"></i>`).join('') : (v ? esc(v) : '<span class="ph">·····</span>')}</div>
    <p class="err" role="alert">${esc(S.err || '')}</p>
    ${pad()}
    <div class="acts">${pin ? `<button class="sec" data-act="back">${esc(t('back'))}</button>` : '<span></span>'}<button class="go" data-act="next" ${(pin ? v.length >= 4 : v.length >= 3) && !S.busy ? '' : 'disabled'}>${esc(t('next'))}</button></div></div></main>`;
    return;
  }
  if (S.view === 'choose') {
    const w = S.who, sh = w.shift, last = w.last;
    const lastTxt = last ? (sameDay(last.at, now()) ? t('last', { k: t(last.kind), t: hm(last.at) }) : t('lastDay', { k: t(last.kind), d: new Date(last.at).toLocaleDateString(loc(), { day: 'numeric', month: 'short' }), t: hm(last.at) })) : '';
    const b = kind => `<button class="pk ${kind}${w.next === kind ? ' sug' : ''}" data-act="punch" data-kind="${kind}" ${S.busy ? 'disabled' : ''}>
      <svg viewBox="0 0 24 24">${kind === 'in' ? '<path d="M10 17l5-5-5-5M15 12H3M14 4h5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-5"/>' : '<path d="M14 17l5-5-5-5M19 12H7M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5"/>'}</svg>
      <b>${esc(t(kind))}</b><span>${esc(t(kind + 'H'))}</span></button>`;
    k.innerHTML = `${side()}<main class="main"><div class="card choose">
    <div class="steps"><i class="ok"></i><i class="ok"></i><i class="on"></i></div>
    <h1>${esc(t('hello', { n: w.first }))}</h1>
    <p class="shift">${sh ? esc(t('shift', { q: t('q_' + sh.quart), a: hm(sh.start), b: hm(sh.end) })) : esc(t('noShift'))}</p>
    ${lastTxt ? `<p class="h">${esc(lastTxt)}</p>` : ''}
    <div class="pks">${b('in')}${b('out')}</div>
    <p class="err" role="alert">${esc(S.err || '')}</p>
    <div class="acts"><button class="sec" data-act="cancel">${esc(t('cancel'))}</button><span></span></div></div></main>`;
    return;
  }
  if (S.view === 'done') {
    const d = S.done, sh = d.shift;
    let note = '';
    if (sh && d.kind === 'in' && d.diff > 5) note = t('late', { t: hm(sh.start) });
    if (sh && d.kind === 'out' && d.diff > 15) note = t('early', { t: hm(sh.end) });
    k.innerHTML = `${side()}<main class="main"><div class="card done ${d.kind}" data-act="cancel">
    <div class="tick"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>
    <h1>${esc(d.dup ? t('dup') : d.kind === 'in' ? t('doneIn') : t('doneOut'))}</h1>
    <p class="big">${esc(hm(d.at))}</p><p class="who">${esc(S.who?.name || '')}</p>
    <p class="h">${esc(d.kind === 'in' ? t('byeIn') : t('byeOut'))}</p>${note ? `<p class="note">${esc(note)}</p>` : ''}
    <div class="bar"><i></i></div></div></main>`;
  }
}

async function next() {
  if (S.busy) return;
  if (S.view === 'emp') { if (S.emp.length < 3) return; S.view = 'pin'; S.pin = ''; S.err = ''; render(); return; }
  if (S.view === 'pin') {
    if (S.pin.length < 4) return;
    S.busy = true; S.err = ''; render();
    try { S.who = await api('POST', '/api/kiosk/identify', { empno: S.emp, pin: S.pin }); S.view = 'choose'; }
    catch (e) { S.err = errOf(e); S.pin = ''; if (e.status === 401) return boot(); if (['kiosk_locked', 'kiosk_nopin'].includes(e.code)) { S.view = 'emp'; S.emp = ''; } }
    finally { S.busy = false; render(); }
  }
}
async function punch(kind) {
  if (S.busy || !S.who) return;
  S.busy = true; S.err = ''; render();
  try { S.done = await api('POST', '/api/kiosk/punch', { ticket: S.who.ticket, kind }); S.view = 'done'; }
  catch (e) { if (e.code === 'kiosk_ticket') { reset(); S.err = errOf(e); } else S.err = errOf(e); if (e.status === 401 && e.code !== 'kiosk_ticket') return boot(); }
  finally { S.busy = false; render(); }
}
function key(x) {
  if (S.busy) return;
  const f = S.view === 'pin' ? 'pin' : 'emp', max = f === 'pin' ? 6 : 8;
  if (x === 'clr') S[f] = ''; else if (x === 'del') S[f] = S[f].slice(0, -1); else if (S[f].length < max) S[f] += x;
  S.err = ''; render();
}

k.addEventListener('click', e => {
  const kb = e.target.closest('[data-k]'); if (kb) return key(kb.dataset.k);
  const b = e.target.closest('[data-act]'); if (!b) return;
  const a = b.dataset.act;
  if (a === 'next') next();
  if (a === 'back') { S.view = 'emp'; S.pin = ''; S.err = ''; render(); }
  if (a === 'cancel') reset();
  if (a === 'punch') punch(b.dataset.kind);
  if (a === 'lang') { L = L === 'fr' ? 'en' : 'fr'; try { localStorage.setItem('pp-borne-lang', L); } catch (er) { /* private mode */ } document.documentElement.lang = L; render(); }
});
k.addEventListener('submit', async e => {
  if (e.target.id !== 'fPair') return;
  e.preventDefault();
  const code = document.getElementById('pc').value; S.code = code;
  S.busy = true; S.err = ''; render();
  try { await api('POST', '/api/kiosk/pair', { code }); S.code = ''; S.busy = false; await boot(); }
  catch (er) { S.busy = false; S.err = errOf(er); render(); }
});
document.addEventListener('keydown', e => {
  if (S.view === 'pair') return;
  if (/^\d$/.test(e.key)) key(e.key);
  else if (e.key === 'Backspace') key('del');
  else if (e.key === 'Enter') next();
  else if (e.key === 'Escape') reset();
});
// keep the clock live, and check every 5 minutes that the borne is still paired
setInterval(() => { const c = document.getElementById('ck'), d = document.getElementById('cd'); if (c) { const n = now(); c.textContent = hm(n); d.textContent = n.toLocaleDateString(loc(), { weekday: 'long', day: 'numeric', month: 'long' }); } }, 1000);
setInterval(() => { if (S.me && S.view === 'emp' && !S.emp) boot(); }, 5 * 60e3);
document.documentElement.lang = L;
render();
boot();
})();
