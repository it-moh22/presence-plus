// The first-login tutorial: a card that explains, and a light that shows the real menu behind it.
// This file is only the player (used by the app and by the security console). What each role is told is in tour-text.mjs.
//
// open({ steps, i, labels, onStep, onEnd }) shows it; refresh() puts it back in place after the page behind is redrawn.
// A step: { key, go(), target(), html, next, back, wide }. target() returns the elements to light, or nothing.
let T = null;
const RM = matchMedia('(prefers-reduced-motion: reduce)');
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const active = () => !!T;
export const step = () => T?.i ?? 0;

export function open(o) {
  close();
  const el = document.createElement('div');
  el.className = 'tu'; el.innerHTML = '<div class="tu-spot" aria-hidden="true"></div><section class="tu-card" role="dialog" aria-modal="true" aria-labelledby="tuT" tabindex="-1"></section>';
  document.body.append(el);
  T = { ...o, i: Math.min(o.i || 0, o.steps.length - 1), el, back: document.activeElement };
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-tu]'); if (!b) return;
    e.stopPropagation(); // the page behind also listens to clicks
    const a = b.dataset.tu;
    if (a === 'next') move(1); else if (a === 'back') move(-1); else if (a === 'skip') end('skip');
    else T.onAct?.(a, b.dataset.v);
  });
  show(0);
}
// new texts (another language), same place
export function setSteps(steps, labels) { if (!T) return; T.steps = steps; T.labels = labels; T.i = Math.min(T.i, steps.length - 1); show(0); }

function move(d) {
  if (!T) return;
  if (d > 0 && T.i === T.steps.length - 1) return end('done');
  const i = T.i + d; if (i < 0) return;
  T.i = i; show(d);
}
export function end(how) { const o = T; close(); o?.onEnd?.(how); }
export function close() {
  if (!T) return;
  T.el.remove(); hold(false); clearTimeout(T.tm);
  const b = T.back; T = null; if (b?.isConnected) b.focus?.({ preventScroll: true });
}
// the page behind cannot be used or reached while the tutorial is open
function hold(on) { for (const n of document.body.children) if (n !== T?.el && !n.classList.contains('toast') && n.tagName !== 'SCRIPT') n.inert = on; document.body.classList.toggle('tu-on', on); }

function show(d) {
  const s = T.steps[T.i], n = T.steps.length, L = T.labels, card = T.el.querySelector('.tu-card');
  hold(true); T.onStep?.(T.i); s.go?.();
  card.classList.toggle('wide', !!s.wide);
  card.innerHTML = `<div class="tu-in"${d && !RM.matches ? ` data-d="${d > 0 ? 'n' : 'p'}"` : ''}>${s.html}</div>
  <div class="tu-f">${T.i ? `<button type="button" class="btn tu-b" data-tu="back">${esc(L.back)}</button>` : `<button type="button" class="btn plain tu-b" data-tu="skip">${esc(L.skip)}</button>`}
   <span class="tu-n"><span class="tu-c">${esc(L.of.replace('{i}', T.i + 1).replace('{n}', n))}</span><span class="tu-bar" aria-hidden="true"><i style="width:${(T.i + 1) / n * 100}%"></i></span></span>
   <button type="button" class="btn p" data-tu="next">${esc(s.next || L.next)}</button></div>
  ${T.i && T.i < n - 1 ? `<button type="button" class="tu-x" data-tu="skip">${esc(L.skip)}</button>` : ''}`;
  card.querySelector('.tu-in').scrollTop = 0;
  place(); card.focus({ preventScroll: true });
  clearTimeout(T.tm); T.tm = setTimeout(place, 420); // once the page behind has settled
}

export function refresh() { if (T) { hold(true); place(); } }
function place() {
  if (!T) return;
  const s = T.steps[T.i], card = T.el.querySelector('.tu-card'), spot = T.el.querySelector('.tu-spot');
  const vw = document.documentElement.clientWidth, vh = innerHeight, phone = vw <= 760, m = phone ? 10 : 20;
  const rs = (s.target?.() || []).filter(Boolean).map(e => e.getBoundingClientRect()).filter(r => r.width && r.height && r.bottom > 0 && r.top < vh);
  T.el.classList.toggle('lit', !!rs.length); T.el.classList.toggle('mid', !rs.length);
  let box = null;
  if (rs.length) {
    const p = 6, x = Math.max(3, Math.min(...rs.map(r => r.left)) - p), y = Math.max(3, Math.min(...rs.map(r => r.top)) - p);
    box = { x, y, r: Math.min(vw - 3, Math.max(...rs.map(r => r.right)) + p), b: Math.min(vh - 3, Math.max(...rs.map(r => r.bottom)) + p) };
    Object.assign(spot.style, { left: box.x + 'px', top: box.y + 'px', width: box.r - box.x + 'px', height: box.b - box.y + 'px' });
  } else Object.assign(spot.style, { left: vw / 2 + 'px', top: vh / 2 + 'px', width: '0px', height: '0px' });
  // where the card goes: beside the side menu, otherwise under what is lit, otherwise over it
  card.style.maxHeight = vh - 2 * m + 'px';
  const w = card.offsetWidth; let h = card.offsetHeight, x = (vw - w) / 2, y = phone ? vh - h - m : (vh - h) / 2;
  if (box) {
    const right = vw - box.r - 18 >= w + m, below = vh - box.b - 14 - m, above = box.y - 14 - m;
    if (!phone && right && box.r <= 320) { x = box.r + 18; y = Math.max(m, Math.min(box.y, vh - h - m)); }
    else {
      const down = below >= Math.min(h, above), room = Math.max(200, down ? below : above);
      if (h > room) { card.style.maxHeight = room + 'px'; h = card.offsetHeight; }
      x = Math.max(m, Math.min((box.x + box.r - w) / 2, vw - w - m)); y = down ? (phone ? vh - h - m : box.b + 14) : box.y - 14 - h;
    }
  }
  card.style.left = Math.round(x) + 'px'; card.style.top = Math.round(y) + 'px';
  const inn = card.querySelector('.tu-in'); if (inn) inn.classList.toggle('more', inn.scrollHeight > inn.clientHeight + 4);
}
addEventListener('resize', place);
addEventListener('scroll', place, { passive: true });
document.addEventListener('keydown', e => {
  if (!T) return;
  if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); end('skip'); }
  else if (e.key === 'ArrowRight' || (e.key === 'Enter' && e.target.classList?.contains('tu-card'))) { e.preventDefault(); move(1); }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); }
}, true);
