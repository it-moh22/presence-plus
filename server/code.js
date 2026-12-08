// End-of-shift presence code.
// Each code holder (a coordonnateur, for now) has a personal secret. Their 6-digit code is derived from it
// for every 15-minute window (like an authenticator app). The previous window's code still works for 1 minute.
import crypto from 'node:crypto';

export const CODE_ROLES = ['coordonnateur']; // add 'directeur' or 'agent_horaire' here to let them show codes too
export const WINDOW_MS = 15 * 60 * 1000;
export const GRACE_MS = 60 * 1000;
export const MAX_TRIES = 5;
export const LOCK_MS = 10 * 60 * 1000;

export const newSecret = () => crypto.randomBytes(20).toString('hex');
export function codeFor(secret, win) {
  const h = crypto.createHmac('sha256', secret).update(String(win)).digest();
  const off = h[h.length - 1] & 15;
  const n = (h.readUInt32BE(off) & 0x7fffffff) % 1000000;
  return String(n).padStart(6, '0');
}
export function current(secret, now = Date.now()) {
  const win = Math.floor(now / WINDOW_MS);
  return { code: codeFor(secret, win), expiresAt: new Date((win + 1) * WINDOW_MS).toISOString(), window: WINDOW_MS };
}
// the codes accepted right now: this window's, and the last one during the grace minute
export function accepted(secret, now = Date.now()) {
  const win = Math.floor(now / WINDOW_MS), list = [codeFor(secret, win)];
  if (now - win * WINDOW_MS < GRACE_MS) list.push(codeFor(secret, win - 1));
  return list;
}
const same = (a, b) => a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
export const matches = (secret, code, now) => accepted(secret, now).some(c => same(c, code));
