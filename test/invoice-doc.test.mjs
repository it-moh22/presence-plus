// The invoice templates: each one prints every line and the totals, escapes what people typed, and only known choices are accepted.
import fs from 'node:fs';
import { TPLS, COLORS, DEF, styleIn, styleOf, invoiceHtml } from '../public/js/invoice-doc.mjs';
let fails = 0;
const check = (name, ok) => { console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`); if (!ok) fails++; };
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lines = [
  { kind: 'shift', date: '2026-12-01', empName: 'Zoé A', profession: 'PAB', hours: 7.5, rate: 40 },
  { kind: 'shift', date: '2026-12-02', empName: 'Ali <b>', profession: 'PAB', hours: 8, rate: 40 },
  { kind: 'shift', date: '2026-12-03', empName: 'Zoé A', profession: 'PAB', hours: 7.25, rate: 40 },
  { kind: 'extra', date: '', desc: 'Prime <img src=x>', hours: 1, rate: 25 }];
const c = { v: { number: '2026-007', status: 'envoyee', lines, notes: '<script>' }, ag: { name: 'Agence & fils', billing: { address: 'Rue\nVille', tps: 'T1', tvq: 'Q1' } }, res: 'Bellagio', logo: '', day: '2026-12-31',
  tt: { subtotal: 935, tps: 46.75, tvq: 93.27, total: 1075.02 }, t: k => k, esc, money: n => (+n).toFixed(2) + ' $', fshort: s => s, fdate: s => s, fper: () => 'période' };
for (const id of TPLS) {
  const h = invoiceHtml({ id, color: 'bleu' }, c);
  check(`${id}: number, residence, taxes and total`, ['2026-007', 'Bellagio', 'T1', 'Q1', '46.75 $', '93.27 $', '1075.02 $', 'Agence &amp; fils'].every(x => h.includes(x)) && h.includes(COLORS.bleu));
  check(`${id}: every line, in date order for shifts`, ['300.00 $', '320.00 $', '290.00 $', '25.00 $', '2026-12-01', '2026-12-02', '2026-12-03'].every(x => h.includes(x)));
  check(`${id}: typed text is escaped`, !/<script>|<img src=x>|Ali <b>/.test(h));
}
const e = invoiceHtml({ id: 'employe', color: 'noir' }, c);
check('employe: one block per person, in alphabetical order, with a subtotal; other lines last', e.match(/class="gh1"/g).length === 3 && e.includes('590.00 $') && e.indexOf('Ali') < e.indexOf('Zoé') && e.indexOf('Zoé') < e.indexOf('Prime'));
check('only known templates and colours', !styleIn(null) && !styleIn({ id: 'x', color: 'noir' }) && !styleIn({ id: 'moderne', color: 'constructor' }) && styleIn({ id: 'moderne', color: 'noir', z: 1 }).z === undefined);
check('the invoice’s own template wins, then the agency’s, then classique', styleOf({ style: { id: 'compact', color: 'vert' } }, { style: { id: 'moderne', color: 'noir' } }).id === 'compact' && styleOf({}, { style: { id: 'moderne', color: 'noir' } }).id === 'moderne' && styleOf(null, {}) === DEF);
const app = fs.readFileSync(new URL('../public/js/app.js', import.meta.url), 'utf8');
check('names in both languages', [...TPLS.flatMap(k => ['it_' + k, 'itd_' + k]), ...Object.keys(COLORS).map(k => 'ic_' + k)].every(k => app.split(k + ":'").length === 3));
process.exit(fails ? 1 : 0);
