// Logos of residences (top-left of their sheets and internal forms) and of agencies (their invoices).
// The image is kept in the files table (id = hash of the content); residences.logo and agencies.logo hold that id.
// Only PNG and JPEG: they are the formats pdf-lib can draw on a PDF (the browser converts other images before sending).
import crypto from 'node:crypto';
import { query } from './db.js';

const MAX = 600 * 1024;

// a data URL from the browser -> { mime, buf }, or null when it is not a PNG or JPEG image
export function parseLogo(v) {
  const m = typeof v === 'string' && v.length < MAX * 1.4 && /^data:image\/(png|jpeg);base64,([A-Za-z0-9+/=]+)$/.exec(v);
  if (!m) return null;
  const buf = Buffer.from(m[2], 'base64');
  if (buf.length < 60 || buf.length > MAX) return null;
  const png = buf[0] === 0x89 && buf.subarray(1, 4).toString() === 'PNG', jpg = buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  if (!(png || jpg)) return null;
  return { mime: png ? 'image/png' : 'image/jpeg', buf };
}

export async function storeLogo({ mime, buf }) {
  const fid = crypto.createHash('sha256').update(buf).digest('hex').slice(0, 32);
  await query('insert into files (id,mime,name,data,pages) values ($1,$2,$3,$4,$5) on conflict (id) do nothing', [fid, mime, 'logo', buf.toString('base64'), '[]']);
  return fid;
}

// { mime, buf } of a stored logo, or null
export async function logoBytes(fid) {
  if (!fid) return null;
  const r = (await query('select mime, data from files where id = $1', [fid])).rows[0];
  if (!r || !/^image\/(png|jpeg)$/.test(r.mime)) return null;
  return { mime: r.mime, buf: Buffer.from(r.data, 'base64') };
}

export const logoUrl = fid => (fid ? '/api/files/' + fid : '');

// Draw a logo inside a box (x, y from the bottom-left, in points), keeping its proportions, aligned left and centred vertically.
export async function drawLogo(doc, page, logo, x, y, w, h, opts = {}) {
  if (!logo) return false;
  let img;
  try { img = logo.mime === 'image/png' ? await doc.embedPng(logo.buf) : await doc.embedJpg(logo.buf); } catch (e) { return false; }
  const s = Math.min(w / img.width, h / img.height);
  const dw = img.width * s, dh = img.height * s;
  const ox = opts.center ? (w - dw) / 2 : 0;
  page.drawImage(img, { x: x + ox, y: y + (h - dh) / 2, width: dw, height: dh, ...(opts.rotate ? { rotate: opts.rotate } : {}) });
  return true;
}
