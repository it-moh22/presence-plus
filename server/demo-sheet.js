// A generic "feuille rose" drawn with pdf-lib for the demo, with its fields already placed.
// Residences upload their own PDF in the app (Formulaires > Importer un PDF); this one only shows how it works.
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

const W = 612, H = 792;

export async function demoSheet(residence, professions) {
  const doc = await PDFDocument.create();
  doc.setTitle('Feuille rose, remplacement agence');
  const page = doc.addPage([W, H]);
  const f = await doc.embedFont(StandardFonts.Helvetica), b = await doc.embedFont(StandardFonts.HelveticaBold);
  const ink = rgb(0.13, 0.08, 0.12), rule = rgb(0.35, 0.25, 0.3);
  const fields = [];
  // y is measured from the top of the page in this file; pdf-lib measures from the bottom
  const text = (s, x, y, size = 9, font = f, color = ink) => page.drawText(s, { x, y: H - y, size, font, color });
  const rect = (x, y, w, h, opts = {}) => page.drawRectangle({ x, y: H - y - h, width: w, height: h, borderColor: rule, borderWidth: 0.8, ...opts });
  const hline = (x1, x2, y) => page.drawLine({ start: { x: x1, y: H - y }, end: { x: x2, y: H - y }, thickness: 0.8, color: rule });
  const vline = (x, y1, y2) => page.drawLine({ start: { x, y: H - y1 }, end: { x, y: H - y2 }, thickness: 0.8, color: rule });
  const field = (id, type, x, y, w, h, extra = {}) => fields.push({ id, type, page: 0, x: +(x / W).toFixed(4), y: +(y / H).toFixed(4), w: +(w / W).toFixed(4), h: +(h / H).toFixed(4), label: '', ...extra });

  page.drawRectangle({ x: 0, y: 0, width: W, height: H, color: rgb(0.99, 0.87, 0.91) });
  // top left: the residence's logo (uploaded by its director or the admin), drawn when the sheet is shown or printed
  field('logo', 'data', 40, 26, 190, 56, { src: 'logo', label: 'Logo de la résidence' });
  const right = (s, y, size, font) => text(s, W - 40 - font.widthOfTextAtSize(s, size), y, size, font);
  right('FEUILLE ROSE', 46, 22, b);
  right('REMPLACEMENT : PERSONNEL D’AGENCE', 62, 10.5, b);
  right(residence, 75, 10, b);
  right('Complétez le formulaire en lettres moulées', 85, 7.5, f);
  hline(40, W - 40, 90);

  // profession boxes
  const pro = [[professions[2], 'Infirmier(ère)'], [professions[1], 'Infirmier(ère) auxiliaire'], [professions[0], 'PAB'], [professions[3], 'Aide de service']];
  pro.forEach(([match, lab], i) => {
    const x = 40 + i * 120;
    rect(x, 102, 11, 11, { color: rgb(1, 1, 1) });
    text(lab, x + 16, 111, 9);
    field('p' + i, 'check', x, 102, 11, 11, { src: 'profession', match, label: lab });
  });
  text('Date :', 40, 140, 10, b);
  hline(78, 220, 142);
  field('date_top', 'data', 80, 128, 140, 14, { src: 'date', label: 'Date' });

  // main table
  const T = 155, R = 28, L = 40, X1 = 200, X2 = W - 40;
  rect(L, T, X2 - L, R * 5, { color: rgb(1, 0.95, 0.97) });
  for (let i = 1; i < 5; i++) hline(L, X2, T + R * i);
  vline(X1, T, T + R * 5);
  text('Nom de l’agence :', L + 6, T + 18, 10, b);
  field('agency', 'data', X1 + 4, T + 6, X2 - X1 - 8, 16, { src: 'agency', label: 'Agence' });
  text('Nom :', L + 6, T + R + 18, 10, b);
  vline(390, T + R, T + R * 2); text('Prénom :', 396, T + R + 18, 10, b);
  field('nom', 'data', X1 + 4, T + R + 6, 182, 16, { src: 'empLast', label: 'Nom' });
  field('prenom', 'data', 446, T + R + 6, X2 - 450, 16, { src: 'empFirst', label: 'Prénom' });
  text('Date de remplacement :', L + 6, T + R * 2 + 18, 10, b);
  const C = [320, 410, 490];
  for (const x of C) vline(x, T + R * 2, T + R * 4);
  text('Heure d’arrivée', 326, T + R * 2 + 17, 8, b); text('Heure de départ', 416, T + R * 2 + 17, 8, b); text('Pause (min)', 496, T + R * 2 + 17, 8, b);
  field('date_r', 'data', X1 + 4, T + R * 2 + 6, 112, 16, { src: 'date', label: 'Date de remplacement' });
  text('Quart de travail remplacé :', L + 6, T + R * 3 + 13, 10, b);
  text('(encerclez)', L + 6, T + R * 3 + 23, 7.5);
  ['Nuit', 'Jour', 'Soir'].forEach((s, i) => {
    const x = X1 + 8 + i * 38;
    text(s, x + 6, T + R * 3 + 18, 10);
    field('q' + i, 'check', x, T + R * 3 + 5, 34, 18, { src: 'shift', match: s, mark: 'circle', label: s });
  });
  field('start', 'data', C[0] + 6, T + R * 3 + 6, 78, 16, { src: 'start', label: 'Heure d’arrivée' });
  field('end', 'data', C[1] + 6, T + R * 3 + 6, 70, 16, { src: 'end', label: 'Heure de départ' });
  field('pause', 'data', C[2] + 6, T + R * 3 + 6, X2 - C[2] - 10, 16, { src: 'pause', label: 'Pause' });
  text('Nombre d’heures total :', L + 6, T + R * 4 + 18, 10, b);
  field('hours', 'data', X1 + 4, T + R * 4 + 6, 100, 16, { src: 'hours', label: 'Total' });
  vline(320, T + R * 4, T + R * 5);
  text('J’ai consulté la feuille d’urgence de la résidence', 326, T + R * 4 + 18, 8.5);
  rect(X2 - 18, T + R * 4 + 8, 12, 12, { color: rgb(1, 1, 1) });
  field('urgence', 'checkbox', X2 - 18, T + R * 4 + 8, 12, 12, { label: 'J’ai consulté la feuille d’urgence de la résidence', role: 'employe', req: true });

  // signatures
  let y = 330;
  const sigRow = (cap1, cap2, cap3, ids) => {
    hline(40, 300, y); if (cap2) { hline(320, 400, y); hline(420, W - 40, y); }
    text(cap1, 40, y + 12, 8.5); text(cap2, 320, y + 12, 8.5); text(cap3, 420, y + 12, 8.5);
    ids.forEach(([id, type, x, w, src, label]) => field(id, type, x, y - (type === 'sig' ? 30 : 16), w, type === 'sig' ? 30 : 14, { src, label }));
    y += 46;
  };
  sigRow('Signature de la personne de l’agence', 'Initiales', 'Date (aaaa/mm/jj)', [['sig_e', 'sig', 40, 260, 'sig_emp', 'Signature employé(e)'], ['ini_e', 'data', 322, 76, 'empInitials', 'Initiales employé(e)'], ['date_e', 'data', 422, 140, 'empSignDate', 'Date']]);
  sigRow('Coordonnateur / cadre supérieur (lettres moulées)', 'Initiales', 'Date (aaaa/mm/jj)', [['nom_c', 'data', 40, 260, 'coordName', 'Coordination'], ['ini_c', 'data', 322, 76, 'coordInitials', 'Initiales coordination'], ['date_c', 'data', 422, 140, 'coordDate', 'Date']]);
  sigRow('Signature, coordination', '', '', [['sig_c', 'sig', 40, 260, 'sig_coord', 'Signature coordination']]);

  // reserved for the residence
  y += 4;
  page.drawRectangle({ x: 20, y: H - y - 20, width: W - 40, height: 20, color: rgb(0.2, 0.12, 0.18) });
  const res = 'RÉSERVÉ À LA RÉSIDENCE';
  text(res, (W - b.widthOfTextAtSize(res, 11)) / 2, y + 14, 11, b, rgb(1, 1, 1));
  y += 32;
  rect(40, y, W - 80, 58, { color: rgb(1, 0.95, 0.97) });
  text('NOTE :', 46, y + 14, 10, b);
  hline(40, W - 40, y + 20); hline(40, W - 40, y + 39);
  field('note', 'textarea', 88, y + 3, W - 136, 52, { label: 'Note (réservé à la résidence)', role: 'dir', req: false });
  y += 72;
  rect(40, y, 14, 14, { color: rgb(1, 1, 1) });
  text('Entrée dans le système de paie', 62, y + 11, 10);
  field('paie', 'checkbox', 40, y, 14, 14, { label: 'Entrée dans le système de paie', role: 'dir', req: false });
  y += 50;
  sigRow('Responsable de la paie en résidence (lettres moulées)', 'Initiales', 'Date (aaaa/mm/jj)', [['nom_d', 'data', 40, 260, 'dirName', 'Direction'], ['ini_d', 'data', 322, 76, 'dirInitials', 'Initiales direction'], ['date_d', 'data', 422, 140, 'dirDate', 'Date']]);
  sigRow('Signature, direction', '', '', [['sig_d', 'sig', 40, 260, 'sig_dir', 'Signature direction']]);
  const f1 = 'Le personnel d’agence n’est pas autorisé à faire du temps supplémentaire sans autorisation.';
  const f2 = 'Ce document est archivé en résidence après la validation des factures. Un formulaire par quart remplacé.';
  text(f1, (W - b.widthOfTextAtSize(f1, 9)) / 2, H - 46, 9, b);
  text(f2, (W - f.widthOfTextAtSize(f2, 8.5)) / 2, H - 32, 8.5);
  return { bytes: await doc.save(), fields, pages: [{ w: W, h: H }] };
}
