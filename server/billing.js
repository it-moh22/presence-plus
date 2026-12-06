// Invoice math shared by the API and the demo seed.
// Quebec sales taxes: TPS (GST) 5 % and TVQ (QST) 9.975 %, both on the subtotal.
export const TPS_RATE = 0.05;
export const TVQ_RATE = 0.09975;
export const INV_STATUSES = ['brouillon', 'envoyee', 'a_corriger', 'approuvee', 'payee'];

export const cents = n => Math.round((Number(n) || 0) * 100) / 100;

export function totals(lines, taxable) {
  const subtotal = cents(lines.reduce((s, l) => s + cents((Number(l.hours) || 0) * (Number(l.rate) || 0)), 0));
  const tps = taxable ? cents(subtotal * TPS_RATE) : 0;
  const tvq = taxable ? cents(subtotal * TVQ_RATE) : 0;
  return { subtotal, tps, tvq, total: cents(subtotal + tps + tvq) };
}

// One invoice line per approved shift, priced at the rate agreed for the profession.
export function lineFromSheet(s, rates) {
  return {
    id: 'l-' + s.id, kind: 'shift', sheetId: s.id, date: s.date, empName: s.emp_name, profession: s.profession,
    hours: Number(s.hours), rate: cents(rates?.[s.profession] ?? 0), desc: '',
  };
}
