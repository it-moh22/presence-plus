// The page a new employee opens with the residence's hiring QR code: they create their account, which then waits for
// the agente administrative's approval. Username: first name, last name and birth month (shown as they type).
(() => {
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const D = {
    fr: {
      title: 'Créer mon compte', sub: 'Bienvenue à {r}. Créez votre compte Présence+ pour remplir votre dossier d’embauche et suivre vos formations.',
      bad: 'Ce code QR n’est plus valide. Demandez le nouveau code à l’agente administrative.', you: 'Vous', first: 'Prénom', last: 'Nom de famille',
      month: 'Mois de naissance', monthH: 'Sert seulement à créer votre nom d’utilisateur.', pick: 'Choisir…', phone: 'Téléphone', email: 'Courriel', opt: '(facultatif)',
      account: 'Votre compte', userL: 'Votre nom d’utilisateur', userWait: 'Écrivez votre prénom, votre nom et votre mois de naissance.',
      pw: 'Mot de passe', pw2: 'Confirmez le mot de passe', pwH: 'Au moins 8 caractères.', pwHa0: 'Au moins 8 caractères, avec une majuscule, une minuscule et un chiffre.',
      consent: 'J’accepte que {r} conserve ces renseignements pour créer mon compte et mon dossier d’employé. Ils ne servent à rien d’autre. ', privacy: 'Politique de confidentialité',
      send: 'Créer mon compte', sending: 'Création…', doneT: 'Compte créé', doneH: 'Votre compte attend l’approbation de l’agente administrative.', keep: 'Notez votre nom d’utilisateur',
      next: 'Ensuite :', s1: 'L’agente administrative approuve votre compte.', s2: 'Connectez-vous avec ce nom d’utilisateur et votre mot de passe.',
      s2a0: 'Connectez-vous avec ce nom d’utilisateur et votre mot de passe. La première fois, vous ajouterez un code de sécurité sur votre téléphone.',
      s3: 'Remplissez votre dossier d’embauche et regardez les capsules de formation obligatoires.', goLogin: 'Aller à la connexion',
      e_mismatch: 'Les deux mots de passe ne sont pas pareils.', e_hire_name: 'Écrivez votre prénom et votre nom.', e_hire_month: 'Choisissez votre mois de naissance.',
      e_hire_phone: 'Écrivez un numéro de téléphone canadien à 10 chiffres, par exemple (514) 555-1234.', e_hire_email: 'Écrivez une adresse courriel valide, par exemple nom@exemple.com.', e_email: 'Ce courriel n’est pas valide.', e_weak_password: 'Le mot de passe doit avoir au moins 8 caractères.',
      e_hire_consent: 'Cochez la case pour accepter.', e_a0_password: 'Mot de passe trop faible : utilisez au moins 8 caractères, avec une majuscule, une minuscule et un chiffre.',
      e_username_taken: 'Ce nom d’utilisateur vient d’être pris. Réessayez.',
      e_a0_username: 'Auth0 refuse ce nom d’utilisateur (il est sans doute trop long pour les réglages actuels). Avertissez l’agente administrative.',
      e_a0_email: 'Auth0 exige un courriel pour ce compte. Avertissez l’agente administrative.',
      e_a0_config: 'La création de compte n’est pas encore bien configurée. Avertissez l’agente administrative.',
      e_a0_error: 'Auth0 a refusé la création du compte. Avertissez l’agente administrative.', e_too_many_attempts: 'Trop de tentatives. Réessayez dans une heure.', e_err: 'Une erreur est survenue. Réessayez.',
      months: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'], other: 'English',
    },
    en: {
      title: 'Create my account', sub: 'Welcome to {r}. Create your Présence+ account to fill in your hiring file and follow your training.',
      bad: 'This QR code is no longer valid. Ask the administrative agent for the new one.', you: 'You', first: 'First name', last: 'Last name',
      month: 'Birth month', monthH: 'Only used to make your username.', pick: 'Choose…', phone: 'Phone', email: 'Email', opt: '(optional)',
      account: 'Your account', userL: 'Your username', userWait: 'Type your first name, last name and birth month.',
      pw: 'Password', pw2: 'Confirm password', pwH: 'At least 8 characters.', pwHa0: 'At least 8 characters, with an uppercase letter, a lowercase letter and a number.',
      consent: 'I agree that {r} keeps this information to create my account and employee file. It is used for nothing else. ', privacy: 'Privacy policy',
      send: 'Create my account', sending: 'Creating…', doneT: 'Account created', doneH: 'Your account is waiting for the administrative agent’s approval.', keep: 'Write down your username',
      next: 'Next:', s1: 'The administrative agent approves your account.', s2: 'Sign in with this username and your password.',
      s2a0: 'Sign in with this username and your password. The first time, you will add a security code on your phone.',
      s3: 'Fill in your hiring file and watch the required training capsules.', goLogin: 'Go to sign-in',
      e_mismatch: 'The two passwords are not the same.', e_hire_name: 'Type your first and last name.', e_hire_month: 'Choose your birth month.',
      e_hire_phone: 'Type a 10-digit Canadian phone number, e.g. (514) 555-1234.', e_hire_email: 'Type a valid email address, e.g. name@example.com.', e_email: 'This email is not valid.', e_weak_password: 'The password needs at least 8 characters.',
      e_hire_consent: 'Tick the box to agree.', e_a0_password: 'Password too weak: use at least 8 characters, with an uppercase letter, a lowercase letter and a number.',
      e_username_taken: 'This username was just taken. Try again.',
      e_a0_username: 'Auth0 refuses this username (probably too long for the current settings). Tell the administrative agent.',
      e_a0_email: 'Auth0 requires an email for this account. Tell the administrative agent.',
      e_a0_config: 'Account creation is not set up correctly yet. Tell the administrative agent.',
      e_a0_error: 'Auth0 refused to create the account. Tell the administrative agent.', e_too_many_attempts: 'Too many tries. Try again in an hour.', e_err: 'Something went wrong. Try again.',
      months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], other: 'Français',
    },
  };
  let L = localStorage.getItem('ft-lang') === 'en' ? 'en' : 'fr';
  const t = k => D[L][k] ?? D.fr[k] ?? k;
  const tok = new URLSearchParams(location.search).get('r') || '';
  const el = document.getElementById('hj'), langBtn = document.getElementById('lang');
  let info = null, keep = {}, done = null, timer = null;

  async function api(method, url, body) {
    const r = await fetch(url, { method, headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) { const e = new Error(d.error || 'err'); e.code = d.error || 'err'; throw e; }
    return d;
  }
  const errText = c => t('e_' + c) !== 'e_' + c ? t('e_' + c) : t('e_err');

  function render() {
    document.documentElement.lang = L; langBtn.textContent = t('other');
    if (!info) { el.innerHTML = `<div class="hj-card"><p style="margin:0">${esc(t('bad'))}</p></div>`; return; }
    if (done) {
      el.innerHTML = `<div class="hj-card hj-done"><div class="hj-ok"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>
        <h1>${esc(t('doneT'))}</h1><p class="sub" style="margin:0">${esc(t('doneH'))}</p>
        <div class="hj-user"><span>${esc(t('keep'))}</span><b>${esc(done)}</b></div>
        <b>${esc(t('next'))}</b><ol class="hj-steps"><li>${esc(t('s1'))}</li><li>${esc(t(info.auth0 ? 's2a0' : 's2'))}</li><li>${esc(t('s3'))}</li></ol>
        <a class="hj-a" href="/">${esc(t('goLogin'))} →</a></div>`;
      return;
    }
    const v = k => esc(keep[k] ?? '');
    el.innerHTML = `<h1>${esc(t('title'))}</h1><p class="sub">${esc(t('sub').replace('{r}', info.residence))}</p>
    <form id="fJ" class="hj-f" novalidate>
      <section class="hj-card hj-f"><h2>${esc(t('you'))}</h2>
        <div class="hj-2"><label>${esc(t('first'))}<input name="first" required maxlength="40" autocomplete="given-name" value="${v('first')}"></label>
        <label>${esc(t('last'))}<input name="last" required maxlength="40" autocomplete="family-name" value="${v('last')}"></label></div>
        <label>${esc(t('month'))} <span class="hj-h">${esc(t('monthH'))}</span><select name="month" required><option value="">${esc(t('pick'))}</option>${t('months').map((m, i) => `<option value="${i + 1}"${String(keep.month) === String(i + 1) ? ' selected' : ''}>${esc(m)}</option>`).join('')}</select></label>
        <label>${esc(t('phone'))}<input name="phone" type="tel" required maxlength="14" autocomplete="tel-national" inputmode="numeric" placeholder="(514) 555-1234" value="${v('phone')}"></label>
        <label>${esc(t('email'))}<input name="email" type="email" required maxlength="120" autocomplete="email" inputmode="email" autocapitalize="none" spellcheck="false" placeholder="nom@exemple.com" value="${v('email')}"></label>
      </section>
      <section class="hj-card hj-f"><h2>${esc(t('account'))}</h2>
        <div class="hj-user" id="hjU" aria-live="polite"></div>
        <label>${esc(t('pw'))} <span class="hj-h">${esc(t(info.auth0 ? 'pwHa0' : 'pwH'))}</span><input name="password" type="password" required minlength="8" maxlength="128" autocomplete="new-password"></label>
        <label>${esc(t('pw2'))}<input name="password2" type="password" required minlength="8" maxlength="128" autocomplete="new-password"></label>
      </section>
      <label class="hj-ck"><input type="checkbox" name="consent"${keep.consent ? ' checked' : ''}><span>${esc(t('consent').replace('{r}', info.residence))}<a href="/confidentialite" target="_blank" rel="noopener">${esc(t('privacy'))}</a></span></label>
      <p class="hj-err" id="hjE" role="alert"></p>
      <button class="hj-go">${esc(t('send'))}</button>
    </form>`;
    userBox();
  }
  function read() {
    const f = document.getElementById('fJ');
    if (!f) return keep;
    const fd = new FormData(f);
    keep = { first: fd.get('first'), last: fd.get('last'), month: fd.get('month'), phone: fd.get('phone'), email: fd.get('email'), consent: f.elements.consent.checked, username: keep.username };
    return { ...keep, password: fd.get('password'), password2: fd.get('password2') };
  }
  function userBox() {
    const b = document.getElementById('hjU');
    if (b) b.innerHTML = keep.username ? `<div><span>${esc(t('userL'))}</span><br><b>${esc(keep.username)}</b></div>` : `<span>${esc(t('userWait'))}</span>`;
  }
  // the username, as they type (the server makes the final one, with a number if it is taken)
  function preview() {
    clearTimeout(timer);
    timer = setTimeout(async () => {
      const k = read();
      if (!k.first?.trim() || !k.last?.trim() || !k.month) { keep.username = ''; return userBox(); }
      try { keep.username = (await api('POST', `/api/join/${encodeURIComponent(tok)}/username`, { first: k.first, last: k.last, month: Number(k.month) })).username; } catch (e) { keep.username = ''; }
      userBox();
    }, 250);
  }
  // the phone number formats itself as they type: (450) 626-0540
  const fmtPhone = v => { let d = String(v || '').replace(/\D/g, ''); if (d.length === 11 && d[0] === '1') d = d.slice(1); d = d.slice(0, 10);
    return d.length > 6 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : d.length > 3 ? `(${d.slice(0, 3)}) ${d.slice(3)}` : d; };
  const okPhone = v => /^[2-9]\d{2}[2-9]\d{6}$/.test(String(v || '').replace(/\D/g, '').replace(/^1(?=\d{10}$)/, ''));
  const okEmail = v => /^[a-z0-9](?:[a-z0-9._%+-]{0,62}[a-z0-9])?@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/.test(String(v || '').trim().toLowerCase()) && !String(v).includes('..');
  el.addEventListener('input', e => {
    if (e.target.name === 'phone') { const f = fmtPhone(e.target.value); if (f !== e.target.value) e.target.value = f; }
    if (['first', 'last', 'month'].includes(e.target.name)) preview();
  });
  el.addEventListener('focusout', e => {
    const n = e.target.name, v = e.target.value, bad = (n === 'phone' && v && !okPhone(v)) || (n === 'email' && v && !okEmail(v));
    if (n === 'phone' || n === 'email') { e.target.setAttribute('aria-invalid', bad ? 'true' : 'false'); document.getElementById('hjE').textContent = bad ? t(n === 'phone' ? 'e_hire_phone' : 'e_hire_email') : ''; }
  });
  el.addEventListener('change', e => { if (e.target.name === 'month') preview(); });
  el.addEventListener('submit', async e => {
    e.preventDefault();
    const k = read(), err = document.getElementById('hjE'), btn = e.target.querySelector('.hj-go');
    err.textContent = '';
    if (!okPhone(k.phone)) { err.textContent = t('e_hire_phone'); return; }
    if (!okEmail(k.email)) { err.textContent = t('e_hire_email'); return; }
    if (k.password !== k.password2) { err.textContent = t('e_mismatch'); return; }
    btn.disabled = true; btn.textContent = t('sending');
    try {
      const r = await api('POST', `/api/join/${encodeURIComponent(tok)}`, { first: k.first, last: k.last, month: Number(k.month), phone: k.phone, email: k.email, password: k.password, consent: !!k.consent });
      done = r.username; render(); window.scrollTo(0, 0);
    } catch (x) { err.textContent = errText(x.code); btn.disabled = false; btn.textContent = t('send'); }
  });
  langBtn.addEventListener('click', () => { read(); L = L === 'fr' ? 'en' : 'fr'; localStorage.setItem('ft-lang', L); render(); });

  (async () => {
    try { info = await api('GET', '/api/join/' + encodeURIComponent(tok)); } catch (e) { info = null; }
    render();
  })();
})();
