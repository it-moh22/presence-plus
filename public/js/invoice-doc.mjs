// The printed invoice: the templates an agency can choose from, and the page each one draws.
// Used by the browser (print, preview) and by the server (which only checks the choice it receives).
// A style is { id, color }: agencies.billing.style is the agency's usual one, invoices.style the one of that invoice.
export const TPLS = ['classique', 'moderne', 'lettre', 'employe', 'compact'];
// every colour keeps white text readable on it (4.5:1 or more)
export const COLORS = { noir: '#1b1f24', bleu: '#1a4fa8', sarcelle: '#0b6a62', vert: '#17683f', orange: '#a8430b', bordeaux: '#8f1d3f', violet: '#5b36b0' };
export const DEF = { id: 'classique', color: 'noir' };
// a valid style, or null
export const styleIn = x => (x && TPLS.includes(x.id) && Object.hasOwn(COLORS, x.color) ? { id: x.id, color: x.color } : null);
// what an invoice looks like: its own style, else the agency's usual one
export const styleOf = (inv, billing) => styleIn(inv?.style) || styleIn(billing?.style) || DEF;

const amt = l => Math.round((+l.hours || 0) * (+l.rate || 0) * 100) / 100;

/* c: { v, ag, res, logo, tt (totals), t, esc, money, fshort, fdate, fper, day } */
export function invoiceHtml(style, c) {
  const { v, ag, tt, t, esc, money } = c, b = ag?.billing || {}, st = styleIn(style) || DEF;
  const qty = n => esc(String(Math.round((+n || 0) * 100) / 100).replace('.', ','));
  const logo = c.logo ? `<img class="ilogo" src="${esc(c.logo)}" alt="">` : '';
  const contact = [...String(b.address || '').split('\n'), ag?.phone, b.email].map(x => String(x || '').trim()).filter(Boolean).map(esc);
  const no = esc(v.number), date = esc(c.fdate(c.day)), per = esc(c.fper(v)), stat = esc(t('i_' + v.status)), res = esc(c.res);
  const meta = (k, x) => `<b>${esc(t(k))} :</b> ${x}`;
  const totals = `<table class="tt"><tr><td>${esc(t('subtotal'))}</td><td class="r">${money(tt.subtotal)}</td></tr><tr><td>TPS (5 %) ${esc(b.tps || '')}</td><td class="r">${money(tt.tps)}</td></tr><tr><td>TVQ (9,975 %) ${esc(b.tvq || '')}</td><td class="r">${money(tt.tvq)}</td></tr><tr class="g"><td>${esc(t('total'))}</td><td class="r">${money(tt.total)}</td></tr></table>`;
  const foot = `${v.notes ? `<p class="nt">${esc(v.notes)}</p>` : ''}<p class="ft">${esc(t('app'))}</p>`;
  const nums = l => `<td class="r">${qty(l.hours)}</td><td class="r">${money(l.rate)}</td><td class="r">${money(amt(l))}</td>`;
  const numH = `<th class="r">${esc(t('hours'))}</th><th class="r">${esc(t('rateH'))}</th><th class="r">${esc(t('amount'))}</th>`;
  const day = l => `<td class="nb">${esc(l.date ? c.fshort(l.date) : '')}</td>`;
  const table = `<table class="ln"><thead><tr><th>${esc(t('date'))}</th><th>${esc(t('descL'))}</th>${numH}</tr></thead><tbody>${v.lines.map(l => `<tr>${day(l)}<td>${l.kind === 'extra' ? esc(l.desc) : `${esc(l.empName)} · ${esc(l.profession)}`}</td>${nums(l)}</tr>`).join('')}</tbody></table>`;

  const T = {
    classique: () => `<div class="ih"><div>${logo}<h1>${esc(ag?.name || '')}</h1><p>${contact.join('<br>')}</p></div><div class="r"><h2>${esc(t('invoiceDoc'))}</h2><p>${meta('invNo', no)}<br>${meta('date', date)}<br>${meta('period', per)}<br>${meta('status', stat)}</p></div></div>
      <p>${meta('billTo', res)}</p>${table}${totals}${foot}`,

    moderne: () => `<div class="ih">${logo ? `<span class="lgt">${logo}</span>` : ''}<div class="who"><h1>${esc(ag?.name || '')}</h1><p>${contact.join('<br>')}</p></div><div class="r"><h2>${esc(t('invoiceDoc'))}</h2><p>${no}<br>${date}</p></div></div>
      <div class="facts"><div><span>${esc(t('billTo'))}</span><b>${res}</b></div><div><span>${esc(t('period'))}</span><b>${per}</b></div><div><span>${esc(t('status'))}</span><b>${stat}</b></div></div>
      ${table}${totals}${foot}`,

    lettre: () => `<div class="ih">${logo}<h1>${esc(ag?.name || '')}</h1><p>${contact.join(' &nbsp;·&nbsp; ')}</p></div>
      <h2>${esc(t('invN'))} ${no}</h2>
      <div class="facts"><p>${meta('billTo', res)}<br>${meta('period', per)}</p><p class="r">${meta('date', date)}<br>${meta('status', stat)}</p></div>
      ${table}${totals}${foot}`,

    // one block per employee, with their hours and subtotal, so the director can compare with the sheets person by person
    employe: () => {
      const g = new Map();
      for (const l of v.lines) { const k = l.kind === 'extra' ? '' : l.empName || '—'; if (!g.has(k)) g.set(k, []); g.get(k).push(l); }
      const names = [...g.keys()].filter(Boolean).sort((x, y) => x.localeCompare(y)); if (g.has('')) names.push('');
      return `<div class="ih"><div>${logo}<h1>${esc(ag?.name || '')}</h1><p>${contact.join('<br>')}</p></div><table class="mt"><tr><th>${esc(t('invN'))}</th><td>${no}</td></tr><tr><th>${esc(t('date'))}</th><td>${date}</td></tr><tr><th>${esc(t('period'))}</th><td>${per}</td></tr><tr><th>${esc(t('billTo'))}</th><td>${res}</td></tr><tr><th>${esc(t('status'))}</th><td>${stat}</td></tr></table></div>
      <table class="ln"><thead><tr><th>${esc(t('date'))}</th><th>${esc(t('descL'))}</th>${numH}</tr></thead>${names.map(n => {
        const ls = g.get(n);
        return `<tbody><tr class="gh1"><td colspan="5">${esc(n || t('extraLines'))}</td></tr>${ls.map(l => `<tr>${day(l)}<td>${esc(l.kind === 'extra' ? l.desc : l.profession)}</td>${nums(l)}</tr>`).join('')}<tr class="gs"><td colspan="2">${esc(t('subtotal'))}</td><td class="r">${n ? qty(ls.reduce((s, l) => s + (+l.hours || 0), 0)) : ''}</td><td></td><td class="r">${money(ls.reduce((s, l) => s + amt(l), 0))}</td></tr></tbody>`;
      }).join('')}</table>${totals}${foot}`;
    },

    // small type and one column per fact: a long month on as few pages as possible
    compact: () => `<div class="ih"><div class="who">${logo}<div><h1>${esc(ag?.name || '')}</h1><p>${contact.join(' · ')}</p></div></div><h2>${esc(t('invN'))} ${no}</h2></div>
      <p class="facts"><span>${meta('billTo', res)}</span><span>${meta('period', per)}</span><span>${meta('date', date)}</span><span>${meta('status', stat)}</span></p>
      <table class="ln"><thead><tr><th>${esc(t('date'))}</th><th>${esc(t('emp'))}</th><th>${esc(t('profession'))}</th>${numH}</tr></thead><tbody>${v.lines.map(l => `<tr>${day(l)}${l.kind === 'extra' ? `<td colspan="2">${esc(l.desc)}</td>` : `<td>${esc(l.empName)}</td><td>${esc(l.profession)}</td>`}${nums(l)}</tr>`).join('')}</tbody></table>${totals}${foot}`,
  };
  return `<div class="invdoc it-${st.id}" style="--ic:${COLORS[st.color]}">${T[st.id]()}</div>`;
}
