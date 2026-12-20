// Public privacy notice (Loi 25, art. 3.2 and 8; PIPEDA principle 4.8): who is responsible, what is kept, why, and people's rights.
(async () => {
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const el = document.getElementById('pv');
  let p;
  try { p = await (await fetch('/api/privacy')).json(); } catch (e) { el.innerHTML = '<p>Page indisponible pour le moment.</p>'; return; }
  const o = p.officer;
  el.innerHTML = `<div class="head"><div><h1>Politique de confidentialité</h1><p class="sub">${esc(p.org || 'Présence+')}${p.updatedAt ? ' · mise à jour le ' + esc(new Date(p.updatedAt).toLocaleDateString('fr-CA', { day: 'numeric', month: 'long', year: 'numeric' })) : ''}</p></div></div>
  <section class="sx-card"><h2>Responsable de la protection des renseignements personnels</h2>
   ${o.name ? `<p style="margin:0"><b>${esc(o.name)}</b>, ${esc(o.title)}<br>${o.email ? `<a href="mailto:${esc(o.email)}">${esc(o.email)}</a>` : ''}${o.phone ? ' · ' + esc(o.phone) : ''}</p>` : '<p class="mute" style="margin:0">À désigner par l’organisation.</p>'}
   <p class="small mute">Pour toute question, demande d’accès, de rectification ou plainte concernant vos renseignements personnels.</p></section>
  <section class="sx-card"><h2>Vos droits</h2><ul class="small" style="margin:0;padding-left:20px;line-height:1.6">
   <li><b>Accès et copie</b> : dans Présence+, ouvrez « Compte » puis « Télécharger mes renseignements » pour obtenir une copie dans un format structuré et couramment utilisé.</li>
   <li><b>Rectification</b> : demandez la correction d’un renseignement inexact à votre direction ou au responsable ci-dessus.</li>
   <li><b>Retrait du consentement et désindexation</b>, dans les limites prévues par la loi.</li>
   <li><b>Plainte</b> : au responsable ci-dessus, puis à la Commission d’accès à l’information du Québec (cai.gouv.qc.ca) ou au Commissariat à la protection de la vie privée du Canada (priv.gc.ca).</li></ul></section>
  <section class="sx-card"><h2>Comment vos renseignements sont protégés</h2><ul class="small" style="margin:0;padding-left:20px;line-height:1.6">
   <li>Accès selon le rôle : chaque personne ne voit que ce que son travail exige.</li>
   <li>Mots de passe et NIP conservés seulement sous forme d’empreinte (bcrypt).</li>
   <li>Spécimens de chèque et formulaires d’impôt chiffrés (AES-256-GCM).</li>
   <li>Connexions chiffrées (HTTPS) et journal de sécurité inaltérable, conservé ${p.retentionDays} jours au minimum.</li>
   <li>Aucune donnée de carte de paiement n’est recueillie ni conservée.</li>
   <li>Tout incident de confidentialité est consigné au registre et, s’il présente un risque de préjudice sérieux, déclaré à la Commission d’accès à l’information et aux personnes concernées.</li></ul></section>
  <section class="sx-card"><h2>Renseignements recueillis</h2><div class="sx-wrap" style="box-shadow:none"><table class="sx-table"><thead><tr><th>Catégorie</th><th>Renseignements</th><th>Fin</th><th>Conservation</th></tr></thead><tbody>
   ${p.inventory.map(r => `<tr><td><b>${esc(r.cat)}</b></td><td class="small">${esc(r.data)}</td><td class="small">${esc(r.why)}</td><td class="small">${esc(r.keep)}</td></tr>`).join('')}</tbody></table></div></section>`;
})();
