// The residence's internal HR forms drawn with pdf-lib, with their boxes placed (same field format as the agency sheets).
// They follow the layout of the paper forms (feuille verte F5, feuille jaune F1, feuille orange F9) without anyone's branding:
// the residence's logo (or its name) goes at the top left. Values are stamped on with stampPdf (server/pdf.js) and drawn over the page in the browser.
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import { drawLogo } from './logo.js';
import { DAYS, GSHIFTS, gridKey, POSTES, FORM_SERVICES } from '../public/js/hrforms.mjs';

const W = 612, H = 792;
const PAPER = {
  verte: [rgb(0.83, 0.95, 0.82), rgb(0.33, 0.5, 0.35)],
  jaune: [rgb(1, 0.96, 0.6), rgb(0.55, 0.5, 0.2)],
  orange: [rgb(0.98, 0.8, 0.42), rgb(0.55, 0.38, 0.12)],
  saumon: [rgb(0.97, 0.66, 0.56), rgb(0.55, 0.28, 0.22)],
  bleue: [rgb(0.72, 0.92, 0.95), rgb(0.36, 0.5, 0.55)],
  mauve: [rgb(0.84, 0.8, 0.94), rgb(0.4, 0.35, 0.52)],
};

async function sheet(color) {
  const doc = await PDFDocument.create();
  const page = doc.addPage([W, H]);
  const f = await doc.embedFont(StandardFonts.Helvetica), b = await doc.embedFont(StandardFonts.HelveticaBold), it = await doc.embedFont(StandardFonts.HelveticaOblique);
  const [paper, band] = PAPER[color];
  const ink = rgb(0.1, 0.1, 0.1), rule = rgb(0.2, 0.2, 0.2), white = rgb(1, 1, 1);
  const fields = [];
  page.drawRectangle({ x: 0, y: 0, width: W, height: H, color: paper });
  // y is measured from the top of the page here; pdf-lib measures from the bottom
  const D = {
    doc, page, fields, f, b, it,
    text: (s, x, y, size = 9, font = f, color = ink) => page.drawText(s, { x, y: H - y, size, font, color }),
    right: (s, x, y, size = 9, font = f) => page.drawText(s, { x: x - font.widthOfTextAtSize(s, size), y: H - y, size, font, color: ink }),
    center: (s, y, size = 9, font = f, color = ink) => page.drawText(s, { x: (W - font.widthOfTextAtSize(s, size)) / 2, y: H - y, size, font, color }),
    rect: (x, y, w, h, o = {}) => page.drawRectangle({ x, y: H - y - h, width: w, height: h, borderColor: rule, borderWidth: 0.8, ...o }),
    hline: (x1, x2, y, t = 0.8) => page.drawLine({ start: { x: x1, y: H - y }, end: { x: x2, y: H - y }, thickness: t, color: rule }),
    vline: (x, y1, y2) => page.drawLine({ start: { x, y: H - y1 }, end: { x, y: H - y2 }, thickness: 0.8, color: rule }),
    band: (s, x, y, w, h = 16) => { page.drawRectangle({ x, y: H - y - h, width: w, height: h, color: band }); page.drawText(s, { x: x + 8, y: H - y - h + 4.5, size: 9.5, font: b, color: white }); },
    dark: (s, y, h = 18) => { page.drawRectangle({ x: 24, y: H - y - h, width: W - 48, height: h, color: rgb(0.15, 0.15, 0.15) }); const sz = 11; page.drawText(s, { x: (W - b.widthOfTextAtSize(s, sz)) / 2, y: H - y - h + 5, size: sz, font: b, color: white }); },
    field: (id, type, x, y, w, h, extra = {}) => fields.push({ id, type, page: 0, x: +(x / W).toFixed(4), y: +(y / H).toFixed(4), w: +(w / W).toFixed(4), h: +(h / H).toFixed(4), label: '', ...extra }),
  };
  // a white box with an optional field (checkbox, or an automatic check from a value)
  D.box = (x, y, id, extra) => { D.rect(x, y, 10, 10, { color: white }); if (id) D.field(id, extra ? 'check' : 'checkbox', x, y, 10, 10, extra || {}); };
  D.check = (x, y, label, id, extra, size = 9) => { D.box(x, y, id, extra); D.text(label, x + 15, y + 8.5, size); };
  D.header = (top, code, title, residence) => {
    D.center(top, 48, 12, b);
    D.name = [residence, 36, 92, 14]; // drawn in hrForm: the residence's logo, or its name
    D.right('FORMULAIRE ' + code, W - 36, 84, 12, b);
    D.right(title, W - 36, 104, title.length > 26 ? 15 : 16, b);
    D.right('N.B. : Complétez le formulaire en lettres moulées', W - 36, 116, 7.5);
    D.hline(36, W - 36, 122, 1.2);
  };
  return D;
}

// a paragraph wrapped to a width (y = first baseline)
function para(D, s, x, y, w, size = 8.5, font = D.f, lh = 11) {
  const words = s.split(' '); let line = '';
  for (const wd of words) {
    const tryL = line ? line + ' ' + wd : wd;
    if (font.widthOfTextAtSize(tryL, size) > w && line) { D.text(line, x, y, size, font); y += lh; line = wd; } else line = tryL;
  }
  if (line) D.text(line, x, y, size, font);
  return y + lh;
}

// the employee block shared by the green and yellow forms
function empBlock(D, y) {
  D.band('INFORMATION SUR L’EMPLOYÉ(E)', 36, y, 300);
  D.text('Date :', 352, y + 12, 10, D.b);
  D.hline(386, 536, y + 15);
  D.field('date', 'date', 386, y + 1, 150, 14);
  const T = y + 24, R = 24;
  D.rect(36, T, 540, R * 2);
  D.hline(36, 456, T + R); D.vline(110, T, T + R * 2); D.vline(255, T, T + R * 2); D.vline(310, T, T + R * 2); D.vline(456, T, T + R * 2);
  D.text('Nom :', 42, T + 15, 10); D.text('Prénom :', 260, T + 15, 10);
  D.text('Résidence :', 42, T + R + 15, 10); D.text('Service :', 260, T + R + 15, 10);
  D.text('# de l’employé(e)', 462, T + 12, 8.5);
  D.field('nom', 'text', 113, T + 4, 140, 16); D.field('prenom', 'text', 313, T + 4, 140, 16);
  D.field('residence', 'text', 113, T + R + 4, 140, 16); D.field('service', 'text', 313, T + R + 4, 140, 16);
  D.field('empno', 'text', 460, T + R + 4, 112, 16);
  return T + R * 2;
}

async function verte(residence) {
  const D = await sheet('verte');
  D.header('À REMPLIR PAR L’EMPLOYÉ(E)', 'F5', 'NON-CONFORMITÉ DE POINTAGE', residence);
  let y = empBlock(D, 134) + 14;
  D.band('INFORMATION SUR LE POINTAGE', 36, y, 300);
  y += 26;
  D.rect(36, y, 126, 44); D.hline(36, 162, y + 22);
  D.text('Date du poinçon manqué', 44, y + 10, 8.5); D.text('(aaaa/mm/jj)', 72, y + 19, 7.5);
  D.field('d_punch', 'date', 42, y + 26, 116, 14);
  const cols = [['Heure', 'd’arrivée', 'h_arr', 'text'], ['Repas', '(minutes)', 'repas', 'text'], ['Heure', 'du départ', 'h_dep', 'text'], ['Heures total', '', 'h_tot', 'text'], ['Heures total', 'à payer', 'h_pay', 'text']];
  const cw = (576 - 170) / cols.length;
  D.rect(170, y, 576 - 170, 44); D.hline(170, 576, y + 22);
  cols.forEach(([a, b2, id, ty], i) => {
    const x = 170 + i * cw;
    if (i) D.vline(x, y, y + 44);
    D.text(a, x + (cw - D.f.widthOfTextAtSize(a, 8.5)) / 2, y + (b2 ? 10 : 14), 8.5);
    if (b2) D.text(b2, x + (cw - D.f.widthOfTextAtSize(b2, 8.5)) / 2, y + 19, 8.5);
    D.field(id, ty, x + 6, y + 26, cw - 12, 14);
  });
  y += 58;
  D.text('Temps de repas payé :', 250, y, 9);
  D.check(352, y - 8.5, 'oui', 'rp_oui', { src: 'f:repas_paye', match: 'Oui' });
  D.check(400, y - 8.5, 'non', 'rp_non', { src: 'f:repas_paye', match: 'Non' });
  y += 14;
  D.band('MOTIFS DE LA NON-CONFORMITÉ', 36, y, 300);
  y += 28;
  D.check(46, y, 'Biométrie ne fonctionne pas', 'm_bio');
  D.check(46, y + 22, 'Oubli de poinçonner', 'm_oubli');
  D.check(46, y + 44, 'Quart non standard', 'm_quart');
  D.check(46, y + 66, 'Pause non prise à la demande', 'm_pause'); D.text('du superviseur', 61, y + 85, 9);
  D.check(310, y, 'Attente de la relève', 'm_releve');
  D.check(310, y + 22, 'Arrivée ou départ hors des heures', 'm_hors'); D.text('normales du quart de travail (ex. : retard)', 325, y + 41, 9);
  D.check(310, y + 56, 'Autres (spécifiez)', 'm_autre'); D.hline(410, 576, y + 66);
  D.field('m_autre_txt', 'text', 412, y + 53, 162, 13);
  y += 110;
  D.band('SIGNATURE DE L’EMPLOYÉ(E)', 36, y, 300);
  y += 66;
  D.hline(36, 290, y); D.hline(340, 520, y);
  D.text('Signature de l’employé(e)', 36, y + 12, 8.5); D.text('Date (aaaa/mm/jj)', 384, y + 12, 8.5);
  D.field('sig_emp', 'sig', 40, y - 38, 246, 36, { src: 'sig:emp' });
  D.field('emp_date', 'date', 344, y - 16, 172, 14);
  y += 24;
  D.band('APPROBATION', 36, y, 300);
  y += 64;
  D.hline(36, 290, y); D.hline(340, 520, y);
  D.text('Signature du cadre de service', 36, y + 12, 8.5); D.text('Date (aaaa/mm/jj)', 384, y + 12, 8.5);
  D.field('sig_sup', 'sig', 40, y - 38, 246, 36, { src: 'sig:sup' });
  D.field('sup_date', 'date', 344, y - 16, 172, 14);
  D.text('Cadre de service (lettres moulées) :', 36, y + 28, 8.5);
  D.hline(186, 400, y + 30);
  D.field('sup_name', 'text', 190, y + 17, 208, 13);
  y += 44;
  D.dark('À REMPLIR PAR LE SERVICE DE LA PAIE', y);
  y += 30;
  D.box(36, y, 'infopunch');
  D.hline(56, 290, y + 26); D.hline(340, 520, y + 26);
  D.field('hor_name', 'text', 60, y + 12, 228, 13);
  D.field('hor_date', 'date', 344, y + 12, 172, 13);
  D.text('Traité, inscrit dans Info Punch (lettres moulées)', 36, y + 38, 8.5); D.text('Date (aaaa/mm/jj)', 384, y + 38, 8.5);
  y += 50;
  D.rect(30, y, W - 60, 30, { borderDashArray: [2, 2] });
  D.center('Ce formulaire doit être rempli, signé par l’employé(e) et remis au responsable dans la journée de l’événement. Veuillez vous', y + 12, 7.5);
  D.center('assurer d’obtenir l’approbation de votre supérieur immédiat (le lendemain dès l’arrivée pour les non-conformités de fin de journée).', y + 23, 7.5);
  return D;
}

async function jaune(residence) {
  const D = await sheet('jaune');
  D.header('À REMPLIR PAR L’EMPLOYÉ(E)', 'F1', 'DEMANDE D’ABSENCE AUTORISÉE', residence);
  let y = empBlock(D, 134) + 12;
  D.band('PÉRIODE DE L’ABSENCE', 36, y, 300);
  D.right('Maximum de 5 jours par semaine', 576, y + 26, 9.5, D.b);
  y += 32;
  D.rect(36, y, 540, 28);
  [200, 364, 412, 470, 520].forEach(x => D.vline(x, y, y + 28));
  D.text('Du :', 42, y + 18, 11, D.b); D.text('Au :', 206, y + 18, 11, D.b);
  D.text('Nbre jrs', 368, y + 11, 7.5); D.text('total', 368, y + 20, 7.5); D.text('Nbre jrs', 474, y + 11, 7.5); D.text('payés', 474, y + 20, 7.5);
  D.field('du', 'date', 66, y + 7, 130, 15); D.field('au', 'date', 230, y + 7, 130, 15);
  D.field('nb_total', 'text', 416, y + 7, 50, 15); D.field('nb_payes', 'text', 524, y + 7, 48, 15);
  y += 38;
  D.band('NATURE DE L’ABSENCE', 36, y, 300);
  y += 28;
  D.text('Toute demande d’absence doit être approuvée par écrit au préalable pour être effective', 36, y, 9);
  y += 8;
  // three columns: tick boxes, and the number of days next to them
  const nb = (x, y0, h, id) => { D.rect(x, y0, 54, h, { color: rgb(1, 0.99, 0.85) }); D.text('Nbre de jour', x + 4, y0 + 8, 6.5); D.field(id, 'text', x + 4, y0 + 10, 46, h - 12); };
  D.check(40, y + 4, 'Journée de maladie', 'n_maladie'); nb(178, y, 26, 'j_maladie');
  D.check(40, y + 30, 'Congé', 'n_conge'); D.text('(maternité/paternité/parental)', 55, y + 47, 7.5); nb(178, y + 26, 28, 'j_conge');
  D.check(40, y + 58, 'Vacances', 'n_vac'); nb(178, y + 54, 26, 'j_vac');
  D.check(40, y + 86, 'Paiement de vacances (avant départ)', 'n_paievac'); D.text('Spécifiez date de paie :', 55, y + 106, 8); D.hline(148, 232, y + 107);
  D.field('paie_date', 'date', 150, y + 95, 80, 11);
  D.check(244, y + 4, 'Congé sociaux', 'n_sociaux'); D.text('(décès, mariage, autres)', 259, y + 21, 7.5); nb(382, y, 28, 'j_sociaux');
  D.check(244, y + 34, 'Congé rémunéré', 'n_remun'); nb(382, y + 28, 26, 'j_remun');
  D.check(244, y + 60, 'Autres (spécifiez)', 'n_autre'); D.hline(259, 376, y + 82); nb(382, y + 54, 28, 'j_autre');
  D.field('autre_txt', 'text', 260, y + 71, 114, 11);
  D.check(244, y + 90, 'Journée sans solde', 'n_sanssolde'); nb(382, y + 82, 28, 'j_sanssolde');
  D.check(446, y + 6, 'Férié(s) (spécifiez)', 'n_ferie'); D.hline(446, 576, y + 36); D.field('ferie_txt', 'text', 448, y + 24, 126, 11);
  D.check(446, y + 54, 'Férié(s) en banque', 'n_banque'); D.text('(spécifiez)', 461, y + 72, 7.5); D.hline(446, 576, y + 96); D.field('banque_txt', 'text', 448, y + 84, 126, 11);
  y += 118;
  D.rect(36, y, 540, 40); D.hline(36, 576, y + 16);
  D.text('COMMENTAIRES :', 42, y + 12, 10, D.b);
  D.field('comm', 'textarea', 40, y + 17, 532, 22);
  y += 76;
  D.hline(36, 290, y); D.hline(340, 520, y);
  D.text('Signature de l’employé(e)', 36, y + 12, 8.5); D.text('Date (aaaa/mm/jj)', 384, y + 12, 8.5);
  D.field('sig_emp', 'sig', 40, y - 32, 246, 30, { src: 'sig:emp' });
  D.field('emp_date', 'date', 344, y - 15, 172, 13);
  y += 20;
  D.band('AUTORISATION DE LA DEMANDE', 36, y, 300);
  y += 24;
  D.check(40, y, 'Demande acceptée', 'd_acc', { src: 'f:decision', match: 'Acceptée' }, 10);
  D.check(176, y, 'Demande refusée', 'd_ref', { src: 'f:decision', match: 'Refusée' }, 10);
  D.check(312, y, 'Employé(e) informé(e)', 'informe', undefined, 10);
  D.text('(IMPORTANT : Ne pas classer avant d’avoir informé l’employé(e))', 312, y + 20, 7, D.it);
  y += 28;
  D.rect(36, y, 540, 44); D.hline(36, 576, y + 16);
  D.text('COMMENTAIRES :', 42, y + 12, 10, D.b);
  D.field('aut_comm', 'textarea', 40, y + 17, 532, 26);
  y += 74;
  D.hline(36, 290, y); D.hline(340, 520, y);
  D.text('Signature de l’administration', 36, y + 12, 8.5); D.text('Date (aaaa/mm/jj)', 384, y + 12, 8.5);
  D.field('sig_dir', 'sig', 40, y - 30, 246, 28, { src: 'sig:dir' });
  D.field('dir_date', 'date', 344, y - 15, 172, 13);
  y += 22;
  D.box(36, y, 'inscrit_hor'); D.hline(56, 290, y + 12); D.hline(340, 520, y + 12);
  D.text('Inscrit à l’horaire', 60, y + 22, 8.5); D.text('Date (aaaa/mm/jj)', 384, y + 22, 8.5);
  D.field('ins_name', 'text', 60, y - 1, 228, 12); D.field('ins_date', 'date', 344, y - 1, 172, 12);
  y += 32;
  D.box(36, y, 'infopunch'); D.hline(56, 290, y + 12); D.hline(340, 520, y + 12);
  D.text('Inscrit dans Info Punch', 60, y + 22, 8.5); D.text('Date (aaaa/mm/jj)', 384, y + 22, 8.5);
  D.field('adm_name', 'text', 60, y - 1, 228, 12); D.field('adm_date', 'date', 344, y - 1, 172, 12);
  D.center('Transmettre une copie approuvée au service de la paie dans la période de paie concernée', H - 20, 8.5);
  return D;
}

async function dispo(residence, sector, color) {
  const D = await sheet(color);
  D.center('À REMPLIR PAR L’EMPLOYÉ(E)', 44, 12, D.b);
  D.name = [residence, 36, 88, 14];
  D.right('FORMULAIRE F9', W - 36, 78, 12, D.b);
  D.right('FORMULAIRE DE DISPONIBILITÉS', W - 36, 96, 15, D.b);
  D.right('N.B. : Complétez le formulaire en lettres moulées', W - 36, 107, 7.5);
  const white = rgb(1, 1, 1);
  let y = 118;
  D.text('Valide à partir du :', 36, y + 13, 10, D.b); D.rect(132, y, 140, 18, { color: white }); D.field('valide_du', 'date', 136, y + 2, 132, 14);
  D.text('Reçu le :', 330, y + 13, 10, D.b); D.rect(380, y, 140, 18, { color: white }); D.field('recu_le', 'date', 384, y + 2, 132, 14);
  y += 28;
  D.band('INFORMATION SUR L’EMPLOYÉ(E)', 30, y, 340); D.band('SECTEUR', 378, y, 204);
  y += 30;
  D.text('Vous devez cocher un seul secteur par feuille de disponibilité', 110, y, 8.5, D.it);
  D.check(380, y - 8.5, 'RPA - RI', 'sec_rpa', { src: 'f:secteur', match: 'RPA - RI' });
  D.check(470, y - 8.5, 'CHSLD', 'sec_chsld', { src: 'f:secteur', match: 'CHSLD' });
  y += 8;
  const R = 17, top = y;
  D.rect(30, top, 186, R * 5, { color: white });
  ['Nom', 'Prénom', 'Téléphone', 'Téléphone 2', 'Courriel'].forEach((l, i) => { if (i) D.hline(30, 216, top + R * i); D.text(l, 34, top + R * i + 12, 8.5, D.b); });
  D.vline(92, top, top + R * 5);
  ['nom', 'prenom', 'tel', 'tel2', 'courriel'].forEach((id, i) => D.field(id, 'text', 95, top + R * i + 2, 119, 13));
  D.rect(222, top, 192, R * 5, { color: white });
  D.hline(222, 414, top + R); D.hline(222, 414, top + R * 2); D.vline(290, top, top + R * 5);
  D.text('Résidence', 226, top + 12, 8.5, D.b); D.text('# employé(e)', 226, top + R + 12, 8.5, D.b); D.text('Poste', 226, top + R * 3 + 8, 8.5, D.b);
  D.field('residence', 'text', 293, top + 2, 119, 13); D.field('empno', 'text', 293, top + R + 2, 119, 13);
  POSTES.forEach((p, i) => D.check(296 + (i % 2) * 62, top + R * 2 + 4 + Math.floor(i / 2) * 16, p, 'po' + i, { src: 'f:poste', match: p }, 8));
  D.rect(420, top, 162, R * 5, { color: white }); D.vline(472, top, top + R * 5);
  D.text('Service', 426, top + R * 2 + 12, 8.5, D.b);
  FORM_SERVICES.forEach((s, i) => D.check(477, top + 3 + i * 16.5, s, 'sv' + i, { src: 'f:service', match: s }, 8));
  y = top + R * 5 + 10;
  D.band('INFORMATION SUR LES DISPONIBILITÉS', 30, y, 552);
  y += 30;
  D.text('Je suis disponible à travailler :', 30, y, 9, D.b);
  D.text('Titulaire d’un poste :', 318, y, 9);
  D.check(428, y - 8.5, 'Temps plein', 'st_tp', { src: 'f:statut', match: 'Temps plein' }, 8.5);
  D.check(500, y - 8.5, 'Temps partiel', 'st_tpa', { src: 'f:statut', match: 'Temps partiel' }, 8.5);
  y += 15;
  D.text('Une fin de semaine sur deux', 30, y, 9); D.text('(Obligatoire)', 190, y, 8.5, D.it);
  D.text('Sans poste officiel :', 318, y, 9);
  D.check(428, y - 8.5, 'Sur appel', 'st_sa', { src: 'f:statut', match: 'Sur appel' }, 8.5);
  y += 15;
  D.text('Toutes les fins de semaine :', 30, y, 9);
  D.check(190, y - 8.5, 'Oui', 'fds_o', { src: 'f:fds', match: 'Oui' }); D.check(236, y - 8.5, 'Non', 'fds_n', { src: 'f:fds', match: 'Non' });
  D.text('Combien de jours :', 318, y, 9); D.rect(428, y - 11, 92, 15, { color: white }); D.field('jours', 'text', 432, y - 10, 84, 13);
  y += 15;
  D.text('Petit quart pour accompagnement :', 30, y, 9);
  D.check(190, y - 8.5, 'Oui', 'pq_o', { src: 'f:petit', match: 'Oui' }); D.check(236, y - 8.5, 'Non', 'pq_n', { src: 'f:petit', match: 'Non' });
  y += 10;
  const grid = (g, y0) => {
    const L = 30, X0 = 84, cw = (582 - X0) / 14, hh = 12, rh = 17;
    D.rect(L, y0, 552, hh * 2 + rh * 3, { color: white });
    D.hline(X0, 582, y0 + hh); D.hline(L, 582, y0 + hh * 2);
    D.text('Semaine 1', X0 + cw * 3.5 - 20, y0 + 9, 8.5, D.b); D.text('Semaine 2', X0 + cw * 10.5 - 20, y0 + 9, 8.5, D.b);
    for (let i = 0; i < 14; i++) { const x = X0 + cw * i; D.vline(x, i % 7 ? y0 + hh : y0, y0 + hh * 2 + rh * 3); D.text(DAYS[i % 7], x + cw / 2 - 3, y0 + hh + 9, 8.5, D.b); }
    GSHIFTS.forEach((s, r) => {
      const yy = y0 + hh * 2 + rh * r;
      if (r) D.hline(L, 582, yy);
      D.text(s.toUpperCase(), L + 8, yy + 12, 8.5, D.b);
      for (let w = 1; w <= 2; w++) for (let d = 0; d < 7; d++) D.field(gridKey(g, w, d, s), 'checkbox', X0 + cw * ((w - 1) * 7 + d) + cw / 2 - 6, yy + 3, 12, 11);
    });
    return y0 + hh * 2 + rh * 3;
  };
  D.band('DISPONIBILITÉ', 30, y, 552);
  D.right('L’horaire sera bâti en fonction des disponibilités inscrites', 576, y + 11, 7.5, D.it);
  y += 26;
  D.text('Faites un X dans les cases correspondant aux quarts', 30, y, 8.5, D.b); D.text('où vous êtes DISPONIBLE OBLIGATOIREMENT.', 30, y + 10, 8.5, D.b);
  D.rect(330, y - 9, 252, 24);
  D.text('Si vous êtes titulaire d’un poste, vos disponibilités doivent être', 334, y, 7); D.text('égales ou supérieures au nombre de jours de votre poste.', 334, y + 9, 7);
  y = grid('g1', y + 18) + 10;
  D.band('DISPONIBILITÉ - SUR APPEL', 30, y, 552);
  y += 27;
  D.text('Indiquez les moments où vous seriez disposé(e) à travailler sur appel, sans obligation d’accepter.', 30, y, 8.5, D.it);
  y = grid('g2', y + 6) + 16;
  D.text('Je suis disponible pour du temps supplémentaire :', 30, y, 9);
  D.check(260, y - 8.5, 'Oui', 'ts_o', { src: 'f:ts', match: 'Oui' }); D.check(306, y - 8.5, 'Non', 'ts_n', { src: 'f:ts', match: 'Non' });
  y += 16;
  D.text('Si oui, pour quel quart de travail :', 30, y, 9);
  D.check(190, y - 8.5, 'Nuit', 'ts_nuit'); D.check(240, y - 8.5, 'Jour', 'ts_jour'); D.check(290, y - 8.5, 'Soir', 'ts_soir');
  y += 44;
  D.hline(30, 230, y); D.hline(250, 420, y); D.hline(440, 582, y);
  D.text('Signature de l’employé(e)', 30, y + 11, 8.5); D.text('Date (aaaa/mm/jj)', 290, y + 11, 8.5); D.text('Initiales, resp. horaire en rés.', 444, y + 11, 8.5);
  D.field('sig_emp', 'sig', 34, y - 30, 192, 28, { src: 'sig:emp' });
  D.field('emp_date', 'date', 254, y - 15, 162, 13);
  D.field('hor_ini', 'text', 444, y - 15, 134, 13);
  D.center('À remettre à la personne responsable des horaires', H - 30, 9.5, D.b);
  D.text('Secteur : ' + sector, 30, H - 30, 7.5);
  return D;
}

async function paie(residence) {
  const D = await sheet('bleue');
  D.header('À REMPLIR PAR L’EMPLOYÉ(E)', 'F4', 'DEMANDE D’AJUSTEMENT - PAIE', residence);
  let y = empBlock(D, 134) + 14;
  D.band('DEMANDE D’AJUSTEMENT', 36, y, 300);
  y += 28;
  D.check(46, y, 'Prime soir/nuit manquante', 'a_prime', undefined, 10);
  D.check(46, y + 22, 'Vacances non payées', 'a_vac', undefined, 10);
  D.check(46, y + 44, 'Temps supplémentaire non payé', 'a_ts', undefined, 10);
  D.rect(300, y - 4, 60, 40, { color: rgb(1, 1, 1) });
  D.field('nb_heures', 'text', 304, y + 8, 52, 16);
  D.text('Nombre d’heures', 372, y + 10, 10); D.text('à corriger et à payer', 372, y + 23, 10);
  y += 64;
  D.rect(36, y, 540, 40); D.hline(36, 576, y + 20);
  D.text('Autres :', 42, y + 14, 10);
  D.field('a_autre_txt', 'text', 84, y + 4, 486, 14);
  y += 58;
  D.text('Initiales', 36, y, 7.5);
  D.rect(36, y + 4, 36, 28, { color: rgb(1, 1, 1) });
  D.field('initiales', 'text', 39, y + 10, 30, 16);
  para(D, 'Je certifie que les informations ci-dessus sont exactes et je comprends que mon supérieur fera les vérifications nécessaires à l’appui. Faire une fausse réclamation est une faute grave qui par conséquent pourrait entraîner un congédiement immédiat.', 84, y + 8, 490, 9.5, D.f, 12);
  y += 92;
  D.hline(36, 290, y); D.hline(340, 520, y);
  D.text('Signature de l’employé(e)', 36, y + 12, 8.5); D.text('Date (aaaa/mm/jj)', 384, y + 12, 8.5);
  D.field('sig_emp', 'sig', 40, y - 36, 246, 34, { src: 'sig:emp' });
  D.field('emp_date', 'date', 344, y - 15, 172, 13);
  y += 26;
  D.band('AUTORISATION / COMMENTAIRES', 36, y, 300);
  y += 26;
  D.check(40, y, 'Demande acceptée', 'd_acc', { src: 'f:decision', match: 'Acceptée' }, 10);
  D.check(176, y, 'Demande refusée', 'd_ref', { src: 'f:decision', match: 'Refusée' }, 10);
  y += 20;
  D.rect(36, y, 540, 76);
  for (let i = 1; i < 4; i++) D.hline(36, 576, y + i * 19);
  D.field('aut_comm', 'textarea', 40, y + 3, 532, 70);
  y += 120;
  D.hline(36, 290, y); D.hline(340, 520, y);
  D.text('Signature de la direction', 36, y + 12, 8.5); D.text('Date (aaaa/mm/jj)', 384, y + 12, 8.5);
  D.field('sig_dir', 'sig', 40, y - 32, 246, 30, { src: 'sig:dir' });
  D.field('dir_date', 'date', 344, y - 15, 172, 13);
  y += 40;
  D.hline(36, 290, y); D.hline(340, 576, y);
  D.text('Autorisé par (nom, prénom et titre en lettres moulées)', 36, y + 12, 8.5); D.text('Validé par l’agente aux horaires · date', 344, y + 12, 8.5);
  D.field('aut_par', 'text', 40, y - 15, 246, 13);
  D.field('hor_name', 'text', 344, y - 15, 140, 13); D.field('hor_date', 'date', 490, y - 15, 84, 13);
  y += 30;
  D.rect(36, y, 540, 22, { borderDashArray: [2, 2] });
  D.center('Joindre une copie de votre talon de paie en guise de preuve.', y + 14, 9.5, D.b);
  return D;
}

// one person of a shift swap: who, then the scheduled and the worked shift
function swapBlock(D, y, p) {
  const R = 22;
  D.rect(36, y, 540, R * 2);
  D.hline(36, 456, y + R); D.vline(110, y, y + R * 2); D.vline(255, y, y + R * 2); D.vline(310, y, y + R * 2); D.vline(456, y, y + R * 2);
  D.text('Nom :', 42, y + 15, 10); D.text('Prénom :', 260, y + 15, 10);
  D.text('Résidence :', 42, y + R + 15, 10); D.text('Service :', 260, y + R + 15, 10);
  D.text('# de l’employé(e)', 462, y + 12, 8.5);
  D.field(p + 'nom', 'text', 113, y + 4, 140, 15); D.field(p + 'prenom', 'text', 313, y + 4, 140, 15);
  D.field(p + 'residence', 'text', 113, y + R + 4, 140, 15); D.field(p + 'service', 'text', 313, y + R + 4, 140, 15);
  D.field(p + 'empno', 'text', 460, y + R + 4, 112, 15);
  const q = p ? 'rem_' : 'dem_';
  [['Date prévue à l’horaire :', q + 'prevu'], ['Date qui sera travaillée :', q + 'trav']].forEach(([l, id], i) => {
    const yy = y + R * 2 + 6 + i * 28;
    D.rect(36, yy, 540, 22); D.vline(176, yy, yy + 22); D.vline(400, yy, yy + 22);
    D.text(l, 42, yy + 15, 10);
    D.field(id, 'date', 182, yy + 4, 212, 15);
    ['Nuit', 'Jour', 'Soir'].forEach((s, k) => D.check(410 + k * 56, yy + 6, s, id + '_' + s.toLowerCase(), { src: 'f:' + id + '_q', match: s }, 10));
  });
  return y + R * 2 + 62;
}

async function echange(residence) {
  const D = await sheet('mauve');
  D.header('À REMPLIR PAR LES EMPLOYÉ(E)S', 'F1B', 'DEMANDE D’ÉCHANGE DE QUART', residence);
  let y = 134;
  D.band('ÉCHANGE DE QUART DE TRAVAIL', 36, y, 300);
  D.text('Date :', 352, y + 12, 10, D.b); D.hline(386, 536, y + 15); D.field('date', 'date', 386, y + 1, 150, 14);
  y += 32;
  D.center('(Toute demande d’absence doit être approuvée par écrit au préalable pour être effective)', y, 8.5);
  D.center('INFORMATIONS SUR LE DEMANDEUR', y + 14, 10, D.b);
  y = swapBlock(D, y + 20, '') + 14;
  D.center('INFORMATIONS SUR LE REMPLAÇANT', y, 10, D.b);
  y = swapBlock(D, y + 6, 'rem_') + 8;
  y = para(D, 'Politique pour les échanges de quart : sur une base exceptionnelle, deux (2) salarié(e)s d’une même résidence, d’une même classification et d’un même titre d’emploi peuvent échanger entre eux des jours de congé et leur horaire de travail tel qu’établi, avec le consentement au préalable de leur supérieur. Cependant, cet échange ne doit pas occasionner de temps supplémentaire.', 36, y + 4, 540, 7.5, D.b, 9.5);
  y += 34;
  D.hline(36, 196, y); D.hline(206, 290, y); D.hline(316, 476, y); D.hline(486, 576, y);
  D.text('Demandeur', 92, y + 11, 8.5); D.text('Date', 236, y + 11, 8.5); D.text('Échangeur', 370, y + 11, 8.5); D.text('Date', 520, y + 11, 8.5);
  D.field('sig_emp', 'sig', 38, y - 30, 156, 28, { src: 'sig:emp' }); D.field('emp_date', 'date', 208, y - 14, 80, 12);
  D.field('sig_rep', 'sig', 318, y - 30, 156, 28, { src: 'sig:rep' }); D.field('rep_date', 'date', 488, y - 14, 86, 12);
  y += 44;
  D.hline(36, 196, y); D.hline(206, 290, y);
  D.text('Approuvé par', 86, y + 11, 8.5); D.text('Date', 236, y + 11, 8.5);
  D.field('sig_hor', 'sig', 38, y - 30, 156, 28, { src: 'sig:hor' }); D.field('hor_date', 'date', 208, y - 14, 80, 12);
  D.text('Nom :', 316, y - 2, 8.5); D.hline(342, 576, y); D.field('appr', 'text', 344, y - 13, 230, 12);
  y += 22;
  D.dark('RÉSERVÉ AU SERVICE DE LA PAIE', y);
  y += 26;
  D.rect(36, y, 540, 40); D.hline(36, 576, y + 20);
  D.text('Notes :', 42, y + 14, 10);
  D.field('hor_comm', 'textarea', 84, y + 3, 488, 34);
  y += 52;
  D.box(36, y, 'traite_hor'); D.hline(56, 290, y + 14); D.hline(340, 520, y + 14);
  D.field('trh_name', 'text', 60, y + 1, 228, 12); D.field('trh_date', 'date', 344, y + 1, 172, 12);
  D.text('Traité - par la responsable des horaires', 36, y + 25, 8.5); D.text('Date (aaaa/mm/jj)', 384, y + 25, 8.5);
  y += 38;
  D.box(36, y, 'traite_paie'); D.hline(56, 290, y + 14); D.hline(340, 520, y + 14);
  D.field('paie_name', 'text', 60, y + 1, 228, 12); D.field('paie_d', 'date', 344, y + 1, 172, 12);
  D.text('Traité - par le service de paie', 36, y + 25, 8.5); D.text('Date (aaaa/mm/jj)', 384, y + 25, 8.5);
  D.center('Transmettre une copie approuvée au service de la paie dans la période de paie concernée', H - 20, 8.5, D.b);
  return D;
}

// { bytes, fields, pages } for one form of one residence
// logo: { mime, buf } of the residence's logo, drawn at the top left in place of its name
export async function hrForm(type, residence, logo) {
  const D = type === 'verte' ? await verte(residence) : type === 'jaune' ? await jaune(residence)
    : type === 'paie' ? await paie(residence) : type === 'echange' ? await echange(residence)
    : type === 'dispo_chsld' ? await dispo(residence, 'CHSLD', 'saumon') : await dispo(residence, 'RPA - RI', 'orange');
  if (D.name) {
    const [name, x, y, size] = D.name;
    // the logo box: from the top band down to the line under the header (y = baseline of the name, from the top)
    if (!(await drawLogo(D.doc, D.page, logo, x, H - y - 22, 200, 56))) D.text(name, x, y, size, D.b);
  }
  D.doc.setTitle({ verte: 'Non-conformité de pointage (F5)', jaune: 'Demande d’absence autorisée (F1)', paie: 'Demande d’ajustement de paie (F4)', echange: 'Demande d’échange de quart (F1B)', dispo_rpa: 'Disponibilités RPA-RI (F9)', dispo_chsld: 'Disponibilités CHSLD (F9)' }[type]);
  D.doc.setCreationDate(new Date('2026-01-01T00:00:00Z')); D.doc.setModificationDate(new Date('2026-01-01T00:00:00Z'));
  return { bytes: await D.doc.save(), fields: D.fields, pages: [{ w: W, h: H }] };
}
