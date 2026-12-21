// Auth0: sign-in (with the MFA Auth0 asks for) and the accounts of new hires.
// Turned on by three secrets: AUTH0_DOMAIN, AUTH0_CLIENT_ID, AUTH0_CLIENT_SECRET. Without them, the app keeps its own
// username + password sign-in (the demo works as before).
//
// - /auth/login       -> Auth0's sign-in page (username, password, then the one-time code)
// - /auth/callback    -> Auth0 sends the person back here; the id token is checked (RS256, issuer, audience, nonce)
//                        and the person gets the app's own session cookie.
// - /auth/logout      -> ends the app session and the Auth0 session (a shared tablet must not stay signed in)
// - management API    -> creates the account of a new hire (their password goes straight to Auth0, the app never keeps it),
//                        and blocks it when the agente administrative refuses the sign-up.
// AUTH0_CONNECTION: the Auth0 database the app creates accounts in and signs people in with (default Username-Password-Authentication).
// AUTH0_ONLY=true turns the app's own password sign-in off (except for the platform admin, as a way back in).
import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';

const host = v => String(v || '').trim().replace(/^https?:\/\//, '').replace(/\/+$/, '');
export const A0 = {
  domain: host(process.env.AUTH0_DOMAIN),
  clientId: (process.env.AUTH0_CLIENT_ID || '').trim(),
  secret: (process.env.AUTH0_CLIENT_SECRET || '').trim(),
  connection: (process.env.AUTH0_CONNECTION || 'Username-Password-Authentication').trim(),
  only: process.env.AUTH0_ONLY === 'true',
};
export const a0On = () => !!(A0.domain && A0.clientId && A0.secret);

const STATE = 'pp_a0';
const appUrl = req => (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/+$/, '');

async function post(path, body, token) {
  const r = await fetch(`https://${A0.domain}${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) }, body: JSON.stringify(body) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(d.message || d.error_description || d.error || 'auth0_' + r.status); e.status = r.status; e.a0 = d; throw e; }
  return d;
}

/* ---------- management API (create, read, update users) ---------- */
let mgmt = { token: null, until: 0 };
async function mgmtToken() {
  if (mgmt.token && mgmt.until > Date.now() + 60e3) return mgmt.token;
  let d;
  try { d = await post('/oauth/token', { grant_type: 'client_credentials', client_id: A0.clientId, client_secret: A0.secret, audience: `https://${A0.domain}/api/v2/` }); }
  catch (e) { e.step = 'token'; throw e; }
  mgmt = { token: d.access_token, until: Date.now() + (d.expires_in || 3600) * 1000 };
  return mgmt.token;
}
async function mgmtCall(method, path, body) {
  const tk = await mgmtToken();
  const r = await fetch(`https://${A0.domain}/api/v2${path}`, { method, headers: { Authorization: 'Bearer ' + tk, ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(d.message || 'auth0_' + r.status); e.status = r.status; e.a0 = d; throw e; }
  return d;
}
// a new account in the Username-Password database; returns Auth0's user id (sub)
export async function a0CreateUser({ username, password, name, givenName, familyName, meta }) {
  const d = await mgmtCall('POST', '/users', {
    connection: A0.connection, username, password, name, ...(givenName ? { given_name: givenName } : {}), ...(familyName ? { family_name: familyName } : {}),
    app_metadata: meta || {}, verify_email: false,
  });
  return d.user_id;
}
export const a0GetUser = sub => mgmtCall('GET', '/users/' + encodeURIComponent(sub));
// the Auth0 accounts of the app's database with this exact username (search index, needs read:users)
export async function a0FindByUsername(username) {
  const q = new URLSearchParams({ q: `username:"${String(username).replace(/["\\]/g, '')}"`, search_engine: 'v3', fields: 'user_id,username,identities,blocked', include_fields: 'true' });
  const list = await mgmtCall('GET', '/users?' + q);
  return (Array.isArray(list) ? list : []).filter(x => String(x.username || '').toLowerCase() === String(username).toLowerCase() && (x.identities || []).some(i => i.connection === A0.connection));
}
export const a0DeleteUser = sub => mgmtCall('DELETE', '/users/' + encodeURIComponent(sub));
export const a0UpdateUser = (sub, body) => mgmtCall('PATCH', '/users/' + encodeURIComponent(sub), body);
// why Auth0 refused an account, in the app's own error codes
export function a0Reason(e) {
  const m = `${e?.a0?.message || e?.message || ''}`;
  // the app's keys or its Management API rights are wrong (not the person's fault)
  if (e?.step === 'token' || e?.status === 401 || e?.status === 403 || /insufficient_scope|unauthorized|access_denied|not authorized/i.test(m)) return 'a0_config';
  if (/connection/i.test(m) && /(not found|disabled|not enabled)/i.test(m)) return 'a0_config';
  if (/password/i.test(m) && /(strength|weak|policy|dictionary|history|too)/i.test(m)) return 'a0_password';
  if (e?.status === 409 || /exists/i.test(m)) return 'username_taken';
  if (/username/i.test(m)) return 'a0_username';
  if (/email/i.test(m)) return 'a0_email';
  return 'a0_error';
}

/* ---------- id token check ---------- */
let jwks = { keys: [], at: 0 };
async function keyFor(kid) {
  if (!jwks.keys.some(k => k.kid === kid) || Date.now() - jwks.at > 36e5) {
    const r = await fetch(`https://${A0.domain}/.well-known/jwks.json`);
    jwks = { keys: (await r.json()).keys || [], at: Date.now() };
  }
  const k = jwks.keys.find(x => x.kid === kid);
  if (!k) throw new Error('unknown_key');
  return crypto.createPublicKey({ key: k, format: 'jwk' });
}
async function checkIdToken(idt, nonce) {
  const dec = jwt.decode(idt, { complete: true });
  if (!dec?.header?.kid) throw new Error('bad_token');
  const p = jwt.verify(idt, await keyFor(dec.header.kid), { algorithms: ['RS256'], audience: A0.clientId, issuer: `https://${A0.domain}/` });
  if (p.nonce !== nonce) throw new Error('bad_nonce');
  return p;
}

/* ---------- routes ----------
   findUser(sub, username) -> the app's user for this Auth0 account, or { pending: true } for a sign-up not approved yet
   startSession(res, user, req) -> the app's session cookie and the logs */
export function auth0Routes(app, { secret, prod, findUser, startSession, wrap }) {
  app.get('/auth/login', (req, res) => {
    if (!a0On()) return res.redirect('/');
    const state = crypto.randomBytes(16).toString('hex'), nonce = crypto.randomBytes(16).toString('hex');
    res.cookie(STATE, jwt.sign({ state, nonce }, secret, { expiresIn: '10m' }), { httpOnly: true, sameSite: 'lax', secure: prod, maxAge: 10 * 60e3, path: '/auth' });
    const q = new URLSearchParams({ response_type: 'code', client_id: A0.clientId, redirect_uri: appUrl(req) + '/auth/callback', scope: 'openid profile', state, nonce, connection: A0.connection,
      ...(req.query.lang === 'en' ? { ui_locales: 'en' } : { ui_locales: 'fr-CA fr' }) });
    res.redirect(`https://${A0.domain}/authorize?${q}`);
  });

  app.get('/auth/callback', wrap(async (req, res) => {
    const back = code => res.redirect('/?auth=' + code);
    if (!a0On()) return res.redirect('/');
    let st;
    try { st = jwt.verify(req.cookies[STATE] || '', secret); } catch (e) { return back('expired'); }
    res.clearCookie(STATE, { path: '/auth' });
    if (req.query.error) return back(req.query.error === 'access_denied' ? 'denied' : 'error');
    if (!req.query.code || req.query.state !== st.state) return back('error');
    let p;
    try {
      const tk = await post('/oauth/token', { grant_type: 'authorization_code', client_id: A0.clientId, client_secret: A0.secret, code: String(req.query.code), redirect_uri: appUrl(req) + '/auth/callback' });
      p = await checkIdToken(tk.id_token, st.nonce);
    } catch (e) { console.error('auth0 callback', e.message); return back('error'); }
    // the username: from the token when Auth0 puts it there, otherwise from the management API
    let username = p.nickname || p.preferred_username || '';
    if (!username) { try { username = (await a0GetUser(p.sub)).username || ''; } catch (e) { /* matched by sub only */ } }
    const u = await findUser(p.sub, String(username).toLowerCase());
    if (!u) return back('unknown');
    if (u.pending) return back('pending');
    if (u.refused) return back('refused');
    if (u.disabled_at) return back('disabled');
    await startSession(res, u, req);
    res.redirect('/');
  }));

  // where the browser goes after the app's sign-out, so Auth0 forgets the person too
  app.get('/auth/logout', (req, res) => {
    if (!a0On()) return res.redirect('/');
    res.redirect(`https://${A0.domain}/v2/logout?` + new URLSearchParams({ client_id: A0.clientId, returnTo: appUrl(req) + '/' }));
  });
}
