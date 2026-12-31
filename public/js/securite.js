// Présence+ security console (role 'securite'): overview, security journal, accounts, incident register, privacy.
// The analyst sees no sheet, no HR form and no file: only what is needed to watch over security.
(() => {
'use strict';
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const root = $('#sec');
const S = { tab: location.hash.slice(1) || 'apercu', me: null, sum: null, ev: null, evf: { family: '', min: '', q: '', from: '', to: '' }, open: null, acc: null, accq: '', inc: null, incEdit: null, chain: null, priv: null };

async function api(method, url, body) {
  const r = await fetch(url, { method, headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined, credentials: 'same-origin' });
  let j = {}; try { j = await r.json(); } catch (e) { /* empty */ }
  if (r.status === 401) { location.replace('/'); throw new Error('unauthenticated'); }
  if (!r.ok) { const e = new Error(j.error || 'http_' + r.status); e.code = j.error; throw e; }
  return j;
}
const toast = m => { const e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 2600); };
const fdt = s => { try { return new Date(s).toLocaleString('fr-CA', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit' }); } catch (e) { return ''; } };
const fd = s => { try { return new Date(s).toLocaleDateString('fr-CA', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return ''; } };
const ago = s => { if (!s) return 'jamais'; const d = (Date.now() - new Date(s)) / 864e5; return d < 1 ? 'aujourd’hui' : d < 2 ? 'hier' : `il y a ${Math.floor(d)} j`; };

const EV = {
  login_ok: 'Connexion réussie', login_fail: 'Échec de connexion', login_blocked: 'Connexion bloquée (trop d’essais)', login_disabled: 'Connexion d’un compte suspendu', logout: 'Déconnexion',
  session_invalid: 'Session invalide ou falsifiée', setup: 'Création du compte administrateur', pw_change: 'Mot de passe changé par la personne',
  access_denied: 'Accès refusé', rate_limited: 'Trop de tentatives', kiosk_pair_fail: 'Code de borne erroné', kiosk_locked: 'Borne bloquée', hire_flood: 'Trop d’inscriptions par code QR', hire_qr_new: 'Nouveau code QR d’embauche', hire_delete: 'Inscription d’embauche supprimée', auth0_link: 'Compte relié à Auth0',
  user_create: 'Compte créé', user_update: 'Compte modifié', user_delete: 'Compte supprimé', role_change: 'Rôle changé', pw_reset: 'Mot de passe réinitialisé par un gestionnaire',
  account_disabled: 'Compte suspendu', account_enabled: 'Compte réactivé', pin_reset: 'NIP réinitialisé', pin_lock: 'NIP bloqué (5 essais)', code_lock: 'Code de confirmation bloqué',
  kiosk_add: 'Borne ajoutée', kiosk_del: 'Borne supprimée', kiosk_pair: 'Borne associée',
  sensitive_file_open: 'Document du dossier d’embauche ouvert', sensitive_file_upload: 'Document du dossier d’embauche déposé', personal_export: 'Copie de ses renseignements téléchargée', data_encrypted: 'Documents chiffrés',
  card_data_refused: 'Numéro de carte de paiement refusé', sec_view: 'Consultation de la console', sec_export: 'Exportation du journal', sec_verify: 'Vérification de l’intégrité',
  incident_create: 'Incident inscrit au registre', incident_update: 'Incident mis à jour', privacy_update: 'Responsable de la protection modifié',
  server_error: 'Erreur du serveur', app_start: 'Démarrage du serveur', config_warning: 'Configuration à corriger',
};
const FAM = { auth: 'Connexions', access: 'Accès refusés', accounts: 'Comptes et NIP', devices: 'Bornes', privacy: 'Renseignements personnels', pci: 'Cartes de paiement (PCI)', console: 'Console de sécurité', system: 'Système' };
const SEV = { info: 'Info', warning: 'Attention', medium: 'Moyen', high: 'Élevé', critical: 'Critique' };
const sev = s => `<span class="sev sev-${esc(s)}">${esc(SEV[s] || s)}</span>`;
const ROLE = { admin: 'Administrateur', siege: 'Siège social', directeur: 'Direction', coordonnateur: 'Coordination', agent_horaire: 'Agente aux horaires', agente_admin: 'Agente administrative', chef_unite: 'Chef d’unité', chef_maint: 'Chef maintenance', employe: 'Employé', agence_proprio: 'Agence (propriétaire)', agence_employe: 'Agence (employé)', securite: 'Analyste sécurité' };
const FIND = {
  jwt_secret: ['Secret de session fort (JWT_SECRET, 32 caractères et plus)', 'Sans lui, une session pourrait être forgée.'],
  data_key: ['Clé de chiffrement des données (DATA_ENCRYPTION_KEY)', 'Chiffre les spécimens de chèque et formulaires d’impôt. Une clé dérivée est utilisée en attendant.'],
  log_key: ['Clé d’intégrité du journal (SECURITY_LOG_KEY)', 'Signe chaque événement du journal. Une clé dérivée est utilisée en attendant.'],
  https: ['Mode production (HTTPS, témoins sécurisés, HSTS)', 'NODE_ENV=production.'],
  db_tls: ['Connexion chiffrée et vérifiée à la base de données', 'Réglez DATABASE_SSL=true (certificat vérifié) ou sslmode=require dans DATABASE_URL.'],
  db_managed: ['Base PostgreSQL gérée (sauvegardes, chiffrement au repos)', 'La base intégrée PGlite convient à une démonstration seulement.'],
  demo_off: ['Mode démonstration désactivé', 'Les comptes de démonstration ont tous le mot de passe demo1234.'],
  region_ca: ['Données hébergées au Canada', 'Loi 25, art. 17 : une évaluation des facteurs relatifs à la vie privée est requise avant de communiquer des renseignements hors du Québec. Réglez DATA_REGION ou choisissez la région yul / yyz.'],
  privacy_officer: ['Responsable de la protection des renseignements personnels désigné', 'Loi 25, art. 3.1 : son titre et ses coordonnées doivent être publiés.'],
};

/* ---------- shell ---------- */
const TABS = [['apercu', 'Vue d’ensemble'], ['journal', 'Journal de sécurité'], ['comptes', 'Comptes et accès'], ['incidents', 'Registre des incidents'], ['confid', 'Confidentialité']];
const shield = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>';
function shell(inner) {
  root.innerHTML = `<header class="sx-top"><span class="brand">${shield}Présence+ · Sécurité</span><nav aria-label="Sections">${TABS.map(([k, l]) => `<button data-tab="${k}"${S.tab === k ? ' aria-current="page"' : ''}>${esc(l)}</button>`).join('')}</nav>
  <span class="who">${esc(S.me?.name || '')}<button class="btn s" data-act="tour">Tutoriel</button><button class="btn s" data-act="logout">Se déconnecter</button></span></header><main class="sx-main">${inner}</main>`;
}
async function go(tab) { S.tab = tab; history.replaceState(null, '', '#' + tab); await render(); }

async function render() {
  try {
    if (!S.me) S.me = await api('GET', '/api/security/me');
    if (S.tab === 'apercu') return await vOverview();
    if (S.tab === 'journal') return await vJournal();
    if (S.tab === 'comptes') return await vAccounts();
    if (S.tab === 'incidents') return await vIncidents();
    if (S.tab === 'confid') return await vPrivacy();
    S.tab = 'apercu'; return render();
  } catch (e) { if (e.code === 'forbidden') { location.replace('/'); return; } if (e.message !== 'unauthenticated') { shell(`<p class="mute">Impossible de charger cette section (${esc(e.code || e.message)}).</p>`); } }
}

/* ---------- overview ---------- */
async function vOverview() {
  const s = S.sum = await api('GET', '/api/security/summary');
  const k = s.last24, bad = s.findings.filter(f => !f.ok);
  const days = []; for (let i = 13; i >= 0; i--) { const d = new Date(Date.now() - i * 864e5); days.push(d.toISOString().slice(0, 10)); }
  const by = Object.fromEntries(s.byDay.map(d => [d.day, d])), max = Math.max(1, ...s.byDay.map(d => d.logins + d.fails + d.denied));
  const h = v => `${Math.round(v / max * 110)}px`;
  shell(`<div class="head"><div><h1>Vue d’ensemble</h1><p class="sub">Dernières 24 heures · ${s.total.toLocaleString('fr-CA')} événements au journal depuis le ${esc(fd(s.since))} · conservés ${s.retentionDays} jours au minimum</p></div>
  <button class="btn p" data-act="verify">${shield.replace('<svg', '<svg class="i" style="width:18px;height:18px"')}Vérifier l’intégrité du journal</button></div>
  <div id="chain">${chainHtml()}</div>
  <div class="sx-kpis">
   <div class="sx-kpi"><b>${k.logins}</b><span>Connexions réussies</span></div>
   <div class="sx-kpi ${k.fails ? 'warn' : ''}"><b>${k.fails}</b><span>Échecs de connexion</span></div>
   <div class="sx-kpi ${k.denied ? 'warn' : ''}"><b>${k.denied}</b><span>Accès refusés</span></div>
   <div class="sx-kpi ${k.blocked ? 'bad' : ''}"><b>${k.blocked}</b><span>Connexions bloquées</span></div>
   <div class="sx-kpi ${k.high ? 'bad' : ''}"><b>${k.high}</b><span>Événements élevés ou critiques</span></div>
   <div class="sx-kpi ${s.openIncidents ? 'bad' : ''}"><b>${s.openIncidents}</b><span>Incidents ouverts</span></div>
  </div>
  <div class="sx-grid"><div>
   <section class="sx-card"><h2>Activité des 14 derniers jours</h2><div class="sx-bars" role="img" aria-label="Connexions, échecs et accès refusés par jour">${days.map(d => { const x = by[d] || { logins: 0, fails: 0, denied: 0 }; return `<div title="${esc(d)} : ${x.logins} connexions, ${x.fails} échecs, ${x.denied} refus"><span class="l" style="height:${h(x.logins)}"></span><span class="f" style="height:${h(x.fails)}"></span><span class="d" style="height:${h(x.denied)}"></span><small>${+d.slice(8)}</small></div>`; }).join('')}</div>
    <div class="sx-leg"><span><i style="background:var(--accSoft)"></i>Connexions</span><span><i style="background:#e69a2e"></i>Échecs</span><span><i style="background:var(--danger)"></i>Accès refusés</span></div></section>
   <section class="sx-card"><h2>Adresses IP avec des échecs (7 jours)</h2>${s.ips.length ? `<table class="sx-table"><thead><tr><th>Adresse IP</th><th>Échecs</th><th>Dernier</th><th></th></tr></thead><tbody>${s.ips.map(r => `<tr><td class="sx-mono">${esc(r.ip)}</td><td>${r.n}</td><td>${esc(fdt(r.last))}</td><td><button class="btn s" data-act="ipev" data-ip="${esc(r.ip)}">Voir</button></td></tr>`).join('')}</tbody></table>` : '<p class="mute small">Aucun échec.</p>'}</section>
   <section class="sx-card"><h2>Comptes visés par des échecs (7 jours)</h2>${s.tried.length ? `<table class="sx-table"><thead><tr><th>Nom d’utilisateur essayé</th><th>Échecs</th><th>Dernier</th></tr></thead><tbody>${s.tried.map(r => `<tr><td class="sx-mono">${esc(r.username)}</td><td>${r.n}</td><td>${esc(fdt(r.last))}</td></tr>`).join('')}</tbody></table>` : '<p class="mute small">Aucun.</p>'}</section>
  </div><div>
   <section class="sx-card"><h2>Points de contrôle <span class="small mute">${bad.length ? bad.length + ' à corriger' : 'tout est conforme'}</span></h2><div class="sx-find">${s.findings.sort((a, b) => a.ok - b.ok).map(f => `<div class="${f.ok ? 'ok' : 'no'}"><i>${f.ok ? '✓' : '!'}</i><span><b>${esc(FIND[f.id]?.[0] || f.id)}</b>${f.ok ? '' : `<p>${esc(FIND[f.id]?.[1] || '')}</p>`}</span>${f.ok ? '' : sev(f.level)}</div>`).join('')}</div></section>
   <section class="sx-card"><h2>Ce que la console ne montre pas</h2><p class="small mute" style="margin:0">Par principe du moindre privilège, l’analyste sécurité ne voit aucune feuille de temps, aucun formulaire RH, aucun dossier d’embauche ni horaire. Chaque consultation de cette console est elle-même inscrite au journal.</p></section>
  </div></div>`);
}
function chainHtml() {
  const c = S.chain;
  if (!c) return `<div class="sx-note">Le journal est chaîné : chaque événement est signé (HMAC-SHA256) avec l’empreinte du précédent. La base refuse toute modification ou suppression. Lancez la vérification pour confirmer qu’aucune ligne n’a été altérée.</div>`;
  return `<section class="sx-card"><div class="sx-chain">${c.ok ? `<span class="big ok">✓ Journal intact</span>` : `<span class="big no">✕ Altération détectée</span>`}<span class="mute small">${c.rows.toLocaleString('fr-CA')} événements vérifiés · ${esc(fdt(c.checkedAt))}${c.first && !c.first.genesis ? ' · les événements plus anciens que la durée de conservation ont été retirés' : ''}</span></div>
  ${c.problems.length ? `<table class="sx-table" style="margin-top:10px"><thead><tr><th>Événement</th><th>Date</th><th>Problème</th></tr></thead><tbody>${c.problems.map(p => `<tr><td>#${esc(p.id)}</td><td>${esc(fdt(p.at))}</td><td>${p.problem === 'row_altered' ? 'Contenu modifié après coup' : 'Chaîne rompue : un événement a été retiré ou inséré avant celui-ci'}</td></tr>`).join('')}</tbody></table>` : ''}</section>`;
}

/* ---------- journal ---------- */
const evQuery = (extra = {}) => { const f = { ...S.evf, ...extra }; return new URLSearchParams(Object.entries(f).filter(([, v]) => v)).toString(); };
// more: the next page; cached: draw again what is already loaded (opening a row)
async function vJournal(more, cached) {
  if (!cached || !S.ev) {
    const r = await api('GET', '/api/security/events?' + evQuery(more ? { before: S.ev.items[S.ev.items.length - 1].id } : {}));
    S.ev = more ? { ...r, items: [...S.ev.items, ...r.items] } : r;
  }
  const f = S.evf;
  shell(`<div class="head"><div><h1>Journal de sécurité</h1><p class="sub">Inaltérable et chaîné. Les mots de passe et les NIP n’y figurent jamais.</p></div><a class="btn" href="/api/security/events?${esc(evQuery({ format: 'csv' }))}" download>Exporter en CSV</a></div>
  <form class="sx-filters" id="fEv">
   <label>Famille<select name="family"><option value="">Toutes</option>${Object.entries(FAM).map(([k, l]) => `<option value="${k}"${f.family === k ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select></label>
   <label>Gravité<select name="min"><option value="">Toutes</option><option value="warning"${f.min === 'warning' ? ' selected' : ''}>Attention et plus</option><option value="high"${f.min === 'high' ? ' selected' : ''}>Élevée et critique</option></select></label>
   <label>Du<input type="date" name="from" value="${esc(f.from)}"></label><label>Au<input type="date" name="to" value="${esc(f.to)}"></label>
   <label>Recherche<input name="q" value="${esc(f.q)}" placeholder="Nom, IP, chemin…" maxlength="80"></label>
   ${f.ip ? `<label>Adresse IP<input name="ip" value="${esc(f.ip)}"></label>` : ''}
   <button class="btn p">Filtrer</button>${Object.values(f).some(Boolean) ? '<button class="btn" type="button" data-act="evclear">Effacer</button>' : ''}</form>
  <div class="sx-wrap">${S.ev.items.length ? `<table class="sx-table"><thead><tr><th>#</th><th>Date</th><th>Gravité</th><th>Événement</th><th>Qui</th><th>Adresse IP</th><th>Chemin</th></tr></thead><tbody>
  ${S.ev.items.map(e => `<tr class="clk" data-act="evopen" data-id="${esc(e.id)}"><td class="sx-mono">${esc(e.id)}</td><td style="white-space:nowrap">${esc(fdt(e.at))}</td><td>${sev(e.severity)}</td><td>${esc(EV[e.event] || e.event)}${e.meta?.username && !e.actorName ? ` <span class="mute">· ${esc(e.meta.username)}</span>` : ''}</td><td>${esc(e.actorName || '—')}${e.actorRole ? `<br><span class="small mute">${esc(ROLE[e.actorRole] || e.actorRole)}</span>` : ''}</td><td class="sx-mono">${esc(e.ip || '—')}</td><td class="sx-mono small">${esc(e.method)} ${esc(e.path)}</td></tr>
  ${S.open === e.id ? `<tr class="sx-det"><td colspan="7"><pre>${esc(JSON.stringify({ evenement: e.event, cible: e.targetType ? e.targetType + ' ' + e.targetId : undefined, statut: e.status ?? undefined, navigateur: e.ua || undefined, details: e.meta, empreinte: e.hash }, null, 2))}</pre></td></tr>` : ''}`).join('')}</tbody></table>` : '<p class="sx-empty">Aucun événement pour ces filtres.</p>'}</div>
  ${S.ev.more ? '<p style="text-align:center;margin-top:14px"><button class="btn" data-act="evmore">Afficher plus</button></p>' : ''}`);
}

/* ---------- accounts ---------- */
async function vAccounts(cached) {
  const r = cached && S.acc ? S.acc : (S.acc = await api('GET', '/api/security/accounts'));
  const q = S.accq.toLowerCase(), items = r.items.filter(u => !q || (u.name + ' ' + u.username + ' ' + (ROLE[u.role] || '') + ' ' + u.residence + ' ' + u.agency).toLowerCase().includes(q));
  const dormant = r.items.filter(u => !u.disabledAt && (!u.lastLogin || Date.now() - new Date(u.lastLogin) > 90 * 864e5)).length;
  const priv = r.items.filter(u => ['admin', 'directeur', 'siege', 'agente_admin', 'securite'].includes(u.role) && !u.disabledAt).length;
  shell(`<div class="head"><div><h1>Comptes et accès</h1><p class="sub">Revue des accès (PCI-DSS 7.2.4 · Loi 25, art. 10) : qui a accès, depuis quand, et la dernière connexion. Aucun renseignement du dossier d’employé n’est affiché.</p></div></div>
  ${r.demo ? '<div class="sx-note"><b>Mode démonstration actif.</b> Tous les comptes de démonstration partagent le mot de passe demo1234 : désactivez le mode démo avant d’y mettre de vraies données.</div>' : ''}
  <div class="sx-kpis"><div class="sx-kpi"><b>${r.items.length}</b><span>Comptes</span></div><div class="sx-kpi"><b>${priv}</b><span>Comptes à privilèges élevés</span></div><div class="sx-kpi ${dormant ? 'warn' : ''}"><b>${dormant}</b><span>Inactifs depuis 90 jours ou jamais connectés</span></div><div class="sx-kpi ${r.items.some(u => u.disabledAt) ? 'bad' : ''}"><b>${r.items.filter(u => u.disabledAt).length}</b><span>Comptes suspendus</span></div></div>
  <form class="sx-filters" id="fAcc"><label>Recherche<input name="q" value="${esc(S.accq)}" placeholder="Nom, rôle, résidence…"></label><button class="btn p">Chercher</button></form>
  <div class="sx-wrap"><table class="sx-table"><thead><tr><th>Personne</th><th>Rôle</th><th>Rattachement</th><th>Dernière connexion</th><th>Échecs 30 j</th><th>Refus 30 j</th><th>État</th><th></th></tr></thead><tbody>
  ${items.map(u => `<tr><td><b>${esc(u.name)}</b><br><span class="sx-mono mute">${esc(u.username)}</span></td><td>${esc(ROLE[u.role] || u.role)}</td><td class="small">${esc(u.residence || u.agency || '—')}</td><td class="small">${u.lastLogin ? esc(fdt(u.lastLogin)) + `<br><span class="mute">${esc(ago(u.lastLogin))}</span>` : '<span class="mute">jamais</span>'}</td>
   <td>${u.fails30 ? `<span class="sev sev-warning">${u.fails30}</span>` : '0'}</td><td>${u.denied30 ? `<span class="sev sev-warning">${u.denied30}</span>` : '0'}</td>
   <td class="small">${u.disabledAt ? `<span class="sev sev-high">Suspendu</span><br><span class="mute">${esc(u.disabledReason)}</span>` : u.pinLocked ? '<span class="sev sev-warning">NIP bloqué</span>' : '<span class="mute">Actif</span>'}</td>
   <td style="white-space:nowrap">${u.role === 'admin' || u.id === S.me.id ? '' : u.disabledAt ? `<button class="btn s" data-act="enable" data-id="${esc(u.id)}">Réactiver</button>` : `<button class="btn s d" data-act="disable" data-id="${esc(u.id)}">Suspendre</button>`} <button class="btn s" data-act="actorev" data-id="${esc(u.id)}">Journal</button></td></tr>
   ${S.dis === u.id ? `<tr class="sx-det"><td colspan="8"><form id="fDis" class="sx-filters" style="margin:4px 0"><label style="flex:1;min-width:260px">Raison de la suspension de ${esc(u.name)} (inscrite au journal ; la session est coupée sur-le-champ)<input id="disReason" name="reason" required maxlength="300" placeholder="Ex. : mot de passe possiblement divulgué"></label><button class="btn d">Suspendre le compte</button><button type="button" class="btn" data-act="discancel">Annuler</button></form></td></tr>` : ''}`).join('')}
  </tbody></table></div>`);
}

/* ---------- incident register (Loi 25, art. 3.8) ---------- */
const KIND = { acces: 'Accès non autorisé', utilisation: 'Utilisation non autorisée', communication: 'Communication non autorisée', perte: 'Perte de renseignements', autre: 'Autre atteinte à la protection' };
const RISK = { a_evaluer: 'À évaluer', faible: 'Risque faible', serieux: 'Risque de préjudice sérieux' };
const STAT = { ouvert: 'Ouvert', en_cours: 'En traitement', clos: 'Clos' };
async function vIncidents() {
  const r = S.inc = await api('GET', '/api/security/incidents');
  const ed = S.incEdit;
  shell(`<div class="head"><div><h1>Registre des incidents de confidentialité</h1><p class="sub">Loi 25, art. 3.5 à 3.8 et Règlement sur les incidents de confidentialité · LPRPDE, art. 10.1 (atteintes aux mesures de sécurité). Conservé 5 ans après la fermeture ; aucun incident ne peut être effacé.</p></div>${ed ? '' : '<button class="btn p" data-act="incnew">Inscrire un incident</button>'}</div>
  ${ed ? incForm(ed) : ''}
  <div class="sx-wrap">${r.items.length ? `<table class="sx-table sx-inv"><thead><tr><th>Référence</th><th>Incident</th><th>Découvert le</th><th>Type</th><th>Risque</th><th>Avis CAI</th><th>Avis aux personnes</th><th>État</th></tr></thead><tbody>
  ${r.items.map(i => `<tr class="clk" data-act="incedit" data-id="${esc(i.id)}"><td class="sx-mono">${esc(i.ref)}</td><td><b>${esc(i.title)}</b>${i.people != null ? `<br><span class="small mute">${i.people} personne(s) visée(s)</span>` : ''}</td><td>${esc(i.discoveredAt)}</td><td class="small">${esc(KIND[i.kind])}</td>
   <td>${i.risk === 'serieux' ? '<span class="sev sev-high">Sérieux</span>' : i.risk === 'faible' ? '<span class="sev sev-info">Faible</span>' : '<span class="sev sev-warning">À évaluer</span>'}</td>
   <td class="small">${i.risk === 'serieux' ? (i.caiAt ? esc(i.caiAt) : '<span class="sev sev-high">À faire</span>') : '<span class="mute">—</span>'}</td><td class="small">${i.risk === 'serieux' ? (i.peopleAt ? esc(i.peopleAt) : '<span class="sev sev-high">À faire</span>') : '<span class="mute">—</span>'}</td><td>${esc(STAT[i.status])}</td></tr>`).join('')}</tbody></table>` : '<p class="sx-empty">Aucun incident inscrit. Tout incident de confidentialité doit y être consigné, même lorsque le risque est faible.</p>'}</div>`);
}
function incForm(i) {
  const o = (m, v) => Object.entries(m).map(([k, l]) => `<option value="${k}"${v === k ? ' selected' : ''}>${esc(l)}</option>`).join('');
  return `<form class="sx-card" id="fInc"><h2>${i.id ? esc(i.ref) + ' · modifier' : 'Nouvel incident'}<button type="button" class="btn s" data-act="inccancel">Fermer</button></h2><div class="sx-form">
  <label class="full">Titre<input name="title" required maxlength="160" value="${esc(i.title || '')}" placeholder="Ex. : formulaire envoyé à la mauvaise résidence"></label>
  <label>Découvert le<input type="date" name="discoveredAt" required value="${esc(i.discoveredAt || new Date().toISOString().slice(0, 10))}"></label><label>Survenu le (si connu)<input type="date" name="occurredAt" value="${esc(i.occurredAt || '')}"></label>
  <label>Type d’incident<select name="kind">${o(KIND, i.kind || 'acces')}</select></label><label>Nombre de personnes visées<input type="number" min="0" name="people" value="${esc(i.people ?? '')}"></label>
  <label class="full">Description des circonstances<textarea name="description" maxlength="4000">${esc(i.description || '')}</textarea></label>
  <label class="full">Renseignements visés<input name="dataTypes" maxlength="400" value="${esc(i.dataTypes || '')}" placeholder="Ex. : nom, numéro d’employé, horaire"></label>
  <label>Évaluation du risque de préjudice sérieux<select name="risk">${o(RISK, i.risk || 'a_evaluer')}</select></label><label>État<select name="status">${o(STAT, i.status || 'ouvert')}</select></label>
  <label class="full">Motifs de l’évaluation (sensibilité, conséquences, probabilité d’utilisation malveillante)<textarea name="riskWhy" maxlength="2000">${esc(i.riskWhy || '')}</textarea></label>
  <label>Avis à la Commission d’accès à l’information le<input type="date" name="caiAt" value="${esc(i.caiAt || '')}"></label><label>Avis aux personnes concernées le<input type="date" name="peopleAt" value="${esc(i.peopleAt || '')}"></label>
  <label class="full">Mesures prises pour diminuer le risque et éviter que cela se reproduise<textarea name="measures" maxlength="4000">${esc(i.measures || '')}</textarea></label>
  ${i.id ? '<label class="full">Note sur cette modification<input name="note" maxlength="400"></label>' : ''}
  </div><div class="sx-note small">Si le risque est sérieux, la Commission d’accès à l’information et les personnes concernées doivent être avisées avec diligence (Loi 25, art. 3.5). Au fédéral, une atteinte présentant un risque réel de préjudice grave se déclare aussi au Commissariat à la protection de la vie privée (LPRPDE, art. 10.1).</div>
  ${i.history?.length ? `<p class="small mute">${i.history.map(h => `${esc(fdt(h.at))} · ${esc(h.by)} · ${h.action === 'create' ? 'inscrit' : 'modifié' + (h.fields?.length ? ' (' + esc(h.fields.join(', ')) + ')' : '')}${h.note ? ' : ' + esc(h.note) : ''}`).join('<br>')}</p>` : ''}
  <p><button class="btn p">${i.id ? 'Enregistrer' : 'Inscrire au registre'}</button></p></form>`;
}

/* ---------- privacy ---------- */
async function vPrivacy() {
  const p = S.priv = await api('GET', '/api/privacy'), o = p.officer;
  shell(`<div class="head"><div><h1>Confidentialité</h1><p class="sub">Responsable de la protection des renseignements personnels (Loi 25, art. 3.1) et inventaire des renseignements conservés. La page publique est à <a href="/confidentialite" target="_blank" rel="noopener">/confidentialite</a>.</p></div></div>
  <div class="sx-grid"><form class="sx-card" id="fPriv"><h2>Responsable de la protection</h2><div class="sx-form">
   <label class="full">Organisation<input name="org" maxlength="120" value="${esc(p.org)}" placeholder="Ex. : Excelsoins"></label>
   <label>Nom<input name="name" maxlength="80" value="${esc(o.name)}"></label><label>Titre<input name="title" maxlength="120" value="${esc(o.title)}"></label>
   <label>Courriel<input type="email" name="email" maxlength="120" value="${esc(o.email)}"></label><label>Téléphone<input name="phone" maxlength="40" value="${esc(o.phone)}"></label>
   </div><p class="small mute">Par défaut, c’est la personne ayant la plus haute autorité de l’entreprise. Cette fonction peut être déléguée par écrit.</p><p><button class="btn p">Enregistrer et publier</button></p></form>
   <section class="sx-card"><h2>Exigences couvertes par l’application</h2><table class="sx-table"><tbody>
    <tr><td><b>Loi 25</b></td><td class="small">Responsable désigné et publié · politique publique · registre des incidents · copie des renseignements (portabilité) · chiffrement des documents sensibles · journal des accès aux dossiers</td></tr>
    <tr><td><b>LPRPDE</b></td><td class="small">Accès de la personne à ses renseignements · mesures de sécurité · registre des atteintes conservé 24 mois et plus</td></tr>
    <tr><td><b>PCI-DSS</b></td><td class="small">Aucune donnée de carte conservée (refus automatique) · journal d’audit inaltérable conservé 12 mois · revue des accès · en-têtes de sécurité et TLS</td></tr>
   </tbody></table></section></div>
  <section class="sx-card"><h2>Inventaire des renseignements personnels</h2><div class="sx-wrap" style="box-shadow:none"><table class="sx-table"><thead><tr><th>Catégorie</th><th>Renseignements</th><th>Fin</th><th>Qui y a accès</th><th>Conservation</th></tr></thead><tbody>${p.inventory.map(r => `<tr><td><b>${esc(r.cat)}</b></td><td class="small">${esc(r.data)}</td><td class="small">${esc(r.why)}</td><td class="small">${esc(r.who)}</td><td class="small">${esc(r.keep)}</td></tr>`).join('')}</tbody></table></div></section>`);
}

/* ---------- events ---------- */
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-tab],[data-act]');
  if (!b) return;
  if (b.dataset.tab) return go(b.dataset.tab);
  const a = b.dataset.act;
  try {
    if (a === 'tour' && TR) return tourOpen();
    if (a === 'logout') { await fetch('/api/logout', { method: 'POST' }); location.replace('/'); }
    if (a === 'verify') { b.disabled = true; S.chain = await api('POST', '/api/security/verify'); $('#chain').innerHTML = chainHtml(); b.disabled = false; toast(S.chain.ok ? 'Journal intact' : 'Altération détectée'); }
    if (a === 'ipev') { S.evf = { ip: b.dataset.ip }; S.open = null; go('journal'); }
    if (a === 'actorev') { S.evf = { actor: b.dataset.id }; S.open = null; go('journal'); }
    if (a === 'evopen') { S.open = S.open === b.dataset.id ? null : b.dataset.id; const y = scrollY; await vJournal(false, true); scrollTo(0, y); }
    if (a === 'evmore') { const y = scrollY; await vJournal(true); scrollTo(0, y); }
    if (a === 'evclear') { S.evf = {}; go('journal'); }
    if (a === 'disable') { S.dis = b.dataset.id; await vAccounts(true); $('#disReason')?.focus(); }
    if (a === 'discancel') { S.dis = null; vAccounts(true); }
    if (a === 'enable') { await api('POST', `/api/security/accounts/${encodeURIComponent(b.dataset.id)}/enable`); toast('Compte réactivé'); vAccounts(); }
    if (a === 'incnew') { S.incEdit = {}; vIncidents(); }
    if (a === 'incedit') { S.incEdit = S.inc.items.find(x => x.id === b.dataset.id) || null; await vIncidents(); scrollTo(0, 0); }
    if (a === 'inccancel') { S.incEdit = null; vIncidents(); }
  } catch (er) { toast(errMsg(er)); }
});
const ERR = { reason_required: 'Une raison est requise.', required: 'Le titre et la date de découverte sont requis.', inc_notify_first: 'Un incident à risque sérieux ne peut être clos avant les avis à la Commission et aux personnes concernées.', inc_assess_first: 'Évaluez le risque avant de clore l’incident.', bad_email: 'Courriel invalide.', forbidden: 'Action non permise.' };
const errMsg = e => ERR[e.code] || 'Une erreur est survenue.';

document.addEventListener('submit', async e => {
  const f = e.target; e.preventDefault();
  const v = Object.fromEntries(new FormData(f));
  try {
    if (f.id === 'fEv') { S.evf = Object.fromEntries(Object.entries(v).filter(([, x]) => x)); S.open = null; return vJournal(); }
    if (f.id === 'fAcc') { S.accq = v.q || ''; return vAccounts(true); }
    if (f.id === 'fDis') { await api('POST', `/api/security/accounts/${encodeURIComponent(S.dis)}/disable`, { reason: v.reason }); S.dis = null; toast('Compte suspendu : la session est coupée'); return vAccounts(); }
    if (f.id === 'fInc') {
      const i = S.incEdit;
      if (i?.id) await api('PUT', `/api/security/incidents/${encodeURIComponent(i.id)}`, v); else await api('POST', '/api/security/incidents', v);
      S.incEdit = null; toast(i?.id ? 'Incident mis à jour' : 'Incident inscrit au registre'); return vIncidents();
    }
    if (f.id === 'fPriv') { await api('PUT', '/api/security/privacy', v); toast('Responsable de la protection publié'); return vPrivacy(); }
  } catch (er) { toast(errMsg(er)); }
});

/* ---------- the first-login tutorial (the same one as in the app, see tour.mjs) ---------- */
let TR = null, TX = null;
const dot = d => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
function tourSteps() {
  const fr = k => TX.LABELS[k][0], n1 = (S.me?.name || '').split(' ')[0];
  const head = (t, l) => `<div class="tu-h"><div><h2 id="tuT">${esc(t)}</h2>${l ? `<p>${esc(l)}</p>` : ''}</div></div>`;
  const pics = ['M7 11V8a5 5 0 0 1 10 0v3M5 11h14v9H5z', 'M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12zM12 9.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z', 'M9 12l2 2 4-4M12 21s8-3.500 8-9.500V5l-8-3-8 3v6.500C4 17.500 12 21 12 21z'];
  const steps = [
    { html: head(fr('rules')) + `<ul class="tu-r">${TX.SECURITY.rules.map(([b, d], i) => `<li><span class="tu-v">${dot(pics[i])}</span><span><b>${esc(b)}</b><span>${esc(d)}</span></span></li>`).join('')}</ul>`, go: () => S.tab !== 'apercu' && go('apercu') },
    ...TABS.map(([k, l]) => ({ html: head(l) + `<p class="tu-say">${esc(TX.SECURITY.tabs[k])}</p>`, go: () => S.tab !== k && go(k).then(() => TR.refresh()), target: () => [$(`.sx-top [data-tab="${k}"]`)] })),
    { next: fr('finish'), go: () => S.tab !== 'apercu' && go('apercu').then(() => TR.refresh()), target: () => [$('[data-act=tour]')], html: head(fr('end').replace('{n}', n1), 'Commencez par la vue d’ensemble. Le bouton « Tutoriel », en haut, rouvre ces explications.') },
  ];
  return [{ next: fr('start'), wide: true, html: `<div class="tu-hero" aria-hidden="true">${shield.replace('<svg', '<svg class="tu-lg" style="color:#fff"')}</div><h2 id="tuT" class="tu-big">${esc(fr('hi').replace('{n}', n1))}</h2><p class="tu-role">${esc(TX.ROLE.securite[0])}</p><p class="tu-sub">${steps.length} étapes courtes pour comprendre l’essentiel.</p>` }, ...steps];
}
function tourOpen() {
  TR.open({ steps: tourSteps(), labels: Object.fromEntries(['next', 'back', 'skip', 'of'].map(k => [k, TX.LABELS[k][0]])),
    onEnd: () => { S.me.tour = true; api('POST', '/api/me/tour').catch(() => {}); if (S.tab !== 'apercu') go('apercu'); } });
}

render().then(async () => {
  [TR, TX] = await Promise.all([import('/js/tour.mjs'), import('/js/tour-text.mjs')]);
  if (S.me && !S.me.tour) tourOpen();
});
})();
