// Fields placed on a residence's own PDF sheet, shared by the browser (overlay preview) and the server (stamped PDF).
// A field: { id, type, label, page, x, y, w, h, role, req, opts, src, match, mark }
//   x, y, w, h are fractions (0..1) of the page as displayed, measured from the top-left corner.
//   type 'data'  : text taken from the sheet (src = one of SOURCES, or 'f:<fieldId>' for another field);
//                  src 'logo' draws the residence's logo in the box (ctx.logo: its URL in the browser, its bytes on the server)
//   type 'check' : an X (or a circle) drawn when the source value equals match, e.g. profession = PAB, shift = Nuit
//   type 'sig'   : a signature (src = sig_emp, sig_coord, sig_dir, or sig:<step> on the internal HR forms)
//   any other type (text, textarea, number, date, time, checkbox, select) is filled in by role: employe, coord or dir
//   type 'head'  : a sub-heading in the phone form of a role (no box on the PDF)
//   ord          : position in the phone form, set by dragging in the editor (fields without it follow the sheet, top to bottom)

export const SOURCES = ['profession', 'date', 'start', 'end', 'pause', 'hours', 'shift', 'empName', 'empFirst', 'empLast', 'empInitials', 'agency',
  'empSignDate', 'coordName', 'coordInitials', 'coordDate', 'dirName', 'dirInitials', 'dirDate', 'logo'];
export const SIGS = ['sig_emp', 'sig_coord', 'sig_dir'];
export const FILL_TYPES = ['text', 'textarea', 'number', 'date', 'time', 'checkbox', 'select'];
export const ROLES = ['employe', 'coord', 'dir'];
export const SHIFTS = ['Nuit', 'Jour', 'Soir'];

const ymdSlash = s => (s ? String(s).slice(0, 10).replace(/-/g, '/') : '');
const initials = n => String(n || '').split(/[\s-]+/).filter(Boolean).map(w => w[0].toUpperCase()).join('');
const hoursText = h => (Math.round((+h || 0) * 100) / 100).toString().replace('.', ',');
// 22:00 to 05:59 night, 06:00 to 13:59 day, 14:00 to 21:59 evening
export function shiftOf(start) {
  if (!start) return '';
  const h = +String(start).slice(0, 2);
  return h >= 22 || h < 6 ? 'Nuit' : h < 14 ? 'Jour' : 'Soir';
}

// ctx: { profession, date, start, end, pause, hours, values, empName, agency, coordName, dirName, sigEmp, sigCoord, sigDir }
export function sourceText(src, ctx, fields) {
  const v = ctx.values || {};
  if (String(src).startsWith('f:')) {
    const id = src.slice(2), f = (fields || []).find(x => x.id === id), r = v[id];
    if (f?.type === 'checkbox') return r ? 'Oui' : '';
    if (f?.type === 'date') return ymdSlash(r);
    return r == null ? '' : String(r);
  }
  const name = String(ctx.empName || '').trim(), parts = name.split(/\s+/);
  switch (src) {
    case 'profession': return ctx.profession || '';
    case 'date': return ymdSlash(ctx.date);
    case 'start': return ctx.start || '';
    case 'end': return ctx.end || '';
    case 'pause': return ctx.pause != null && ctx.pause !== '' ? `${ctx.pause} min` : '';
    case 'hours': return ctx.hours ? hoursText(ctx.hours) : '';
    case 'shift': return shiftOf(ctx.start);
    case 'empName': return name;
    case 'empFirst': return parts.length > 1 ? parts.slice(0, -1).join(' ') : name;
    case 'empLast': return parts.length > 1 ? parts[parts.length - 1] : '';
    case 'empInitials': return initials(name);
    case 'agency': return ctx.agency || '';
    case 'empSignDate': return ymdSlash(ctx.sigEmp?.at);
    case 'coordName': return ctx.sigCoord ? ctx.coordName || '' : '';
    case 'coordInitials': return ctx.sigCoord ? initials(ctx.coordName) : '';
    case 'coordDate': return ymdSlash(ctx.sigCoord?.at);
    case 'dirName': return ctx.sigDir ? ctx.dirName || '' : '';
    case 'dirInitials': return ctx.sigDir ? initials(ctx.dirName) : '';
    case 'dirDate': return ymdSlash(ctx.sigDir?.at);
    default: return '';
  }
}

// what to draw for one field: { kind: 'text', text } | { kind: 'check', on, mark } | { kind: 'sig', d } | { kind: 'img', logo } | null
export function resolveField(f, ctx, fields) {
  if (f.type === 'head') return null;
  if (f.type === 'sig') {
    // 'sig:<step>' : a signature of an internal form step (ctx.sigs), see hrforms.mjs
    const s = String(f.src).startsWith('sig:') ? ctx.sigs?.[f.src.slice(4)] : f.src === 'sig_coord' ? ctx.sigCoord : f.src === 'sig_dir' ? ctx.sigDir : ctx.sigEmp;
    return s?.d ? { kind: 'sig', d: s.d } : null;
  }
  if (f.type === 'check') {
    const t = sourceText(f.src, ctx, fields).trim().toLowerCase();
    return { kind: 'check', on: !!t && t === String(f.match || '').trim().toLowerCase(), mark: f.mark === 'circle' ? 'circle' : 'x' };
  }
  if (f.type === 'data' && f.src === 'logo') return ctx.logo ? { kind: 'img', logo: ctx.logo } : null;
  if (f.type === 'data') { const v = sourceText(f.src, ctx, fields); return { kind: 'text', text: v && f.prefix ? f.prefix + v : v }; }
  const r = (ctx.values || {})[f.id];
  if (f.type === 'checkbox') return { kind: 'check', on: !!r, mark: 'x' };
  if (f.type === 'date') return { kind: 'text', text: ymdSlash(r) };
  return { kind: 'text', text: r == null ? '' : String(r) };
}

export const fillable = f => FILL_TYPES.includes(f.type);
export const roleOf = f => (ROLES.includes(f.role) ? f.role : 'employe');
// fields that a given role fills in (simple forms: every field belongs to the employee)
const sheetOrder = (a, b) => (a.page || 0) - (b.page || 0) || (a.y ?? 0) - (b.y ?? 0) || (a.x ?? 0) - (b.x ?? 0);
const ordOf = f => (Number.isFinite(f.ord) ? f.ord : 1e6);
export const byFormOrder = (a, b) => ordOf(a) - ordOf(b) || sheetOrder(a, b);
// fields that a given role fills in, in the order of the phone form (simple forms: every field belongs to the employee)
export const fieldsFor = (fields, role) => (fields || []).filter(f => fillable(f) && roleOf(f) === role).sort(byFormOrder);
// the phone form of a role: its fields and sub-headings, in order
export const formItems = (fields, role) => (fields || []).filter(f => (fillable(f) || f.type === 'head') && roleOf(f) === role).sort(byFormOrder);
// the same, cut into groups at each sub-heading: [{ title, fields }]
export function formGroups(fields, role) {
  const out = [{ title: '', fields: [] }];
  for (const f of formItems(fields, role)) {
    if (f.type === 'head') out.push({ title: f.label || '', fields: [] });
    else out[out.length - 1].fields.push(f);
  }
  return out.filter((g, i) => g.fields.length || (i > 0 && g.title));
}

// The break is always on the completed sheet: when the residence did not place a "Pause" box,
// it is written in the bottom margin of the first page.
export const hasPauseBox = fields => (fields || []).some(f => (f.type === 'data' || f.type === 'check') && f.src === 'pause');
export const DEFAULT_PAUSE = { id: '_pause', type: 'data', src: 'pause', label: 'Pause', prefix: 'Pause : ', page: 0, x: 0.62, y: 0.962, w: 0.32, h: 0.022 };
export const withDefaults = fields => (hasPauseBox(fields) ? fields || [] : [...(fields || []), DEFAULT_PAUSE]);
