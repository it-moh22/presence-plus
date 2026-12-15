// Residence PDF sheets: read the page sizes of an uploaded PDF, and stamp a filled sheet onto it.
import { PDFDocument, StandardFonts, rgb, degrees } from 'pdf-lib';
import { resolveField, withDefaults } from '../public/js/fieldmap.mjs';

const MAX_PAGES = 6;

// page sizes as displayed (a page with /Rotate 90 or 270 is shown with width and height swapped)
export async function inspectPdf(buf) {
  let doc;
  try { doc = await PDFDocument.load(buf, { updateMetadata: false }); } catch (e) { return null; }
  const pages = doc.getPages();
  if (!pages.length || pages.length > MAX_PAGES) return null;
  return pages.map(p => {
    const { width, height } = p.getSize(), r = ((p.getRotation().angle % 360) + 360) % 360;
    return r === 90 || r === 270 ? { w: Math.round(height), h: Math.round(width) } : { w: Math.round(width), h: Math.round(height) };
  });
}

// map a point given as fractions of the displayed page (from the top-left) to PDF user space
function mapper(page) {
  const { width: W, height: H } = page.getSize();
  const r = ((page.getRotation().angle % 360) + 360) % 360;
  const pt = (fx, fy) => {
    if (r === 90) return { x: fy * W, y: fx * H };
    if (r === 180) return { x: W - fx * W, y: fy * H };
    if (r === 270) return { x: W - fy * W, y: H - fx * H };
    return { x: fx * W, y: H - fy * H };
  };
  const dw = r === 90 || r === 270 ? H : W, dh = r === 90 || r === 270 ? W : H;
  return { pt, r, dw, dh };
}

// Helvetica only knows the WinAnsi characters: replace or drop anything else instead of failing
function safe(font, s) {
  const t = String(s ?? '').replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();
  let out = '';
  for (const ch of t) { try { font.encodeText(ch); out += ch; } catch (e) { /* skip */ } }
  return out;
}

export async function stampPdf(buf, fields, ctx) {
  fields = withDefaults(fields);
  const doc = await PDFDocument.load(buf, { updateMetadata: false });
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const ink = rgb(0.05, 0.1, 0.45);
  const pages = doc.getPages();
  for (const f of fields || []) {
    const page = pages[f.page || 0];
    if (!page) continue;
    const res = resolveField(f, ctx, fields);
    if (!res) continue;
    const { pt, r, dw, dh } = mapper(page);
    const bw = f.w * dw, bh = f.h * dh; // box size in points, as displayed
    const rot = degrees(r);
    if (res.kind === 'text') {
      let text = safe(font, res.text);
      if (!text) continue;
      const multi = f.type === 'textarea' && bh > 24;
      let size = Math.max(6, Math.min(12, bh * 0.62));
      if (!multi) {
        while (size > 6 && font.widthOfTextAtSize(text, size) > bw - 4) size -= 0.5;
        while (text.length > 1 && font.widthOfTextAtSize(text, size) > bw - 4) text = text.slice(0, -1);
        const o = pt(f.x + 2 / dw, f.y + (bh / 2 + size * 0.35) / dh);
        page.drawText(text, { x: o.x, y: o.y, size, font, color: ink, rotate: rot });
      } else {
        size = Math.min(size, 10);
        const words = text.split(' '), lines = [];
        let cur = '';
        for (const w of words) { const n = cur ? cur + ' ' + w : w; if (font.widthOfTextAtSize(n, size) > bw - 4 && cur) { lines.push(cur); cur = w; } else cur = n; }
        if (cur) lines.push(cur);
        lines.slice(0, Math.max(1, Math.floor((bh - 2) / (size * 1.25)))).forEach((ln, i) => {
          const o = pt(f.x + 2 / dw, f.y + (2 + size * (i + 1) * 1.2) / dh);
          page.drawText(ln, { x: o.x, y: o.y, size, font, color: ink, rotate: rot });
        });
      }
    } else if (res.kind === 'check') {
      if (!res.on) continue;
      if (res.mark === 'circle') {
        const c = pt(f.x + f.w / 2, f.y + f.h / 2);
        const sx = r === 90 || r === 270 ? bh / 2 : bw / 2, sy = r === 90 || r === 270 ? bw / 2 : bh / 2;
        page.drawEllipse({ x: c.x, y: c.y, xScale: sx, yScale: sy, borderColor: ink, borderWidth: 1.4 });
      } else {
        const a = pt(f.x + f.w * 0.15, f.y + f.h * 0.15), b = pt(f.x + f.w * 0.85, f.y + f.h * 0.85);
        const c = pt(f.x + f.w * 0.85, f.y + f.h * 0.15), d = pt(f.x + f.w * 0.15, f.y + f.h * 0.85);
        page.drawLine({ start: a, end: b, thickness: 1.6, color: ink });
        page.drawLine({ start: c, end: d, thickness: 1.6, color: ink });
      }
    } else if (res.kind === 'img') {
      // the residence's logo: fit inside the box, keeping its proportions, against the left edge
      let img;
      try { img = res.logo.mime === 'image/png' ? await doc.embedPng(res.logo.buf) : await doc.embedJpg(res.logo.buf); } catch (e) { continue; }
      const s = Math.min(bw / img.width, bh / img.height), iw = img.width * s, ih = img.height * s;
      const o = pt(f.x, f.y + ((bh + ih) / 2) / dh);
      page.drawImage(img, { x: o.x, y: o.y, width: iw, height: ih, rotate: rot });
    } else if (res.kind === 'sig') {
      // signatures are drawn in a 300 x 100 box: fit it inside the field, keeping the proportions
      const scale = Math.min(bw / 300, bh / 100);
      const ox = (bw - 300 * scale) / 2 / dw, oy = (bh - 100 * scale) / 2 / dh;
      const o = pt(f.x + ox, f.y + oy);
      page.drawSvgPath(String(res.d).replace(/[^ML0-9. -]/g, ''), { x: o.x, y: o.y, scale, rotate: rot, borderColor: ink, borderWidth: 1.6 / Math.max(scale, 0.01) * 0.6 });
    }
  }
  return doc.save();
}
