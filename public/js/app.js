new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true})

{
const $=s=>document.querySelector(s),app=$('#app');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
let L=LS.get('ft-lang')==='en'?'en':'fr';
const D={fr:{
importPdf:'Importer un PDF',pdfBadge:'PDF',pdfEdH:'Choisissez un type de champ, puis cliquez ou tracez un rectangle sur la feuille. Glissez pour déplacer, tirez le coin pour redimensionner.',phonePrevS:'Téléphone',
paletteH:'Choisissez un champ ci-dessus, puis cliquez sur la feuille pour le placer.',placeH:'Cliquez ou tracez un rectangle sur la feuille. Échap pour annuler.',pdfSelH:'Touchez un champ sur la feuille pour le modifier.',fieldSel:'Champ sélectionné',
source:'Information affichée',whenEq:'Cocher quand la valeur est',markL:'Marque',whoSigns:'Qui signe',whoFills:'Qui remplit',duplicate:'Dupliquer',pdfFile:'Fichier PDF',replacePdf:'Remplacer…',
coreNote:'Profession, date, heures et pause sont toujours demandées à l’employé(e) : elles servent au calcul des heures et à la facturation. Placez-les sur la feuille avec « Donnée du quart ».',
pt_data:'Donnée du quart',pt_check:'Case auto',pt_sig:'Signature',pt_text:'Texte',pt_textarea:'Texte long',pt_number:'Nombre',pt_date:'Date',pt_time:'Heure',pt_checkbox:'Case à cocher',pt_select:'Liste',
fr_employe:'Employé(e)',fr_coord:'Coordination',fr_dir:'Direction',sg_sig_emp:'Signature employé(e)',sg_sig_coord:'Signature coordination',sg_sig_dir:'Signature direction',
src_profession:'Profession',src_date:'Date du quart',src_start:'Heure d’arrivée',src_end:'Heure de départ',src_pause:'Pause',src_hours:'Total des heures',src_shift:'Quart (nuit, jour, soir)',src_empName:'Nom complet de l’employé(e)',src_empFirst:'Prénom',src_empLast:'Nom de famille',src_empInitials:'Initiales de l’employé(e)',src_agency:'Agence',src_empSignDate:'Date de signature, employé(e)',src_coordName:'Nom, coordination',src_coordInitials:'Initiales, coordination',src_coordDate:'Date, coordination',src_dirName:'Nom, direction',src_dirInitials:'Initiales, direction',src_dirDate:'Date, direction',
uploading:'Téléversement du PDF…',pdfReplaced:'PDF remplacé. Vérifiez la position des champs.',pdfTooBig:'Le PDF dépasse 12 Mo.',e_pdf_invalid:'Ce fichier n’est pas un PDF lisible (6 pages au maximum).',e_pdf_missing:'Le PDF est introuvable. Importez-le de nouveau.',e_field_box:'Un champ est mal placé sur la feuille.',
viewForm:'Formulaire',viewSheet:'Feuille',zFit:'Page entière',zWide:'Pleine largeur',zL:'Zoom',zClick:'Cliquez sur la feuille pour zoomer',sheetPrevH:'Voici votre feuille telle qu’elle sera imprimée.',openPdf:'Ouvrir le PDF',dlPdf:'Télécharger',summary:'Résumé',needLabel:'Donnez un libellé à chaque champ à remplir.',
invoices:'Factures',sh_inv:'Factures',more:'Plus',invN:'Facture',invNo:'No de facture',period:'Période',updated:'Mise à jour',noInv:'Aucune facture pour l’instant.',
i_brouillon:'Brouillon',i_envoyee:'Envoyée',i_a_corriger:'À corriger',i_approuvee:'Approuvée',i_payee:'Payée',
invSubO:'Créées à partir de vos feuilles roses approuvées, au taux convenu.',invSubD:'Chaque ligne est vérifiée automatiquement avec les feuilles roses approuvées.',newInv:'Nouvelle facture',toFixInv:'à corriger : la direction a laissé des commentaires',
k_fix:'factures à corriger',k_sent:'en attente de la direction',k_unpaid:'approuvé, à payer',k_paid:'payé',k_tocheck:'factures à vérifier',k_tocheckAmt:'montant à vérifier',
billInfo:'Informations de facturation',address:'Adresse',billEmail:'Courriel de facturation',tpsNo:'No de TPS',tvqNo:'No de TVQ',rates:'Taux horaires convenus',noRates:'Aucun taux convenu. La direction les ajoute dans Agences.',ratesH:'Fixés par la direction de la résidence. Ils servent à préremplir chaque ligne.',
newInvH:'Choisissez la période. Les quarts approuvés qui ne sont pas encore facturés sont ajoutés automatiquement, au taux convenu.',pr_last:'Mois dernier',pr_month:'Ce mois-ci',pr_2w:'2 dernières semaines',from:'Du',to:'Au',willInclude:'La facture contiendra',apprShifts:'Quarts approuvés',estTotal:'Total estimé (taxes incluses)',pendNote:'{n} feuille(s) de cette période ne sont pas encore approuvées. Elles pourront être ajoutées plus tard.',createInv:'Créer la facture',
c_missing:'Feuille introuvable',c_notappr:'Feuille pas encore validée par l’agence',c_hours:'Heures différentes de la feuille approuvée ({h})',c_period:'Hors de la période',c_dup:'Déjà facturé sur une autre facture',c_norate:'Aucun taux convenu pour cette profession',c_rate:'Taux différent du taux convenu ({r})',c_desc:'Description requise',
chkT:'Vérification automatique',chkOk:'Tout concorde avec les feuilles roses approuvées : {n} quarts, {h}.',chkIssues:'{e} erreur(s) et {w} point(s) à vérifier. Les lignes concernées sont marquées.',chkMissing:'{n} quart(s) approuvé(s) de cette période ne sont pas sur la facture.',addThem:'Les ajouter',
extraPh:'Ex. prime de nuit, frais de déplacement',descL:'Description',extraL:'Ligne supplémentaire',qty:'Quantité',unitPrice:'Prix unitaire',rateH:'Taux',seeSheet:'Voir la feuille',dirSays:'Direction :',lineCommentPh:'Commentaire pour l’agence sur cette ligne',removeComment:'Retirer',comment:'Commenter',
saveDraft:'Enregistrer',sendInv:'Envoyer',sendInvL:' à la direction',resendInv:'Renvoyer',returnInv:'Retourner',approveInv:'Approuver',markPaid:'Marquer payée',print:'Imprimer / PDF',dirComments:'Commentaires de la direction',seeLineComments:'{n} commentaire(s) sur des lignes précises, affichés ci-dessous.',
taxable:'Taxes (TPS et TVQ)',shiftLines:'Quarts',noLines:'Aucun quart sur cette facture.',extraLines:'Autres lignes',addExtra:'Ajouter une ligne (prime, frais…)',invNotes:'Notes',subtotal:'Sous-total',msgToDir:'Message à la direction',optional:'Facultatif',
reviewH:'Vérifiez les lignes. Commentez une ligne précise ou laissez un commentaire général, puis retournez la facture ou approuvez-la.',overallComment:'Commentaire général',payRef:'Référence du paiement',conversation:'Suivi et messages',writeMsg:'Écrire un message…',send:'Envoyer',
ih_create:'a créé la facture',ih_send:'a envoyé la facture',ih_resend:'a renvoyé la facture corrigée',ih_return:'a retourné la facture',ih_approve:'a approuvé la facture',ih_paid:'a marqué la facture payée',ih_message:'a écrit',
fixErrors:'Corrigez les erreurs marquées en rouge avant d’envoyer.',invSent:'Facture envoyée à la direction',needInvComment:'Ajoutez un commentaire général ou sur au moins une ligne.',invReturned:'Facture retournée à l’agence',invApproved:'Facture approuvée',invPaid:'Facture marquée payée',msgSent:'Message envoyé',
invoiceDoc:'FACTURE',itp:'Modèle de facture',itpDefH:'Utilisé pour vos prochaines factures. Vous pouvez en choisir un autre sur chaque brouillon.',itpInvH:'Pour cette facture seulement. Vos autres factures ne changent pas.',itpUse:'Utiliser ce modèle',itpColor:'Couleur',itpPrev:'Aperçu',itpEx:'Aperçu avec des quarts d’exemple.',itpDefOk:'Modèle enregistré pour vos prochaines factures',itpInvOk:'Modèle appliqué à cette facture',itpErr:'Le modèle n’a pas été enregistré. Vérifiez votre connexion et réessayez.',it_classique:'Classique',it_moderne:'Moderne',it_lettre:'Papier à lettres',it_employe:'Par employé(e)',it_compact:'Compact',itd_classique:'Simple et sobre, avec un filet sous l’en-tête.',itd_moderne:'Bandeau de couleur en haut et total mis en évidence.',itd_lettre:'Logo et nom centrés, caractères classiques.',itd_employe:'Les quarts sont regroupés par personne, avec un sous-total.',itd_compact:'Petits caractères, pour les mois avec beaucoup de quarts.',ic_noir:'Noir',ic_bleu:'Bleu',ic_sarcelle:'Sarcelle',ic_vert:'Vert',ic_orange:'Orange',ic_bordeaux:'Bordeaux',ic_violet:'Violet',billTo:'Facturé à',amount:'Montant',toVerifyInv:'Factures à vérifier',ratesF:'Taux horaires convenus ($/h)',ratesFH:'Utilisés pour préremplir les factures de cette agence. Laissez vide si aucun.',
e_inv_locked:'Cette facture ne peut plus être modifiée.',e_inv_empty:'La facture n’a aucune ligne.',e_inv_dup:'Un quart est déjà sur une autre facture.',e_inv_not_approved:'Toutes les feuilles doivent être approuvées avant l’envoi.',e_inv_line:'Vérifiez les heures et les taux.',e_inv_desc:'Chaque ligne supplémentaire doit avoir une description.',e_inv_sheet:'Une ligne ne correspond à aucune feuille de votre agence.',e_period:'Vérifiez la période.',
app:'Présence+',tag:'Toute la gestion de la résidence au même endroit, du quart d’agence à la formation du personnel.',signinSub:'Entrez le nom d’utilisateur et le mot de passe reçus de votre résidence ou de votre agence.',signinBtn:'Se connecter',lfSheets:'Feuilles d’agence',lfSheetsD:'Chaque quart rempli, signé, confirmé et vérifié en ligne.',lfHr:'Formulaires RH',lfHrD:'Demandes et suivis internes signés, traités et classés.',lfSched:'Horaire',lfSchedD:'Répartition des quarts et disponibilités du personnel.',lfTrain:'Formation',lfTrainD:'Capsules du bureau chef et registre de formation.',lfAnn:'Annonces',lfAnnD:'Les nouvelles de la résidence, approuvées par la direction.',lvWeek:'Horaire de la semaine',lvCap:'Prévention des chutes',lvAnn:'Nouvelle annonce publiée',lvAgo:'à l’instant',dgHq:'Bureau chef',dgAg:'Agence Carma Santé',dgOther:'Autres',
choose:'Choisissez votre compte',pin:'NIP (4 chiffres)',enter:'Entrer',badpin:'Nom d’utilisateur ou mot de passe incorrect.',demo:'Démo : le NIP sert à choisir un rôle, ce n’est pas une vraie sécurité.',
logout:'Quitter',loading:'Chargement des données…',nodb:'La base de données n’est pas disponible dans cette vue. Ouvrez la page sur claude.ai en étant connecté.',slow:'Les données tardent à arriver. Elles peuvent être incomplètes.',ro:'Lecture seule : votre accès à cette page ne permet pas d’enregistrer. Demandez au propriétaire de vous donner l’accès Contributeur.',
setup:'Première configuration',setupT:'Créez le compte administrateur de la plateforme. Vous ajouterez ensuite les résidences et les agences.',resName:'Nom de la résidence',dirName:'Nom du directeur ou de la directrice',create:'Créer',
dash:'Tableau de bord',verify:'À vérifier',confirm:'À confirmer',all:'Toutes les feuilles',mine:'Mes feuilles',newS:'Nouvelle feuille',forms:'Formulaires',users:'Utilisateurs',agencies:'Agences',myAg:'Mon agence',emps:'Employés',
r_admin:'Administration de la plateforme',r_agent_horaire:'Agent(e) aux horaires',r_directeur:'Directeur(trice)',r_coordonnateur:'Coordonnateur(trice)',r_agence_proprio:'Propriétaire d’agence',r_agence_employe:'Employé(e) d’agence',
s_a_confirmer:'À confirmer',s_a_verifier:'À vérifier',s_approuve:'Approuvée',s_retourne:'Retournée',
p_week:'7 derniers jours',p_30:'30 derniers jours',p_month:'Ce mois-ci',p_last:'Mois dernier',p_90:'90 derniers jours',p_all:'Tout',allAg:'Toutes les agences',allSt:'Tous les statuts',dvSub:'Les disponibilités remises par les employé(e)s, la plus récente par secteur. Cliquez sur une personne pour ouvrir sa feuille.',dvOn:'disponible',dvCall:'sur appel',dvNo:'non',dvAllSh:'Tous les quarts',dvWeek:'Semaine {n}',dvAvail:'Disponibles',dvAvailH:'par quart, chaque jour',dvFrom:'dès le {d}',hrTypeF:'Type de document',hrNoTodoType:'Rien à faire pour ce type de document.',sbHide:'Masquer le menu',sbOut:'Se déconnecter',sbShow:'Afficher le menu',allSub:'Chaque quart fait par le personnel d’agence, du plus récent au plus ancien. Cliquez sur une ligne pour ouvrir la feuille.',search:'Rechercher un nom…',
k_appr:'heures approuvées',k_pend:'heures en attente',k_shifts:'quarts approuvés',k_queue:'feuilles à traiter',
byDay:'Heures par jour',byWeek:'Heures par semaine',byAg:'Heures par agence',byProf:'Heures par profession',byEmp:'Par employé(e)',approved:'Approuvées',pending:'En attente',
emp:'Employé(e)',agency:'Agence',profession:'Profession',date:'Date',start:'Début',end:'Fin',pause:'Pause (min)',total:'Total',hours:'Heures',shifts:'Quarts',status:'Statut',form:'Formulaire',
copyCsv:'Copier en CSV',copied:'Copié dans le presse-papiers',noData:'Aucune feuille pour cette période.',noStat:'Aucune feuille avec ce statut.',noMine:'Aucune feuille pour le moment. Votre première feuille apparaîtra ici après l’envoi.',sendingB:'Envoi…',noQueue:'Rien à traiter. Tout est à jour.',
toVerify:'À vérifier maintenant',seeAll:'Tout voir',back:'← Retour',
sigEmp:'Signature de l’employé(e)',sigCoord:'Confirmation, coordination',sigDir:'Vérification, direction',signHere:'Signez ici avec le doigt ou la souris',clear:'Effacer',
submit:'Signer et envoyer',resubmit:'Corriger et renvoyer',save:'Enregistrer',cancel:'Annuler',del:'Supprimer',sure:'Confirmer ?',edit:'Modifier',
needSig:'La signature est requise.',needF:'Champ requis : ',sent:'Feuille envoyée à la coordination',
confirmBtn:'Confirmer et signer',approveBtn:'Approuver et signer',returnBtn:'Retourner à l’employé(e)',note:'Commentaire',needNote:'Ajoutez un commentaire pour expliquer le retour.',
confirmed:'Feuille confirmée et envoyée à la direction',approvedT:'Feuille approuvée',returned:'Feuille retournée',
history:'Historique',rvYour:'Votre décision',returnShort:'Retourner',sigL:'Votre signature',h_submit:'a signé et envoyé',h_confirm:'a confirmé et signé',h_approve:'a vérifié et approuvé',h_return:'a retourné la feuille',h_resubmit:'a corrigé et renvoyé',
coordCan:'Vérifiez les heures avec l’employé(e), puis signez pour confirmer.',dirCan:'Vérifiez la feuille confirmée par la coordination, puis approuvez.',
waitC:'En attente de la coordination.',waitD:'En attente de la direction.',done:'Feuille approuvée. Aucune action requise.',retNote:'Retournée avec ce commentaire :',
tpl:'Choisir le formulaire',noTpl:'Aucun formulaire actif. La direction doit en créer un.',
newTpl:'Nouveau formulaire',tplName:'Nom du formulaire',tplDesc:'Description (affichée en haut de la feuille)',active:'Actif',inactive:'Inactif',fields:'Champs',core:'Champs de base (toujours présents)',
addF:'Ajouter un champ',label:'Libellé',type:'Type',required:'Requis',options:'Choix (séparés par des virgules)',
t_text:'Texte',t_textarea:'Texte long',t_number:'Nombre',t_select:'Liste de choix',t_checkbox:'Case à cocher',t_date:'Date',t_time:'Heure',
used:'feuilles',profs:'Professions proposées',profsH:'Une par ligne. Elles apparaissent dans la liste « Profession ».',settings:'Réglages de la résidence',
newU:'Nouvel utilisateur',name:'Nom complet',role:'Rôle',newPin:'NIP (4 chiffres)',pinKeep:'Laisser vide pour garder le NIP actuel',needAg:'Choisissez une agence pour ce rôle.',badPinF:'Le NIP doit avoir 4 chiffres.',self:'C’est vous',
newA:'Nouvelle agence',agName:'Nom de l’agence',phone:'Téléphone',people:'personnes',saved:'Enregistré',deleted:'Supprimé',err:'Échec de l’enregistrement. Réessayez.',
yes:'Oui',no:'Non',sh_dash:'Bilan',sh_queue_d:'À vérifier',sh_queue_c:'À confirmer',sh_list:'Feuilles',sh_mine:'Mes feuilles',sh_new:'Nouvelle',sh_forms:'Formulaires',sh_users:'Comptes',sh_emps:'Employés',sh_agencies:'Agences',sh_myag:'Agence',tplInfo:'Informations',always:'Toujours inclus',custom:'Champs personnalisés',noFields:'Aucun champ personnalisé pour l’instant.',preview:'Aperçu',editTab:'Modifier',phonePrev:'Ce que voit l’employé(e) sur son téléphone',optsH:'Séparez les choix par des virgules',shift:'Quart de travail',details:'Détails',signature:'Signature',toFix:'à corriger : touchez pour voir le commentaire',langL:'Langue',pick:'Choisir…',fieldN:'Champ',choicesL:'Choix',signedAs:'Connecté(e) en tant que',username:'Nom d’utilisateur',unameH:'3 à 30 caractères : lettres minuscules, chiffres, point, tiret',password:'Mot de passe',signin:'Connexion',demoT:'Comptes de démonstration',demoH:'Mot de passe pour tous : demo1234. Cliquez sur un compte pour entrer.',account:'Mon compte',changePw:'Changer mon mot de passe',curPw:'Mot de passe actuel',newPw:'Nouveau mot de passe',pwKeep:'Laisser vide pour ne pas changer',pwMin:'8 caractères minimum',pwChanged:'Mot de passe changé',offline:'Connexion au serveur perdue. Nouvel essai automatique…',
e_username_taken:'Ce nom d’utilisateur est déjà pris.',e_bad_username:'Nom d’utilisateur invalide : 3 à 30 caractères (lettres minuscules, chiffres, point, tiret).',e_invalid:'Vérifiez les champs du formulaire.',e_weak_password:'Le mot de passe doit avoir au moins 8 caractères.',e_bad_credentials:'Mot de passe actuel incorrect.',e_agency_has_users:'Cette agence a encore des utilisateurs. Retirez-les d’abord.',e_wrong_status:'Cette feuille a déjà été traitée par quelqu’un d’autre.',e_locked:'Cette feuille ne peut plus être modifiée.',e_signature:'La signature est requise.',e_forbidden:'Action non permise pour votre rôle.',e_too_many_attempts:'Trop d’essais. Réessayez dans 15 minutes.',e_agency_required:'Choisissez une agence pour ce rôle.',e_cannot_change_own_role:'Vous ne pouvez pas changer votre propre rôle.',e_template:'Ce formulaire n’est plus actif.',e_time:'Vérifiez la date et les heures.',e_note_required:'Ajoutez un commentaire pour expliquer le retour.',hint:'Les heures de nuit qui finissent après minuit sont calculées automatiquement.',sample:'Données d’exemple pour la démo.'
,
untitled:'Sans titre',secS_employe:'Employé(e)',secS_coord:'Coordination',secS_dir:'Direction',autoK:'Automatique',autoCheckK:'Case automatique',editField:'Modifier',howT:'Comment ça marche',how1:'Choisissez la section : qui remplit ou signe ces champs.',how2:'Choisissez un type, puis cliquez ou tracez un rectangle sur la feuille.',how3:'Double-cliquez sur un champ pour lui donner un titre. Ce titre est affiché sur le téléphone.',
sec_employe:'Employé(e) d’agence',sec_coord:'Coordonnateur / superviseur',sec_dir:'Direction / résidence',sec_auto:'Rempli automatiquement',noSecFields:'Aucun champ dans cette section.',noAuto:'Aucun. Utilisez « Automatique » pour la date, les heures, les noms…',
secPick:'Section',addPick:'Ajouter',pdfEdH2:'Placez chaque champ sur la feuille, puis double-cliquez dessus pour lui donner un titre et choisir qui le remplit.',
fieldDlg:'Champ',close:'Fermer',fieldTitle:'Titre du champ',fieldTitlePh:'Ex. Heure d’arrivée, Initiales, PAB',fieldTitleH:'Affiché à la personne qui remplit, sur son téléphone.',howFilled:'Comment est-il rempli ?',
m_fill:'À remplir',m_auto:'Automatique',m_sig:'Signature',mh_fill:'Une personne le remplit dans l’application : choisissez qui.',mh_auto:'L’application l’écrit toute seule à partir du quart (date, heures, noms, agence…).',mh_sig:'La signature faite au doigt dans l’application.',
showAs:'Afficher',asText:'Le texte',asCheck:'Une case cochée si…',mk_x:'Croix',mk_circle:'Cercle',done2:'OK',cbHint:'Pour cocher une case selon la profession (ex. PAB) ou le quart (nuit, jour, soir), choisissez plutôt « Automatique ».',
prevCap_employe:'Ce que voit l’employé(e) sur son téléphone',prevCap_coord:'Ce que voit la coordination au moment de confirmer',prevCap_dir:'Ce que voit la direction au moment d’approuver',prevSheetOf:'Feuille à vérifier',
fr_coord:'Coordonnateur / superviseur',fr_dir:'Direction / résidence',
activity:'Activité',sh_activity:'Activité',agProfile:'Profil de l’agence',sh_agprofile:'Profil',email:'Courriel',csv:'Exporter CSV',person:'Personne',hourL:'Heure',actionL:'Action',allRoles:'Tous les rôles',region:'Région',since:'depuis',
mkSub:'Comparez les agences et leurs tarifs, puis choisissez celles qui travaillent dans votre résidence.',inviteAg:'Ajouter une agence',mkMine:'Mes agences',mkFind:'Découvrir',mkCmp:'Comparer les tarifs',
cmpFor:'Taux pour',sortL:'Trier',sortPrice:'Taux le plus bas',sortName:'Nom',allRegions:'Toutes les régions',searchAg:'Rechercher une agence…',seeProfile:'Voir le profil',noRegion:'Région non précisée',
partner:'Partenaire',notPartner:'Pas encore partenaire',notOffered:'non offert',lowest:'Le plus bas',agreedVs:'Taux convenu {a} (affiché {l})',avail247:'Disponible 24/7',noticeS:'Préavis {n}',empsS:'employé(e)s',
addToRes:'Ajouter à ma résidence',removeFromRes:'Retirer de ma résidence',addedToRes:'{n} ajoutée à votre résidence',removedFromRes:'{n} retirée de votre résidence',noPartners:'Aucune agence ne travaille encore dans votre résidence.',noAgFound:'Aucune agence ne correspond à ces filtres.',
avgL:'moyenne',cmpH:'Taux horaires affichés par chaque agence, ou le taux convenu avec vous s’il y en a un. Le plus bas de chaque ligne est en vert.',
addNow:'Ajouter tout de suite à ma résidence',ownerAcc:'Compte du propriétaire (facultatif)',ownerAccH:'Avec ce compte, l’agence complète elle-même son profil et ses tarifs, ajoute ses employé(e)s et envoie ses factures.',inviteBtn:'Ajouter l’agence',ownerNeed:'Indiquez le nom et le nom d’utilisateur du propriétaire.',agInvited:'Agence ajoutée',
empsL:'Employé(e)s',shifts30:'Quarts, 30 derniers jours',hours30:'Heures approuvées, 30 jours',billedL:'Factures approuvées',ratesT:'Tarifs horaires',listedR:'Affiché par l’agence',agreedR:'Convenu avec vous',vsAvg:'vs moyenne',
agreedH:'Le taux convenu remplace le taux affiché sur les factures de cette agence. Laissez vide pour utiliser le taux affiché.',saveRates:'Enregistrer les taux convenus',ratesSaved:'Taux convenus enregistrés',recentAct:'Activité récente',
aboutAg:'À propos',noAbout:'L’agence n’a pas encore rempli sa présentation.',agContact:'Coordonnées',agHasUsersH:'Cette agence a des comptes : elle ne peut pas être supprimée. Retirez-la plutôt de votre résidence.',
agProfileSub:'Ce que voit la direction d’une résidence quand elle compare les agences.',identity:'Identité',chooseLogo:'Choisir un logo',removeLogo:'Retirer le logo',logoH:'PNG, JPEG ou WebP. Il est réduit automatiquement et s’affiche en haut de vos factures.',logoBad:'Image non reconnue. Choisissez un PNG, un JPEG ou un WebP.',
aboutPh:'Vos services, votre expérience, ce qui vous distingue…',regionsL:'Régions desservies',regionsH:'Séparées par des virgules.',contactL:'Contact',website:'Site web',availL:'Disponibilité',noticeL:'Préavis habituel',noticePh:'Ex. 2 heures',
myRates:'Vos tarifs horaires',myRatesH:'Affichés aux résidences. Laissez vide pour un poste que vous n’offrez pas.',agreedWith:'Taux convenus avec {r}',agreedWithH:'Fixés par la direction. Ce sont eux qui s’appliquent sur vos factures.',previewCard:'Aperçu de votre fiche',
youArePartner:'Votre agence travaille avec {r}.',notPartnerYet:'Votre agence n’est pas encore partenaire de cette résidence.',e_agency_inactive:'Votre agence ne travaille plus avec cette résidence. Contactez votre agence.',
residence:'Résidence',residences:'Résidences',byRes:'Heures par résidence',noPartnerRes:'Aucune résidence ne travaille encore avec votre agence. Une directrice doit d’abord vous ajouter à son marché.',staffSub:'Les comptes de votre résidence : direction, coordination, horaires, administration et employé(e)s.',empAccounts:'Comptes des employés',asgFromTo:'du {a} au {b}',asgFrom:'depuis le {a}',
assignments:'Affectations',newAsg:'Nouvelle affectation',editAsg:'Modifier l’affectation',assignBtn:'Affecter',asgAdded:'Affectation ajoutée',noAsg:'Aucune affectation pour l’instant.',asgH:'Un employé ne peut remplir une feuille que pour les résidences où vous l’avez affecté, aux dates prévues.',asgToH:'Laissez « Au » vide pour une affectation sans date de fin.',asgNotePh:'Ex. remplacement de nuit, aile B',asgNow:'En cours',asgSoon:'À venir',asgPast:'Terminée',asgDelQ:'Retirer l’affectation de {n} à {r} ?',
myAsg:'Mes affectations',fillHere:'Remplir',noAsgEmp:'Vous n’êtes affecté à aucune résidence pour l’instant.',noAsgEmpH:'Votre agence vous affecte aux résidences où vous travaillez. Une fois affecté, vous pourrez remplir la feuille de cette résidence.',resPickH:'Chaque résidence a sa propre feuille. Choisissez celle où vous avez travaillé.',
resSub:'Toutes les résidences de la plateforme. Chacune a sa direction, ses formulaires, ses agences et ses factures.',newRes:'Nouvelle résidence',resDir:'Directrice ou directeur',resNewH:'Un formulaire de départ est créé. La direction ajoute ensuite ses agences et sa feuille.',createRes:'Créer la résidence',resCreated:'Résidence créée',yours:'La vôtre',dirL:'Direction :',staffN:'employés',agN:'agences',sheetsN:'feuilles',
agOwnedH:'Cette agence gère elle-même son nom et ses coordonnées depuis son compte.',agreedNP:'Ajoutez d’abord cette agence à votre résidence pour fixer des tarifs convenus.',
ac_assignments:'Affectations',a_res_create:'a créé la résidence {name}',a_asg_create:'a affecté {name} à {residence}',a_asg_update:'a modifié l’affectation de {name} à {residence}',a_asg_delete:'a retiré {name} de {residence}',
e_not_assigned:'Vous n’êtes pas affecté à cette résidence à cette date. Demandez à votre agence.',e_asg_employee:'Choisissez un employé de votre agence.',e_asg_residence:'Votre agence ne travaille pas avec cette résidence.',e_inv_residence:'Choisissez une résidence partenaire.',e_agency_owned:'Cette agence gère elle-même ses coordonnées.',e_agency_elsewhere:'Cette agence travaille avec d’autres résidences : retirez-la plutôt de la vôtre.',e_not_partner:'Ajoutez d’abord cette agence à votre résidence.',
avail:'Disponibilités',sh_avail:'Dispos',myAvailS:'Disponibilités',sh_myavail:'Dispos',myAvail:'Mes disponibilités',myAvailSub:'Votre agence voit quand elle peut vous appeler et vous affecter.',
sl_jour:'Jour',sl_soir:'Soir',sl_nuit:'Nuit',slh_jour:'7 h – 15 h',slh_soir:'15 h – 23 h',slh_nuit:'23 h – 7 h',avOff:'Indisponible',
avWeek:'Ma semaine type',avQWeek:'Jour, lun. au ven.',avQAll:'Tout',avQNone:'Effacer',avWeekH:'Touchez les quarts où vous êtes habituellement disponible. Ils se répètent chaque semaine.',
avNext:'Les 14 prochains jours',avChanged:'Modifié',avHours:'Heures précises',avHoursEdit:'Changer les heures',avReset:'Comme d’habitude',avHoursClr:'Retirer les heures',avHoursNeed:'Indiquez le début et la fin.',
avNextH:'Changez un jour précis sans toucher à votre semaine type : J, S, N pour les quarts, le tiret pour un jour où vous n’êtes pas disponible.',avPref:'Résidences préférées',avPrefH:'Votre agence en tient compte quand elle vous affecte.',
avContact:'Pour vous joindre',avNote:'Note pour l’agence',avNotePh:'Ex. pas plus de 3 nuits par semaine',avUpdated:'Mis à jour',avSave:'Enregistrer',avSaved:'Disponibilités enregistrées',
availSub:'Qui peut travailler, quel jour et à quel quart. Appelez ou affectez directement.',avAny:'Tous',allProfs:'Toutes les professions',prevWeek:'Semaine précédente',nextWeek:'Semaine suivante',avN:'dispo',noEmps:'Aucun employé.',
avOn:'Disponibles le',avNone:'Personne n’est disponible pour ce choix.',avNotAvail:'Pas disponibles',availH:'Les employés mettent leurs disponibilités à jour depuis leur téléphone. « Affecter » prépare l’affectation à la résidence pour ce jour.',
avAssigned:'Affecté·e :',avPrefers:'Préfère',call:'Appeler',noPhone:'Pas de téléphone',ok:'OK',
adminName:'Votre nom',planning:'Planning',sh_planning:'Planning',planSub:'qui les agences envoient, jour par jour',planN:'prévu(s)',planned:'Prévu',planNone:'Aucune affectation cette semaine.',planOn:'Prévus le',planDayNone:'Aucun employé d’agence prévu ce jour-là.',planNoSheet:'Pas encore de feuille',planUpcoming:'À venir',callAg:'Appeler l’agence',
planH:'Les agences affectent leurs employés à la résidence. Vous voyez ici qui est prévu et si la feuille du quart a été envoyée.',
agAdminSub:'Toutes les agences de la plateforme et leur propriétaire. Seule l’administration crée les agences.',agAdminH:'Une fois créée, l’agence apparaît dans le marché de chaque résidence. Son ou sa propriétaire crée ses employés et remplit son profil.',
ownerL:'Propriétaire :',noOwner:'Pas de propriétaire',worksAt:'Travaille avec',noResYet:'Aucune résidence partenaire pour l’instant',addOwner:'Ajouter un propriétaire',newAg:'Nouvelle agence',agOwnerAcct:'Compte du ou de la propriétaire',agNewH:'Le ou la propriétaire se connecte avec ce nom d’utilisateur et ce mot de passe.',createAg:'Créer l’agence',agCreated:'Agence créée',noAg:'Aucune agence.',
agMissingH:'Une agence n’est pas dans la liste ? Demandez à l’administration de la plateforme de la créer.',e_agency_has_sheets:'Cette agence a des feuilles : elle ne peut pas être supprimée.',e_role:'Rôle non permis.',e_residence:'Résidence introuvable.',e_agency:'Agence introuvable.',
codeTab:'Code',sh_code:'Code',codeT:'Code de présence',codeYours:'Votre code personnel',codeLeft:'avant le prochain code',codeStep1:'1. L’employé·e d’agence termine son quart et remplit sa feuille.',codeStep2:'2. Avant d’envoyer, il ou elle vient vous voir et saisit ce code.',codeStep3:'3. La feuille arrive ensuite dans « À confirmer », comme d’habitude.',
codeH:'Le code change toutes les 15 minutes. L’ancien reste valide 1 minute. Chaque code est à vous : la feuille indique qui a validé la présence. Après 5 essais erronés, l’employé·e est bloqué·e 10 minutes.',
codeIn:'Code du coordonnateur',codeInL:'Code à 6 chiffres',codeInH:'Allez voir le coordonnateur ou la coordonnatrice de garde : le code est affiché sur son téléphone. Il confirme que vous étiez bien présent·e.',codeBy:'Présence validée avec le code de',
e_code_required:'Entrez le code à 6 chiffres du coordonnateur.',e_code_bad:'Code incorrect. Essais restants : {n}.',e_code_locked:'Trop d’essais. Vous pourrez réessayer à {t}.',
a_code_ok:'a validé sa présence avec le code de {coord} ({date})',a_code_lock:'a été bloqué·e 10 minutes après 5 codes erronés',
e_other_session:'Ce navigateur est maintenant connecté avec le compte « {u} » (ouvert dans un autre onglet). Une seule session par navigateur : déconnectez-vous puis reconnectez-vous, et utilisez une fenêtre privée ou un autre navigateur pour un deuxième compte.',switchedTo:'Ce navigateur est maintenant connecté comme « {u} ». Pour deux comptes en même temps, utilisez une fenêtre privée.',
s_valide:'Validée par l’agence',toValidate:'À valider',sh_toValidate:'À valider',agCan:'La direction a approuvé ces feuilles. Vérifiez-les avec vos registres : une fois validées, elles peuvent être facturées.',agNotePh:'Facultatif pour valider, obligatoire pour retourner',
agValidateBtn:'Valider pour la facturation',agReturnBtn:'Retourner à l’employé(e)',agValidated:'Feuille validée : elle peut être facturée',doneAg:'Feuille validée par l’agence. Elle peut être facturée.',waitAg:'Approuvée par la direction. En attente de la validation de l’agence.',
sec_agency:'Agence',validatedAt:'a validé le',h_validate:'a validé pour la facturation',h_agreturn:'a retourné la feuille (agence)',
a_sheet_validate:'a validé la feuille de {emp} du {date} pour la facturation',a_sheet_agreturn:'a retourné la feuille de {emp} du {date} (agence)',
dateFrom:'Date de début',dateTo:'Date de fin',clearF:'Effacer les filtres',nSheets:'{n} feuille(s)',sinceD:'depuis le',until:'jusqu’au',
actSub:'Qui a fait quoi, et quand, dans votre résidence.',everyone:'Tout le monde',actType:'Type d’action',allActs:'Tout',ac_sheets:'Feuilles',ac_invoices:'Factures',ac_agencies:'Agences',ac_forms:'Formulaires',ac_users:'Comptes',ac_logins:'Connexions',
k_empSig:'Signatures d’employé(e)s',k_coordSig:'Confirmations (coordination)',k_dirSig:'Approbations (direction)',k_returns:'Retours pour correction',noAct:'Aucune activité pour ces filtres.',loadMore:'Voir plus',todayL:'Aujourd’hui',yesterday:'Hier',
actOneSheet:'Historique d’une feuille :',showAll:'tout afficher',seeInAct:'Voir dans l’activité',sigsT:'Signatures',signedAt:'a signé le',confirmedAt:'a confirmé le',approvedAt:'a approuvé le',waitingSig:'En attente de signature',waitFix:'Retournée : en attente de correction',notYet:'Pas encore',
a_sheet_submit:'a signé et envoyé sa feuille du {date}',a_sheet_resubmit:'a corrigé et renvoyé sa feuille du {date}',a_sheet_confirm:'a confirmé et signé la feuille de {emp} du {date}',a_sheet_approve:'a approuvé et signé la feuille de {emp} du {date}',a_sheet_return:'a retourné la feuille de {emp} du {date}',a_sheet_delete:'a supprimé la feuille de {emp} du {date}',a_sheet_pdf:'a téléchargé la feuille de {emp} du {date}',
a_inv_send:'a envoyé la facture {number} ({total})',a_inv_resend:'a renvoyé la facture corrigée {number}',a_inv_return:'a retourné la facture {number} de {agency} pour correction',a_inv_approve:'a approuvé la facture {number} de {agency}',a_inv_paid:'a marqué payée la facture {number} de {agency}',a_inv_message:'a écrit sur la facture {number}',notifs:'Notifications',nAll:'Tout marquer comme lu',nNone:'Aucune notification pour l’instant.',nNoneH:'Vous serez averti·e ici quand une feuille ou une facture attend votre action.',nNow:'à l’instant',nMin:'il y a {n} min',nHour:'il y a {n} h',nNew:'{n} nouvelle(s) notification(s)',nGone:'Cet élément n’est plus disponible.',
a_tpl_create:'a créé le formulaire {name}',a_tpl_update:'a modifié le formulaire {name}',a_tpl_delete:'a supprimé le formulaire {name}',a_settings_update:'a modifié les réglages de la résidence',
a_user_create:'a créé le compte de {name} ({role})',a_user_update:'a modifié le compte de {name}',a_pw:', avec un nouveau mot de passe',a_user_delete:'a supprimé le compte de {name}',a_pw_change:'a changé son mot de passe',
a_ag_invite:'a ajouté l’agence {name}',a_ag_update:'a modifié les coordonnées de {name}',a_ag_partner_add:'a ajouté {name} à la résidence',a_ag_partner_remove:'a retiré {name} de la résidence',a_ag_rates:'a modifié les taux convenus avec {name}',a_ag_profile:'a mis à jour le profil et les tarifs de {name}',a_ag_billing:'a modifié les informations de facturation de {name}',a_ag_delete:'a supprimé l’agence {name}',a_login:'s’est connecté(e)',
dragH:'Glisser pour changer l’ordre (ou flèches haut/bas)',dragHint:'Glissez les champs par la poignée ⋮⋮ pour choisir l’ordre sur le téléphone.',resetOrd:'Ordre de la feuille',ordReset:'Ordre remis comme sur la feuille',addHead:'Ajouter un intertitre',pt_head:'Intertitre',untitledHead:'Intertitre sans titre',headTitle:'Texte de l’intertitre',headPh:'Ex. Votre poste, Heures, Confirmation',headH:'Affiché sur le téléphone au-dessus des champs qui le suivent. Il n’apparaît pas sur le PDF.',headFor:'Dans le formulaire de',empShift:'Quart de l’employé(e)',pauseDef:'écrite en bas de la feuille tant qu’elle n’est pas placée',placeIt:'Placer',pausePlaced:'Case Pause ajoutée : glissez-la au bon endroit',
lgRes:'Logo de la résidence',lgResH:'Il s’affiche en haut à gauche des feuilles et des formulaires internes de la résidence.',lgAg:'Logo de l’agence',lgAgH:'Il s’affiche en haut des factures de l’agence.',lgPick:'Choisir un logo',lgChange:'Changer',lgDel:'Retirer',lgSaved:'Logo enregistré',lgGone:'Logo retiré',lgNone:'Aucun logo',lgFmt:'PNG ou JPEG, de préférence sur fond transparent. Il est réduit automatiquement.',e_logo_invalid:'Image non reconnue. Choisissez un PNG ou un JPEG.',src_logo:'Logo de la résidence',
},en:{
importPdf:'Import a PDF',pdfBadge:'PDF',pdfEdH:'Pick a field type, then click or draw a box on the sheet. Drag to move, pull the corner to resize.',phonePrevS:'Phone',
paletteH:'Pick a field above, then click on the sheet to place it.',placeH:'Click or draw a box on the sheet. Esc to cancel.',pdfSelH:'Tap a field on the sheet to edit it.',fieldSel:'Selected field',
source:'Information shown',whenEq:'Check when the value is',markL:'Mark',whoSigns:'Who signs',whoFills:'Who fills it in',duplicate:'Duplicate',pdfFile:'PDF file',replacePdf:'Replace…',
coreNote:'Profession, date, times and break are always asked of the employee: they drive the hours and the invoices. Place them on the sheet with “Shift data”.',
pt_data:'Shift data',pt_check:'Auto check',pt_sig:'Signature',pt_text:'Text',pt_textarea:'Long text',pt_number:'Number',pt_date:'Date',pt_time:'Time',pt_checkbox:'Checkbox',pt_select:'Choice list',
fr_employe:'Employee',fr_coord:'Coordinator',fr_dir:'Director',sg_sig_emp:'Employee signature',sg_sig_coord:'Coordinator signature',sg_sig_dir:'Director signature',
src_profession:'Profession',src_date:'Shift date',src_start:'Arrival time',src_end:'Departure time',src_pause:'Break',src_hours:'Total hours',src_shift:'Shift (night, day, evening)',src_empName:'Employee full name',src_empFirst:'First name',src_empLast:'Last name',src_empInitials:'Employee initials',src_agency:'Agency',src_empSignDate:'Employee signing date',src_coordName:'Coordinator name',src_coordInitials:'Coordinator initials',src_coordDate:'Coordinator date',src_dirName:'Director name',src_dirInitials:'Director initials',src_dirDate:'Director date',
uploading:'Uploading the PDF…',pdfReplaced:'PDF replaced. Check where the fields sit.',pdfTooBig:'The PDF is over 12 MB.',e_pdf_invalid:'This file is not a readable PDF (6 pages at most).',e_pdf_missing:'The PDF is missing. Import it again.',e_field_box:'A field is placed outside the sheet.',
viewForm:'Form',zFit:'Whole page',zWide:'Full width',zL:'Zoom',zClick:'Click the sheet to zoom',viewSheet:'Sheet',sheetPrevH:'This is your sheet as it will be printed.',openPdf:'Open PDF',dlPdf:'Download',summary:'Summary',needLabel:'Give every field to fill in a label.',
invoices:'Invoices',sh_inv:'Invoices',more:'More',invN:'Invoice',invNo:'Invoice no.',period:'Period',updated:'Updated',noInv:'No invoices yet.',
i_brouillon:'Draft',i_envoyee:'Sent',i_a_corriger:'To fix',i_approuvee:'Approved',i_payee:'Paid',
invSubO:'Built from your approved pink sheets, at the agreed rate.',invSubD:'Every line is checked automatically against the approved pink sheets.',newInv:'New invoice',toFixInv:'to fix: the director left comments',
k_fix:'invoices to fix',k_sent:'waiting for the director',k_unpaid:'approved, to pay',k_paid:'paid',k_tocheck:'invoices to check',k_tocheckAmt:'amount to check',
billInfo:'Billing details',address:'Address',billEmail:'Billing email',tpsNo:'GST no.',tvqNo:'QST no.',rates:'Agreed hourly rates',noRates:'No agreed rates. The director adds them under Agencies.',ratesH:'Set by the residence. They prefill each line.',
newInvH:'Choose the period. Approved shifts not invoiced yet are added automatically, at the agreed rate.',pr_last:'Last month',pr_month:'This month',pr_2w:'Last 2 weeks',from:'From',to:'To',willInclude:'The invoice will contain',apprShifts:'Approved shifts',estTotal:'Estimated total (taxes included)',pendNote:'{n} sheet(s) in this period are not approved yet. You can add them later.',createInv:'Create invoice',
c_missing:'Sheet not found',c_notappr:'Sheet not validated by the agency yet',c_hours:'Hours differ from the approved sheet ({h})',c_period:'Outside the period',c_dup:'Already billed on another invoice',c_norate:'No agreed rate for this profession',c_rate:'Rate differs from the agreed rate ({r})',c_desc:'Description required',
chkT:'Automatic check',chkOk:'Everything matches the approved pink sheets: {n} shifts, {h}.',chkIssues:'{e} error(s) and {w} item(s) to check. The lines are marked.',chkMissing:'{n} approved shift(s) in this period are not on the invoice.',addThem:'Add them',
extraPh:'E.g. night premium, travel costs',descL:'Description',extraL:'Extra line',qty:'Quantity',unitPrice:'Unit price',rateH:'Rate',seeSheet:'See sheet',dirSays:'Director:',lineCommentPh:'Comment for the agency on this line',removeComment:'Remove',comment:'Comment',
saveDraft:'Save',sendInv:'Send',sendInvL:' to director',resendInv:'Resend',returnInv:'Return',approveInv:'Approve',markPaid:'Mark paid',print:'Print / PDF',dirComments:'Director’s comments',seeLineComments:'{n} comment(s) on specific lines, shown below.',
taxable:'Taxes (GST and QST)',shiftLines:'Shifts',noLines:'No shifts on this invoice.',extraLines:'Other lines',addExtra:'Add a line (premium, costs…)',invNotes:'Notes',subtotal:'Subtotal',msgToDir:'Message to the director',optional:'Optional',
reviewH:'Check the lines. Comment on a specific line or leave a general comment, then return or approve the invoice.',overallComment:'General comment',payRef:'Payment reference',conversation:'Follow-up and messages',writeMsg:'Write a message…',send:'Send',
ih_create:'created the invoice',ih_send:'sent the invoice',ih_resend:'resent the corrected invoice',ih_return:'returned the invoice',ih_approve:'approved the invoice',ih_paid:'marked the invoice paid',ih_message:'wrote',
fixErrors:'Fix the errors marked in red before sending.',invSent:'Invoice sent to the director',needInvComment:'Add a general comment or a comment on at least one line.',invReturned:'Invoice returned to the agency',invApproved:'Invoice approved',invPaid:'Invoice marked paid',msgSent:'Message sent',
invoiceDoc:'INVOICE',itp:'Invoice template',itpDefH:'Used for your next invoices. You can choose another one on each draft.',itpInvH:'For this invoice only. Your other invoices do not change.',itpUse:'Use this template',itpColor:'Colour',itpPrev:'Preview',itpEx:'Preview with sample shifts.',itpDefOk:'Template saved for your next invoices',itpInvOk:'Template applied to this invoice',itpErr:'The template was not saved. Check your connection and try again.',it_classique:'Classic',it_moderne:'Modern',it_lettre:'Letterhead',it_employe:'By employee',it_compact:'Compact',itd_classique:'Simple and sober, with a rule under the header.',itd_moderne:'Colour band at the top and a highlighted total.',itd_lettre:'Centred logo and name, classic lettering.',itd_employe:'Shifts are grouped by person, with a subtotal.',itd_compact:'Small type, for months with many shifts.',ic_noir:'Black',ic_bleu:'Blue',ic_sarcelle:'Teal',ic_vert:'Green',ic_orange:'Orange',ic_bordeaux:'Burgundy',ic_violet:'Purple',billTo:'Bill to',amount:'Amount',toVerifyInv:'Invoices to check',ratesF:'Agreed hourly rates ($/h)',ratesFH:'Used to prefill this agency’s invoices. Leave empty if none.',
e_inv_locked:'This invoice can no longer be edited.',e_inv_empty:'The invoice has no lines.',e_inv_dup:'A shift is already on another invoice.',e_inv_not_approved:'All sheets must be approved before sending.',e_inv_line:'Check the hours and rates.',e_inv_desc:'Each extra line needs a description.',e_inv_sheet:'A line does not match any sheet of your agency.',e_period:'Check the period.',
app:'Présence+',tag:'Everything the residence runs on, in one place, from agency shifts to staff training.',signinSub:'Enter the username and password you received from your residence or agency.',signinBtn:'Sign in',lfSheets:'Agency sheets',lfSheetsD:'Every shift filled in, signed, confirmed and verified online.',lfHr:'HR forms',lfHrD:'Internal requests and follow-ups, signed, processed and filed.',lfSched:'Schedule',lfSchedD:'Shift assignments and staff availability.',lfTrain:'Training',lfTrainD:'Head office training capsules and the training register.',lfAnn:'Announcements',lfAnnD:'Residence news, approved by management.',lvWeek:'This week’s schedule',lvCap:'Fall prevention',lvAnn:'New announcement posted',lvAgo:'just now',dgHq:'Head office',dgAg:'Carma Santé agency',dgOther:'Other',
choose:'Choose your account',pin:'PIN (4 digits)',enter:'Enter',badpin:'Wrong username or password.',demo:'Demo: the PIN picks a role, it is not real security.',
logout:'Sign out',loading:'Loading data…',nodb:'The database is not available in this view. Open the page on claude.ai while signed in.',slow:'Data is slow to arrive and may be incomplete.',ro:'Read only: your access to this page cannot save. Ask the owner for Contributor access.',
setup:'First setup',setupT:'Create the platform administrator account. You will then add the residences and the agencies.',resName:'Residence name',dirName:'Director’s name',create:'Create',
dash:'Dashboard',verify:'To verify',confirm:'To confirm',all:'All sheets',mine:'My sheets',newS:'New sheet',forms:'Forms',users:'Users',agencies:'Agencies',myAg:'My agency',emps:'Employees',
r_admin:'Platform administrator',r_agent_horaire:'Scheduling agent',r_directeur:'Director',r_coordonnateur:'Coordinator',r_agence_proprio:'Agency owner',r_agence_employe:'Agency employee',
s_a_confirmer:'To confirm',s_a_verifier:'To verify',s_approuve:'Approved',s_retourne:'Returned',
p_week:'Last 7 days',p_30:'Last 30 days',p_month:'This month',p_last:'Last month',p_90:'Last 90 days',p_all:'All time',allAg:'All agencies',allSt:'All statuses',dvSub:'Availability handed in by employees, the latest per sector. Click a person to open their sheet.',dvOn:'available',dvCall:'on call',dvNo:'no',dvAllSh:'All shifts',dvWeek:'Week {n}',dvAvail:'Available',dvAvailH:'per shift, each day',dvFrom:'from {d}',hrTypeF:'Document type',hrNoTodoType:'Nothing to do for this document type.',sbHide:'Hide the menu',sbOut:'Sign out',sbShow:'Show the menu',allSub:'Every shift worked by agency staff, newest first. Click a row to open the sheet.',search:'Search a name…',
k_appr:'approved hours',k_pend:'pending hours',k_shifts:'approved shifts',k_queue:'sheets to process',
byDay:'Hours per day',byWeek:'Hours per week',byAg:'Hours by agency',byProf:'Hours by profession',byEmp:'By employee',approved:'Approved',pending:'Pending',
emp:'Employee',agency:'Agency',profession:'Profession',date:'Date',start:'Start',end:'End',pause:'Break (min)',total:'Total',hours:'Hours',shifts:'Shifts',status:'Status',form:'Form',
copyCsv:'Copy as CSV',copied:'Copied to clipboard',noData:'No sheets for this period.',noStat:'No sheets with this status.',noMine:'No sheets yet. Your first sheet will show here once it is sent.',sendingB:'Sending…',noQueue:'Nothing to process. All caught up.',
toVerify:'To verify now',seeAll:'See all',back:'← Back',
sigEmp:'Employee signature',sigCoord:'Confirmation, coordinator',sigDir:'Verification, director',signHere:'Sign here with finger or mouse',clear:'Clear',
submit:'Sign and send',resubmit:'Fix and resend',save:'Save',cancel:'Cancel',del:'Delete',sure:'Confirm?',edit:'Edit',
needSig:'Signature is required.',needF:'Required field: ',sent:'Sheet sent to the coordinator',
confirmBtn:'Confirm and sign',approveBtn:'Approve and sign',returnBtn:'Return to employee',note:'Comment',needNote:'Add a comment explaining the return.',
confirmed:'Sheet confirmed and sent to the director',approvedT:'Sheet approved',returned:'Sheet returned',
history:'History',rvYour:'Your decision',returnShort:'Send back',sigL:'Your signature',h_submit:'signed and sent',h_confirm:'confirmed and signed',h_approve:'verified and approved',h_return:'returned the sheet',h_resubmit:'fixed and resent',
coordCan:'Check the hours with the employee, then sign to confirm.',dirCan:'Check the sheet the coordinator confirmed, then approve.',
waitC:'Waiting for the coordinator.',waitD:'Waiting for the director.',done:'Sheet approved. Nothing to do.',retNote:'Returned with this comment:',
tpl:'Choose the form',noTpl:'No active form. The director needs to create one.',
newTpl:'New form',tplName:'Form name',tplDesc:'Description (shown at the top of the sheet)',active:'Active',inactive:'Inactive',fields:'Fields',core:'Core fields (always included)',
addF:'Add a field',label:'Label',type:'Type',required:'Required',options:'Choices (comma separated)',
t_text:'Text',t_textarea:'Long text',t_number:'Number',t_select:'Choice list',t_checkbox:'Checkbox',t_date:'Date',t_time:'Time',
used:'sheets',profs:'Professions offered',profsH:'One per line. They appear in the “Profession” list.',settings:'Residence settings',
newU:'New user',name:'Full name',role:'Role',newPin:'PIN (4 digits)',pinKeep:'Leave empty to keep the current PIN',needAg:'Choose an agency for this role.',badPinF:'PIN must be 4 digits.',self:'This is you',
newA:'New agency',agName:'Agency name',phone:'Phone',people:'people',saved:'Saved',deleted:'Deleted',err:'Save failed. Try again.',
yes:'Yes',no:'No',sh_dash:'Overview',sh_queue_d:'To verify',sh_queue_c:'To confirm',sh_list:'Sheets',sh_mine:'My sheets',sh_new:'New',sh_forms:'Forms',sh_users:'Accounts',sh_emps:'Employees',sh_agencies:'Agencies',sh_myag:'Agency',tplInfo:'Details',always:'Always included',custom:'Custom fields',noFields:'No custom fields yet.',preview:'Preview',editTab:'Edit',phonePrev:'What the employee sees on their phone',optsH:'Separate choices with commas',shift:'Shift',details:'Details',signature:'Signature',toFix:'to fix: tap to see the comment',langL:'Language',pick:'Choose…',fieldN:'Field',choicesL:'Choices',signedAs:'Signed in as',username:'Username',unameH:'3 to 30 characters: lowercase letters, digits, dot, dash',password:'Password',signin:'Sign in',demoT:'Demo accounts',demoH:'Password for all: demo1234. Click an account to sign in.',account:'My account',changePw:'Change my password',curPw:'Current password',newPw:'New password',pwKeep:'Leave empty to keep it',pwMin:'At least 8 characters',pwChanged:'Password changed',offline:'Lost connection to the server. Retrying automatically…',
e_username_taken:'This username is already taken.',e_bad_username:'Invalid username: 3 to 30 characters (lowercase letters, digits, dot, dash).',e_invalid:'Check the form fields.',e_weak_password:'Password must be at least 8 characters.',e_bad_credentials:'Current password is wrong.',e_agency_has_users:'This agency still has users. Remove them first.',e_wrong_status:'Someone else already processed this sheet.',e_locked:'This sheet can no longer be edited.',e_signature:'Signature is required.',e_forbidden:'Not allowed for your role.',e_too_many_attempts:'Too many attempts. Try again in 15 minutes.',e_agency_required:'Choose an agency for this role.',e_cannot_change_own_role:'You cannot change your own role.',e_template:'This form is no longer active.',e_time:'Check the date and times.',e_note_required:'Add a comment explaining the return.',hint:'Night shifts ending after midnight are calculated automatically.',sample:'Sample data for the demo.'
,
untitled:'Untitled',secS_employe:'Employee',secS_coord:'Coordinator',secS_dir:'Director',autoK:'Automatic',autoCheckK:'Automatic check',editField:'Edit',howT:'How it works',how1:'Pick the section: who fills in or signs these fields.',how2:'Pick a type, then click or draw a box on the sheet.',how3:'Double-click a field to give it a title. The title is shown on the phone.',
sec_employe:'Agency employee',sec_coord:'Coordinator / supervisor',sec_dir:'Director / residence',sec_auto:'Filled in automatically',noSecFields:'No fields in this section.',noAuto:'None. Use “Automatic” for the date, times, names…',
secPick:'Section',addPick:'Add',pdfEdH2:'Place each field on the sheet, then double-click it to give it a title and choose who fills it in.',
fieldDlg:'Field',close:'Close',fieldTitle:'Field title',fieldTitlePh:'E.g. Arrival time, Initials, PAB',fieldTitleH:'Shown to the person filling it in, on their phone.',howFilled:'How is it filled in?',
m_fill:'To fill in',m_auto:'Automatic',m_sig:'Signature',mh_fill:'Someone fills it in in the app: choose who.',mh_auto:'The app writes it by itself from the shift (date, times, names, agency…).',mh_sig:'The finger signature made in the app.',
showAs:'Show',asText:'The text',asCheck:'A checked box if…',mk_x:'Cross',mk_circle:'Circle',done2:'OK',cbHint:'To check a box from the profession (e.g. PAB) or the shift (night, day, evening), choose “Automatic” instead.',
prevCap_employe:'What the employee sees on their phone',prevCap_coord:'What the coordinator sees when confirming',prevCap_dir:'What the director sees when approving',prevSheetOf:'Sheet to check',
fr_coord:'Coordinator / supervisor',fr_dir:'Director / residence',
activity:'Activity',sh_activity:'Activity',agProfile:'Agency profile',sh_agprofile:'Profile',email:'Email',csv:'Export CSV',person:'Person',hourL:'Time',actionL:'Action',allRoles:'All roles',region:'Region',since:'since',
mkSub:'Compare agencies and their rates, then choose the ones that work in your residence.',inviteAg:'Add an agency',mkMine:'My agencies',mkFind:'Discover',mkCmp:'Compare rates',
cmpFor:'Rate for',sortL:'Sort',sortPrice:'Lowest rate',sortName:'Name',allRegions:'All regions',searchAg:'Search an agency…',seeProfile:'See profile',noRegion:'Region not specified',
partner:'Partner',notPartner:'Not a partner yet',notOffered:'not offered',lowest:'Lowest',agreedVs:'Agreed rate {a} (listed {l})',avail247:'Available 24/7',noticeS:'{n} notice',empsS:'employees',
addToRes:'Add to my residence',removeFromRes:'Remove from my residence',addedToRes:'{n} added to your residence',removedFromRes:'{n} removed from your residence',noPartners:'No agency works in your residence yet.',noAgFound:'No agency matches these filters.',
avgL:'average',cmpH:'Hourly rates listed by each agency, or the rate agreed with you when there is one. The lowest in each row is green.',
addNow:'Add to my residence now',ownerAcc:'Owner account (optional)',ownerAccH:'With this account the agency fills in its own profile and rates, adds its employees and sends its invoices.',inviteBtn:'Add agency',ownerNeed:'Enter the owner’s name and username.',agInvited:'Agency added',
empsL:'Employees',shifts30:'Shifts, last 30 days',hours30:'Approved hours, 30 days',billedL:'Approved invoices',ratesT:'Hourly rates',listedR:'Listed by the agency',agreedR:'Agreed with you',vsAvg:'vs average',
agreedH:'The agreed rate replaces the listed rate on this agency’s invoices. Leave empty to use the listed rate.',saveRates:'Save agreed rates',ratesSaved:'Agreed rates saved',recentAct:'Recent activity',
aboutAg:'About',noAbout:'The agency has not written its description yet.',agContact:'Contact details',agHasUsersH:'This agency has accounts, so it cannot be deleted. Remove it from your residence instead.',
agProfileSub:'What a residence’s director sees when comparing agencies.',identity:'Identity',chooseLogo:'Choose a logo',removeLogo:'Remove logo',logoH:'PNG, JPEG or WebP. It is resized automatically and appears at the top of your invoices.',logoBad:'Image not recognized. Choose a PNG, JPEG or WebP.',
aboutPh:'Your services, experience, what sets you apart…',regionsL:'Regions served',regionsH:'Separated by commas.',contactL:'Contact',website:'Website',availL:'Availability',noticeL:'Usual notice',noticePh:'E.g. 2 hours',
myRates:'Your hourly rates',myRatesH:'Shown to residences. Leave empty for a job you do not offer.',agreedWith:'Rates agreed with {r}',agreedWithH:'Set by the director. These apply on your invoices.',previewCard:'Preview of your listing',
youArePartner:'Your agency works with {r}.',notPartnerYet:'Your agency is not a partner of this residence yet.',e_agency_inactive:'Your agency no longer works with this residence. Contact your agency.',
residence:'Residence',residences:'Residences',byRes:'Hours by residence',noPartnerRes:'No residence works with your agency yet. A director must first add you to their marketplace.',staffSub:'Your residence’s accounts: management, coordination, scheduling, administration and employees.',empAccounts:'Employee accounts',asgFromTo:'{a} to {b}',asgFrom:'since {a}',
assignments:'Assignments',newAsg:'New assignment',editAsg:'Edit assignment',assignBtn:'Assign',asgAdded:'Assignment added',noAsg:'No assignments yet.',asgH:'An employee can only fill a sheet for the residences you assigned them to, on the planned dates.',asgToH:'Leave “To” empty for an assignment with no end date.',asgNotePh:'E.g. night replacement, wing B',asgNow:'Current',asgSoon:'Upcoming',asgPast:'Ended',asgDelQ:'Remove {n}’s assignment to {r}?',
myAsg:'My assignments',fillHere:'Fill in',noAsgEmp:'You are not assigned to any residence yet.',noAsgEmpH:'Your agency assigns you to the residences where you work. Once assigned, you can fill in that residence’s sheet.',resPickH:'Each residence has its own sheet. Pick the one where you worked.',
resSub:'Every residence on the platform. Each has its own management, forms, agencies and invoices.',newRes:'New residence',resDir:'Director',resNewH:'A starter form is created. The director then adds their agencies and their sheet.',createRes:'Create residence',resCreated:'Residence created',yours:'Yours',dirL:'Director:',staffN:'staff',agN:'agencies',sheetsN:'sheets',
agOwnedH:'This agency manages its own name and contact details from its account.',agreedNP:'Add this agency to your residence first to set agreed rates.',
ac_assignments:'Assignments',a_res_create:'created the residence {name}',a_asg_create:'assigned {name} to {residence}',a_asg_update:'edited {name}’s assignment to {residence}',a_asg_delete:'removed {name} from {residence}',
e_not_assigned:'You are not assigned to this residence on that date. Ask your agency.',e_asg_employee:'Pick an employee of your agency.',e_asg_residence:'Your agency does not work with this residence.',e_inv_residence:'Pick a partner residence.',e_agency_owned:'This agency manages its own contact details.',e_agency_elsewhere:'This agency works with other residences: remove it from yours instead.',e_not_partner:'Add this agency to your residence first.',
avail:'Availability',sh_avail:'Availability',myAvailS:'Availability',sh_myavail:'Availability',myAvail:'My availability',myAvailSub:'Your agency sees when it can call you and assign you.',
sl_jour:'Day',sl_soir:'Evening',sl_nuit:'Night',slh_jour:'7 am – 3 pm',slh_soir:'3 pm – 11 pm',slh_nuit:'11 pm – 7 am',avOff:'Unavailable',
avWeek:'My usual week',avQWeek:'Days, Mon to Fri',avQAll:'All',avQNone:'Clear',avWeekH:'Tap the shifts you are usually available for. They repeat every week.',
avNext:'Next 14 days',avChanged:'Changed',avHours:'Exact hours',avHoursEdit:'Change hours',avReset:'As usual',avHoursClr:'Remove hours',avHoursNeed:'Enter a start and an end.',
avNextH:'Change one day without touching your usual week: D, E, N for shifts, the dash for a day you are not available.',avPref:'Preferred residences',avPrefH:'Your agency takes them into account when assigning you.',
avContact:'How to reach you',avNote:'Note for the agency',avNotePh:'E.g. no more than 3 nights a week',avUpdated:'Updated',avSave:'Save',avSaved:'Availability saved',
availSub:'Who can work, which day and which shift. Call or assign right away.',avAny:'All',allProfs:'All professions',prevWeek:'Previous week',nextWeek:'Next week',avN:'free',noEmps:'No employees.',
avOn:'Available on',avNone:'Nobody is available for this choice.',avNotAvail:'Not available',availH:'Employees update their availability from their phone. “Assign” prepares the residence assignment for that day.',
avAssigned:'Assigned:',avPrefers:'Prefers',call:'Call',noPhone:'No phone',ok:'OK',
adminName:'Your name',planning:'Schedule',sh_planning:'Schedule',planSub:'who the agencies send, day by day',planN:'planned',planned:'Planned',planNone:'No assignments this week.',planOn:'Planned on',planDayNone:'No agency staff planned that day.',planNoSheet:'No sheet yet',planUpcoming:'Upcoming',callAg:'Call the agency',
planH:'Agencies assign their employees to the residence. Here you see who is planned and whether the shift’s sheet was sent.',
agAdminSub:'Every agency on the platform and its owner. Only the administrator creates agencies.',agAdminH:'Once created, the agency appears in every residence’s marketplace. Its owner creates their employees and fills in the profile.',
ownerL:'Owner:',noOwner:'No owner',worksAt:'Works with',noResYet:'No partner residence yet',addOwner:'Add an owner',newAg:'New agency',agOwnerAcct:'Owner’s account',agNewH:'The owner signs in with this username and password.',createAg:'Create agency',agCreated:'Agency created',noAg:'No agencies.',
agMissingH:'An agency is missing? Ask the platform administrator to create it.',e_agency_has_sheets:'This agency has sheets, so it cannot be deleted.',e_role:'Role not allowed.',e_residence:'Residence not found.',e_agency:'Agency not found.',
codeTab:'Code',sh_code:'Code',codeT:'Presence code',codeYours:'Your personal code',codeLeft:'until the next code',codeStep1:'1. The agency employee finishes the shift and fills in the sheet.',codeStep2:'2. Before sending, they come to you and type this code.',codeStep3:'3. The sheet then arrives in “To confirm”, as usual.',
codeH:'The code changes every 15 minutes. The previous one still works for 1 minute. Each code is yours: the sheet shows who validated the presence. After 5 wrong tries the employee is locked out for 10 minutes.',
codeIn:'Coordinator’s code',codeInL:'6-digit code',codeInH:'Go see the coordinator on duty: the code is on their phone. It confirms you were really here.',codeBy:'Presence validated with the code of',
e_code_required:'Enter the coordinator’s 6-digit code.',e_code_bad:'Wrong code. Tries left: {n}.',e_code_locked:'Too many tries. You can try again at {t}.',
a_code_ok:'validated their presence with {coord}’s code ({date})',a_code_lock:'was locked out for 10 minutes after 5 wrong codes',
e_other_session:'This browser is now signed in as “{u}” (opened in another tab). One session per browser: sign out and back in, and use a private window or another browser for a second account.',switchedTo:'This browser is now signed in as “{u}”. For two accounts at once, use a private window.',
s_valide:'Validated by agency',toValidate:'To validate',sh_toValidate:'Validate',agCan:'The director approved these sheets. Check them against your records: once validated, they can be invoiced.',agNotePh:'Optional to validate, required to return',
agValidateBtn:'Validate for invoicing',agReturnBtn:'Return to the employee',agValidated:'Sheet validated: it can be invoiced',doneAg:'Sheet validated by the agency. It can be invoiced.',waitAg:'Approved by the director. Waiting for the agency’s validation.',
sec_agency:'Agency',validatedAt:'validated on',h_validate:'validated for invoicing',h_agreturn:'returned the sheet (agency)',
a_sheet_validate:'validated {emp}’s sheet for {date} for invoicing',a_sheet_agreturn:'returned {emp}’s sheet for {date} (agency)',
dateFrom:'Start date',dateTo:'End date',clearF:'Clear filters',nSheets:'{n} sheet(s)',sinceD:'since',until:'until',
actSub:'Who did what, and when, in your residence.',everyone:'Everyone',actType:'Action type',allActs:'All',ac_sheets:'Sheets',ac_invoices:'Invoices',ac_agencies:'Agencies',ac_forms:'Forms',ac_users:'Accounts',ac_logins:'Sign-ins',
k_empSig:'Employee signatures',k_coordSig:'Confirmations (coordinator)',k_dirSig:'Approvals (director)',k_returns:'Returned for correction',noAct:'No activity for these filters.',loadMore:'Show more',todayL:'Today',yesterday:'Yesterday',
actOneSheet:'History of one sheet:',showAll:'show everything',seeInAct:'See in activity',sigsT:'Signatures',signedAt:'signed on',confirmedAt:'confirmed on',approvedAt:'approved on',waitingSig:'Waiting for signature',waitFix:'Returned: waiting for a fix',notYet:'Not yet',
a_sheet_submit:'signed and sent their sheet for {date}',a_sheet_resubmit:'fixed and resent their sheet for {date}',a_sheet_confirm:'confirmed and signed {emp}’s sheet for {date}',a_sheet_approve:'approved and signed {emp}’s sheet for {date}',a_sheet_return:'returned {emp}’s sheet for {date}',a_sheet_delete:'deleted {emp}’s sheet for {date}',a_sheet_pdf:'downloaded {emp}’s sheet for {date}',
a_inv_send:'sent invoice {number} ({total})',a_inv_resend:'resent corrected invoice {number}',a_inv_return:'returned invoice {number} from {agency} for correction',a_inv_approve:'approved invoice {number} from {agency}',a_inv_paid:'marked invoice {number} from {agency} as paid',a_inv_message:'wrote on invoice {number}',notifs:'Notifications',nAll:'Mark all as read',nNone:'No notifications yet.',nNoneH:'You’ll be told here when a sheet or an invoice is waiting on you.',nNow:'just now',nMin:'{n} min ago',nHour:'{n} h ago',nNew:'{n} new notification(s)',nGone:'This item is no longer available.',
a_tpl_create:'created the form {name}',a_tpl_update:'edited the form {name}',a_tpl_delete:'deleted the form {name}',a_settings_update:'changed the residence settings',
a_user_create:'created an account for {name} ({role})',a_user_update:'edited {name}’s account',a_pw:', with a new password',a_user_delete:'deleted {name}’s account',a_pw_change:'changed their password',
a_ag_invite:'added the agency {name}',a_ag_update:'edited {name}’s contact details',a_ag_partner_add:'added {name} to the residence',a_ag_partner_remove:'removed {name} from the residence',a_ag_rates:'changed the rates agreed with {name}',a_ag_profile:'updated {name}’s profile and rates',a_ag_billing:'changed {name}’s billing details',a_ag_delete:'deleted the agency {name}',a_login:'signed in',
dragH:'Drag to change the order (or up/down arrows)',dragHint:'Drag fields by the ⋮⋮ handle to choose their order on the phone.',resetOrd:'Sheet order',ordReset:'Order reset to match the sheet',addHead:'Add a sub-heading',pt_head:'Sub-heading',untitledHead:'Untitled sub-heading',headTitle:'Sub-heading text',headPh:'E.g. Your job, Hours, Confirmation',headH:'Shown on the phone above the fields that follow it. It does not appear on the PDF.',headFor:'In the form of',empShift:'Employee’s shift',pauseDef:'written at the bottom of the sheet until you place it',placeIt:'Place',pausePlaced:'Break box added: drag it to the right spot',
lgRes:'Residence logo',lgResH:'It appears at the top left of the residence’s sheets and internal forms.',lgAg:'Agency logo',lgAgH:'It appears at the top of the agency’s invoices.',lgPick:'Choose a logo',lgChange:'Change',lgDel:'Remove',lgSaved:'Logo saved',lgGone:'Logo removed',lgNone:'No logo',lgFmt:'PNG or JPEG, ideally on a transparent background. It is resized automatically.',e_logo_invalid:'Image not recognized. Choose a PNG or a JPEG.',src_logo:'Residence logo',
}};
const t=k=>D[L][k]??D.fr[k]??k;
// a label with a count: « 1 document », « 4 documents » instead of « document(s) » (French is singular below 2, English only at 1)
const nt=(k,n)=>t(k).replace('{n}',n).replace(/\((e?s)\)/g,(L==='fr'?Math.abs(+n)<2:+n===1)?'':'$1');
const loc=()=>L==='fr'?'fr-CA':'en-CA';
const ROLES=['admin','siege','directeur','coordonnateur','agent_horaire','agente_admin','chef_unite','chef_maint','employe','agence_proprio','agence_employe'];
const STS=['a_confirmer','a_verifier','approuve','valide','retourne'];
const isAppr=st=>st==='approuve'||st==='valide';
const FTYPES=['text','textarea','number','select','checkbox','date','time'];
const DEFPROF=['Préposé(e) aux bénéficiaires (PAB)','Infirmier(ère) auxiliaire','Infirmier(ère)','Aide de service','Cuisinier(ère)','Entretien ménager'];
let FM=null,HF=null,SC=null,TR=null,TX=null,IT=null;const V0=(document.currentScript?.src.match(/\?v=\w+/)||[''])[0];
const S={ready:false,needsSetup:false,data:{agencies:[],users:[],templates:[],sheets:[],invoices:[],residences:[],assignments:[],hrDocs:[]},settings:null,meU:null,view:null,arg:null,filt:{period:'30',agency:'',status:'',q:'',from:'',to:''},tpl:null,editing:false,busy:false,inv:null,invc:{}};

/* helpers */
const p2=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const today=()=>ymd(new Date());
const pd=s=>{const [y,m,d]=String(s||'').split('-').map(Number);return new Date(y||1970,(m||1)-1,d||1)};
const mins=s=>{const [h,m]=String(s||'0:0').split(':').map(Number);return (h||0)*60+(m||0)};
const calcH=(a,b,p)=>{if(!a||!b)return 0;let d=mins(b)-mins(a);if(d<=0)d+=1440;return Math.max(0,d-(+p||0))/60};
const fh=n=>(Math.round(n*100)/100).toLocaleString(loc(),{maximumFractionDigits:2})+' h';
const fdate=s=>s?pd(s).toLocaleDateString(loc(),{weekday:'short',day:'numeric',month:'short',year:'numeric'}):'';
const fdt=s=>{try{return new Date(s).toLocaleString(loc(),{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}catch(e){return ''}};
// a user: someone of the residence, or an employee of a sister residence who offered to help here (renfort)
const byId=(c,id)=>S.data[c].find(x=>x.id===id)||(c==='users'?S.sched?.renforts?.find(x=>x.id===id):undefined);
const uname=id=>byId('users',id)?.name||S.sched?.board?.names?.[id]||'—';
const agname=id=>byId('agencies',id)?.name||'—';
const resName=id=>byId('residences',id)?.name||'—';
// the job list: the residence's for its staff; for agency people, every job of the residences they work with
const profs=()=>{if(S.settings?.professions?.length)return S.settings.professions;const all=[...new Set(S.data.residences.flatMap(r=>r.professions||[]))];return all.length?all:DEFPROF};
// table dates: the year only when it is not this year, so the row stays on one line
const fdTbl=s=>{if(!s)return'';const d=pd(s);return d.toLocaleDateString(loc(),{weekday:'short',day:'numeric',month:'short',...(d.getFullYear()!==new Date().getFullYear()?{year:'numeric'}:{})})};
const fdShort=s=>s?pd(s).toLocaleDateString(loc(),{day:'numeric',month:'short'}):'';
const asgDates=a=>a.to?t('asgFromTo').replace('{a}',fdShort(a.from)).replace('{b}',fdShort(a.to)):t('asgFrom').replace('{a}',fdShort(a.from));
const asgActive=(a,d)=>a.from<=d&&(!a.to||a.to>=d);
const me=()=>S.meU;
const chip=s=>`<span class="chip st-${esc(s)}">${esc(t('s_'+s))}</span>`;
const sigSvg=d=>d?`<svg viewBox="0 0 300 100" aria-hidden="true"><path d="${String(d).replace(/[^ML0-9. -]/g,'')}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`:'';
const toast=m=>{const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2400)};
const opt=(v,l,sel)=>`<option value="${esc(v)}"${sel?' selected':''}>${esc(l)}</option>`;
const IC={xm:'M6 6l12 12M18 6 6 18',sbl:'M14.5 6.5 9 12l5.5 5.5',dl:'M12 3v12M7.5 10.5 12 15l4.5-4.5M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4',zin:'M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0M21 21l-4.3-4.3M11 8v6M8 11h6',zout:'M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0M21 21l-4.3-4.3M8 11h6',bell:'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0',code:'M7 11V7a5 5 0 0 1 10 0v4M5 11h14v10H5zM12 15v2',planning:'M8 2v4M16 2v4M3 9h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM7 13h4M7 17h7',platformAg:'M4 21V7l8-4 8 4v14M9.5 21v-5h5v5M8.5 10h.01M12 10h.01M15.5 10h.01',avail:'M8 2v4M16 2v4M3 9h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM8 14l2.5 2.5L16 12',myavail:'M8 2v4M16 2v4M3 9h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM8 14l2.5 2.5L16 12',residences:'M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6M9 10h.01M15 10h.01',activity:'M3 12h4l3-8 4 16 3-8h4',agprofile:'M4 21V7l8-4 8 4v14M9.5 21v-5h5v5M8.5 10h.01M12 10h.01M15.5 10h.01',phone:'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',mail:'M3 6h18v12H3zM3 7l9 6 9-6',web:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9',dash:'M4 20V11M10 20V4M16 20v-8M21 20H3',queue:'M3 13h5l2 3h4l2-3h5M5.5 5h13l2.5 8v6H3v-6z',list:'M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01',new:'M12 5v14M5 12h14',forms:'M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h4',users:'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14a6.5 6.5 0 0 1 3.5 6',agencies:'M4 21V7l8-4 8 4v14M9.5 21v-5h5v5M8.5 10h.01M12 10h.01M15.5 10h.01',account:'M12 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5.5 20a7 7 0 0 1 13 0',back:'M15 5l-7 7 7 7',up:'M12 19V5M6 11l6-6 6 6',down:'M12 5v14M6 13l6 6 6-6',trash:'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',lock:'M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z',minus:'M5 12h14',alert:'M12 8v5M12 16.5h.01M10.3 3.9L2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',logout:'M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10',chev:'M9 6l6 6-6 6',invoices:'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6M9 16h3',more:'M5 12h.01M12 12h.01M19 12h.01',print:'M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z',check:'M5 12.5l4.5 4.5L19 7',info:'M12 11v6M12 7.5h.01M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',msg:'M4 5h16v11H9l-5 4z'};
const ic=k=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[k]}"/></svg>`;
const navbar=(act,v)=>`<div class="navbar"><button class="btn plain" ${act==='go'?`data-act="go" data-v="${v}"`:'data-act="back"'}>${ic('back')}${esc(t('back').replace(/^←\s*/,''))}</button></div>`;
// the mark: a P and its plus. Colours in styles.css (.lg-p, .lg-x); pale on navy, blue on white. public/icon.svg is the same drawing
const logo=`<svg class="logo" viewBox="5.200 3.200 60 60" aria-hidden="true"><path class="lg-p" fill-rule="evenodd" d="M10 14A8 8 0 0 1 18 6h18a18 18 0 0 1 0 36H25v11a7.500 7.500 0 0 1-15 0zM25 19.500v9h10.500a4.500 4.500 0 0 0 0-9z"/><path class="lg-x" d="M51 44.500v13M44.500 51h13"/></svg>`;
async function api(method,url,body){const r=await fetch(url,{method,headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify(body):undefined,credentials:'same-origin'});
 let j={};try{j=await r.json()}catch(e){}if(!r.ok){const er=new Error(j.error||'http_'+r.status);er.status=r.status;er.code=j.error;er.data=j;throw er}return j}
const errMsg=e=>{const c=String(e?.code||'');if(c==='forbidden'&&e.data?.as&&S.meU&&e.data.as!==S.meU.username)return t('e_other_session').replace('{u}',e.data.as);if(c.startsWith('required:'))return t('needF')+c.slice(9);return t('e_'+c)!=='e_'+c?t('e_'+c):t('err')};
async function write(fn,okMsg){if(S.busy)return false;S.busy=true;try{await fn();if(okMsg)toast(okMsg);await load();return true}catch(e){console.error(e);if(e.status===401){S.meU=null;render()}else toast(errMsg(e));return false}finally{S.busy=false}}
async function load(){try{const d=await api('GET','/api/data');if(d.me?.role==='securite'){location.replace('/securite');return}if(S.meU&&d.me&&S.meU.id!==d.me.id){S.view=null;S.editing=false;S.formKeep=null;setTimeout(()=>toast(t('switchedTo').replace('{u}',d.me.username)),50)}const pu=S.meU&&S.meU.id===d.me?.id?S.unread:null;S.notifs=d.notifs||[];S.unread=d.unread||0;if(pu!=null&&S.unread>pu){const n=S.notifs.find(x=>!x.read);setTimeout(()=>toast(n?nPlain(n):nt('nNew',S.unread-pu)),60)}S.meU=d.me;S.settings=d.settings;S.data={agencies:d.agencies,users:d.users,templates:d.templates,sheets:d.sheets,invoices:d.invoices||[],residences:d.residences||[],assignments:d.assignments||[],hrDocs:d.hr?.docs||[],anns:d.announcements||[],orgs:d.orgs||[]};S.hr=d.hr||null;S.sched=d.sched||null;S.train=d.training||null;S.renfort=d.renfort||null;S.hiringN=d.hiring||0;S.ready=true;onData()}catch(e){if(e.status===401){S.meU=null;S.ready=true;const st=await api('GET','/api/status').catch(()=>({}));S.needsSetup=!!st.needsSetup;S.publicDemo=!!st.demo;S.auth0=!!st.auth0;S.auth0Only=!!st.auth0Only;S.pubName=st.name||'';render()}else{S.ready=true;S.offline=true;render()}}}
const now=()=>new Date().toISOString();

/* visibility */
function visible(){const u=me();if(!u)return[];const s=S.data.sheets;
 if(u.role==='agence_employe')return s.filter(x=>x.employeeId===u.id);
 if(u.role==='agence_proprio')return s.filter(x=>x.agencyId===u.agencyId);return s}
// every section a role can open; the app family (APPS, below) groups them into one app each
function navAll(u){if(INT_ONLY.includes(u.role))return hrNav(u);return RES_STAFF.includes(u.role)?[...hrNav(u),...agNav(u)]:agNav(u)}
function agNav(u){if(u.role==='agente_admin')return[['list',t('all'),0,t('sh_list')],['planning',t('planning'),0,t('sh_planning')]];const n0=navFor0(u);if(u.showsCode&&u.role!=='directeur')n0.unshift(['code',t('codeTab'),0,t('sh_code')]);return n0}
function navFor0(u){const q=s=>S.data.sheets.filter(x=>x.status===s).length;const qi=s=>S.data.invoices.filter(x=>x.status===s).length;
 // 5th item: 'w' = computer only (moved under "Plus" on phones), 'n' = phone only
 if(u.role==='directeur')return[['dash',t('dash'),0,t('sh_dash')],['queue',t('verify'),q('a_verifier'),t('sh_queue_d')],['invoices',t('invoices'),qi('envoyee'),t('sh_inv')],['list',t('all'),0,t('sh_list')],['forms',t('forms'),0,t('sh_forms'),'w'],['agencies',t('agencies'),0,t('sh_agencies'),'w'],['activity',t('activity'),0,t('sh_activity')],['more',t('more'),0,t('more'),'n']];
 if(u.role==='coordonnateur')return[['queue',t('confirm'),q('a_confirmer'),t('sh_queue_c')],['list',t('all'),0,t('sh_list')],['planning',t('planning'),0,t('sh_planning')]];
 if(u.role==='agent_horaire')return[['planning',t('planning'),0,t('sh_planning')],['list',t('all'),0,t('sh_list')]];
 if(u.role==='admin')return[['residences',t('residences'),0,t('residences')],['platformAg',t('agencies'),0,t('agencies')]];
 if(u.role==='agence_proprio')return[['dash',t('myAg'),0,t('sh_myag')],['queue',t('toValidate'),q('approuve'),t('sh_toValidate')],['invoices',t('invoices'),qi('a_corriger'),t('sh_inv')],['list',t('all'),0,t('sh_list')],['users',t('emps'),0,t('sh_emps')],['avail',t('avail'),0,t('sh_avail')],['agprofile',t('agProfile'),0,t('sh_agprofile')]];
 return[['list',t('mine'),visible().filter(x=>x.status==='retourne').length,t('sh_mine')],['new',t('newS'),0,t('sh_new')],['myavail',t('myAvailS'),0,t('sh_myavail')]]}

/* period */
function range(p){const n=new Date(),y=n.getFullYear(),m=n.getMonth();
 if(p==='week'){const a=new Date(y,m,n.getDate()-6);return[ymd(a),today()]}
 if(p==='month')return[ymd(new Date(y,m,1)),ymd(new Date(y,m+1,0))];
 if(p==='last')return[ymd(new Date(y,m-1,1)),ymd(new Date(y,m,0))];
 if(p==='30')return[ymd(new Date(y,m,n.getDate()-29)),today()];
 if(p==='90'){return[ymd(new Date(y,m,n.getDate()-89)),today()]}
 const ds=S.data.sheets.map(x=>x.date).filter(Boolean).sort();return[ds[0]||today(),ds[ds.length-1]||today()]}

/* ---------- render ---------- */
// the section the current page belongs to (a sheet belongs to the list it was opened from)
function tabCur(u){return ['sheet','edit'].includes(S.view)?(u.role==='agence_employe'?'list':u.role==='coordonnateur'?'queue':S.prev||'list'):S.view==='tpl'?'forms':S.view==='agency'?'agencies':['inv','invnew'].includes(S.view)?'invoices':S.view==='dossier'?'dossiers':S.view==='onboard'?(u.role==='employe'?(S.sched?.locked?'account':'horaire'):'dossiers'):S.view==='hrform'?(u.role==='employe'&&!HF.isDispo(S.hrf?.type||S.arg)?'hrnew':u.role==='employe'?'mydispo':'hrdocs'):S.view==='hrdoc'?(S.hrBack?.[0]==='dossier'?'dossiers':S.hrBack?.[0]||'hrdocs'):S.view}

let ro=null;
function render(){
 if(ro){ro.disconnect();ro=null}
 S.npScroll=$('#np .np-l')?.scrollTop||0;
 if(!S.ready){app.innerHTML=`<main><p class="mute">${esc(t('loading'))}</p></main>`;return}
 if(!S.meU){TR?.close();delete document.documentElement.dataset.role;return S.needsSetup?vSetup():vLogin()}
 const u=me();document.documentElement.dataset.role=u.role;
 const multi=appsFor(u).length>1;
 if(!S.view||(S.view==='home'?!multi:!navAll(u).some(n=>n[0]===S.view)&&!['sheet','edit','tpl','account','inv','invnew','agency','hrdoc','hrform','dossier','onboard','hiring'].includes(S.view)))S.view=multi&&!(u.role==='employe'&&PHONE.matches)?'home':navAll(u)[0][0];
 const nav=navFor(u),cur=tabId(u),app0=curApp(u);if(S.view!=='account')S.app=app0;
 document.title=(app0&&multi?t('app')+' '+t('ap_'+app0):t('app'));document.body.dataset.home=S.view==='home';
document.body.dataset.focus=['new','edit','tpl','sheet','account','inv','invnew','agency','hrdoc','hrform','dossier','onboard'].includes(S.view)&&!(u.role==='employe'&&S.view==='account')&&!(u.role==='agence_employe'&&S.view==='new');
 app.innerHTML=`${S.offline?`<div class="banner">${esc(t('offline'))}</div>`:''}
 <header class="top"><div class="row1"><div class="brand">${app0&&multi?appArt(app0,u.role==='employe'?'only-wide':''):''}${app0&&multi&&u.role!=='employe'?'':app0&&multi?`<span class="only-narrow lgw">${logo}</span>`:logo}<span class="bn1">${app0&&multi&&u.role!=='employe'?`<span class="only-wide">${esc(t('app'))}</span>`:esc(t('app'))}${app0&&multi?` <span class="apn${u.role==='employe'?' only-wide':''}">${esc(t('ap_'+app0))}</span>`:''}</span>${brandName()?`<span class="res"><span class="sep">· </span>${esc(brandName())}</span>`:''}</div>
 <button class="who only-wide" data-act="go" data-v="account" title="${esc(t('account'))}"><span class="av" aria-hidden="true">${esc(initials(u.name))}</span><span class="wt"><b>${esc(u.name)}</b><span>${esc(u.role==='siege'&&u.profession?u.profession:t('r_'+u.role))}${u.agencyId?' · '+esc(agname(u.agencyId)):''}</span></span></button>
 <button class="btn s only-wide" data-act="lang" title="${L==='fr'?'English':'Français'}"><span class="lng-l">${L==='fr'?'English':'Français'}</span><span class="lng-s" aria-hidden="true">${L==='fr'?'EN':'FR'}</span></button>
 <button class="btn s sbout" data-act="logout" title="${esc(t('sbOut'))}" aria-label="${esc(t('sbOut'))}">${ic('logout')}<span>${esc(t('sbOut'))}</span></button>
 ${multi?appsBtn(u):''}${bellBtn()}<button class="iconbtn" data-act="go" data-v="account" aria-label="${esc(t('account'))}" title="${esc(t('account'))}">${ic('account')}</button></div>
 <button class="sbtog" data-act="sbtog" aria-expanded="${!S.sbMin}" aria-label="${esc(t(S.sbMin?'sbShow':'sbHide'))}" title="${esc(t(S.sbMin?'sbShow':'sbHide'))}">${ic('sbl')}</button>
 <nav class="tabs" aria-label="Navigation">${nav.map(n=>`<button data-act="go" data-v="${navId(n)}" title="${esc(n[1])}"${n[4]?` class="${n[4]==='w'?'wide-tab':'narrow-tab'}"`:''}${cur===navId(n)||cur===n[0]||(n[0]==='more'&&['forms','agencies','tpl','agency'].includes(S.view))?' aria-current="page"':''}>${n[0].startsWith('app:')?appArt(n[0].slice(4)):ic(n[5]?'f_'+n[5]:n[0])}<span class="lbl"><span class="only-wide">${esc(n[1])}</span><span class="only-narrow">${esc(n[3])}</span></span>${n[2]?`<span class="n">${n[2]}</span>`:''}</button>`).join('')}</nav></header>
 <main id="main"></main>${S.np?npHtml(u):''}${S.ap&&multi?apHtml(u):''}`;
 if(S.np)npPlace();if(S.ap)apPlace();
 requestAnimationFrame(rvFit);
 setTopH();
 const m=$('#main');m.className='';S.editing=false;
 const gated=u.role==='employe'&&!['account','onboard'].includes(S.view)&&(firstGate(m,u)||mustGate(m,u));if(!gated)({home:vHome,hiring:vHiring,horaire:vHoraire,formation:vFormation,onboard:vOnboard,account:vAccount,dash:vDash,queue:vQueue,list:vList,sheet:vSheet,new:vEdit,edit:vEdit,forms:vForms,tpl:vTpl,users:vUsers,agencies:vAgencies,agency:vAgency,agprofile:vAgProfile,activity:vActivity,residences:vResidences,code:vCode,platformAg:vAgAdmin,planning:vPlanning,avail:vAvailOwner,myavail:vAvail,invoices:vInvoices,invnew:vInvNew,inv:vInv,more:vMore,hrdocs:vHrDocs,hrnew:vHrNew,hrform:vHrForm,hrdoc:vHrDoc,dossiers:vDossiers,dossier:vDossier,hrdispos:vHrDispos,mydispo:vMyDispo,annonces:vAnn,orga:vOrga,punch:vPunch})[S.view](m,u);
 pageIn(m);tourSync(u,gated);
}
// smooth entrance: only when the page itself changes (not on the 20 s refresh), never with reduced motion
const RM=matchMedia('(prefers-reduced-motion: reduce)');
function pageIn(m){const key=S.view+'|'+(S.arg??'');if(S.pgKey===key)return;S.pgKey=key;if(RM.matches)return;
 m.classList.add('pg-in');setTimeout(()=>m.classList.remove('pg-in'),900);
 m.querySelectorAll('.kpi b').forEach(b=>{const v=b.textContent.trim();if(!/^\d{1,6}$/.test(v)||v==='0')return;const n=+v,t0=performance.now(),d=Math.min(900,400+n*12);
  b.style.minWidth=b.offsetWidth+'px';b.textContent='0';const f=now=>{if(!b.isConnected)return;const p=Math.min(1,(now-t0)/d);b.textContent=String(Math.round(n*(1-Math.pow(1-p,3))));if(p<1)requestAnimationFrame(f);else b.style.minWidth=''};requestAnimationFrame(f)})}
// desktop (≥1100px): the chrome is a left sidebar, so nothing sits above the content
const SIDE=matchMedia('(min-width:1100px)');
// the sidebar can shrink to an icon rail (small arrow on its edge); the choice is kept on this computer
S.sbMin=LS.get('pp-sbmin')==='1';document.documentElement.dataset.sb=S.sbMin?'min':'';
function sbToggle(){S.sbMin=!S.sbMin;LS.set('pp-sbmin',S.sbMin?'1':'0');const r=document.documentElement;r.classList.add('sbanim');r.dataset.sb=S.sbMin?'min':'';
 const b=$('.sbtog');if(b){const l=t(S.sbMin?'sbShow':'sbHide');b.setAttribute('aria-expanded',String(!S.sbMin));b.setAttribute('aria-label',l);b.title=l}
 setTimeout(()=>{r.classList.remove('sbanim');dispatchEvent(new Event('resize'))},340)}
function setTopH(){const h=$('.top');if(h)document.documentElement.style.setProperty('--toph',(SIDE.matches?0:h.offsetHeight)+'px')}
SIDE.addEventListener('change',()=>{setTopH();if(S.np)npPlace();if(S.ap)apPlace()});
function go(v,arg){if(v.startsWith('app:'))v=navId(appNav(me(),v.slice(4))[0]);if(v.startsWith('formation:')){S.ftab=v.slice(10);v='formation'}S.ap=false;S.annOpen=false;S.capOpen=false;S.tsOpen=false;S.tsf=null;if(v!=='formation'){S.tsSel=null}S.tfiche=null;if(v!=='myavail'){S.av=null;S.avHours=null}if(['dash','queue','list'].includes(S.view))S.prev=S.view;if(v!=='sheet')S.retInv=null;if(v!=='inv'){S.inv=null;S.invc={}}if(v!=='invnew')S.invNew=null;if(v!=='sheet')S.shv=null;S.sel=null;S.place=null;S.fedit=null;S.agDlg=false;if(v!=='agprofile'){S.agLogo=undefined;S.agKeep=null}document.body.classList.remove('dlg');S.hd=null;S.cap=null;if(v!=='onboard'){S.onbStep=null;S.onbFile=null}S.view=v;S.arg=arg??null;S.tpl=null;S.pane='edit';render();window.scrollTo(0,0)}

/* ---------- notifications ---------- */
function bellBtn(){const n=S.unread||0;return`<button class="iconbtn bell" data-act="notifs" aria-haspopup="dialog" aria-expanded="${!!S.np}" aria-label="${esc(t('notifs'))}${n?` (${n})`:''}" title="${esc(t('notifs'))}">${ic('bell')}${n?`<span class="bn">${n>99?'99+':n}</span>`:''}</button>`}
function nAgo(at){const d=new Date(at),m=Math.round((Date.now()-d)/6e4);if(m<1)return t('nNow');if(m<60)return t('nMin').replace('{n}',m);if(m<24*60&&ymd(d)===today())return t('nHour').replace('{n}',Math.floor(m/60));return d.toLocaleDateString(loc(),{day:'numeric',month:'short'})+', '+d.toLocaleTimeString(loc(),{hour:'2-digit',minute:'2-digit'})}
function nPlain(n){const e=document.createElement('div');e.innerHTML=`${esc(n.actorName||'—')} ${evText(n)}`;return e.textContent}
function nState(n){if(n.targetType==='hrdoc'){const x=byId('hrDocs',n.targetId);return x?hrStatus(x.status):''}if(n.targetType==='sheet'){const x=byId('sheets',n.targetId);return x?chip(x.status):''}if(n.targetType==='invoice'){const v=byId('invoices',n.targetId);return v?ichip(v.status):''}return''}
function npHtml(u){const L=S.notifs||[];const un=L.some(n=>!n.read);const seen=new Set();
 return`<div class="np-back" data-act="npx"></div><section id="np" class="np" role="dialog" aria-modal="false" aria-labelledby="npT">
 <div class="np-h"><h2 id="npT">${esc(t('notifs'))}</h2>${un?`<button class="btn s plain" data-act="nall">${esc(t('nAll'))}</button>`:''}</div>
 <div class="np-l">${L.length?L.map(n=>{const m=n.meta||{};const agn=n.agencyId&&n.actorRole?.startsWith('agence')?agname(n.agencyId):'';
  return`<button class="ni${n.read?'':' un'}" data-act="nopen" data-id="${esc(n.id)}"><span class="av ${roCls(n.actorRole)}">${esc(initials(n.actorName))}</span><span class="nm"><span class="nt"><b>${esc(n.actorName||'—')}</b> ${evText(n)}</span>${m.note?`<span class="nq">« ${esc(m.note)} »</span>`:''}<span class="ns">${seen.has(n.targetId)?'':(seen.add(n.targetId),nState(n))}<span>${esc(nAgo(n.at))}${n.actorRole?' · '+esc(t('r_'+n.actorRole)):''}${agn&&agn!=='—'?' · '+esc(agn):''}</span></span></span>${n.read?'':'<span class="dot" aria-label="●"></span>'}</button>`}).join('')
  :`<div class="emptyc">${ic('bell')}<p><b>${esc(t('nNone'))}</b><br><span class="small mute">${esc(t('nNoneH'))}</span></p></div>`}</div></section>`}
function npPlace(){const b=$('.top .bell'),p=$('#np');if(!b||!p)return;const r=b.getBoundingClientRect();if(SIDE.matches){const sb=$('.top').getBoundingClientRect();p.style.top=Math.round(r.top)+'px';p.style.left=Math.round(sb.right+12)+'px';p.style.right='auto'}else{p.style.left='';p.style.top=Math.round(r.bottom+10)+'px';if(innerWidth>760)p.style.right=Math.max(12,Math.round(innerWidth-r.right-8))+'px'}const l=p.querySelector('.np-l');if(l&&S.npScroll)l.scrollTop=S.npScroll}
async function nRead(ids){const all=ids==='all';for(const n of S.notifs||[])if(all||ids.includes(n.id))n.read=true;S.unread=all?0:(S.notifs||[]).filter(n=>!n.read).length;
 try{const r=await api('POST','/api/notifs/read',all?{all:true}:{ids});S.unread=r.unread}catch(e){console.error(e)}}
function nGo(n,u){if(n.targetType==='training'){if(u.role!=='employe'&&tsById(n.targetId)){S.ftab='cal';S.tsSel=n.targetId;const s=tsById(n.targetId);S.tcal={m:s.date.slice(0,7),res:'',type:''}}return go('formation')}if(n.targetType==='shift'||n.targetType==='capsule'){return go(n.targetType==='shift'?'horaire':navAll(u).some(x=>x[0]==='formation')?'formation':'horaire')}if(n.action==='onb_done'&&byId('users',n.targetId))return go('dossier',n.targetId);if(n.targetType==='announcement'){S.annSel=n.targetId;return go('annonces')}if(n.targetType==='hrdoc'){if(!byId('hrDocs',n.targetId))return toast(t('nGone'));S.hrBack=null;S.hrShv=null;return go('hrdoc',n.targetId)}
 const nav=navAll(u),has=v=>nav.some(x=>x[0]===v);
 if(n.targetType==='sheet')return byId('sheets',n.targetId)?go('sheet',n.targetId):toast(t('nGone'));
 if(n.targetType==='invoice')return byId('invoices',n.targetId)?go('inv',n.targetId):toast(t('nGone'));
 if(n.targetType==='assignment')return go(has('planning')?'planning':has('myavail')?'myavail':nav[0][0]);
 if(n.action.startsWith('ag_partner'))return go(has('agprofile')?'agprofile':nav[0][0]);
 if(n.action==='code_lock'&&has('users'))return go('users');
 render()}

/* setup + login */
function vSetup(){app.innerHTML=`<div class="login">${loginSide()}
<div class="r"><form class="stackf card" id="fSetup" style="max-width:440px"><h2>${esc(t('setup'))}</h2><p class="mute small">${esc(t('setupT'))}</p>
<label>${esc(t('adminName'))}<input name="dir" required maxlength="80"></label>
<label>${esc(t('username'))}<input name="username" required minlength="3" maxlength="30" pattern="[A-Za-z0-9._\\-]{3,30}" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="username"><span class="mute small" style="font-weight:400">${esc(t('unameH'))}</span></label>
<label>${esc(t('password'))}<input name="password" type="password" required minlength="8" autocomplete="new-password"></label><button class="btn p">${esc(t('create'))}</button>
<button type="button" class="btn s" data-act="lang">${L==='fr'?'English':'Français'}</button></form></div></div>`;orbMount()}
function loginSide(){const W=['nuit','jour','soir'],pat=['1101110','0111011','1010111'],D=L==='fr'?['L','M','M','J','V','S','D']:['M','T','W','T','F','S','S'];
return `<div class="l">${S.pubName?`<div class="lbrand">${logo.replace('class="logo"','class="logo" style="width:34px;height:34px"')}<span>${esc(t('app'))}</span></div>`:''}
<div class="lmain"><h1 class="lh1"><span>${esc(S.pubName||t('app'))}</span></h1><p class="ltag">${esc(t('tag'))}</p>
<div class="lstage"><div class="lback" aria-hidden="true">
<div class="lx lx-week"><div class="lxh">${ic('horaire')}<b>${esc(t('lvWeek'))}</b></div><div class="lxg">${D.map(d=>`<i class="lxd">${d}</i>`).join('')}${W.map((w,r)=>[...pat[r]].map(c=>`<i class="lxs ${c==='1'?'s-'+w:''}"></i>`).join('')).join('')}</div></div>
<div class="lx lx-sheet"><div class="lxh">${ic('forms')}<b>${esc(t('lfSheets'))}</b><span class="lxtag">${esc(t('s_approuve'))}</span></div>
<div class="lxr"><span>PAB</span><b>07:00 – 15:00</b></div>
<svg class="lxsig" viewBox="0 0 160 36"><path d="M4 26c12-20 16 8 26-4s10-14 16 2 12-6 20-2 14 9 26-4 16 4 34 0 14-6 28-4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></div>
<div class="lx lx-cap"><div class="lxring" style="--p:80"><span>80%</span></div><div><b>${esc(t('lvCap'))}</b><span>${esc(t('lfTrain'))}</span></div></div>
<div class="lx lx-ann"><span class="lxbell">${ic('annonces')}</span><div><b>${esc(t('lvAnn'))}</b><span>${esc(t('lvAgo'))}</span></div></div>
</div>${orbHtml()}</div></div></div>`}
function vLogin(){const demo=S.publicDemo;S.pgKey=null;const a0q=new URLSearchParams(location.search).get('auth');const a0Msg=a0q&&t('a0_'+a0q)!=='a0_'+a0q?t('a0_'+a0q):'';
const G=[['dgHq',[['camille','Directrice des soins RI-RPA'],['stephanie','Directrice RH']]],['Bellagio',[['josee','Directrice générale'],['gwladys','r_agent_horaire'],['esther','r_chef_unite'],['johanne','r_agente_admin'],['valerie','r_coordonnateur'],['mohamed','r_employe'],['robert','r_chef_maint']]],['dgAg',[['carma','r_agence_proprio'],['simon','r_agence_employe']]],['Les Écluses Saint-Lambert',[['isabelle','r_directeur'],['genevieve','r_agent_horaire'],['sandrine','r_employe']]],['dgOther',[['admin','r_admin'],['securite','r_securite']]]];
const rl=x=>x.startsWith('r_')?t(x):x;
app.innerHTML=`<div class="login">${loginSide()}
<div class="r"><div class="rin"><form id="fLogin" class="stackf"><div class="lhead"><h2>${esc(t('signin'))}</h2><button type="button" class="btn s lngb" data-act="lang" lang="${L==='fr'?'en':'fr'}">${L==='fr'?'English':'Français'}</button></div>
<p class="lsubt">${esc(t('signinSub'))}</p>
${a0Msg?`<p class="lerr" role="alert" style="margin:0">${esc(a0Msg)}</p>`:''}${S.auth0?`<a class="btn p big block a0b" href="/auth/login${L==='en'?'?lang=en':''}">${ic('lock')}${esc(t('a0Btn'))}</a><p class="small mute" style="text-align:center;margin:-4px 0 0">${esc(t('a0Sub'))}</p>${S.auth0Only?'':`<div class="a0or"><span>${esc(t('a0Or'))}</span></div>`}`:''}
${S.auth0Only?'<div hidden>':''}<label>${esc(t('username'))}<input name="username" required maxlength="120" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false"></label>
<label>${esc(t('password'))}<input name="password" type="password" required autocomplete="current-password"></label>
<p id="pinErr" class="lerr" role="alert"></p>
<button class="btn ${S.auth0?'':'p '}big block">${esc(t('signinBtn'))}</button>${S.auth0Only?'</div>':''}<p class="small mute" style="text-align:center;margin:4px 0 0"><a href="/confidentialite">${esc(t('privacyL'))}</a></p></form>
${demo?`<section class="demo" aria-labelledby="demoT"><div class="demoh"><h3 id="demoT">${esc(t('demoT'))}</h3><p>${esc(t('demoH'))}</p></div>
${G.map(([g,xs])=>`<div class="dgrp"><h4>${esc(g.startsWith('dg')?t(g):g)}</h4><div class="demo-list">${xs.map(x=>`<button type="button" data-act="demo" data-e="${x[0]}"><b>${x[0]}</b><span>${esc(rl(x[1]))}${x[2]?' · '+esc(x[2]):''}</span></button>`).join('')}</div></div>`).join('')}</section>`:''}
</div></div></div>`;orbMount()}
function vAccount(m,u){S.editing=true;m.innerHTML=`${navbar('back')}<h1>${esc(t('account'))}</h1>
<div class="acct"><div class="gh ac-gh">${esc(t('signedAs'))}</div><div class="group ac-me"><div class="row"><span class="ac-av" aria-hidden="true">${esc((u.name||'?').split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase())}</span><b style="font-size:1.0625rem">${esc(u.name)}</b><span class="mute">${esc(t('r_'+u.role))}${u.agencyId?' · '+esc(agname(u.agencyId)):''}</span></div><div class="row inline"><span>${esc(t('username'))}</span><b>${esc(u.username||'')}</b></div><button class="btn d ac-out2" data-act="logout">${ic('logout')}${esc(t('logout'))}</button></div>
<div class="group ac-tour"><button class="row inline link" data-act="tour"><span class="ln">${ic('tour')}${esc(TX.LABELS.replay[+(L==='en')])}</span><span class="small mute">${esc(TX.LABELS.replayH[+(L==='en')])}</span></button></div>
<div class="gh">${esc(t('privT'))}</div><div class="group" style="margin-bottom:8px"><a class="row inline link" href="/api/me/export" download><span class="ln">${ic('dl')}${esc(t('myData'))}</span><span class="small mute">${esc(t('myDataH'))}</span></a><a class="row inline link" href="/confidentialite" target="_blank" rel="noopener"><span class="ln">${esc(t('privacyL'))}</span>${ic('chev')}</a></div>
<div class="ac-cols">${u.role==='employe'?`<div class="ac-c1">${hrAccount(u)}</div><div class="ac-c2">${S.sched&&!S.sched.locked?pinCard(u):''}<div class="gh">${esc(t('langL'))}</div><div class="group"><div class="row inline"><span>${esc(t('langL'))}</span><span class="seg"><button data-act="setlang" data-l="fr" aria-pressed="${L==='fr'}">Français</button><button data-act="setlang" data-l="en" aria-pressed="${L==='en'}">English</button></span></div></div>
<form id="fPw"><div class="gh">${esc(t('changePw'))}</div><div class="group"><div class="row"><label for="pw1">${esc(t('curPw'))}</label><input id="pw1" type="password" name="current" required autocomplete="current-password"></div><div class="row"><label for="pw2">${esc(t('newPw'))}</label><input id="pw2" type="password" name="password" required minlength="8" autocomplete="new-password" placeholder="${esc(t('pwMin'))}"></div></div>
<p style="margin-top:12px"><button class="btn p">${esc(t('save'))}</button></p></form>
</div>`:`<div class="ac-c1"><div class="gh">${esc(t('langL'))}</div><div class="group"><div class="row inline"><span>${esc(t('langL'))}</span><span class="seg"><button data-act="setlang" data-l="fr" aria-pressed="${L==='fr'}">Français</button><button data-act="setlang" data-l="en" aria-pressed="${L==='en'}">English</button></span></div></div>
</div><div class="ac-c2"><form id="fPw"><div class="gh">${esc(t('changePw'))}</div><div class="group"><div class="row"><label for="pw1">${esc(t('curPw'))}</label><input id="pw1" type="password" name="current" required autocomplete="current-password"></div><div class="row"><label for="pw2">${esc(t('newPw'))}</label><input id="pw2" type="password" name="password" required minlength="8" autocomplete="new-password" placeholder="${esc(t('pwMin'))}"></div></div>
<p style="margin-top:12px"><button class="btn p">${esc(t('save'))}</button></p></form>
</div>`}</div>
<p class="ac-out" style="margin-top:28px"><button class="btn d big block" data-act="logout">${ic('logout')}${esc(t('logout'))}</button></p></div>`}

/* dashboard */
function vDash(m,u){const f=S.filt,force=u.role==='agence_proprio'?u.agencyId:'';const [a,b]=range(f.period);const ag=force||f.agency;
 const rows=S.data.sheets.filter(x=>x.date>=a&&x.date<=b&&(!ag||x.agencyId===ag));
 const appr=rows.filter(x=>isAppr(x.status)),pend=rows.filter(x=>!isAppr(x.status));
 const sum=r=>r.reduce((s,x)=>s+(+x.hours||0),0);
 const grp=(key,lab)=>{const g={};for(const x of rows){const k=key(x);g[k]=g[k]||{k,l:lab(k),a:0,p:0,n:0,profs:new Set(),ag:x.agencyId};if(isAppr(x.status)){g[k].a+=+x.hours||0;g[k].n++}else g[k].p+=+x.hours||0;if(x.profession)g[k].profs.add(x.profession)}return Object.values(g).sort((x,y)=>(y.a+y.p)-(x.a+x.p))};
 const bars=list=>{const mx=Math.max(1,...list.map(x=>x.a+x.p));return list.length?`<div class="bars">${list.map(x=>`<div class="row"><span class="lab" title="${esc(x.l)}">${esc(x.l)}</span><span class="trk"><span class="a" style="width:${x.a/mx*100}%"></span><span class="b" style="width:${x.p/mx*100}%"></span></span><span class="v">${fh(x.a+x.p)}</span></div>`).join('')}</div>`:`<p class="empty">${esc(t('noData'))}</p>`};
 const emps=grp(x=>x.employeeId,id=>byId('users',id)?.name||rows.find(r=>r.employeeId===id)?.empName||'—');
 const queueN=S.data.sheets.filter(x=>(!ag||x.agencyId===ag)&&(x.status==='a_verifier'||x.status==='a_confirmer')).length;
 const todo=u.role==='directeur'?S.data.sheets.filter(x=>x.status==='a_verifier').sort((x,y)=>x.date.localeCompare(y.date)).slice(0,5):[];
 const invTodo=S.data.invoices.filter(v=>u.role==='directeur'?v.status==='envoyee':v.status==='a_corriger').slice(0,4);
 S.csv=[[t('emp'),t('agency'),t('profession'),t('shifts'),t('approved'),t('pending')],...emps.map(e=>[e.l,agname(e.ag),[...e.profs].join(' / '),e.n,e.a.toFixed(2),e.p.toFixed(2)])];
 m.innerHTML=`<div class="head"><div><h1>${esc(force?agname(force):t('dash'))}</h1><p class="mute">${esc(fdate(a))} → ${esc(fdate(b))}</p></div>
 <div class="filters" style="margin:0"><select data-filt="period" aria-label="Période">${['week','30','month','last','90','all'].map(p=>opt(p,t('p_'+p),f.period===p)).join('')}</select>
 ${force?'':`<select data-filt="agency" aria-label="${esc(t('agency'))}">${opt('',t('allAg'),!f.agency)}${S.data.agencies.map(x=>opt(x.id,x.name,f.agency===x.id)).join('')}</select>`}</div></div>
 <div class="kpis"><div class="kpi hi"><b>${fh(sum(appr))}</b><span>${esc(t('k_appr'))}</span></div><div class="kpi"><b>${fh(sum(pend))}</b><span>${esc(t('k_pend'))}</span></div>
 <div class="kpi"><b>${appr.length}</b><span>${esc(t('k_shifts'))}</span></div><div class="kpi"><b>${queueN}</b><span>${esc(t('k_queue'))}</span></div></div>
 ${invTodo.length?`<div class="head" style="margin:22px 0 10px;align-items:center"><h2>${esc(u.role==='directeur'?t('toVerifyInv'):t('invoices'))}</h2><button class="btn s plain" data-act="go" data-v="invoices">${esc(t('seeAll'))}</button></div><div style="margin-bottom:22px">${invBlock(invTodo,u)}</div>`:''}
 ${todo.length?`<div class="head" style="margin:22px 0 10px;align-items:center"><h2>${esc(t('toVerify'))}</h2><button class="btn s plain" data-act="go" data-v="queue">${esc(t('seeAll'))}</button></div><div style="margin-bottom:22px">${sheetBlock(todo)}</div>`:''}
 <div class="dviz"><div class="card dchart"><div class="head" style="margin-bottom:8px"><h2 id="chT">${esc(t('byDay'))}</h2><div class="legend"><span><i style="background:var(--acc)"></i>${esc(t('approved'))}</span><span><i style="background:var(--pend)"></i>${esc(t('pending'))}</span></div></div><div class="fig" id="fig"><svg id="chart" role="img" aria-label="${esc(t('byDay'))}"></svg></div></div>
 <div class="grid g2 dbars">${force?`<div class="card"><h2>${esc(t('byRes'))}</h2>${bars(grp(x=>x.residenceId,resName))}</div>`:`<div class="card"><h2>${esc(t('byAg'))}</h2>${bars(grp(x=>x.agencyId,agname))}</div>`}<div class="card"><h2>${esc(t('byProf'))}</h2>${bars(grp(x=>x.profession||'—',k=>k))}</div></div></div>
 <div class="card"><div class="head" style="margin-bottom:8px;align-items:center"><h2>${esc(t('byEmp'))}</h2><button class="btn s" data-act="csv">${esc(t('copyCsv'))}</button></div>
 ${emps.length?`<div class="scroll"><table class="stack"><thead><tr><th>${esc(t('emp'))}</th>${force?'':`<th>${esc(t('agency'))}</th>`}<th>${esc(t('profession'))}</th><th class="r">${esc(t('shifts'))}</th><th class="r">${esc(t('approved'))}</th><th class="r">${esc(t('pending'))}</th></tr></thead><tbody>
 ${emps.map(e=>`<tr><td><b>${esc(e.l)}</b></td>${force?'':`<td>${esc(agname(e.ag))}</td>`}<td>${esc([...e.profs].join(' / '))}</td><td class="r">${e.n}</td><td class="r">${fh(e.a)}</td><td class="r">${e.p?fh(e.p):'—'}</td></tr>`).join('')}</tbody></table></div>`:`<p class="empty">${esc(t('noData'))}</p>`}</div>
 <p class="mute small">${esc(t('sample'))}</p>`;
 chart(rows,a,b)}
function chart(rows,a,b){const s=$('#chart');if(!s)return;const days=Math.round((pd(b)-pd(a))/864e5)+1,weekly=days>45;
 if(weekly)$('#chT').textContent=t('byWeek');
 const buckets=[];const idx={};const st=pd(a);if(weekly){st.setDate(st.getDate()-((st.getDay()+6)%7))}
 for(let d=new Date(st);d<=pd(b);d.setDate(d.getDate()+(weekly?7:1))){const k=ymd(d);idx[k]=buckets.length;buckets.push({k,a:0,p:0})}
 for(const x of rows){let d=pd(x.date);if(weekly)d.setDate(d.getDate()-((d.getDay()+6)%7));const i=idx[ymd(d)];if(i==null)continue;if(isAppr(x.status))buckets[i].a+=+x.hours||0;else buckets[i].p+=+x.hours||0}
 const draw=()=>{const W=s.clientWidth,H=s.clientHeight;if(!W)return;const pl=40,pb=26,pt=10,iw=W-pl-8,ih=H-pb-pt;const mx=Math.max(8,...buckets.map(x=>x.a+x.p));const step=mx>80?20:mx>40?10:mx>16?4:2;const top=Math.ceil(mx/step)*step;
  const bw=iw/buckets.length,y=v=>pt+ih-v/top*ih;let g='';
  for(let v=0;v<=top;v+=step)g+=`<line x1="${pl}" x2="${W-8}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${pl-6}" y="${y(v)+4}" text-anchor="end" font-size="12" fill="var(--mute)">${v}</text>`;
  const every=Math.ceil(buckets.length/(W<520?5:10));
  buckets.forEach((x,i)=>{const X=pl+i*bw+bw*.15,w=Math.max(1,bw*.7);const ya=y(x.a),yp=y(x.a+x.p);
   if(x.a)g+=`<rect x="${X}" y="${ya}" width="${w}" height="${pt+ih-ya}" fill="var(--acc)" rx="2"><title>${esc(fdate(x.k))}: ${esc(fh(x.a))}</title></rect>`;
   if(x.p)g+=`<rect x="${X}" y="${yp}" width="${w}" height="${ya-yp}" fill="var(--pend)" rx="2"><title>${esc(fdate(x.k))}: ${esc(fh(x.p))} ${esc(t('pending'))}</title></rect>`;
   if(i%every===0){const d=pd(x.k);g+=`<text x="${X+w/2}" y="${H-8}" text-anchor="middle" font-size="12" fill="var(--mute)">${esc(d.toLocaleDateString(loc(),{day:'numeric',month:'short'}))}</text>`}});
  s.innerHTML=g};
 ro=new ResizeObserver(draw);ro.observe(s)}

/* lists */
function sheetTable(list){const ag=me()?.role?.startsWith('agence');return`<div class="scroll"><table><thead><tr><th>${esc(t('date'))}</th><th>${esc(t('emp'))}</th><th>${esc(ag?t('residence'):t('agency'))}</th><th>${esc(t('profession'))}</th><th class="r">${esc(t('start'))}–${esc(t('end'))}</th><th class="r">${esc(t('hours'))}</th><th>${esc(t('status'))}</th></tr></thead><tbody>
 ${list.map(x=>`<tr class="click" data-act="open" data-id="${esc(x.id)}" tabindex="0"><td class="nw">${esc(fdTbl(x.date))}</td><td class="nw"><b>${esc(byId('users',x.employeeId)?.name||x.empName||'—')}</b></td><td class="nw">${esc(ag?resName(x.residenceId):agname(x.agencyId))}</td><td class="ell" title="${esc(x.profession)}">${esc(x.profession)}</td><td class="r">${esc(x.start)}–${esc(x.end)}</td><td class="r">${fh(+x.hours||0)}</td><td>${chip(x.status)}</td></tr>`).join('')}</tbody></table></div>`}
// the agency's own people already know who they are and what they do: their card leads with the place
const resCard=id=>resName(id).replace(/^Résidence\s+/,'');
function sheetCards(list,showName){const own=me()?.role==='agence_employe';return`<div class="cards">${list.map(x=>{const d=pd(x.date);const nm=byId('users',x.employeeId)?.name||x.empName||'—';
 return`<button class="sc shcard" data-act="open" data-id="${esc(x.id)}"><span class="d"><b>${d.getDate()}</b><span>${esc(d.toLocaleDateString(loc(),{month:'short'}).replace('.',''))}</span></span><span class="m"><b>${esc(own?resCard(x.residenceId):showName?nm:x.profession)}</b><span>${esc(x.start)}–${esc(x.end)}${own?'':` · ${esc(me()?.role?.startsWith('agence')?resCard(x.residenceId):showName?profShort(x.profession):d.toLocaleDateString(loc(),{weekday:'long'}))}`}</span></span><span class="h"><b>${fh(+x.hours||0)}</b>${chip(x.status)}</span></button>`}).join('')}</div>`}
function sheetBlock(list,empty,showName=true){if(!list.length)return`<div class="card"><p class="empty">${esc(empty||t('noQueue'))}</p></div>`;
 return`<div class="card flush only-wide">${sheetTable(list)}</div><div class="only-narrow">${sheetCards(list,showName)}</div>`}
function vQueue(m,u){const own=u.role==='agence_proprio';const s=own?'approuve':u.role==='directeur'?'a_verifier':'a_confirmer';const list=S.data.sheets.filter(x=>x.status===s).sort((a,b)=>a.date.localeCompare(b.date));
 m.innerHTML=`<div class="head"><div><h1>${esc(t(own?'toValidate':u.role==='directeur'?'verify':'confirm'))}</h1><p class="sub">${esc(t(own?'agCan':u.role==='directeur'?'dirCan':'coordCan'))}</p></div></div>${sheetBlock(list)}`}
function vList(m,u){const f=S.filt;const q=f.q.trim().toLowerCase();
 // shift-date range (Du / Au), combined with the other filters; a reversed range still works
 let d1=f.from||'',d2=f.to||'';if(d1&&d2&&d1>d2)[d1,d2]=[d2,d1];
 const base=visible().filter(x=>(!f.agency||u.role==='agence_proprio'||x.agencyId===f.agency)&&(!d1||x.date>=d1)&&(!d2||x.date<=d2)&&(!q||(byId('users',x.employeeId)?.name||x.empName||'').toLowerCase().includes(q))).sort((a,b)=>b.date.localeCompare(a.date)||String(b.createdAt).localeCompare(String(a.createdAt)));
 const list=base.filter(x=>!f.status||x.status===f.status);
 if(u.role==='agence_employe'){const ret=visible().filter(x=>x.status==='retourne');
  m.innerHTML=`<div style="max-width:640px;margin:0 auto"><div class="head"><div><h1>${esc(t('mine'))}</h1><p class="sub">${esc(u.name)} · ${esc(agname(u.agencyId))}</p></div></div>${myAsgCard(u)}
  <button class="btn p big block" data-act="go" data-v="new" style="margin-bottom:16px">${ic('new')}${esc(t('newS'))}</button>
  ${ret.map(x=>`<button class="alert" data-act="open" data-id="${esc(x.id)}">${ic('alert')}<span><b>${esc(fdate(x.date))}</b> ${esc(t('toFix'))}</span></button>`).join('')}
  <div class="filters"><select data-filt="status" aria-label="${esc(t('status'))}" style="max-width:none">${opt('',t('allSt'),!f.status)}${STS.map(s=>opt(s,t('s_'+s),f.status===s)).join('')}</select></div>
  ${list.length?sheetCards(list,false):`<div class="card"><p class="empty">${esc(t(visible().length?'noStat':'noMine'))}</p></div>`}</div>`;return}
 const stn=STS.map(k=>[k,base.filter(x=>x.status===k).length]).filter(x=>x[1]);
 m.innerHTML=`<div class="head"><div><h1>${esc(t('all'))}</h1><p class="sub lsub">${esc(t('allSub'))}</p></div></div>
 <div class="chipbar wrapc stbar" role="group" aria-label="${esc(t('status'))}"><button data-act="stf" data-v="" aria-pressed="${!f.status}">${esc(t('p_all'))} <span class="mute">${base.length}</span></button>${stn.map(([k,n])=>`<button data-act="stf" data-v="${k}" aria-pressed="${f.status===k}"><i class="sdot st-${k}"></i>${esc(t('s_'+k))} <span class="mute">${n}</span></button>`).join('')}</div>
 <div class="filters"><select data-filt="status" aria-label="${esc(t('status'))}">${opt('',t('allSt'),!f.status)}${STS.map(s=>opt(s,t('s_'+s),f.status===s)).join('')}</select>
 ${u.role!=='agence_proprio'?`<select data-filt="agency" aria-label="${esc(t('agency'))}">${opt('',t('allAg'),!f.agency)}${S.data.agencies.map(x=>opt(x.id,x.name,f.agency===x.id)).join('')}</select>`:''}
 <input type="search" data-filt="q" placeholder="${esc(t('search'))}" value="${esc(f.q)}" aria-label="${esc(t('search'))}">
 <div class="frange"><label><span>${esc(t('from'))}</span><input type="date" data-filt="from" value="${esc(f.from||'')}"${f.to?` max="${esc(f.to)}"`:''} aria-label="${esc(t('dateFrom'))}"></label><label><span>${esc(t('to'))}</span><input type="date" data-filt="to" value="${esc(f.to||'')}"${f.from?` min="${esc(f.from)}"`:''} aria-label="${esc(t('dateTo'))}"></label></div>
 ${f.status||f.agency||f.q||f.from||f.to?`<button type="button" class="btn s plain" data-act="fclear">${esc(t('clearF'))}</button>`:''}</div>
 <p class="small mute fcount">${esc(nt('nSheets',list.length))} · ${esc(fh(list.reduce((a,x)=>a+(+x.hours||0),0)))}${d1||d2?' · '+esc(d1&&d2?fdShort(d1)+' – '+fdShort(d2):d1?t('sinceD')+' '+fdShort(d1):t('until')+' '+fdShort(d2)):''}</p>
 ${sheetBlock(list,t('noData'))}`}

/* the sheet, read view */
function sheetDoc(x){const fs=(x.tplFields||byId('templates',x.templateId)?.fields||[]).filter(f=>!f.type||FM.fillable(f));const v=x.values||{};
 const val=(f)=>{const r=v[f.id];if(f.type==='checkbox')return r?t('yes'):t('no');if(f.type==='date')return fdate(r);return r??''};
 const sig=(o,cap)=>`<div><div class="sig">${o?.d?sigSvg(o.d):o?.at?'<b>✓</b>':''}</div><div class="sigcap"><b>${esc(cap)}</b>${o?.at?`<br>${esc(uname(o.by||(o===x.sigEmp?x.employeeId:'')))} · ${esc(fdt(o.at))}`:''}</div></div>`;
 const lg=resLogo(x.residenceId);return`<article class="sheet"><div class="sh-head">${lg?`<img class="sh-logo" src="${esc(lg)}" alt="${esc(resName(x.residenceId))}">`:''}<div style="flex:1"><h2>${esc(x.tplName||byId('templates',x.templateId)?.name||t('form'))}</h2><small>${esc(resName(x.residenceId))}${x.tplDesc?' · '+esc(x.tplDesc):''}</small></div>${chip(x.status)}</div>
 <div class="line"><span class="k">${esc(t('emp'))}</span><span class="val">${esc(byId('users',x.employeeId)?.name||x.empName||'—')}</span></div>
 <div class="line"><span class="k">${esc(t('agency'))}</span><span class="val">${esc(agname(x.agencyId))}</span></div>
 <div class="line"><span class="k">${esc(t('residence'))}</span><span class="val">${esc(resName(x.residenceId))}</span></div>
 <div class="line"><span class="k">${esc(t('profession'))}</span><span class="val">${esc(x.profession)}</span></div>
 <div class="line"><span class="k">${esc(t('date'))}</span><span class="val">${esc(fdate(x.date))}</span></div>
 <div class="line"><span class="k">${esc(t('start'))} · ${esc(t('end'))} · ${esc(t('pause'))}</span><span class="val">${esc(x.start)} → ${esc(x.end)} · ${esc(x.pause||0)} min</span></div>
 ${fs.map(f=>`<div class="line"><span class="k">${esc(f.label)}</span><span class="val">${esc(val(f))||'<span class="mute">—</span>'}</span></div>`).join('')}
 <div class="line"><span class="k">${esc(t('total'))}</span><span class="total">${fh(+x.hours||0)}</span></div>
 <div class="sigs">${sig(x.sigEmp,t('sigEmp'))}${sig(x.sigCoord,t('sigCoord'))}${sig(x.sigDir,t('sigDir'))}</div></article>`}
function padHtml(id){return`<div class="pad" id="${id}"><canvas></canvas><span>${esc(t('signHere'))}</span></div><div class="padtools"><button type="button" class="btn s plain" data-act="clearpad" data-pad="${id}">${esc(t('clear'))}</button></div>`}
// the employee's shift, first thing the coordinator and the director check before signing
function shiftBox(x){const L3=(k,v,b)=>`<div class="row inline"><span>${esc(t(k))}</span>${b?`<b>${esc(v)}</b>`:`<span>${esc(v)}</span>`}</div>`;
 return`<div class="gh" style="margin-top:0">${esc(t('empShift'))}</div><div class="group shiftbox">${L3('emp',byId('users',x.employeeId)?.name||x.empName||'—',1)}${L3('profession',x.profession)}${L3('date',fdate(x.date))}${L3('start',x.start)}${L3('end',x.end)}${L3('pause',(x.pause||0)+' min',1)}${L3('total',fh(+x.hours||0),1)}</div>`}
function shiftStrip(x,u){const ag=u.role.startsWith('agence');const c=(k,v,cls='')=>`<div class="ss-c${cls?' '+cls:''}"><span>${esc(k)}</span><b>${esc(v)}</b></div>`;
 return`<div class="sstrip" role="group" aria-label="${esc(t('empShift'))}">${c(t('date'),fdate(x.date))}${c(t('start')+' – '+t('end'),x.start+' – '+x.end)}${c(t('pause').replace(/\s*\(.*\)/,''),(x.pause||0)+' min')}${c(ag?t('residence'):t('agency'),ag?resName(x.residenceId):agname(x.agencyId))}${c(t('total'),fh(+x.hours||0),'tot')}</div>`}
function rvAct(x,role,lead,btns){return`<div class="card rv-act"><h2 class="rv-t">${esc(t('rvYour'))}</h2><p class="rv-lead">${esc(lead)}</p>
 ${role?roleFieldsHtml(x,role):''}${role?`<div class="rv-l rv-sigl"><span>${esc(t('sigL'))}</span><button type="button" class="btn s plain" data-act="clearpad" data-pad="padA">${esc(t('clear'))}</button></div>${padHtml('padA')}`:''}
 <label class="rv-l rv-note" for="note">${esc(t('note'))}</label><textarea id="note" rows="2" maxlength="500"${role?'':` placeholder="${esc(t('agNotePh'))}"`}></textarea>
 <div class="rv-btns">${btns}</div></div>`}
/* keep the decision panel inside the window: it may scroll on its own, its buttons stay pinned at its bottom */
function rvFit(){const a=$('.rv-side');if(!a)return;if(innerWidth<=760){a.style.maxHeight='';return}const top=Math.max(a.getBoundingClientRect().top,(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--toph'))||0)+12);a.style.maxHeight=Math.max(320,innerHeight-top-16)+'px'}
{let q=0;const f=()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;rvFit()})};addEventListener('scroll',f,{passive:true});addEventListener('resize',f)}
/* desktop review: a sticky info column (who, the shift, the signature path, view controls) so the
   document gets the full window height and shows the whole page at once; click the page to zoom */
const rvZoom=()=>S.rvZoom||(S.rvZoom=LS.get('pp-rvzoom')==='wide'?'wide':'fit');
function rvView(act,shv,url){return`<div class="ri-view"><div class="seg"><button data-act="${act}" data-v="pdf" aria-pressed="${shv==='pdf'}">${esc(t('viewSheet'))}</button><button data-act="${act}" data-v="sum" aria-pressed="${shv==='sum'}">${esc(t('summary'))}</button></div>
 ${shv==='pdf'?`<div class="ri-z"><div class="seg" role="group" aria-label="${esc(t('zL'))}"><button data-act="rvzoom" data-v="fit" aria-pressed="${rvZoom()==='fit'}" title="${esc(t('zFit'))}" aria-label="${esc(t('zFit'))}">${ic('zout')}</button><button data-act="rvzoom" data-v="wide" aria-pressed="${rvZoom()==='wide'}" title="${esc(t('zWide'))}" aria-label="${esc(t('zWide'))}">${ic('zin')}</button></div>
 <a class="btn s" href="${url}" target="_blank" rel="noopener" title="${esc(t('openPdf'))}">${ic('forms')}<span>PDF</span></a><a class="btn s ri-dlb" href="${url}?dl=1">${ic('dl')}${esc(t('dlPdf'))}</a></div>`:''}</div>`}
function rvInfo(o){return`<aside class="rv-ctx">${o.back}<div class="ri-id"><h1>${o.title}</h1><p class="sub">${o.sub}</p><div class="ri-chip">${o.chip}</div></div>${o.view||''}${o.facts||''}<div class="card ri-steps">${o.steps.replace('class="steps h"','class="steps"')}</div></aside>`}
function rvFacts(x,u){const ag=u.role.startsWith('agence');const r=(k,v,c='')=>`<div class="ri-f${c}"><span>${esc(k)}</span><b>${esc(v)}</b></div>`;
 return`<div class="ri-facts" role="group" aria-label="${esc(t('empShift'))}">${r(t('date'),fdate(x.date))}${r(t('start')+' – '+t('end'),x.start+' – '+x.end)}${r(t('pause').replace(/\s*\(.*\)/,''),(x.pause||0)+' min')}${r(ag?t('residence'):t('agency'),ag?resName(x.residenceId):agname(x.agencyId))}${r(t('total'),fh(+x.hours||0),' tot')}</div>`}
/* zoom between the whole page and the full column width, keeping the clicked spot under the pointer */
function setZoom(z,pt){const d=$('.rv-doc');if(!d)return;S.rvZoom=z;LS.set('pp-rvzoom',z);
 let a=null;if(pt){const g=pt.target.closest('.pg'),r=g.getBoundingClientRect();a={g,fy:(pt.clientY-r.top)/r.height,cy:pt.clientY}}
 else{const g=d.querySelector('.pg');if(g)a={g,fy:0,cy:Math.max(g.getBoundingClientRect().top,(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--toph'))||0)+16)}}
 d.classList.toggle('fit',z==='fit');d.classList.toggle('wide',z==='wide');
 document.querySelectorAll('[data-act=rvzoom]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===z));
 if(a){const r=a.g.getBoundingClientRect();scrollBy({top:r.top+a.fy*r.height-a.cy,behavior:'instant'})}}
document.addEventListener('click',e=>{const g=e.target.closest('.rv-doc .pdfv .pg');if(!g||innerWidth<=760||e.target.closest('a,button'))return;setZoom(rvZoom()==='fit'?'wide':'fit',e)});
function vSheet(m,u){const x=byId('sheets',S.arg);if(!x){m.innerHTML=`<p class="empty">${esc(t('noData'))}</p>`;return}
 let act='';const last=hist(x).filter(h=>h.action==='return'||h.action==='agreturn').pop();
 if(u.role==='coordonnateur'&&x.status==='a_confirmer')act=rvAct(x,'coord',t('coordCan'),`<button class="btn d" data-act="return" title="${esc(t('returnBtn'))}">${esc(t('returnShort'))}</button><button class="btn p ok" data-act="confirm">${esc(t('confirmBtn'))}</button>`);
 else if(u.role==='directeur'&&x.status==='a_verifier')act=rvAct(x,'dir',t('dirCan'),`<button class="btn d" data-act="return" title="${esc(t('returnBtn'))}">${esc(t('returnShort'))}</button><button class="btn p ok" data-act="approve">${esc(t('approveBtn'))}</button>`);
 else if(u.role==='agence_proprio'&&x.status==='approuve'&&x.agencyId===u.agencyId)act=rvAct(x,null,t('agCan'),`<button class="btn d" data-act="agreturn" title="${esc(t('agReturnBtn'))}">${esc(t('returnShort'))}</button><button class="btn p ok" data-act="agvalidate">${esc(t('agValidateBtn'))}</button>`);
 else if(u.role==='agence_employe'&&(x.status==='retourne'||x.status==='a_confirmer'))act=`<div class="card rv-act">${x.status==='retourne'&&last?`<p class="note">${esc(t('retNote'))} <b>${esc(last.note)}</b></p>`:`<p class="rv-lead">${esc(t('waitC'))}</p>`}<div class="rv-btns"><button class="btn p" data-act="go" data-v="edit" data-id="${esc(x.id)}">${esc(t('edit'))}</button></div></div>`;
 else act=`<div class="card rv-act rv-info"><p class="rv-lead">${esc(x.status==='valide'?t('doneAg'):x.status==='approuve'?t('waitAg'):x.status==='a_confirmer'?t('waitC'):x.status==='a_verifier'?t('waitD'):t('s_retourne'))}</p>${x.status==='retourne'&&last?`<p class="note">${esc(t('retNote'))} <b>${esc(last.note)}</b></p>`:''}</div>`;
 const H=hist(x);const emp=byId('users',x.employeeId)?.name||x.empName||'—';
 const pdfv=isPdfSheet(x);const shv=S.shv||(matchMedia('(max-width:760px)').matches?'sum':'pdf');
 const hx=`<details class="card rv-hist"${S.rvHist?' open':''}><summary>${esc(t('history'))} <span class="mute">${H.length}</span>${ic('chev')}</summary><ul class="hist">${H.map(h=>`<li><b>${esc(uname(h.by))}</b> ${esc(t('h_'+h.action))}<br><span class="mute">${esc(new Date(h.at).toLocaleString(loc(),{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}))}</span>${h.note?`<br>« ${esc(h.note)} »`:''}</li>`).join('')}</ul>
  ${u.role==='directeur'?`<div class="rv-hf"><button class="btn s plain" data-act="sheetact" data-id="${esc(x.id)}">${ic('activity')}${esc(t('seeInAct'))}</button><button class="btn s d" data-act="delsheet">${esc(t('del'))}</button></div>`:''}</details>`;
 m.classList.add('rv');
 const code=x.codeBy?`<span class="rv-code">${ic('code')}${esc(t('codeBy'))} ${esc(uname(x.codeBy))}</span>`:'';
 const info=rvInfo({back:`<button class="btn plain ri-back" data-act="back">${ic('back')}${esc(t('back').replace(/^←\s*/,''))}</button>`,title:esc(emp),sub:`<span>${esc(x.profession)}</span>${code}`,chip:chip(x.status),facts:rvFacts(x,u),steps:sigSteps(x,true),view:pdfv?rvView('shv',shv,`/api/sheets/${esc(x.id)}/pdf`):''});
 m.innerHTML=`${navbar('back')}<div class="rv-grid">${info}<div class="rv-main"><div class="rv-head"><div class="rv-id"><h1>${esc(emp)}</h1><p class="sub">${esc(x.profession)}${x.codeBy?`<span class="rv-dot"> · </span><span class="rv-code">${ic('code')}${esc(t('codeBy'))} ${esc(uname(x.codeBy))}</span>`:''}</p></div>
  <div class="rv-tools">${chip(x.status)}${pdfv?`<div class="seg"><button data-act="shv" data-v="pdf" aria-pressed="${shv==='pdf'}">${esc(t('viewSheet'))}</button><button data-act="shv" data-v="sum" aria-pressed="${shv==='sum'}">${esc(t('summary'))}</button></div>`:''}</div></div>
 ${shiftStrip(x,u)}
 <div class="card rv-rail">${sigSteps(x,true)}</div>
 <div class="rv-doc ${rvZoom()}" title="${pdfv&&shv==='pdf'?esc(t('zClick')):''}">${pdfv&&shv==='pdf'?pdfSheetView(x):sheetDoc(x)}</div></div>
 <aside class="rv-side">${act}${hx}</aside></div>`;rvFit();
 if(pdfv&&shv==='pdf')mountSheetPdf(x);
 const dt=$('.rv-hist');if(dt)dt.addEventListener('toggle',()=>{S.rvHist=dt.open});
 if($('#padA')){pad('padA');S.editing=true}}

function hist(x){if(x.history?.length)return x.history;const h=[];if(x.sigEmp)h.push({at:x.sigEmp.at,by:x.sigEmp.by||x.employeeId,action:'submit'});if(x.sigCoord)h.push({at:x.sigCoord.at,by:x.sigCoord.by,action:'confirm'});if(x.sigDir)h.push({at:x.sigDir.at,by:x.sigDir.by,action:'approve'});return h}
/* signature pad */
const pads={};
function pad(id,init){const el=document.getElementById(id),c=el.querySelector('canvas'),ctx=c.getContext('2d');const P={strokes:init?.length?init:[],cur:null};pads[id]=P;if(P.strokes.length)el.querySelector('span').hidden=true;
 const fit=()=>{const r=c.getBoundingClientRect(),dp=window.devicePixelRatio||1;c.width=r.width*dp;c.height=r.height*dp;redraw()};
 const pt=e=>{const r=c.getBoundingClientRect();return[Math.round((e.clientX-r.left)/r.width*300),Math.round((e.clientY-r.top)/r.height*100)]};
 const redraw=()=>{ctx.clearRect(0,0,c.width,c.height);ctx.strokeStyle=getComputedStyle(el).color;ctx.lineWidth=2.4*c.width/300*.8;ctx.lineCap=ctx.lineJoin='round';const sx=c.width/300,sy=c.height/100;
  for(const s of [...P.strokes,P.cur].filter(Boolean)){ctx.beginPath();s.forEach((p,i)=>i?ctx.lineTo(p[0]*sx,p[1]*sy):ctx.moveTo(p[0]*sx,p[1]*sy));if(s.length===1)ctx.lineTo(s[0][0]*sx+1,s[0][1]*sy+1);ctx.stroke()}};
 c.addEventListener('pointerdown',e=>{c.setPointerCapture(e.pointerId);P.cur=[pt(e)];el.querySelector('span').hidden=true;redraw()});
 c.addEventListener('pointermove',e=>{if(!P.cur)return;const p=pt(e),l=P.cur[P.cur.length-1];if(Math.abs(p[0]-l[0])+Math.abs(p[1]-l[1])>=2){P.cur.push(p);redraw()}});
 const up=()=>{if(P.cur){P.strokes.push(P.cur);P.cur=null;redraw();P.onEnd?.()}};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
 P.clear=()=>{P.strokes=[];P.cur=null;el.querySelector('span').hidden=false;redraw()};
 P.path=()=>P.strokes.map(s=>'M'+s.map(p=>p[0]+' '+p[1]).join('L')).join('');
 fit()}

/* employee form */
function vEdit(m,u){S.editing=true;const ex=S.view==='edit'?byId('sheets',S.arg):null;
 /* which residence: an existing sheet keeps its own; a new one goes to a residence the agency assigned the employee to */
 const td=today();const myRes=ex?[ex.residenceId]:[...new Set(S.data.assignments.filter(a=>a.employeeId===u.id&&asgActive(a,td)).map(a=>a.residenceId))].filter(id=>S.data.templates.some(x=>x.residenceId===id&&x.active!==false));
 if(!ex&&!myRes.length){m.innerHTML=`<div style="max-width:640px;margin:0 auto">${navbar('back')}<h1>${esc(t('newS'))}</h1><div class="card asgcard"><b>${esc(t('noAsgEmp'))}</b><p class="small mute" style="margin:4px 0 0">${esc(t('noAsgEmpH'))}</p></div></div>`;return}
 const rid=ex?ex.residenceId:myRes.includes(S.formRes)?S.formRes:myRes[0];S.formRes=rid;
 const tpls=S.data.templates.filter(x=>x.active!==false&&(!rid||x.residenceId===rid));
 const tid=S.formTpl&&tpls.some(x=>x.id===S.formTpl)?S.formTpl:ex?.templateId&&tpls.some(x=>x.id===ex.templateId)?ex.templateId:tpls[0]?.id;
 const tp=ex&&(ex.templateId===tid||!tid)?{name:ex.tplName,desc:ex.tplDesc,fields:ex.tplFields||byId('templates',ex.templateId)?.fields||[],pdf:ex.tplPdf}:byId('templates',tid);
 if(!tp&&!ex){m.innerHTML=`<div class="card empty">${esc(t('noTpl'))}</div>`;return}
 const keep=S.formKeep||{};const v=Object.assign({},ex?.values||{},keep.values||{});const g=k=>keep[k]??ex?.[k];
 const fld=f=>{const id='f_'+f.id,val=v[f.id]??'',rq=f.req?' required':'';
  if(f.type==='textarea')return`<textarea id="${id}" name="${esc(f.id)}"${rq} maxlength="1000">${esc(val)}</textarea>`;
  if(f.type==='select')return`<select id="${id}" name="${esc(f.id)}"${rq}>${opt('','—',!val)}${(f.opts||[]).map(o=>opt(o,o,val===o)).join('')}</select>`;
  if(f.type==='checkbox')return`<input type="checkbox" class="switch" id="${id}" name="${esc(f.id)}"${val?' checked':''}>`;
  return`<input id="${id}" name="${esc(f.id)}" type="${f.type==='number'?'number':f.type==='date'?'date':f.type==='time'?'time':'text'}"${f.type==='number'?' inputmode="decimal"':''} value="${esc(val)}"${rq} maxlength="300">`};
 const pr=g('profession')||u.profession||'';
 const cf=FM.fieldsFor(tp.fields,'employe');const isPdf=tp.kind==='pdf'||!!(ex&&ex.tplPdf&&tp.pdf);
 const frow=f=>f.type==='checkbox'?`<div class="row inline"><label for="f_${esc(f.id)}">${esc(f.label)}${f.req?' <span class="req">*</span>':''}</label>${fld(f)}</div>`:`<div class="row"><label for="f_${esc(f.id)}">${esc(f.label)}${f.req?' <span class="req">*</span>':''}</label>${fld(f)}</div>`;
 m.innerHTML=`<div style="max-width:640px;margin:0 auto">${navbar('back')}
 <h1>${esc(ex?tp.name:t('newS'))}</h1><p class="sub">${esc(resName(rid)||S.settings?.name||'')}${tp.desc?' · '+esc(tp.desc):''}</p>
 ${!ex&&myRes.length>1?`<div class="gh">${esc(t('residence'))}</div><div class="group"><div class="row"><select id="resSel" aria-label="${esc(t('residence'))}">${myRes.map(id=>opt(id,resName(id),id===rid)).join('')}</select></div></div><p class="gf">${esc(t('resPickH'))}</p>`:''}${ex?`<p>${chip(ex.status)}</p>`:''}
 ${isPdf&&tp.pdf?`<div class="seg fview" role="group"><button type="button" data-act="fview" data-v="form" aria-pressed="true">${esc(t('viewForm'))}</button><button type="button" data-act="fview" data-v="sheet" aria-pressed="false">${esc(t('viewSheet'))}</button></div><p class="gf" id="pvH" hidden>${esc(t('sheetPrevH'))}</p><div id="pdfPrev" class="card flush pdfcard" hidden></div>`:''}
 ${tpls.length>1&&!ex?`<div class="gh">${esc(t('form'))}</div><div class="group"><div class="row"><select id="tplSel" aria-label="${esc(t('tpl'))}">${tpls.map(x=>opt(x.id,x.name,x.id===tid)).join('')}</select></div></div>`:''}
 <form id="fSheet" novalidate>
 <div class="gh">${esc(t('shift'))}</div><div class="group">
 <div class="row"><label for="c_prof">${esc(t('profession'))} <span class="req">*</span></label><select id="c_prof" name="profession" required>${opt('',t('pick'),!pr)}${[...new Set([...profs(),...(pr?[pr]:[])])].map(p=>opt(p,p,p===pr)).join('')}</select></div>
 <div class="row"><label for="c_date">${esc(t('date'))} <span class="req">*</span></label><input id="c_date" type="date" name="date" required value="${esc(g('date')||today())}"></div>
 <div class="row"><div class="two"><label>${esc(t('start'))} <input type="time" name="start" required value="${esc(g('start')||'')}"></label><label>${esc(t('end'))} <input type="time" name="end" required value="${esc(g('end')||'')}"></label></div></div>
 <div class="row inline"><label for="c_pause">${esc(t('pause'))}</label><div class="stepper"><button type="button" class="iconbtn" data-act="pstep" data-d="-15" aria-label="−15">${ic('minus')}</button><input id="c_pause" type="number" name="pause" min="0" max="240" step="5" inputmode="numeric" value="${esc(g('pause')??30)}"><button type="button" class="iconbtn" data-act="pstep" data-d="15" aria-label="+15">${ic('new')}</button></div></div>
 </div><p class="gf">${esc(t('hint'))}</p>
 ${FM.formGroups(tp.fields,'employe').map((g,i)=>`<div class="gh">${esc(g.title||(i?'':t('details')))}</div>${g.fields.length?`<div class="group">${g.fields.map(frow).join('')}</div>`:''}`).join('')}
 <div class="gh">${esc(t('sigEmp'))} <span class="req">*</span></div><div class="group"><div class="row">${padHtml('padE')}</div></div>
 ${!ex&&byId('residences',rid)?.needsCode?`<div class="gh">${esc(t('codeIn'))} <span class="req">*</span></div><div class="group codein"><div class="row"><label for="c_code">${esc(t('codeInL'))}</label><input id="c_code" name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9 ]{6,7}" maxlength="7" placeholder="000 000" value="${esc(keep.code||'')}"></div></div><p class="gf">${esc(t('codeInH'))}</p>`:''}
 <p id="fErr" role="alert" style="color:var(--danger);font-weight:600;margin:12px 4px 0"></p>
 <div class="actionbar"><div class="sum"><span>${esc(t('total'))}</span><b id="tot">—</b></div><button class="btn p big">${esc(ex?t('resubmit'):t('submit'))}</button></div>
 </form></div>`;
 S.formTpl=tid;S.formKeep=null;pad('padE');upTot()}
function upTot(){const f=$('#fSheet');if(!f)return;const E=f.elements,h=calcH(E.start.value,E.end.value,E.pause.value);$('#tot').textContent=E.start.value&&E.end.value?fh(h):'—'}
function readSheetForm(){const f=$('#fSheet'),fd=new FormData(f);const values={};const tp=curTpl();
 for(const x of FM.fieldsFor(tp.fields,'employe'))values[x.id]=x.type==='checkbox'?!!f.elements[x.id]?.checked:(fd.get(x.id)||'').toString().trim();
 return{profession:fd.get('profession')||'',date:fd.get('date')||'',start:fd.get('start')||'',end:fd.get('end')||'',pause:+fd.get('pause')||0,values,code:String(fd.get('code')||'').replace(/\D/g,'')}}
function curTpl(){const ex=S.view==='edit'?byId('sheets',S.arg):null;if(ex&&(ex.templateId===S.formTpl||!S.formTpl))return{name:ex.tplName,desc:ex.tplDesc,fields:ex.tplFields||byId('templates',ex.templateId)?.fields||[],pdf:ex.tplPdf};return byId('templates',S.formTpl)||{fields:[]}}
// the message sits under the field that needs attention, and the page brings that field into view
function fieldErr(el,msg){if(!el){$('#fErr').textContent=msg;return}const p=document.createElement('p');p.className='ferr';p.id='fieldErr';p.setAttribute('role','alert');p.textContent=msg;
 (el.closest('.two')||el).insertAdjacentElement('afterend',p);el.setAttribute('aria-invalid','true');el.setAttribute('aria-describedby','fieldErr');
 const clear=()=>{el.removeAttribute('aria-invalid');el.removeAttribute('aria-describedby');p.remove()};['input','change','pointerdown'].forEach(k=>{if(k!=='pointerdown'||el.id==='padE')el.addEventListener(k,clear,{once:true})});
 el.focus?.({preventScroll:true});el.scrollIntoView({block:'center',behavior:RM.matches?'auto':'smooth'})}
async function submitSheet(u){const r=readSheetForm(),tp=curTpl(),err=$('#fErr');
 const E=$('#fSheet').elements;err.textContent='';document.querySelectorAll('#fSheet .ferr').forEach(x=>x.remove());document.querySelectorAll('#fSheet [aria-invalid]').forEach(x=>{x.removeAttribute('aria-invalid');x.removeAttribute('aria-describedby')});
 const miss=[[!r.profession,t('profession'),E.profession],[!r.date,t('date'),E.date],[!r.start,t('start'),E.start],[!r.end,t('end'),E.end],...FM.fieldsFor(tp.fields,'employe').filter(f=>f.req).map(f=>[!r.values[f.id],f.label,E[f.id]])].find(x=>x[0]);
 if(miss){$('[data-act=fview][data-v=form]')?.click();fieldErr(miss[2],t('needF')+miss[1]);return}
 const sig=pads.padE.path();if(!sig){$('[data-act=fview][data-v=form]')?.click();fieldErr($('#padE'),t('needSig'));return}
 const ex=S.view==='edit'?byId('sheets',S.arg):null;let newId=ex?.id;
 const ci=$('#c_code');if(ci&&r.code.length!==6){fieldErr(ci,t('e_code_required'));return}
 const body={templateId:S.formTpl,...r,signature:sig};if(!ci)delete body.code;
 if(S.busy)return;S.busy=true;let ok=false;const sb=$('#fSheet .actionbar .btn.p'),sbl=sb?.textContent;if(sb){sb.disabled=true;sb.textContent=t('sendingB')}
 try{const j=await api(ex?'PUT':'POST',ex?'/api/sheets/'+ex.id:'/api/sheets',body);newId=j.id;ok=true}
 catch(e){if(e.status===401){S.meU=null;S.busy=false;render();return}
  const c=e.code;err.textContent=c==='code_bad'?t('e_code_bad').replace('{n}',e.data?.left??''):c==='code_locked'?t('e_code_locked').replace('{t}',new Date(e.data?.until||Date.now()).toLocaleTimeString(loc(),{hour:'2-digit',minute:'2-digit'})):errMsg(e);
  if(ci&&(c==='code_bad'||c==='code_required')){ci.value='';ci.focus()}}
 finally{S.busy=false;if(!ok&&sb){sb.disabled=false;sb.textContent=sbl}}
 if(ok){toast(t('sent'));await load();S.formTpl=null;S.formRes=null;go('sheet',newId)}}
async function decide(kind,u){const x=byId('sheets',S.arg);if(!x)return;const note=($('#note')?.value||'').trim();
 if(kind==='return'){if(!note){toast(t('needNote'));$('#note').focus();return}
  if(await write(()=>api('POST','/api/sheets/'+x.id+'/return',{note}),t('returned')))render();return}
 const rv=readRoleFields(x,kind==='confirm'?'coord':'dir');if(rv.miss){toast(t('needF')+rv.miss);$('.rv-act')?.scrollIntoView({block:'start'});return}
 const sig=pads.padA.path();if(!sig){toast(t('needSig'));$('#padA')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});return}
 if(await write(()=>api('POST','/api/sheets/'+x.id+'/'+kind,{signature:sig,note,values:rv.values}),kind==='confirm'?t('confirmed'):t('approvedT')))go('queue')}
/* forms (templates) */
function vForms(m){const cnt=id=>S.data.sheets.filter(x=>x.templateId===id).length;
 m.innerHTML=`<div class="head"><h1>${esc(t('forms'))}</h1><div class="filters" style="margin:0"><label class="btn p" style="display:inline-flex">${ic('forms')}${esc(t('importPdf'))}<input type="file" accept="application/pdf" data-up="new" hidden></label><button class="btn s" data-act="newtpl">${esc(t('newTpl'))}</button></div></div>
 <div class="grid g2">${S.data.templates.map(x=>`<div class="card"><div class="head" style="margin-bottom:6px"><h3>${esc(x.name)}${x.kind==='pdf'?` <span class="chip">${esc(t('pdfBadge'))}</span>`:''}</h3><span class="chip ${x.active===false?'':'st-approuve'}">${esc(x.active===false?t('inactive'):t('active'))}</span></div>
 <p class="mute small">${esc(x.desc||'')}</p><p class="small">${x.kind==='pdf'?(x.fields||[]).length:(x.fields||[]).length+5} ${esc(t('fields').toLowerCase())} · ${cnt(x.id)} ${esc(t('used'))}</p><button class="btn s" data-act="edittpl" data-id="${esc(x.id)}">${esc(t('edit'))}</button></div>`).join('')||`<p class="empty">${esc(t('noTpl'))}</p>`}</div>
 <div class="card stackf" style="margin-top:24px;max-width:640px"><h2>${esc(t('lgRes'))}</h2>${logoCtl('res',S.settings?.id,S.settings?.logo,t('lgResH'))}</div>
 <form class="card stackf" id="fSet" style="margin-top:16px;max-width:640px"><h2>${esc(t('settings'))}</h2><label>${esc(t('resName'))}<input name="name" value="${esc(S.settings?.name||'')}" maxlength="80"></label>
 <label>${esc(t('profs'))}<textarea name="profs" rows="6">${esc(profs().join('\n'))}</textarea><span class="mute small" style="font-weight:400">${esc(t('profsH'))}</span></label><button class="btn p" style="justify-self:start">${esc(t('save'))}</button></form>`}
function vTpl(m){S.editing=true;if(!S.tpl){const x=S.arg?byId('templates',S.arg):null;S.tpl=x?JSON.parse(JSON.stringify(x)):{name:'',desc:'',active:true,fields:[]}}const T=S.tpl;if(T.kind==='pdf')return vTplPdf(m);const pane=S.pane||'edit';
 const core=[t('profession'),t('date'),t('start'),t('end'),t('pause'),t('signature')];const n=T.fields.length;
 m.innerHTML=`${navbar('go','forms')}<div class="head" style="align-items:center"><h1>${esc(T.name||t('newTpl'))}</h1>
 <span class="seg only-tpl-narrow"><button data-act="pane" data-p="edit" aria-pressed="${pane==='edit'}">${esc(t('editTab'))}</button><button data-act="pane" data-p="prev" aria-pressed="${pane==='prev'}">${esc(t('preview'))}</button></span></div>
 <div class="tpl-grid" data-pane="${pane}"><div class="tpl-edit">
 <div class="gh">${esc(t('tplInfo'))}</div><div class="group">
  <div class="row"><label for="t_name">${esc(t('tplName'))}</label><input id="t_name" data-tk="name" value="${esc(T.name)}" maxlength="80"></div>
  <div class="row"><label for="t_desc">${esc(t('tplDesc'))}</label><input id="t_desc" data-tk="desc" value="${esc(T.desc||'')}" maxlength="160"></div>
  <div class="row inline"><label for="t_act">${esc(t('active'))}</label><input id="t_act" type="checkbox" class="switch" data-tk="active"${T.active!==false?' checked':''}></div>
 </div>
 <div class="gh">${esc(t('always'))}</div><div class="group"><div class="chips">${core.map(c=>`<span>${ic('lock')}${esc(c)}</span>`).join('')}</div></div>
 <div class="gh">${esc(t('custom'))}</div>
 <div class="fcards">${n?T.fields.map((f,i)=>`<div class="fcard"><div class="top1"><span class="num">${i+1}</span><input aria-label="${esc(t('label'))}" placeholder="${esc(t('label'))}" data-fi="${i}" data-fk="label" value="${esc(f.label)}" maxlength="80"></div>
  <div class="meta"><select aria-label="${esc(t('type'))}" data-fi="${i}" data-fk="type">${FTYPES.map(y=>opt(y,t('t_'+y),f.type===y)).join('')}</select>
  <label class="rq"><input type="checkbox" class="switch" data-fi="${i}" data-fk="req"${f.req?' checked':''}>${esc(t('required'))}</label>
  <span class="tools"><button type="button" class="iconbtn" data-act="fup" data-i="${i}" aria-label="↑"${i===0?' disabled':''}>${ic('up')}</button><button type="button" class="iconbtn" data-act="fdn" data-i="${i}" aria-label="↓"${i===n-1?' disabled':''}>${ic('down')}</button><button type="button" class="iconbtn d" data-act="fdel" data-i="${i}" aria-label="${esc(t('del'))}">${ic('trash')}</button></span></div>
  ${f.type==='select'?`<div class="opts"><input placeholder="${esc(t('options'))}" aria-label="${esc(t('choicesL'))}" data-fi="${i}" data-fk="opts" value="${esc((f.opts||[]).join(', '))}"><span class="small mute">${esc(t('optsH'))}</span></div>`:''}</div>`).join(''):`<div class="card"><p class="empty" style="padding:16px">${esc(t('noFields'))}</p></div>`}
 <button type="button" class="addf" data-act="fadd">${ic('new')}${esc(t('addF'))}</button></div>
 <p id="tErr" role="alert" style="color:var(--danger);font-weight:600;margin:12px 4px 0"></p>
 </div>
 <aside class="tpl-prev"><div class="cap">${esc(t('phonePrev'))}</div><div class="phone"><div class="scr" id="tPrev"></div></div></aside></div>
 <div class="actionbar">${S.arg?`<button class="btn d" data-act="deltpl" aria-label="${esc(t('del'))}">${ic('trash')}<span class="only-wide">${esc(t('del'))}</span></button><span style="flex:1"></span>`:''}<button class="btn" data-act="go" data-v="forms">${esc(t('cancel'))}</button><button class="btn p" data-act="savetpl">${esc(t('save'))}</button></div>`;prevTpl()}
function prevTpl(){const T0=S.tpl,el=$('#tPrev');if(!el)return;const role=T0.kind==='pdf'?(S.prevRole||'employe'):'employe';const T={...T0,fields:FM.fieldsFor(T0.fields,role)};const G=FM.formGroups(T0.fields,role);
 const groupsHtml=first=>G.map((g,i)=>`${i||first?`<div class="gh">${esc(g.title||(i?'':first))}</div>`:''}${g.fields.length?`<div class="group">${g.fields.map(fake).join('')}</div>`:''}`).join('');const L2=k=>esc(t(k));const cap=$('#prevCap');if(cap)cap.textContent=t('prevCap_'+role);
 const fake=(f)=>f.type==='checkbox'?`<div class="row inline"><span>${esc(f.label||t('fieldN'))}${f.req?' <span class="req">*</span>':''}</span><span class="fsw"></span></div>`:`<div class="row"><span class="small mute" style="font-weight:600">${esc(f.label||t('fieldN'))}${f.req?' <span class="req">*</span>':''}</span><div class="fake${f.type==='textarea'?' ta':''}"><span>${f.type==='select'?esc((f.opts||[]).filter(Boolean)[0]||t('pick')):f.type==='date'?esc(today()):f.type==='time'?'--:--':''}</span>${f.type==='select'?'<span>⌄</span>':''}</div></div>`;
 if(role!=='employe'){el.innerHTML=`<h3>${esc(T.name||t('newTpl'))}</h3><p class="sub">${esc(t('prevSheetOf'))}</p><div class="gh">${L2('empShift')}</div><div class="group"><div class="row inline"><span>${L2('emp')}</span><b>Fatou Diallo</b></div><div class="row inline"><span>${L2('profession')}</span><span>${esc(profShort(profs()[0]||''))}</span></div><div class="row inline"><span>${L2('date')}</span><span>${esc(fdate(today()))}</span></div><div class="row inline"><span>${L2('start')}</span><span>07:00</span></div><div class="row inline"><span>${L2('end')}</span><span>15:00</span></div><div class="row inline"><span>${L2('pause')}</span><b>30 min</b></div><div class="row inline"><span>${L2('total')}</span><b>7,5 h</b></div></div>
  <p class="small" style="margin:12px 4px 6px">${esc(t(role==='coord'?'coordCan':'dirCan'))}</p>${T.fields.length||G.length?groupsHtml(''):`<p class="small mute" style="margin:0 4px">${esc(t('noSecFields'))}</p>`}
  <div class="gh">${L2('signature')}</div><div class="group"><div class="row"><div class="fpad"></div></div></div><div class="fbtn">${esc(t(role==='coord'?'confirmBtn':'approveBtn'))}</div>`;return}
 el.innerHTML=`<h3>${esc(T.name||t('newTpl'))}</h3><p class="sub">${esc(T.desc||'')}</p>
 <div class="gh">${L2('shift')}</div><div class="group"><div class="row"><span class="small mute" style="font-weight:600">${L2('profession')}</span><div class="fake"><span>${esc(profs()[0]||'')}</span><span>⌄</span></div></div><div class="row"><span class="small mute" style="font-weight:600">${L2('date')}</span><div class="fake">${esc(today())}</div></div><div class="row"><div class="two"><div><span class="small mute" style="font-weight:600">${L2('start')}</span><div class="fake">07:00</div></div><div><span class="small mute" style="font-weight:600">${L2('end')}</span><div class="fake">15:00</div></div></div></div><div class="row inline"><span class="small mute" style="font-weight:600">${L2('pause')}</span><span class="fstep"><i>−</i><b>30</b><i>+</i></span></div><div class="row inline"><span class="small mute" style="font-weight:600">${L2('total')}</span><b>7,5 h</b></div></div>
 ${G.length?groupsHtml(t('details')):''}
 <div class="gh">${L2('signature')}</div><div class="group"><div class="row"><div class="fpad"></div></div></div><div class="fbtn">${L2('submit')}</div>`}

/* ---------- invoices ---------- */
const ISTS=['brouillon','envoyee','a_corriger','approuvee','payee'];
const TPS=0.05,TVQ=0.09975;
const cents=n=>Math.round((+n||0)*100)/100;
const money=n=>(+n||0).toLocaleString(loc(),{style:'currency',currency:'CAD'});
const ichip=s=>`<span class="chip ist-${esc(s)}">${esc(t('i_'+s))}</span>`;
const fshort=s=>s?pd(s).toLocaleDateString(loc(),{day:'numeric',month:'short'}):'';
const fper=v=>`${fshort(v.from)} – ${fdate(v.to)}`;
function invTotals(lines,tax){const sub=cents(lines.reduce((s,l)=>s+cents((+l.hours||0)*(+l.rate||0)),0));const tps=tax?cents(sub*TPS):0,tvq=tax?cents(sub*TVQ):0;return{subtotal:sub,tps,tvq,total:cents(sub+tps+tvq)}}
const rateFor=(agId,prof,resId)=>{const a=byId('agencies',agId);const ag=(resId&&a?.agreedBy?.[resId])||a?.agreed||{};return ag[prof]??a?.rates?.[prof]};
function billedSet(inv){const s=new Set();/* a shift belongs to one residence, so one invoice */for(const v of S.data.invoices)if(v.id!==inv.id&&v.agencyId===inv.agencyId&&v.status!=='brouillon')for(const l of v.lines||[])if(l.sheetId)s.add(l.sheetId);return s}
// automatic check of every line against the approved pink sheets and the agreed rates
function invChecks(inv){const taken=billedSet(inv),per={},seen=new Set();let err=0,warn=0,hrs=0,n=0;
 for(const l of inv.lines){const f=[];
  if(l.kind==='shift'){n++;const s=byId('sheets',l.sheetId);
   if(!s)f.push(['e',t('c_missing')]);else{hrs+=+s.hours||0;if(s.status!=='valide')f.push(['e',t('c_notappr')]);
    if(Math.abs((+l.hours||0)-(+s.hours||0))>0.001)f.push(['w',t('c_hours').replace('{h}',fh(+s.hours||0))]);
    if(s.date<inv.from||s.date>inv.to)f.push(['w',t('c_period')])}
   if(taken.has(l.sheetId)||seen.has(l.sheetId))f.push(['e',t('c_dup')]);seen.add(l.sheetId);
   const r=rateFor(inv.agencyId,l.profession,inv.residenceId);if(r==null)f.push(['w',t('c_norate')]);else if(Math.abs(r-(+l.rate||0))>0.001)f.push(['w',t('c_rate').replace('{r}',money(r))])}
  else if(!String(l.desc||'').trim())f.push(['e',t('c_desc')]);
  per[l.id]=f;for(const x of f)x[0]==='e'?err++:warn++}
 const onInv=new Set(inv.lines.map(l=>l.sheetId).filter(Boolean));
 const missing=S.data.sheets.filter(s=>s.agencyId===inv.agencyId&&s.residenceId===inv.residenceId&&s.status==='valide'&&s.date>=inv.from&&s.date<=inv.to&&!onInv.has(s.id)&&!taken.has(s.id)).sort((a,b)=>a.date.localeCompare(b.date));
 return{per,err,warn,missing,n,hrs}}
const lastReturn=v=>[...(v.history||[])].reverse().find(h=>h.action==='return');
const invEditable=(v,u)=>u.role==='agence_proprio'&&['brouillon','a_corriger'].includes(v.status);
function invCards(list,u){return`<div class="cards">${list.map(v=>{const d=pd(v.to);const n=(v.lines||[]).filter(l=>l.kind==='shift').length;
 return`<button class="sc" data-act="openinv" data-id="${esc(v.id)}"><span class="d"><b>${d.getDate()}</b><span>${esc(d.toLocaleDateString(loc(),{month:'short'}).replace('.',''))}</span></span><span class="m"><b>${esc(u.role==='directeur'?agname(v.agencyId):t('invN')+' '+v.number)}</b><span>${esc(u.role==='directeur'?v.number+' · ':resName(v.residenceId)+' · ')}${esc(fshort(v.from))} – ${esc(fshort(v.to))} · ${n} ${esc(t('shifts').toLowerCase())}</span></span><span class="h"><b>${money(v.total)}</b>${ichip(v.status)}</span></button>`}).join('')}</div>`}
function invTable(list,u){return`<div class="scroll"><table><thead><tr><th>${esc(t('invNo'))}</th>${u.role==='directeur'?`<th>${esc(t('agency'))}</th>`:`<th>${esc(t('residence'))}</th>`}<th>${esc(t('period'))}</th><th class="r">${esc(t('shifts'))}</th><th class="r">${esc(t('total'))}</th><th>${esc(t('status'))}</th><th>${esc(t('updated'))}</th></tr></thead><tbody>
 ${list.map(v=>`<tr class="click" data-act="openinv" data-id="${esc(v.id)}" tabindex="0"><td><b>${esc(v.number)}</b></td>${u.role==='directeur'?`<td>${esc(agname(v.agencyId))}</td>`:`<td>${esc(resName(v.residenceId))}</td>`}<td>${esc(fper(v))}</td><td class="r">${(v.lines||[]).filter(l=>l.kind==='shift').length}</td><td class="r"><b>${money(v.total)}</b></td><td>${ichip(v.status)}</td><td class="mute">${esc(fdt(v.updatedAt))}</td></tr>`).join('')}</tbody></table></div>`}
function invBlock(list,u,empty){if(!list.length)return`<div class="card"><p class="empty">${esc(empty||t('noInv'))}</p></div>`;
 return`<div class="card flush only-wide">${invTable(list,u)}</div><div class="only-narrow">${invCards(list,u)}</div>`}
function vInvoices(m,u){const own=u.role==='agence_proprio';const pri=own?['a_corriger','brouillon','envoyee','approuvee','payee']:['envoyee','approuvee','a_corriger','payee'];const all=[...S.data.invoices].sort((a,b)=>pri.indexOf(a.status)-pri.indexOf(b.status)||String(b.updatedAt).localeCompare(String(a.updatedAt)));
 const f=S.ifilt||'';const list=all.filter(v=>!f||v.status===f);const sum=st=>all.filter(v=>v.status===st).reduce((s,v)=>s+v.total,0);const cnt=st=>all.filter(v=>v.status===st).length;
 const ag=own?byId('agencies',u.agencyId):null,b=ag?.billing||{};
 const kp=own?[[cnt('a_corriger'),t('k_fix'),cnt('a_corriger')>0],[money(sum('envoyee')),t('k_sent')],[money(sum('approuvee')),t('k_unpaid')],[money(sum('payee')),t('k_paid')]]
  :[[cnt('envoyee'),t('k_tocheck'),cnt('envoyee')>0],[money(sum('envoyee')),t('k_tocheckAmt')],[money(sum('approuvee')),t('k_unpaid')],[money(sum('payee')),t('k_paid')]];
 const fix=own?all.filter(v=>v.status==='a_corriger'):[];
 m.innerHTML=`<div class="head"><div><h1>${esc(t('invoices'))}</h1><p class="sub">${esc(own?t('invSubO'):t('invSubD'))}</p></div>${own?`<div class="filters invh" style="margin:0"><button class="btn" data-act="itp">${ic('forms')}${esc(t('itp'))}</button><button class="btn p" data-act="go" data-v="invnew">${ic('new')}${esc(t('newInv'))}</button></div>`:''}</div>
 ${fix.map(v=>`<button class="alert" data-act="openinv" data-id="${esc(v.id)}">${ic('alert')}<span><b>${esc(t('invN'))} ${esc(v.number)}</b> ${esc(t('toFixInv'))}</span></button>`).join('')}
 <div class="kpis">${kp.map(k=>`<div class="kpi${k[2]?' hi':''}"><b>${esc(k[0])}</b><span>${esc(k[1])}</span></div>`).join('')}</div>
 <div class="chipbar" role="group" aria-label="${esc(t('status'))}"><button data-act="ifilt" data-s="" aria-pressed="${!f}">${esc(t('allSt'))}</button>${ISTS.filter(s=>!(s==='brouillon'&&!own)).map(s=>`<button data-act="ifilt" data-s="${s}" aria-pressed="${f===s}">${esc(t('i_'+s))}${cnt(s)?` <span class="mute">${cnt(s)}</span>`:''}</button>`).join('')}</div>
 ${invBlock(list,u)}
 ${own?`<form id="fBill" style="max-width:640px"><div class="gh" style="margin-top:30px">${esc(t('billInfo'))}</div><div class="group">
  <div class="row"><label for="b_addr">${esc(t('address'))}</label><textarea id="b_addr" name="address" rows="2" maxlength="300">${esc(b.address||'')}</textarea></div>
  <div class="row"><label for="b_mail">${esc(t('billEmail'))}</label><input id="b_mail" name="email" type="email" maxlength="120" value="${esc(b.email||'')}"></div>
  <div class="row"><div class="two"><label>${esc(t('tpsNo'))}<input name="tps" maxlength="40" value="${esc(b.tps||'')}"></label><label>${esc(t('tvqNo'))}<input name="tvq" maxlength="40" value="${esc(b.tvq||'')}"></label></div></div></div>
  <p style="margin-top:12px"><button class="btn p">${esc(t('save'))}</button></p>
  <div class="gh">${esc(t('rates'))}</div><div class="group">${Object.keys({...(ag?.rates||{}),...(b.rates||{})}).length?Object.entries({...(ag?.rates||{}),...(b.rates||{})}).map(([p,r])=>`<div class="row inline"><span>${esc(p)}</span><b>${money(r)} / h</b></div>`).join(''):`<div class="row"><span class="mute">${esc(t('noRates'))}</span></div>`}</div><p class="gf">${esc(t('ratesH'))}</p></form>`:''}`}
function vInvNew(m,u){const n=S.invNew||(S.invNew=presetRange('last'));
 const ag=byId('agencies',u.agencyId);const rs=(ag?.partnerOf||[]).map(id=>byId('residences',id)).filter(Boolean);if(!rs.some(r=>r.id===n.res))n.res=rs[0]?.id||'';
 const taken=new Set();for(const v of S.data.invoices)if(v.status!=='brouillon')for(const l of v.lines||[])if(l.sheetId)taken.add(l.sheetId);
 const sh=S.data.sheets.filter(s=>s.agencyId===u.agencyId&&s.residenceId===n.res&&s.status==='valide'&&s.date>=n.from&&s.date<=n.to&&!taken.has(s.id));
 const pend=S.data.sheets.filter(s=>s.agencyId===u.agencyId&&s.residenceId===n.res&&s.status!=='valide'&&s.date>=n.from&&s.date<=n.to).length;
 const est=invTotals(sh.map(s=>({hours:s.hours,rate:rateFor(u.agencyId,s.profession,n.res)||0})),true);
 m.innerHTML=`<div style="max-width:640px;margin:0 auto">${navbar('go','invoices')}<h1>${esc(t('newInv'))}</h1><p class="sub">${esc(t('newInvH'))}</p>
 <div class="gh">${esc(t('billTo'))}</div><div class="group"><div class="row">${rs.length?`<select data-nk="res" aria-label="${esc(t('residence'))}">${rs.map(r=>opt(r.id,r.name,n.res===r.id)).join('')}</select>`:`<span class="mute">${esc(t('noPartnerRes'))}</span>`}</div></div>
 <div class="gh">${esc(t('period'))}</div><div class="group"><div class="row"><span class="seg wrap">${['last','month','2w'].map(p=>`<button data-act="invpreset" data-p="${p}" aria-pressed="${n.p===p}">${esc(t('pr_'+p))}</button>`).join('')}</span></div>
 <div class="row"><div class="two"><label>${esc(t('from'))}<input type="date" data-nk="from" value="${esc(n.from)}"></label><label>${esc(t('to'))}<input type="date" data-nk="to" value="${esc(n.to)}"></label></div></div></div>
 <div class="gh">${esc(t('willInclude'))}</div><div class="group"><div class="row inline"><span>${esc(t('apprShifts'))}</span><b>${sh.length}</b></div><div class="row inline"><span>${esc(t('hours'))}</span><b>${fh(sh.reduce((s,x)=>s+(+x.hours||0),0))}</b></div><div class="row inline"><span>${esc(t('estTotal'))}</span><b>${money(est.total)}</b></div></div>
 ${pend?`<p class="gf">${esc(t('pendNote').replace('{n}',pend))}</p>`:''}
 <div class="actionbar"><button class="btn" data-act="go" data-v="invoices">${esc(t('cancel'))}</button><button class="btn p big" data-act="mkinv"${n.from>n.to||!n.res?' disabled':''}>${esc(t('createInv'))}</button></div></div>`}
function presetRange(p){const d=new Date(),y=d.getFullYear(),mo=d.getMonth();
 if(p==='month')return{p,from:ymd(new Date(y,mo,1)),to:today()};
 if(p==='2w')return{p,from:ymd(new Date(y,mo,d.getDate()-13)),to:today()};
 return{p:'last',from:ymd(new Date(y,mo-1,1)),to:ymd(new Date(y,mo,0))}}
const flagsHtml=f=>f.length?`<div class="flags">${f.map(x=>`<span class="flag ${x[0]}">${ic(x[0]==='e'?'alert':'info')}${esc(x[1])}</span>`).join('')}</div>`:'';
function chkHtml(ck,v,ed){const cls=ck.err?'err':ck.warn?'warn':'ok';
 const msg=ck.err||ck.warn?t('chkIssues').replace('{e}',ck.err).replace('{w}',ck.warn):t('chkOk').replace('{n}',ck.n).replace('{h}',fh(ck.hrs));
 return`<div class="chk ${cls}">${ic(ck.err||ck.warn?'alert':'check')}<div><b>${esc(t('chkT'))}</b><p>${esc(msg)}</p>${ck.missing.length?`<p>${esc(t('chkMissing').replace('{n}',ck.missing.length))}${ed?` <button class="btn s plain" data-act="laddmiss">${esc(t('addThem'))}</button>`:''}</p>`:''}</div></div>`}
function lineHtml(l,i,v,ck,ed,u,comm){const s=l.sheetId?byId('sheets',l.sheetId):null;const d=l.date?pd(l.date):null;const x=l.kind==='extra';const review=u.role==='directeur'&&v.status==='envoyee';
 const tile=d?`<span class="d"><b>${d.getDate()}</b><span>${esc(d.toLocaleDateString(loc(),{month:'short'}).replace('.',''))}</span></span>`:`<span class="d">${ic('new')}</span>`;
 const mine=S.invc?.[l.id];
 return`<div class="il" id="il-${esc(l.id)}"><div class="il-main">${tile}<span class="m">${x?(ed?`<input data-li="${i}" data-lk="desc" value="${esc(l.desc||'')}" placeholder="${esc(t('extraPh'))}" maxlength="200" aria-label="${esc(t('descL'))}">`:`<b>${esc(l.desc)}</b>`):`<b>${esc(l.empName||'—')}</b>`}<span>${x?esc(t('extraL')):`${esc(l.profession)}${s?` · ${esc(s.start)}–${esc(s.end)}`:''}`}</span></span><span class="amt" id="amt-${esc(l.id)}">${money(cents((+l.hours||0)*(+l.rate||0)))}</span></div>
 ${ed?`<div class="il-edit"><label>${esc(x?t('qty'):t('hours'))}<input type="number" inputmode="decimal" step="0.25" min="0" data-li="${i}" data-lk="hours" value="${esc(l.hours)}"></label><label>${esc(x?t('unitPrice'):t('rateH'))}<input type="number" inputmode="decimal" step="0.01" min="0" data-li="${i}" data-lk="rate" value="${esc(l.rate)}"></label><button type="button" class="iconbtn d" data-act="ldel" data-i="${i}" aria-label="${esc(t('del'))}">${ic('trash')}</button></div>`
  :`<div class="il-calc">${x?esc(String(l.hours).replace('.',',')):fh(+l.hours||0)} × ${money(l.rate)}${s&&!x?` <button class="btn s plain" data-act="open" data-id="${esc(s.id)}">${esc(t('seeSheet'))}</button>`:''}${review&&mine==null?`<button type="button" class="btn s plain lcbtn" data-act="lcom" data-id="${esc(l.id)}">${ic('msg')}${esc(t('comment'))}</button>`:''}</div>`}
 <div id="fl-${esc(l.id)}">${flagsHtml(ck.per[l.id]||[])}</div>
 ${(comm[l.id]||[]).map(c=>`<div class="bubble"><b>${esc(t('dirSays'))}</b> ${esc(c)}</div>`).join('')}
 ${review?(mine!=null?`<div class="lc"><textarea data-lc="${esc(l.id)}" rows="2" maxlength="500" placeholder="${esc(t('lineCommentPh'))}">${esc(mine)}</textarea><button type="button" class="btn s plain" data-act="lcom" data-id="${esc(l.id)}" data-off="1">${esc(t('removeComment'))}</button></div>`:''):''}</div>`}
function vInv(m,u){const src=byId('invoices',S.arg);if(!src){m.innerHTML=`${navbar('go','invoices')}<p class="empty">${esc(t('noInv'))}</p>`;return}
 S.editing=true;const ed=invEditable(src,u);if(ed&&(!S.inv||S.inv.id!==src.id))S.inv=JSON.parse(JSON.stringify(src));
 const v=ed?S.inv:src;S.invc=S.invc||{};const ck=invChecks(v),tt=invTotals(v.lines,v.taxable!==false);const ag=byId('agencies',v.agencyId),b=ag?.billing||{};
 const lr=v.status==='a_corriger'?lastReturn(v):null;const comm={};for(const c of lr?.comments||[])(comm[c.lineId]=comm[c.lineId]||[]).push(c.text);
 const review=u.role==='directeur'&&v.status==='envoyee';const nCom=Object.values(S.invc).filter(x=>String(x).trim()).length;
 const shifts=v.lines.filter(l=>l.kind==='shift'),extras=v.lines.filter(l=>l.kind==='extra');const idx=l=>v.lines.indexOf(l);
 let actions='';
 if(ed)actions=`${v.status==='brouillon'?`<button class="btn d" data-act="invdel" aria-label="${esc(t('del'))}">${ic('trash')}<span class="only-wide">${esc(t('del'))}</span></button>`:''}<span style="flex:1"></span><button class="btn" data-act="invsave">${esc(t('saveDraft'))}</button><button class="btn p" data-act="invsend">${v.status==='a_corriger'?esc(t('resendInv')):`${esc(t('sendInv'))}<span class="only-wide">${esc(t('sendInvL'))}</span>`}</button>`;
 else if(review)actions=`<span style="flex:1"></span><button class="btn d" data-act="invret">${esc(t('returnInv'))}${nCom?` (${nCom})`:''}</button><button class="btn p ok" data-act="invappr">${esc(t('approveInv'))}</button>`;
 else if(u.role==='directeur'&&v.status==='approuvee')actions=`<span style="flex:1"></span><button class="btn p" data-act="invpaid">${esc(t('markPaid'))}</button>`;
 m.innerHTML=`${navbar('go','invoices')}<div class="head" style="align-items:center"><div><h1>${esc(t('invN'))} ${esc(v.number)}</h1><p class="sub">${esc(agname(v.agencyId))} · ${esc(fper(v))}</p></div><div class="filters" style="margin:0">${ichip(v.status)}<button class="btn s" data-act="invprint">${ic('print')}${esc(t('print'))}</button></div></div>
 <div class="split inv"><div class="stackf">
 <div id="chk">${chkHtml(ck,v,ed)}</div>
 ${lr?`<div class="note"><b>${esc(t('dirComments'))}</b>${lr.note?`<p style="margin:6px 0 0">${esc(lr.note)}</p>`:''}${lr.comments?.length?`<p class="small mute" style="margin:6px 0 0">${esc(t('seeLineComments').replace('{n}',lr.comments.length))}</p>`:''}</div>`:''}
 ${ed?`<div><div class="gh">${esc(t('tplInfo'))}</div><div class="group"><div class="row"><label for="i_no">${esc(t('invNo'))}</label><input id="i_no" data-ik="number" value="${esc(v.number)}" maxlength="40"></div>
  <div class="row"><div class="two"><label>${esc(t('from'))}<input type="date" data-ik="from" value="${esc(v.from)}"></label><label>${esc(t('to'))}<input type="date" data-ik="to" value="${esc(v.to)}"></label></div></div>
  <div class="row inline"><label for="i_tax">${esc(t('taxable'))}</label><input id="i_tax" type="checkbox" class="switch" data-ik="taxable"${v.taxable!==false?' checked':''}></div>
  <button type="button" class="row inline link" data-act="itp" data-id="${esc(v.id)}"><span>${esc(t('itp'))}</span><span class="itp-cur"><i style="background:${IT.COLORS[IT.styleOf(src,b).color]}"></i><b id="itpCur">${esc(t('it_'+IT.styleOf(src,b).id))}</b>${ic('chev')}</span></button></div></div>`:''}
 <div><div class="gh">${esc(t('shiftLines'))} (${shifts.length})</div><div class="ilist">${shifts.length?shifts.map(l=>lineHtml(l,idx(l),v,ck,ed,u,comm)).join(''):`<div class="card"><p class="empty">${esc(t('noLines'))}</p></div>`}</div></div>
 ${extras.length||ed?`<div><div class="gh">${esc(t('extraLines'))}</div><div class="ilist">${extras.map(l=>lineHtml(l,idx(l),v,ck,ed,u,comm)).join('')}${ed?`<button type="button" class="addf" data-act="ladd">${ic('new')}${esc(t('addExtra'))}</button>`:''}</div></div>`:''}
 ${ed?`<div><div class="gh">${esc(t('invNotes'))}</div><div class="group"><div class="row"><textarea data-ik="notes" rows="3" maxlength="1000" aria-label="${esc(t('invNotes'))}">${esc(v.notes||'')}</textarea></div></div></div>`:v.notes?`<div class="card"><h3>${esc(t('invNotes'))}</h3><p style="white-space:pre-wrap;margin:0">${esc(v.notes)}</p></div>`:''}
 </div><aside class="stackf rv-side inv-side">
 <div class="card tot"><div class="trow"><span>${esc(t('subtotal'))}</span><b id="t_sub">${money(tt.subtotal)}</b></div><div class="trow"><span>TPS (5 %)</span><b id="t_tps">${money(tt.tps)}</b></div><div class="trow"><span>TVQ (9,975 %)</span><b id="t_tvq">${money(tt.tvq)}</b></div><div class="trow big"><span>${esc(t('total'))}</span><b id="t_tot">${money(tt.total)}</b></div>
 ${b.tps||b.tvq?`<p class="small mute" style="margin:10px 0 0">TPS ${esc(b.tps||'—')} · TVQ ${esc(b.tvq||'—')}</p>`:''}</div>
 ${ed?`<div class="card"><label class="stackf small">${esc(t('msgToDir'))}<textarea id="invNote" rows="2" maxlength="1000" placeholder="${esc(t('optional'))}"></textarea></label></div>`:''}
 ${review?`<div class="card"><p style="margin-top:0">${esc(t('reviewH'))}</p><label class="stackf small">${esc(t('overallComment'))}<textarea id="invNote" rows="3" maxlength="1000"></textarea></label></div>`:''}
 ${u.role==='directeur'&&v.status==='approuvee'?`<div class="card"><label class="stackf small">${esc(t('payRef'))}<input id="invNote" maxlength="200" placeholder="${esc(t('optional'))}"></label></div>`:''}
 <div class="card"><h3>${esc(t('conversation'))}</h3><ul class="hist">${(v.history||[]).map(h=>`<li><b>${esc(uname(h.by))}</b> ${esc(t('ih_'+h.action))}<br><span class="mute">${esc(fdt(h.at))}</span>${h.note?`<div class="bubble${byId('users',h.by)?.role==='directeur'?'':' me'}">${esc(h.note)}</div>`:''}${(h.comments||[]).map(c=>{const l=v.lines.find(x=>x.id===c.lineId);return`<div class="bubble"><span class="mute small">${esc(l?(l.kind==='extra'?l.desc:(l.empName+' · '+fshort(l.date))):'')}</span><br>${esc(c.text)}</div>`}).join('')}</li>`).join('')}</ul>
 ${v.status!=='brouillon'?`<div class="msgbox"><textarea id="invMsg" rows="2" maxlength="1000" placeholder="${esc(t('writeMsg'))}" aria-label="${esc(t('writeMsg'))}"></textarea><button class="btn s" data-act="invmsg">${esc(t('send'))}</button></div>`:''}</div>
 </aside></div>
 ${actions?`<div class="actionbar">${actions}</div>`:''}`}
function invUpdateLive(){const v=S.inv;if(!v)return;const ck=invChecks(v),tt=invTotals(v.lines,v.taxable!==false);
 for(const l of v.lines){const a=document.getElementById('amt-'+l.id);if(a)a.textContent=money(cents((+l.hours||0)*(+l.rate||0)));const f=document.getElementById('fl-'+l.id);if(f)f.innerHTML=flagsHtml(ck.per[l.id]||[])}
 const set=(id,x)=>{const e=document.getElementById(id);if(e)e.textContent=money(x)};set('t_sub',tt.subtotal);set('t_tps',tt.tps);set('t_tvq',tt.tvq);set('t_tot',tt.total);
 const c=$('#chk');if(c)c.innerHTML=chkHtml(ck,v,true)}
const invBody=v=>({number:v.number,from:v.from,to:v.to,taxable:v.taxable!==false,notes:v.notes||'',lines:v.lines.map(l=>({id:l.id,kind:l.kind,sheetId:l.sheetId,date:l.date,empName:l.empName,profession:l.profession,desc:l.desc||'',hours:+l.hours||0,rate:+l.rate||0}))});
function lineFromSheet(s,agId){return{id:'l-'+s.id,kind:'shift',sheetId:s.id,date:s.date,empName:byId('users',s.employeeId)?.name||s.empName,profession:s.profession,hours:+s.hours||0,rate:rateFor(agId,s.profession,s.residenceId)??0,desc:''}}
async function invAction(kind,b){const u=me(),v=byId('invoices',S.arg);if(!v)return;const note=($('#invNote')?.value||'').trim();
 if(kind==='save'){if(await write(()=>api('PUT','/api/invoices/'+v.id,invBody(S.inv)),t('saved'))){S.inv=null;vInv($('#main'),u)}return}
 if(kind==='send'){const ck=invChecks(S.inv);if(!S.inv.lines.length){toast(t('e_inv_empty'));return}if(ck.err){toast(t('fixErrors'));$('#chk')?.scrollIntoView({behavior:'smooth',block:'center'});return}
  if(await write(async()=>{await api('PUT','/api/invoices/'+v.id,invBody(S.inv));await api('POST','/api/invoices/'+v.id+'/send',{note})},t('invSent'))){S.inv=null;go('invoices')}return}
 if(kind==='del'){if(!armed(b))return;if(await write(()=>api('DELETE','/api/invoices/'+v.id),t('deleted'))){S.inv=null;go('invoices')}return}
 if(kind==='ret'){const comments=Object.entries(S.invc||{}).map(([lineId,text])=>({lineId,text:String(text).trim()})).filter(c=>c.text);
  if(!note&&!comments.length){toast(t('needInvComment'));$('#invNote')?.focus();return}
  if(await write(()=>api('POST','/api/invoices/'+v.id+'/return',{note,comments}),t('invReturned'))){S.invc={};go('invoices')}return}
 if(kind==='appr'){if(await write(()=>api('POST','/api/invoices/'+v.id+'/approve',{note}),t('invApproved'))){S.invc={};go('invoices')}return}
 if(kind==='paid'){if(await write(()=>api('POST','/api/invoices/'+v.id+'/paid',{note}),t('invPaid')))vInv($('#main'),u);return}
 if(kind==='msg'){const msg=($('#invMsg')?.value||'').trim();if(!msg)return;const keep=S.inv;if(await write(()=>api('POST','/api/invoices/'+v.id+'/message',{note:msg}),t('msgSent'))){if(keep)S.inv=Object.assign(keep,{history:byId('invoices',v.id).history});vInv($('#main'),u)}return}}
// the printed page of an invoice, in a given template (invoice-doc.mjs)
function invPage(v,style){const ag=byId('agencies',v.agencyId);
 return IT.invoiceHtml(style,{v,ag,res:v.resName||resName(v.residenceId),logo:ag?.logo||ag?.profile?.logo||'',tt:invTotals(v.lines,v.taxable!==false),day:String(v.updatedAt||'').slice(0,10)||today(),t,esc,money,fshort,fdate,fper})}
function printInv(){const v=S.inv&&S.inv.id===S.arg?S.inv:byId('invoices',S.arg);if(!v)return;
 let el=document.getElementById('printArea');if(!el){el=document.createElement('div');el.id='printArea';document.body.appendChild(el)}
 el.innerHTML=invPage(v,IT.styleOf(byId('invoices',v.id)||v,byId('agencies',v.agencyId)?.billing));
 // wait for the logo before printing (at most 3 s)
 const im=el.querySelector('img.ilogo');if(im&&!im.complete)Promise.race([new Promise(ok=>{im.onload=im.onerror=ok}),new Promise(ok=>setTimeout(ok,3000))]).then(()=>window.print());else window.print()}
/* choosing the template: the agency's usual one (from Factures) or the one of a single draft (from the invoice).
   A native <dialog> beside the page, so nothing typed on the page is lost. */
// what the preview shows: this invoice, else the agency's latest one, else sample shifts
function itpSample(u,iid){if(iid)return S.inv?.id===iid?S.inv:byId('invoices',iid);
 const last=S.data.invoices.filter(v=>v.lines?.length).sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt)))[0];if(last)return last;
 const p=profs(),r=presetRange('last'),d=n=>r.from.slice(0,8)+String(n).padStart(2,'0'),ag=byId('agencies',u.agencyId);
 const l=(n,name,k,h)=>({id:'x'+n,kind:'shift',date:d(n),empName:name,profession:p[k%p.length],hours:h,rate:rateFor(u.agencyId,p[k%p.length])||35});
 return{sample:true,agencyId:u.agencyId,number:r.from.slice(0,4)+'-001',from:r.from,to:r.to,status:'brouillon',resName:byId('residences',ag?.partnerOf?.[0])?.name||t('residence'),lines:[l(3,'Marie Exemple',0,7.5),l(4,'Marie Exemple',0,7.5),l(6,'Jean Exemple',1,8),l(11,'Marie Exemple',0,7.5),l(12,'Jean Exemple',1,8)]}}
function itpOpen(iid){const u=me(),b=byId('agencies',u.agencyId)?.billing||{},v=itpSample(u,iid);if(!v)return;
 const st={...(iid?IT.styleOf(byId('invoices',iid),b):IT.styleOf(null,b))};const was=S.editing;S.editing=true;
 const d=document.createElement('dialog');d.className='itp-dlg';d.setAttribute('aria-labelledby','itpH');
 d.innerHTML=`<form><div class="fdlg-h"><h2 id="itpH">${esc(t('itp'))}</h2><button type="button" class="iconbtn" data-x aria-label="${esc(t('close'))}" title="${esc(t('close'))}">${ic('xm')}</button></div>
 <div class="itp-g"><div class="itp-l"><p class="itp-h">${esc(t(iid?'itpInvH':'itpDefH'))}</p>
 <div class="itp-ts" role="radiogroup" aria-label="${esc(t('itp'))}">${IT.TPLS.map(k=>`<label class="itp-t"><input type="radio" name="id" value="${k}"${k===st.id?' checked':''} aria-describedby="itpD"><span class="itp-th" aria-hidden="true" inert></span><span>${esc(t('it_'+k))}</span></label>`).join('')}</div>
 <p class="itp-d" id="itpD" aria-live="polite"></p>
 <fieldset class="itp-c"><legend>${esc(t('itpColor'))}</legend>${Object.entries(IT.COLORS).map(([k,x])=>`<label title="${esc(t('ic_'+k))}"><input type="radio" name="color" value="${k}"${k===st.color?' checked':''} aria-label="${esc(t('ic_'+k))}"><i style="background:${x}"></i></label>`).join('')}</fieldset></div>
 <div class="itp-p" tabindex="0" role="region" aria-label="${esc(t('itpPrev'))}"><div class="itp-pg"></div>${v.sample?`<p class="small mute">${esc(t('itpEx'))}</p>`:''}</div></div>
 <p class="itp-e" role="alert" hidden>${esc(t('itpErr'))}</p>
 <div class="itp-f"><button type="button" class="btn" data-x>${esc(t('cancel'))}</button><button class="btn p">${esc(t('itpUse'))}</button></div></form>`;
 document.body.appendChild(d);const q=x=>d.querySelector(x);
 const draw=()=>{d.querySelectorAll('.itp-th').forEach((e,i)=>{e.innerHTML=invPage(v,{id:IT.TPLS[i],color:st.color})});q('.itp-pg').innerHTML=invPage(v,st);q('#itpD').textContent=t('itd_'+st.id)};
 // the page is drawn at letter width (816 px), then scaled to the room it has
 const fit=()=>{for(const e of d.querySelectorAll('.itp-th,.itp-pg'))e.style.setProperty('--z',e.clientWidth/816)};
 const ro=new ResizeObserver(fit);
 d.addEventListener('change',e=>{st[e.target.name]=e.target.value;draw();if(e.target.name==='id')q('.itp-p').scrollTop=0});
 d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))d.close()});
 d.addEventListener('close',()=>{ro.disconnect();d.remove();S.editing=was});
 d.addEventListener('submit',async e=>{e.preventDefault();if(S.busy)return;q('.btn.p').disabled=true;q('.itp-e').hidden=true;
  const ok=await write(()=>api('PUT',iid?'/api/invoices/'+iid+'/style':'/api/agencies/'+u.agencyId+'/invoice-style',st));
  if(!ok){if(d.isConnected){q('.btn.p').disabled=false;q('.itp-e').hidden=false}return}
  d.close();toast(t(iid?'itpInvOk':'itpDefOk'));const c=$('#itpCur');if(iid&&c){c.textContent=t('it_'+st.id);c.previousElementSibling.style.background=IT.COLORS[st.color]}});
 d.showModal();draw();fit();ro.observe(q('.itp-pg'));q('input:checked').focus()}
function vMore(m,u){m.innerHTML=`<h1>${esc(t('more'))}</h1><div style="max-width:560px"><div class="group" style="margin-top:16px">${[['forms',t('forms')],['agencies',t('agencies')],...(u.showsCode?[['code',t('codeTab')]]:[]),['account',t('account')]].map(x=>`<button class="row inline link" data-act="go" data-v="${x[0]}"><span class="ln">${ic(x[0])}${esc(x[1])}</span>${ic('chev')}</button>`).join('')}</div></div>`}

/* ---------- residence PDF sheets ---------- */
let PJ=null;const pdfDocs={};
async function pdfjs(){if(!PJ){PJ=await import('/vendor/pdfjs/pdf.min.mjs');PJ.GlobalWorkerOptions.workerSrc='/vendor/pdfjs/pdf.worker.min.mjs'}return PJ}
function getPdf(fileId){if(!pdfDocs[fileId])pdfDocs[fileId]=pdfjs().then(p=>p.getDocument({url:'/api/files/'+fileId,withCredentials:true}).promise).catch(e=>{delete pdfDocs[fileId];throw e});return pdfDocs[fileId]}
const pdfObs=new Set();
// draws the pages of a PDF in el (canvas per page); the overlay layer of each page is .ov
function mountPdf(el,pdf,onReady){const pages=pdf?.pages||[];el.classList.add('pdfv');
 el.innerHTML=pages.map((p,i)=>`<div class="pg" data-pg="${i}" style="aspect-ratio:${p.w}/${p.h};--ar:${(p.w/p.h).toFixed(5)}"><canvas></canvas><div class="ov"></div></div>`).join('')||`<p class="empty">PDF</p>`;
 const draw=async()=>{try{const doc=await getPdf(pdf.fileId);for(const pg of el.querySelectorAll('.pg')){const i=+pg.dataset.pg,c=pg.querySelector('canvas');const W=pg.clientWidth;if(!W||c.dataset.w==W)continue;c.dataset.w=W;
   const page=await doc.getPage(i+1),vp1=page.getViewport({scale:1}),dpr=Math.min(2.5,window.devicePixelRatio||1),vp=page.getViewport({scale:W*dpr/vp1.width});
   c.width=Math.round(vp.width);c.height=Math.round(vp.height);await page.render({canvasContext:c.getContext('2d'),viewport:vp}).promise}}catch(e){console.error(e);el.querySelectorAll('.pg').forEach(p=>p.classList.add('err'))}};
 const ro2=new ResizeObserver(()=>{clearTimeout(ro2.t);ro2.t=setTimeout(()=>{if(!el.isConnected){ro2.disconnect();pdfObs.delete(ro2);return}draw()},120)});ro2.observe(el);el.querySelectorAll('.pg').forEach(g=>ro2.observe(g));pdfObs.add(ro2);
 if(onReady)onReady(el)}
const box=f=>`left:${f.x*100}%;top:${f.y*100}%;width:${f.w*100}%;height:${f.h*100}%`;
// a filled field drawn over the page (the same rules as the stamped PDF on the server)
function ovItem(f,ctx,fields,pg){const r=FM.resolveField(f,ctx,fields);if(!r)return'';
 if(r.kind==='img')return`<div class="fo fo-img" style="${box(f)}"><img src="${esc(r.logo)}" alt=""></div>`;
 if(r.kind==='sig')return`<div class="fo fo-sig" style="${box(f)}"><svg viewBox="0 0 300 100" preserveAspectRatio="xMidYMid meet"><path d="${String(r.d).replace(/[^ML0-9. -]/g,'')}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;
 if(r.kind==='check')return r.on?`<div class="fo fo-chk fo-${r.mark}" style="${box(f)}">${r.mark==='x'?'<svg viewBox="0 0 10 10" preserveAspectRatio="none"><path d="M1.5 1.5L8.5 8.5M8.5 1.5L1.5 8.5" stroke="currentColor" stroke-width="1.3" fill="none"/></svg>':''}</div>`:'';
 if(!r.text)return'';const pt=Math.min(12,f.h*pg.h*(f.type==='textarea'?.3:.62));
 return`<div class="fo fo-txt${f.type==='textarea'?' multi':''}" style="${box(f)};font-size:${(pt/pg.w*100).toFixed(3)}cqw">${esc(r.text)}</div>`}
function paintOverlay(el,pdf,fields,ctx){fields=FM.withDefaults(fields);el.querySelectorAll('.pg').forEach(pgEl=>{const i=+pgEl.dataset.pg,pg=pdf.pages[i];pgEl.querySelector('.ov').innerHTML=fields.filter(f=>f.type!=='head'&&(f.page||0)===i).map(f=>ovItem(f,ctx,fields,pg)).join('')})}
const resLogo=id=>byId('residences',id)?.logo||(S.settings?.id===id?S.settings.logo:'')||'';
function sheetCtx(x){return{logo:resLogo(x.residenceId),profession:x.profession,date:x.date,start:x.start,end:x.end,pause:x.pause,hours:+x.hours||0,values:x.values||{},empName:byId('users',x.employeeId)?.name||x.empName,agency:agname(x.agencyId),
 coordName:x.sigCoord?uname(x.sigCoord.by):'',dirName:x.sigDir?uname(x.sigDir.by):'',sigEmp:x.sigEmp,sigCoord:x.sigCoord,sigDir:x.sigDir}}
const isPdfSheet=x=>!!x?.tplPdf?.fileId;
const SRC_LIST=()=>[...FM.SOURCES.map(s=>[s,t('src_'+s)]),...(S.tpl?.fields||[]).filter(f=>FM.fillable(f)).map(f=>['f:'+f.id,(f.label||t('fieldN'))+' ('+t('fieldN').toLowerCase()+')'])];
function matchOpts(src){if(src==='profession')return profs();if(src==='shift')return FM.SHIFTS;if(String(src).startsWith('f:')){const f=S.tpl?.fields.find(x=>x.id===src.slice(2));if(f?.type==='select')return(f.opts||[]).filter(Boolean);if(f?.type==='checkbox')return['Oui']}return null}
const PDF_TYPES=['data','check','sig','text','textarea','number','date','time','checkbox','select'];
const FILL_T=['text','textarea','number','date','time','checkbox','select'];
const SIG_OF={employe:'sig_emp',coord:'sig_coord',dir:'sig_dir'},ROLE_OF_SIG={sig_emp:'employe',sig_coord:'coord',sig_dir:'dir'};
// the section a field belongs to: who fills or signs it, or 'auto' when the app fills it in
const secOf=f=>f.type==='data'||f.type==='check'?'auto':f.type==='sig'?ROLE_OF_SIG[f.src]||'employe':FM.roleOf(f);
const modeOf=f=>f.type==='data'||f.type==='check'?'auto':f.type==='sig'?'sig':'fill';
function newPdfField(type,page,x,y,w,h){const id='c'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);const base={id,type,page,x,y,w,h,label:''};const sec=S.sec||'employe';
 if(type==='data')return{...base,src:'date'};if(type==='check')return{...base,src:'profession',match:profs()[0]||'',mark:'x'};if(type==='sig')return{...base,src:SIG_OF[sec]};
 return{...base,role:sec,req:false,...(type==='select'?{opts:[]}:{})}}
const DEF_SIZE={data:[.24,.022],check:[.022,.017],sig:[.3,.045],text:[.24,.022],textarea:[.5,.07],number:[.12,.022],date:[.16,.022],time:[.1,.022],checkbox:[.022,.017],select:[.2,.022]};
const srcName=src=>t('src_'+src)!=='src_'+src?t('src_'+src):(S.tpl?.fields.find(x=>'f:'+x.id===src)?.label||'…');
function edLabel(f){if(f.label)return f.label;if(f.type==='head')return t('untitledHead');if(f.type==='data')return srcName(f.src);if(f.type==='check')return`${srcName(f.src)} = ${f.match||'?'}`;if(f.type==='sig')return t('sg_'+f.src);return t('untitled')}
const edKind=f=>f.type==='head'?t('pt_head'):f.type==='data'?t('src_'+f.src)!=='src_'+f.src?t('autoK')+' · '+srcName(f.src):t('autoK'):f.type==='check'?t('autoCheckK'):t('pt_'+f.type);
function edBoxes(){const T=S.tpl;document.querySelectorAll('#edPages .pg').forEach(pgEl=>{const i=+pgEl.dataset.pg;
 pgEl.querySelector('.ov').innerHTML=T.fields.filter(f=>f.type!=='head'&&(f.page||0)===i).map(f=>`<div class="eb ro-${secOf(f)}${!f.label&&FM.fillable(f)?' notitle':''}${S.sel===f.id?' on':''}" data-fid="${esc(f.id)}" style="${box(f)}" title="${esc(edLabel(f))}"><span class="lb">${esc(edLabel(f))}</span><span class="rz" data-rz="1"></span></div>`).join('')})}
function edSelect(id){S.sel=id;document.querySelectorAll('#edPages .eb').forEach(b=>b.classList.toggle('on',b.dataset.fid===id));edSide()}
const SECS=['employe','coord','dir'];
function edSide(){const el=$('#edSide');if(!el)return;const T=S.tpl,f=T.fields.find(x=>x.id===S.sel);
 const grp=s=>T.fields.filter(x=>secOf(x)===s);
 el.innerHTML=`${f?`<div class="selcard ro-${secOf(f)}"><div><span class="mute small">${esc(t('fieldSel'))}</span><b>${esc(edLabel(f))}</b><span class="small mute">${esc(edKind(f))}${secOf(f)!=='auto'?' · '+esc(t('sec_'+secOf(f))):''}</span></div>
  <div class="filters" style="margin:10px 0 0"><button class="btn s p" data-act="fopen">${esc(t('editField'))}</button><button class="btn s" data-act="pdup">${esc(t('duplicate'))}</button><button class="btn s d" data-act="pdel" aria-label="${esc(t('del'))}">${ic('trash')}</button></div></div>`
  :`<div class="selcard empty"><b>${esc(t('howT'))}</b><ol class="small"><li>${esc(t('how1'))}</li><li>${esc(t('how2'))}</li><li>${esc(t('how3'))}</li></ol></div>`}
 ${[...SECS,'auto'].map(s=>{const g=grp(s);const items=s==='auto'?[]:FM.formItems(T.fields,s);const dp=s==='auto'&&!FM.hasPauseBox(T.fields);const sigs=s==='auto'?g:g.filter(x=>x.type==='sig');const n=g.filter(x=>x.type!=='head').length;
  const row=(x,drag)=>`<div class="frow${S.sel===x.id?' on':''}${x.type==='head'?' ishead':''}${!x.label&&(FM.fillable(x)||x.type==='head')?' notitle':''}" data-id="${esc(x.id)}">${drag?`<span class="dh" data-dh="${esc(x.id)}" tabindex="0" role="button" aria-label="${esc(t('dragH'))}" title="${esc(t('dragH'))}"><svg viewBox="0 0 12 20" aria-hidden="true"><circle cx="3" cy="4" r="1.6"/><circle cx="9" cy="4" r="1.6"/><circle cx="3" cy="10" r="1.6"/><circle cx="9" cy="10" r="1.6"/><circle cx="3" cy="16" r="1.6"/><circle cx="9" cy="16" r="1.6"/></svg></span>`:'<span class="dh none"></span>'}<button class="frb" data-act="psel" data-id="${esc(x.id)}"><span class="ln">${esc(edLabel(x))}</span><span class="mute small">${esc(edKind(x))}</span></button></div>`;
  return`<div class="gh sech ro-${s}"><i></i>${esc(t('sec_'+s))} <span class="mute">${n}</span>${s!=='auto'&&items.some(x=>Number.isFinite(x.ord))?`<button class="btn s plain resetord" data-act="resetord" data-s="${s}">${esc(t('resetOrd'))}</button>`:''}</div>
  ${s!=='auto'&&items.length>1?`<p class="gf flh">${esc(t('dragHint'))}</p>`:''}
  <div class="group flist ro-${s}">${dp?`<div class="frow defp"><span class="dh none"></span><span class="frb" style="cursor:default"><span class="ln">${esc(t('src_pause'))}<span class="small mute"> · ${esc(t('pauseDef'))}</span></span><button class="btn s" data-act="placepause">${esc(t('placeIt'))}</button></span></div>`:''}${items.length||sigs.length?`<div class="fdrag" data-sec="${s}">${items.map(x=>row(x,true)).join('')}</div>${sigs.map(x=>row(x,false)).join('')}`:`<div class="row"><span class="mute small">${esc(t(s==='auto'?'noAuto':'noSecFields'))}</span></div>`}
  ${s!=='auto'?`<button class="addhead" data-act="addhead" data-s="${s}">${ic('new')}${esc(t('addHead'))}</button>`:''}</div>`}).join('')}
 <div class="gh">${esc(t('tplInfo'))}</div><div class="group">
  <div class="row"><label for="t_name">${esc(t('tplName'))}</label><input id="t_name" data-tk="name" value="${esc(T.name)}" maxlength="80"></div>
  <div class="row"><label for="t_desc">${esc(t('tplDesc'))}</label><input id="t_desc" data-tk="desc" value="${esc(T.desc||'')}" maxlength="160"></div>
  <div class="row inline"><label for="t_act">${esc(t('active'))}</label><input id="t_act" type="checkbox" class="switch" data-tk="active"${T.active!==false?' checked':''}></div>
  <div class="row inline"><span>${esc(t('pdfFile'))}</span><label class="btn s" style="display:inline-flex">${esc(t('replacePdf'))}<input type="file" accept="application/pdf" data-up="replace" hidden></label></div></div>
 <p class="gf">${esc(t('coreNote'))}</p><p id="tErr" role="alert" style="color:var(--danger);font-weight:600;margin:12px 4px 0"></p>`}
function edPalette(){const el=$('#edTools');if(!el)return;const sec=S.sec||'employe';
 el.innerHTML=`<div class="tools-row"><span class="tl">${esc(t('secPick'))}</span><span class="secpick">${SECS.map(s=>`<button data-act="psec" data-s="${s}" class="ro-${s}" aria-pressed="${sec===s}"><i></i>${esc(t('sec_'+s))}</button>`).join('')}</span></div>
 <div class="tools-row"><span class="tl">${esc(t('addPick'))}</span><span class="palette ro-${sec}">${['text','date','time','checkbox','textarea','number','select','sig'].map(y=>`<button data-act="place" data-t="${y}" aria-pressed="${S.place===y}">${esc(t('pt_'+y))}</button>`).join('')}<button data-act="place" data-t="data" class="auto" aria-pressed="${S.place==='data'}">${esc(t('pt_data'))}</button></span></div>
 <p class="small mute" style="margin:2px 4px 0">${esc(S.place?t('placeH'):t('paletteH'))}</p>`;
 $('#edPages')?.classList.toggle('placing',!!S.place)}
// the quick editor, opened by double-clicking a field (or right after placing one)
function edDialog(){const w=$('#fdlgWrap');if(!w)return;const f=S.tpl.fields.find(x=>x.id===S.fedit);if(!f){w.innerHTML='';document.body.classList.remove('dlg');return}
 if(f.type==='head'){document.body.classList.add('dlg');const sec=FM.roleOf(f);
  w.innerHTML=`<div class="fdlg-back" data-act="fclose"></div><div class="fdlg ro-${sec}" role="dialog" aria-modal="true" aria-labelledby="fdT">
  <div class="fdlg-h"><h2 id="fdT">${esc(t('pt_head'))}</h2><button class="iconbtn" data-act="fclose" aria-label="${esc(t('close'))}">✕</button></div>
  <div class="group"><div class="row"><label for="fd_l">${esc(t('headTitle'))}</label><input id="fd_l" data-pk="label" value="${esc(f.label||'')}" maxlength="80" placeholder="${esc(t('headPh'))}" autocomplete="off"><span class="small mute" style="font-weight:400">${esc(t('headH'))}</span></div>
  <div class="row"><span class="k">${esc(t('headFor'))}</span><span class="secpick">${SECS.map(s2=>`<button data-act="frole" data-s="${s2}" class="ro-${s2}" aria-pressed="${sec===s2}"><i></i>${esc(t('sec_'+s2))}</button>`).join('')}</span></div></div>
  <div class="fdlg-f"><button class="btn d" data-act="pdel">${ic('trash')}${esc(t('del'))}</button><span style="flex:1"></span><button class="btn p" data-act="fclose">${esc(t('done2'))}</button></div></div>`;
  const inp=$('#fd_l');if(inp&&!S.fdFocused){S.fdFocused=true;setTimeout(()=>{inp.focus();inp.select()},30)}return}
 const mode=modeOf(f),sec=secOf(f);document.body.classList.add('dlg');
 const secBtns=(act)=>`<span class="secpick">${SECS.map(s=>`<button data-act="${act}" data-s="${s}" class="ro-${s}" aria-pressed="${sec===s}"><i></i>${esc(t('sec_'+s))}</button>`).join('')}</span>`;
 const mo=f.type==='check'?matchOpts(f.src):null;
 w.innerHTML=`<div class="fdlg-back" data-act="fclose"></div><div class="fdlg ro-${sec}" role="dialog" aria-modal="true" aria-labelledby="fdT">
 <div class="fdlg-h"><h2 id="fdT">${esc(t('fieldDlg'))}</h2><button class="iconbtn" data-act="fclose" aria-label="${esc(t('close'))}">✕</button></div>
 <div class="group"><div class="row"><label for="fd_l">${esc(t('fieldTitle'))}</label><input id="fd_l" data-pk="label" value="${esc(f.label||'')}" maxlength="80" placeholder="${esc(t('fieldTitlePh'))}" autocomplete="off"><span class="small mute" style="font-weight:400">${esc(t('fieldTitleH'))}</span></div></div>
 <div class="gh">${esc(t('howFilled'))}</div>
 <div class="seg wide" role="group"><button data-act="fmode" data-v="fill" aria-pressed="${mode==='fill'}">${esc(t('m_fill'))}</button><button data-act="fmode" data-v="auto" aria-pressed="${mode==='auto'}">${esc(t('m_auto'))}</button><button data-act="fmode" data-v="sig" aria-pressed="${mode==='sig'}">${esc(t('m_sig'))}</button></div>
 <p class="small mute" style="margin:6px 4px 0">${esc(t('mh_'+mode))}</p>
 ${mode==='fill'?`<div class="group" style="margin-top:12px"><div class="row"><span class="k">${esc(t('whoFills'))}</span>${secBtns('frole')}</div>
  <div class="row"><label for="fd_t">${esc(t('type'))}</label><select id="fd_t" data-pk="type">${FILL_T.map(y=>opt(y,t('pt_'+y),f.type===y)).join('')}</select></div>
  ${f.type==='select'?`<div class="row"><label for="fd_o">${esc(t('choicesL'))}</label><input id="fd_o" data-pk="opts" value="${esc((f.opts||[]).join(', '))}" placeholder="${esc(t('optsH'))}"></div>`:''}
  <div class="row inline"><label for="fd_q">${esc(t('required'))}</label><input id="fd_q" type="checkbox" class="switch" data-pk="req"${f.req?' checked':''}></div></div>
  ${f.type==='checkbox'?`<p class="small mute" style="margin:8px 4px 0">${esc(t('cbHint'))}</p>`:''}`:''}
 ${mode==='auto'?`<div class="group" style="margin-top:12px"><div class="row"><label for="fd_s">${esc(t('source'))}</label><select id="fd_s" data-pk="src">${SRC_LIST().map(([v,l])=>opt(v,l,f.src===v)).join('')}</select></div>
  <div class="row"><span class="k">${esc(t('showAs'))}</span><span class="seg wide2"><button data-act="fauto" data-v="data" aria-pressed="${f.type==='data'}">${esc(t('asText'))}</button><button data-act="fauto" data-v="check" aria-pressed="${f.type==='check'}">${esc(t('asCheck'))}</button></span></div>
  ${f.type==='check'?`<div class="row"><label for="fd_m">${esc(t('whenEq'))}</label>${mo?`<select id="fd_m" data-pk="match">${opt('',t('pick'),!f.match)}${mo.map(o=>opt(o,o,f.match===o)).join('')}</select>`:`<input id="fd_m" data-pk="match" value="${esc(f.match||'')}" maxlength="80">`}</div>
   <div class="row"><span class="k">${esc(t('markL'))}</span><span class="seg wide2"><button data-act="pmark" data-v="x" aria-pressed="${f.mark!=='circle'}">✕ ${esc(t('mk_x'))}</button><button data-act="pmark" data-v="circle" aria-pressed="${f.mark==='circle'}">◯ ${esc(t('mk_circle'))}</button></span></div>`:''}</div>`:''}
 ${mode==='sig'?`<div class="group" style="margin-top:12px"><div class="row"><span class="k">${esc(t('whoSigns'))}</span>${secBtns('frole')}</div></div>`:''}
 <div class="fdlg-f"><button class="btn d" data-act="pdel">${ic('trash')}${esc(t('del'))}</button><button class="btn" data-act="pdup">${esc(t('duplicate'))}</button><span style="flex:1"></span><button class="btn p" data-act="fclose">${esc(t('done2'))}</button></div></div>`;
 const inp=$('#fd_l');if(inp&&!S.fdFocused){S.fdFocused=true;if(f.label&&matchMedia('(pointer:coarse)').matches)return;setTimeout(()=>{inp.focus();inp.select()},30)}}
function openDlg(id){S.fedit=id;S.fdFocused=false;edSelect(id);edDialog()}
function closeDlg(){S.fedit=null;edDialog();edBoxes();edSide();prevTpl()}
// change a field's kind while keeping its place and title
function setMode(f,mode){const keep={id:f.id,page:f.page,x:f.x,y:f.y,w:f.w,h:f.h,label:f.label};const sec=secOf(f)==='auto'?(S.sec||'employe'):secOf(f);
 for(const k of Object.keys(f))delete f[k];
 if(mode==='auto')Object.assign(f,keep,{type:'data',src:'date'});else if(mode==='sig')Object.assign(f,keep,{type:'sig',src:SIG_OF[sec]});else Object.assign(f,keep,{type:'text',role:sec,req:false})}
function vTplPdf(m){S.editing=true;const T=S.tpl,pane=S.pane||'edit';
 m.innerHTML=`${navbar('go','forms')}<div class="head" style="align-items:center"><div><h1>${esc(T.name||t('newTpl'))}</h1><p class="sub">${esc(t('pdfEdH2'))}</p></div>
 <span class="seg"><button data-act="pane" data-p="edit" aria-pressed="${pane==='edit'}">${esc(t('editTab'))}</button><button data-act="pane" data-p="prev" aria-pressed="${pane==='prev'}">${esc(t('phonePrevS'))}</button></span></div>
 <div class="pdfed" data-pane="${pane}"><div class="pdfed-doc"><div class="edtools" id="edTools"></div><div id="edPages"></div></div>
 <aside class="pdfed-side"><div class="only-prev"><div class="seg" style="margin-bottom:10px">${SECS.map(s=>`<button data-act="prole" data-s="${s}" aria-pressed="${(S.prevRole||'employe')===s}">${esc(t('secS_'+s))}</button>`).join('')}</div><div class="cap" id="prevCap"></div><div class="phone"><div class="scr" id="tPrev"></div></div></div>
 <div class="only-edit" id="edSide"></div></aside></div>
 <div id="fdlgWrap"></div>
 <div class="actionbar">${S.arg?`<button class="btn d" data-act="deltpl" aria-label="${esc(t('del'))}">${ic('trash')}<span class="only-wide">${esc(t('del'))}</span></button><span style="flex:1"></span>`:''}<button class="btn" data-act="go" data-v="forms">${esc(t('cancel'))}</button><button class="btn p" data-act="savetpl">${esc(t('save'))}</button></div>`;
 mountPdf($('#edPages'),T.pdf);edPalette();edBoxes();edSide();edDialog();prevTpl()}
// suggest a title from the PDF's own text next to the box (PDFs with a text layer; a scan has none)
async function suggestLabel(f){try{const doc=await getPdf(S.tpl.pdf.fileId),page=await doc.getPage((f.page||0)+1),vp=page.getViewport({scale:1}),tc=await page.getTextContent();
 const items=tc.items.filter(it=>String(it.str||'').trim().length>1).map(it=>{const [x,y]=vp.convertToViewportPoint(it.transform[4],it.transform[5]);return{s:it.str.trim().replace(/\s*:\s*$/,''),x:x/vp.width,y:y/vp.height,w:(it.width||0)/vp.width}});
 const cy=f.y+f.h/2;let best=null,bd=1e9;
 for(const it of items){const dy=Math.abs(it.y-.006-cy),right=it.x+it.w;
  if(dy<.02&&right<=f.x+.01){const d=f.x-right+dy*3;if(d<bd){bd=d;best=it}}
  else if(it.y<f.y+.004&&f.y-it.y<.035&&it.x<f.x+f.w&&right>f.x-.02){const d=(f.y-it.y)*2+.05;if(d<bd){bd=d;best=it}}}
 return best?best.s.slice(0,80):''}catch(e){return''}}
// direct manipulation on the page: draw a new box, move a box (keeping the grab offset), resize from the corner
let drag=null;
document.addEventListener('pointerdown',e=>{const pgEl=e.target.closest('#edPages .pg');if(!pgEl||!S.tpl)return;const r=pgEl.getBoundingClientRect(),i=+pgEl.dataset.pg;
 const fx=(e.clientX-r.left)/r.width,fy=(e.clientY-r.top)/r.height;const eb=e.target.closest('.eb');
 if(S.place){e.preventDefault();drag={mode:'new',pgEl,r,i,x0:fx,y0:fy,type:S.place,ghost:null};pgEl.setPointerCapture(e.pointerId);return}
 if(eb){e.preventDefault();const f=S.tpl.fields.find(x=>x.id===eb.dataset.fid);if(!f)return;if(S.sel!==f.id)edSelect(f.id);
  drag={mode:e.target.dataset.rz?'size':'move',f,el:eb,r,dx:fx-f.x,dy:fy-f.y,moved:false};eb.setPointerCapture(e.pointerId);return}
 if(S.sel)edSelect(null)});
document.addEventListener('pointermove',e=>{if(!drag)return;const {r}=drag;const fx=Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)),fy=Math.min(1,Math.max(0,(e.clientY-r.top)/r.height));
 if(drag.mode==='new'){if(!drag.ghost){drag.ghost=document.createElement('div');drag.ghost.className='eb ghost ro-'+(drag.type==='data'?'auto':S.sec||'employe');drag.pgEl.querySelector('.ov').appendChild(drag.ghost)}
  const x=Math.min(drag.x0,fx),y=Math.min(drag.y0,fy),w=Math.abs(fx-drag.x0),h=Math.abs(fy-drag.y0);drag.box={x,y,w,h};Object.assign(drag.ghost.style,{left:x*100+'%',top:y*100+'%',width:w*100+'%',height:h*100+'%'});return}
 const f=drag.f;if(!drag.moved&&Math.abs(fx-drag.dx-f.x)+Math.abs(fy-drag.dy-f.y)<.003)return;drag.moved=true;
 if(drag.mode==='move'){f.x=Math.min(1-f.w,Math.max(0,fx-drag.dx));f.y=Math.min(1-f.h,Math.max(0,fy-drag.dy))}else{f.w=Math.max(.008,Math.min(1-f.x,fx-f.x));f.h=Math.max(.006,Math.min(1-f.y,fy-f.y))}
 Object.assign(drag.el.style,{left:f.x*100+'%',top:f.y*100+'%',width:f.w*100+'%',height:f.h*100+'%'})});
const endDrag=async()=>{if(!drag)return;const d=drag;drag=null;
 if(d.mode==='new'){const [dw,dh]=DEF_SIZE[d.type]||[.2,.022];let b=d.box;if(!b||b.w<.006||b.h<.005)b={x:Math.min(1-dw,Math.max(0,d.x0-dw/2)),y:Math.min(1-dh,Math.max(0,d.y0-dh/2)),w:dw,h:dh};
  d.ghost?.remove();const f=newPdfField(d.type,d.i,+b.x.toFixed(4),+b.y.toFixed(4),+b.w.toFixed(4),+b.h.toFixed(4));S.tpl.fields.push(f);S.place=null;edPalette();edBoxes();
  if(d.type!=='data'&&d.type!=='sig')f.label=await suggestLabel(f);openDlg(f.id);return}
 if(d.moved){for(const k of['x','y','w','h'])d.f[k]=+d.f[k].toFixed(4)}};
document.addEventListener('pointerup',endDrag);document.addEventListener('pointercancel',endDrag);
/* reorder the phone form: drag a field by its handle in the side list (mouse or finger), or use the arrow keys on the handle */
function applyOrder(list){[...list.querySelectorAll('.frow[data-id]')].forEach((r,i)=>{const f=S.tpl.fields.find(x=>x.id===r.dataset.id);if(f)f.ord=i});prevTpl()}
document.addEventListener('pointerdown',e=>{const h=e.target.closest('[data-dh]');if(!h||!S.tpl)return;e.preventDefault();
 const row=h.closest('.frow'),list=row.parentElement;const r0=row.getBoundingClientRect();
 const D={row,list,y0:e.clientY,top0:r0.top,id:h.dataset.dh,moved:false};S.drag=D;row.classList.add('dragging');list.classList.add('sorting');try{h.setPointerCapture(e.pointerId)}catch(_){}
 const move=ev=>{const dy=ev.clientY-D.y0;if(Math.abs(dy)>3)D.moved=true;
  // keep the row under the finger; swap with a neighbour once its middle is crossed
  const sibs=[...list.querySelectorAll('.frow:not(.dragging)')];let before=null;for(const s2 of sibs){const b=s2.getBoundingClientRect();if(ev.clientY<b.top+b.height/2){before=s2;break}}
  if(before!==row.nextElementSibling||(!before&&row!==list.lastElementChild)){list.insertBefore(row,before)}
  row.style.transform='';const r=row.getBoundingClientRect();row.style.transform=`translateY(${ev.clientY-D.y0-(r.top-D.top0)}px)`;
  const sc=document.scrollingElement;if(ev.clientY<80)sc.scrollTop-=8;else if(ev.clientY>innerHeight-80)sc.scrollTop+=8};
 const up=()=>{h.removeEventListener('pointermove',move);h.removeEventListener('pointerup',up);h.removeEventListener('pointercancel',up);
  row.style.transform='';row.classList.remove('dragging');list.classList.remove('sorting');S.drag=null;
  if(D.moved){applyOrder(list);edSide();const nh=document.querySelector(`[data-dh="${D.id}"]`);nh?.closest('.frow')?.classList.add('dropped')}else{edSelect(D.id)}};
 h.addEventListener('pointermove',move);h.addEventListener('pointerup',up);h.addEventListener('pointercancel',up)});
document.addEventListener('keydown',e=>{const h=e.target.closest?.('[data-dh]');if(!h||!S.tpl||!['ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();e.stopPropagation();
 const row=h.closest('.frow'),list=row.parentElement;const sib=e.key==='ArrowUp'?row.previousElementSibling:row.nextElementSibling;if(!sib)return;
 list.insertBefore(row,e.key==='ArrowUp'?sib:sib.nextElementSibling);applyOrder(list);const id=h.dataset.dh;edSide();document.querySelector(`[data-dh="${id}"]`)?.focus()},true);
document.addEventListener('dblclick',e=>{const fr=e.target.closest('.flist .frb');if(fr){e.preventDefault();openDlg(fr.dataset.id);return}const eb=e.target.closest('#edPages .eb');if(eb){e.preventDefault();openDlg(eb.dataset.fid)}});
document.addEventListener('keydown',e=>{if(S.view!=='tpl'||S.tpl?.kind!=='pdf')return;
 if(e.key==='Escape'){if(S.fedit){closeDlg();return}if(S.place){S.place=null;edPalette();return}if(S.sel){edSelect(null);return}}
 if(S.fedit){if(e.key==='Enter'&&e.target.id==='fd_l'){e.preventDefault();closeDlg()}return}
 if(!S.sel||e.target.matches('input,textarea,select,button,[data-dh]'))return;const f=S.tpl.fields.find(x=>x.id===S.sel);if(!f)return;
 if(e.key==='Enter'){e.preventDefault();openDlg(f.id);return}
 if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();S.tpl.fields=S.tpl.fields.filter(x=>x!==f);S.sel=null;edBoxes();edSide();return}
 if(f.type==='head')return;const st=e.shiftKey?.01:.002;const mv={ArrowLeft:['x',-st],ArrowRight:['x',st],ArrowUp:['y',-st],ArrowDown:['y',st]}[e.key];if(!mv)return;e.preventDefault();f[mv[0]]=+Math.min(1-f[mv[0]==='x'?'w':'h'],Math.max(0,f[mv[0]]+mv[1])).toFixed(4);edBoxes()});
async function uploadPdf(file,mode){if(!file)return;if(file.type&&file.type!=='application/pdf'){toast(t('e_pdf_invalid'));return}if(file.size>12e6){toast(t('pdfTooBig'));return}
 toast(t('uploading'));try{const r=await fetch('/api/files',{method:'POST',headers:{'Content-Type':'application/pdf','X-File-Name':encodeURIComponent(file.name||'')},body:file,credentials:'same-origin'});const j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(j.error),{code:j.error});
  const pdf={fileId:j.id,pages:j.pages};
  if(mode==='replace'&&S.tpl){S.tpl.pdf=pdf;S.tpl.fields.forEach(f=>{if((f.page||0)>=pdf.pages.length)f.page=pdf.pages.length-1});S.fedit=null;vTplPdf($('#main'));toast(t('pdfReplaced'));return}
  go('tpl');S.sec='employe';S.tpl={kind:'pdf',name:String(file.name||'').replace(/\.pdf$/i,'').replace(/^[0-9a-f]{8}-/,'').replace(/[_]+/g,' ').trim().slice(0,80),desc:'',active:true,fields:[],pdf};S.place=null;render()}catch(e){toast(errMsg(e))}}
// employee / coordinator / director: inputs for the fields of their role
function fieldInput(f,val,prefix){const id=prefix+f.id,rq=f.req?' required':'';
 if(f.type==='textarea')return`<textarea id="${id}" data-rf="${esc(f.id)}"${rq} maxlength="1000">${esc(val||'')}</textarea>`;
 if(f.type==='select')return`<select id="${id}" data-rf="${esc(f.id)}"${rq}>${opt('','—',!val)}${(f.opts||[]).map(o=>opt(o,o,val===o)).join('')}</select>`;
 if(f.type==='checkbox')return`<input type="checkbox" class="switch" id="${id}" data-rf="${esc(f.id)}"${val?' checked':''}>`;
 return`<input id="${id}" data-rf="${esc(f.id)}" type="${f.type==='number'?'number':f.type==='date'?'date':f.type==='time'?'time':'text'}" value="${esc(val||'')}"${rq} maxlength="300">`}
function roleFieldsHtml(x,role){const fs=FM.fieldsFor(x.tplFields,role);if(!fs.length)return'';const v=x.values||{};
 return FM.formGroups(x.tplFields,role).map(g=>`${g.title?`<div class="gh" style="margin-top:12px">${esc(g.title)}</div>`:''}${g.fields.length?`<div class="group" style="margin:${g.title?'0 0 12px':'12px 0'}">${g.fields.map(f=>f.type==='checkbox'?`<div class="row inline"><label for="rf_${esc(f.id)}">${esc(f.label)}${f.req?' <span class="req">*</span>':''}</label>${fieldInput(f,v[f.id],'rf_')}</div>`:`<div class="row"><label for="rf_${esc(f.id)}">${esc(f.label)}${f.req?' <span class="req">*</span>':''}</label>${fieldInput(f,v[f.id],'rf_')}</div>`).join('')}</div>`:''}`).join('')}
function readRoleFields(x,role){const out={};let miss=null;for(const f of FM.fieldsFor(x.tplFields,role)){const el=document.getElementById('rf_'+f.id);if(!el)continue;const val=f.type==='checkbox'?el.checked:el.value.trim();out[f.id]=val;if(f.req&&f.type!=='checkbox'&&!val&&!miss)miss=f.label}return{values:out,miss}}
function pdfSheetView(x){return`<div class="card flush pdfcard"><div id="shPdf"></div></div><div class="filters" style="margin-top:10px"><a class="btn s" href="/api/sheets/${esc(x.id)}/pdf" target="_blank" rel="noopener">${ic('forms')}${esc(t('openPdf'))}</a><a class="btn s" href="/api/sheets/${esc(x.id)}/pdf?dl=1">${ic('dl')}${esc(t('dlPdf'))}</a></div>`}
function mountSheetPdf(x){const el=$('#shPdf');if(!el)return;mountPdf(el,x.tplPdf);paintOverlay(el,x.tplPdf,x.tplFields||[],sheetCtx(x))}
function formPreview(){const el=$('#pdfPrev');if(!el||el.hidden)return;const tp=curTpl();if(!tp.pdf)return;const u=me(),r=readSheetForm(),path=pads.padE?.path();
 if(!el.dataset.m){mountPdf(el,tp.pdf);el.dataset.m='1'}
 paintOverlay(el,tp.pdf,tp.fields||[],{...r,logo:resLogo(tp.residenceId||byId('templates',S.formTpl)?.residenceId||me()?.residenceId),hours:calcH(r.start,r.end,r.pause),empName:u.name,agency:agname(u.agencyId),sigEmp:path?{d:path,at:now()}:null})}

/* users */
function vUsers(m,u){const own=u.role==='agence_proprio',adm=u.role==='agente_admin';const list=S.data.users.filter(x=>own?(x.agencyId===u.agencyId&&x.role==='agence_employe'):adm?(x.residenceId===u.residenceId&&x.role==='employe'):x.residenceId===u.residenceId).sort((a,b)=>ROLES.indexOf(a.role)-ROLES.indexOf(b.role)||a.name.localeCompare(b.name));
 const e=S.arg?byId('users',S.arg):null;
 m.innerHTML=`<div class="head"><div><h1>${esc(own?t('emps'):adm?t('hrEmps'):t('users'))}</h1>${own?'':`<p class="sub">${esc(adm?t('r_employe'):t('staffSub'))}</p>`}</div></div>${own?asgSection(u):''}${own?`<div class="gh" style="margin-top:28px">${esc(t('empAccounts'))}</div>`:''}<div class="split usp" style="grid-template-columns:minmax(0,1fr) minmax(0,380px)">
 <div class="card">${list.length?`<div class="scroll"><table class="stack utbl"><thead><tr><th>${esc(t('name'))}</th>${own?`<th>${esc(t('residences'))}</th>`:`<th>${esc(t('role'))}</th>`}${own?`<th>${esc(t('profession'))}</th>`:''}<th></th></tr></thead><tbody>
 ${list.map((x,i)=>`${!own&&!adm&&x.role!==list[i-1]?.role?`<tr class="ugrp"><th colspan="3">${esc(t('r_'+x.role))} <span>${list.filter(y=>y.role===x.role).length}</span></th></tr>`:''}<tr><td class="nw"><b>${esc(x.name)}</b>${x.username?`<br><span class="mute small">${esc(x.username)}</span>`:''}${x.id===u.id?` <span class="mute small">(${esc(t('self'))})</span>`:''}</td>${own?`<td>${S.data.assignments.filter(a=>a.employeeId===x.id&&asgActive(a,today())).map(a=>`<span class="badge">${esc(resName(a.residenceId))}</span>`).join(' ')||'<span class="mute small">—</span>'}</td><td>${esc(x.profession||'')}</td>`:`<td class="nw">${esc(t('r_'+x.role))}</td>`}<td class="r"><button class="btn s" data-act="edituser" data-id="${esc(x.id)}">${esc(t('edit'))}</button>${x.id!==u.id?` <button class="btn s d" data-act="deluser" data-id="${esc(x.id)}">${esc(t('del'))}</button>`:''}</td></tr>`).join('')}</tbody></table></div>`:`<p class="empty">—</p>`}</div>
 <form class="card stackf" id="fUser"><h2>${esc(e?e.name:t('newU'))}</h2><label>${esc(t('name'))}<input name="name" required maxlength="80" value="${esc(e?.name||'')}"></label>
 ${own||adm?'':`<label>${esc(t('role'))}<select name="role">${[...(e?.role==='directeur'?['directeur']:[]),'coordonnateur','agent_horaire','agente_admin','chef_unite','chef_maint','employe'].map(r=>opt(r,t('r_'+r),(e?.role||'coordonnateur')===r)).join('')}</select></label>`}${own?'':hrUserFields(e,adm?'employe':e?.role||'coordonnateur')}
 ${own?`<label>${esc(t('profession'))}<select name="profession">${opt('','—',!e?.profession)}${profs().map(p=>opt(p,p,e?.profession===p)).join('')}</select></label>`:''}${own?`<label>${esc(t('phone'))}<input name="phone" type="tel" maxlength="30" value="${esc(e?.phone||'')}"></label>`:''}
 <label>${esc(t('username'))}<input name="username" required minlength="3" maxlength="30" pattern="[A-Za-z0-9._\\-]{3,30}" autocapitalize="none" autocorrect="off" spellcheck="false" value="${esc(e?.username||'')}" autocomplete="off"><span class="mute small" style="font-weight:400">${esc(t('unameH'))}</span></label>
 <label>${esc(e?t('newPw'):t('password'))}<input name="password" type="password" ${e?'':'required '}minlength="8" autocomplete="new-password" placeholder="${e?esc(t('pwKeep')):esc(t('pwMin'))}"></label>
 <p id="uErr" role="alert" style="color:var(--danger);font-weight:600;margin:0"></p>
 <div class="filters"><button class="btn p">${esc(t('save'))}</button>${e?`<button type="button" class="btn" data-act="go" data-v="users">${esc(t('cancel'))}</button>`:''}</div></form></div>`}
async function saveUser(u){const f=$('#fUser'),fd=new FormData(f),e=S.arg?byId('users',S.arg):null,err=$('#uErr');const own=u.role==='agence_proprio';
 const body={name:(fd.get('name')||'').trim(),username:(fd.get('username')||'').trim().toLowerCase(),role:own?'agence_employe':u.role==='agente_admin'?'employe':fd.get('role'),...(fd.has('hr_empNo')?{hr:{empNo:String(fd.get('hr_empNo')||'').trim(),service:String(fd.get('hr_service')||'').trim(),poste:String(fd.get('hr_poste')||'').trim(),secteur:String(fd.get('hr_secteur')||'')}}:{}),profession:fd.get('profession')||'',phone:(fd.get('phone')||'').trim(),password:fd.get('password')||''};
 if(!body.name)return;
 if((!e||body.password)&&body.password.length<8){err.textContent=t('pwMin');return}
 if(!body.password)delete body.password;
 if(await write(()=>api(e?'PUT':'POST',e?'/api/users/'+e.id:'/api/users',body),t('saved'))){S.arg=null;render()}}
/* ---------- assignments: the agency owner sends employees to residences ---------- */
function asgSection(u){const ag=byId('agencies',u.agencyId);const rs=(ag?.partnerOf||[]).map(id=>byId('residences',id)).filter(Boolean);
 const emps=S.data.users.filter(x=>x.agencyId===u.agencyId&&x.role==='agence_employe').sort((a,b)=>a.name.localeCompare(b.name));
 const e=S.asgEdit?byId('assignments',S.asgEdit):S.asgPre||null;const isEd=!!S.asgEdit;const td=today();
 const list=[...S.data.assignments].sort((a,b)=>(!asgActive(a,td))-(!asgActive(b,td))||(byId('users',a.employeeId)?.name||'').localeCompare(byId('users',b.employeeId)?.name||'')||a.from.localeCompare(b.from));
 const st=a=>a.to&&a.to<td?['past',t('asgPast')]:a.from>td?['soon',t('asgSoon')]:['now',t('asgNow')];
 return`<div class="split asgs" style="grid-template-columns:minmax(0,1fr) minmax(0,380px)"><div><div class="gh" style="margin-top:0">${esc(t('assignments'))}</div>
 ${list.length?`<div class="group">${list.map(a=>{const s2=st(a);return`<div class="row inline asgrow${s2[0]==='past'?' past':''}"><span class="asgm"><b>${esc(byId('users',a.employeeId)?.name||'—')}</b><span class="small mute">${esc(resName(a.residenceId))} · ${esc(asgDates(a))}${a.note?' · '+esc(a.note):''}</span></span><span class="asga"><span class="badge ${s2[0]==='now'?'ok':''}">${esc(s2[1])}</span><button class="btn s" data-act="asgedit" data-id="${esc(a.id)}">${esc(t('edit'))}</button><button class="btn s d" data-act="asgdel" data-id="${esc(a.id)}">${esc(t('del'))}</button></span></div>`}).join('')}</div>`:`<div class="card"><p class="empty">${esc(t('noAsg'))}</p></div>`}
 <p class="gf">${esc(t('asgH'))}</p></div>
 <form class="card stackf${S.asgPre?' hl':''}" id="fAsg"><h2>${esc(isEd?t('editAsg'):t('newAsg'))}</h2>
 ${rs.length?`<label>${esc(t('emp'))}<select name="employeeId" required>${opt('',t('pick'),!e)}${emps.map(x=>opt(x.id,x.name+(x.profession?' · '+profShort(x.profession):''),e?.employeeId===x.id)).join('')}</select></label>
 <label>${esc(t('residence'))}<select name="residenceId" required>${rs.map(r=>opt(r.id,r.name,e?.residenceId===r.id)).join('')}</select></label>
 <div class="two"><label>${esc(t('from'))}<input type="date" name="from" required value="${esc(e?.from||td)}"></label><label>${esc(t('to'))}<input type="date" name="to" value="${esc(e?.to||'')}"></label></div>
 <span class="small mute">${esc(t('asgToH'))}</span>
 <label>${esc(t('note'))}<input name="note" maxlength="200" value="${esc(e?.note||'')}" placeholder="${esc(t('asgNotePh'))}"></label>
 <div class="filters" style="margin:0"><button class="btn p">${esc(isEd?t('save'):t('assignBtn'))}</button>${e?`<button type="button" class="btn" data-act="asgcancel">${esc(t('cancel'))}</button>`:''}</div>`:`<p class="mute">${esc(t('noPartnerRes'))}</p>`}</form></div>`}

/* the employee: where they are assigned */
function myAsgCard(u){const td=today();const list=S.data.assignments.filter(a=>!a.to||a.to>=td).sort((a,b)=>a.from.localeCompare(b.from));
 if(!list.length)return`<div class="card asgcard"><b>${esc(t('noAsgEmp'))}</b><p class="small mute" style="margin:4px 0 0">${esc(t('noAsgEmpH'))}</p></div>`;
 return`<div class="gh">${esc(t('myAsg'))}</div><div class="group" style="margin-bottom:16px">${list.map(a=>`<div class="row inline asgrow"><span class="asgm"><b>${esc(resName(a.residenceId))}</b><span class="small mute">${esc(asgDates(a))}${a.note?' · '+esc(a.note):''}</span></span>${asgActive(a,td)?`<button class="btn s p" data-act="fillres" data-id="${esc(a.residenceId)}">${esc(t('fillHere'))}</button>`:`<span class="badge">${esc(t('asgSoon'))}</span>`}</div>`).join('')}</div>`}

/* ---------- availability ---------- */
const SLOTS=['jour','soir','nuit'];
const addDays=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return ymd(d)};
const dowOf=s=>pd(s).getDay();
/* what an employee said for one date: the date's exception, else the weekly pattern */
function effAvail(av,d){av=av||{};const x=av.dates?.[d];if(x)return{slots:x.off?[]:x.slots||[],off:!!x.off,start:x.start||'',end:x.end||'',exc:true};return{slots:av.week?.[dowOf(d)]||[],off:false,start:'',end:'',exc:false}}
const slotChips=(e,sl)=>e.off?`<span class="avoff">${esc(t('avOff'))}</span>`:(e.slots.length||e.start)?`${e.slots.filter(x=>!sl||x===sl).map(x=>`<span class="avs s-${x}">${esc(t('sl_'+x))}</span>`).join('')}${e.start?`<span class="avs s-custom">${esc(e.start)}–${esc(e.end)}</span>`:''}`:`<span class="mute small">—</span>`;
const dayLbl=(d,o)=>pd(d).toLocaleDateString(loc(),o||{weekday:'short',day:'numeric',month:'short'});

/* the employee, on their phone */
function vAvail(m,u){S.editing=true;
 if(!S.av||S.avFor!==u.id){S.av=JSON.parse(JSON.stringify({week:{},dates:{},residences:[],note:'',...(u.avail||{})}));S.avPhone=u.phone||'';S.avFor=u.id}
 const av=S.av,td=today(),days=[...Array(14)].map((_,i)=>addDays(td,i));const order=[1,2,3,4,5,6,0];
 const dn=i=>new Date(2024,0,7+i).toLocaleDateString(loc(),{weekday:'long'});
 const rs=S.data.residences;
 m.innerHTML=`<div style="max-width:640px;margin:0 auto" class="avpage"><div class="head"><div><h1>${esc(t('myAvail'))}</h1><p class="sub">${esc(t('myAvailSub'))}</p></div></div>
 <div class="gh">${esc(t('avWeek'))}</div>
 <div class="group avweek">${order.map(d=>`<div class="row avrow"><span class="avday"><span class="lg">${esc(dn(d))}</span><span class="st">${esc(dn(d).slice(0,3))}</span></span><span class="avtg">${SLOTS.map(s=>`<button type="button" class="avb s-${s}" data-act="avw" data-d="${d}" data-s="${s}" aria-pressed="${(av.week[d]||[]).includes(s)}"><b>${esc(t('sl_'+s))}</b><small>${esc(t('slh_'+s))}</small></button>`).join('')}</span></div>`).join('')}</div>
 <div class="avquick"><button type="button" class="btn s" data-act="avq" data-q="wk">${esc(t('avQWeek'))}</button><button type="button" class="btn s" data-act="avq" data-q="all">${esc(t('avQAll'))}</button><button type="button" class="btn s" data-act="avq" data-q="none">${esc(t('avQNone'))}</button></div>
 <p class="gf">${esc(t('avWeekH'))}</p>
 <div class="gh">${esc(t('avNext'))}</div>
 <div class="group">${days.map(d=>{const e=effAvail(av,d),x=av.dates[d];const open=S.avHours===d;return`<div class="row avdate${e.exc?' exc':''}${e.off?' off':''}"><div class="avdh"><span class="avday"><b>${esc(dayLbl(d,{weekday:'short',day:'numeric'}))}</b> <span class="small mute">${esc(dayLbl(d,{month:'short'}))}</span>${e.exc?` <span class="badge">${esc(t('avChanged'))}</span>`:''}</span>
  <span class="avtg">${SLOTS.map(s=>`<button type="button" class="avb sm s-${s}" data-act="avd" data-d="${d}" data-s="${s}" aria-pressed="${!e.off&&e.slots.includes(s)}" aria-label="${esc(t('sl_'+s))}">${esc(t('sl_'+s).slice(0,1))}</button>`).join('')}<button type="button" class="avb sm off" data-act="avoff" data-d="${d}" aria-pressed="${e.off}" aria-label="${esc(t('avOff'))}">${ic('minus')}</button></span></div>
  <div class="avdx">${e.start?`<span class="avs s-custom">${esc(e.start)}–${esc(e.end)}</span>`:''}<button type="button" class="btn plain s" data-act="avhrs" data-d="${d}">${esc(e.start?t('avHoursEdit'):t('avHours'))}</button>${x?`<button type="button" class="btn plain s" data-act="avreset" data-d="${d}">${esc(t('avReset'))}</button>`:''}</div>
  ${open?`<div class="two avhin"><label>${esc(t('start'))}<input type="time" data-avh="start" value="${esc(x?.start||'')}"></label><label>${esc(t('end'))}<input type="time" data-avh="end" value="${esc(x?.end||'')}"></label></div><div class="filters" style="margin:6px 0 0"><button type="button" class="btn s p" data-act="avhok" data-d="${d}">${esc(t('ok'))}</button>${x?.start?`<button type="button" class="btn s" data-act="avhclr" data-d="${d}">${esc(t('avHoursClr'))}</button>`:''}</div>`:''}</div>`}).join('')}</div>
 <p class="gf">${esc(t('avNextH'))}</p>
 ${rs.length?`<div class="gh">${esc(t('avPref'))}</div><div class="group">${rs.map(r=>`<div class="row inline"><label for="avr_${esc(r.id)}">${esc(r.name)}</label><input type="checkbox" class="switch" id="avr_${esc(r.id)}" data-avr="${esc(r.id)}"${av.residences.includes(r.id)?' checked':''}></div>`).join('')}</div><p class="gf">${esc(t('avPrefH'))}</p>`:''}
 <div class="gh">${esc(t('avContact'))}</div><div class="group"><div class="row"><label for="avPhone">${esc(t('phone'))}</label><input id="avPhone" type="tel" inputmode="tel" maxlength="30" autocomplete="tel" value="${esc(S.avPhone)}" placeholder="514-555-0100"></div>
 <div class="row"><label for="avNote">${esc(t('avNote'))}</label><textarea id="avNote" maxlength="300" placeholder="${esc(t('avNotePh'))}">${esc(av.note||'')}</textarea></div></div>
 <div class="actionbar"><div class="sum"><span>${esc(t('avUpdated'))}</span><b>${u.avail?.updatedAt?esc(new Date(u.avail.updatedAt).toLocaleDateString(loc(),{day:'numeric',month:'short'})):'—'}</b></div><button class="btn p big" data-act="avsave">${esc(t('avSave'))}</button></div></div>`}
function avSet(d,fn){const av=S.av;const e=effAvail(av,d);const x={off:e.off,slots:[...e.slots],...(e.start?{start:e.start,end:e.end}:{})};fn(x);
 const w=av.week[dowOf(d)]||[];if(!x.off&&!x.start&&x.slots.length===w.length&&x.slots.every(s=>w.includes(s)))delete av.dates[d];else av.dates[d]=x}
function avKeepInputs(){const p=$('#avPhone'),n=$('#avNote');if(p)S.avPhone=p.value;if(n)S.av.note=n.value;document.querySelectorAll('[data-avr]').forEach(c=>{const id=c.dataset.avr,i=S.av.residences.indexOf(id);if(c.checked&&i<0)S.av.residences.push(id);if(!c.checked&&i>=0)S.av.residences.splice(i,1)})}
function avRerender(){avKeepInputs();const y=window.scrollY;vAvail($('#main'),me());window.scrollTo(0,y)}

/* the agency owner: who can I call for this date and shift? */
function vAvailOwner(m,u){const td=today();const o=S.avo=S.avo||{start:td,day:td,slot:'',prof:''};
 const days=[...Array(7)].map((_,i)=>addDays(o.start,i));if(!days.includes(o.day))o.day=days[0];
 const emps=S.data.users.filter(x=>x.agencyId===u.agencyId&&x.role==='agence_employe'&&(!o.prof||x.profession===o.prof)).sort((a,b)=>a.name.localeCompare(b.name));
 const asgOn=(e,d)=>S.data.assignments.filter(a=>a.employeeId===e.id&&asgActive(a,d));
 const fits=(e,d)=>{const x=effAvail(e.avail,d);return!x.off&&(o.slot?x.slots.includes(o.slot):(x.slots.length>0||!!x.start))};
 const ps=[...new Set(S.data.users.filter(x=>x.agencyId===u.agencyId&&x.role==='agence_employe').map(x=>x.profession).filter(Boolean))].sort();
 const avl=emps.filter(e=>fits(e,o.day)),rest=emps.filter(e=>!fits(e,o.day));
 const card=e=>{const x=effAvail(e.avail,o.day),as=asgOn(e,o.day),pref=(e.avail?.residences||[]).filter(r=>byId('residences',r));const ok=fits(e,o.day);
  return`<div class="row avemp${ok?'':' na'}"><div class="aveh"><span class="asgm"><b>${esc(e.name)}</b><span class="small mute">${esc(e.profession?profShort(e.profession):'')}${e.phone?' · '+esc(e.phone):''}</span></span><span class="avchips">${slotChips(x,'')}</span></div>
  ${pref.length||as.length||e.avail?.note?`<div class="small mute avmeta">${as.length?`<span>${esc(t('avAssigned'))} <b>${esc(as.map(a=>resName(a.residenceId)).join(', '))}</b></span>`:''}${pref.length?`<span>${esc(t('avPrefers'))} ${esc(pref.map(resName).join(', '))}</span>`:''}${e.avail?.note?`<span>« ${esc(e.avail.note)} »</span>`:''}</div>`:''}
  ${ok?`<div class="avact">${e.phone?`<a class="btn s" href="tel:${esc(e.phone.replace(/[^0-9+]/g,''))}">${ic('phone')}${esc(t('call'))}</a>`:`<span class="small mute">${esc(t('noPhone'))}</span>`}<button type="button" class="btn s p" data-act="avassign" data-id="${esc(e.id)}">${esc(t('assignBtn'))}</button></div>`:''}</div>`};
 m.innerHTML=`<div class="head"><div><h1>${esc(t('avail'))}</h1><p class="sub">${esc(t('availSub'))}</p></div></div>
 <div class="filters avfilt"><div class="seg" role="group">${['',...SLOTS].map(s=>`<button type="button" data-act="avslot" data-s="${s}" aria-pressed="${o.slot===s}">${esc(s?t('sl_'+s):t('avAny'))}</button>`).join('')}</div>
 <select data-avf="prof" aria-label="${esc(t('profession'))}">${opt('',t('allProfs'),!o.prof)}${ps.map(p=>opt(p,profShort(p),o.prof===p)).join('')}</select>
 <span class="avnav"><button type="button" class="iconbtn" data-act="avwk" data-n="-7" aria-label="${esc(t('prevWeek'))}">${ic('back')}</button><button type="button" class="btn s" data-act="avwk" data-n="0">${esc(t('todayL'))}</button><button type="button" class="iconbtn fwd" data-act="avwk" data-n="7" aria-label="${esc(t('nextWeek'))}">${ic('back')}</button></span></div>
 <div class="avstrip" role="group">${days.map(d=>{const n=emps.filter(e=>fits(e,d)).length;return`<button type="button" data-act="avday" data-d="${d}" aria-pressed="${d===o.day}"><span>${esc(dayLbl(d,{weekday:'short'}))}</span><b>${esc(pd(d).getDate())}</b><small>${n} ${esc(t('avN'))}</small></button>`}).join('')}</div>
 <div class="card flush avgridc"><table class="avgrid"><thead><tr><th>${esc(t('emp'))}</th>${days.map(d=>`<th class="${d===o.day?'sel':''}${d===td?' td':''}">${esc(dayLbl(d,{weekday:'short',day:'numeric'}))}</th>`).join('')}</tr></thead><tbody>
 ${emps.map(e=>`<tr><th><b>${esc(e.name)}</b><span class="small mute">${esc(e.profession?profShort(e.profession):'')}</span></th>${days.map(d=>{const x=effAvail(e.avail,d),as=asgOn(e,d);return`<td class="${d===o.day?'sel':''}${fits(e,d)?' ok':''}" data-act="avday" data-d="${d}">${slotChips(x,o.slot)}${as.length?`<span class="avres" title="${esc(as.map(a=>resName(a.residenceId)).join(', '))}">${esc(as.map(a=>resName(a.residenceId).replace(/^Résidence\s+/,'').slice(0,12).trim()).join(', '))}</span>`:''}</td>`}).join('')}</tr>`).join('')||`<tr><td colspan="8" class="empty">${esc(t('noEmps'))}</td></tr>`}
 </tbody></table></div>
 <div class="gh">${esc(t('avOn'))} ${esc(dayLbl(o.day,{weekday:'long',day:'numeric',month:'long'}))}${o.slot?' · '+esc(t('sl_'+o.slot)):''} <span class="badge ok">${avl.length}</span></div>
 ${avl.length?`<div class="group">${avl.map(card).join('')}</div>`:`<div class="card"><p class="empty">${esc(t('avNone'))}</p></div>`}
 ${rest.length?`<div class="gh">${esc(t('avNotAvail'))}</div><div class="group">${rest.map(card).join('')}</div>`:''}
 <p class="gf">${esc(t('availH'))}</p>`}

/* ---------- platform administrator: agencies ---------- */
function vAgAdmin(m,u){const ags=[...S.data.agencies].sort((a,b)=>a.name.localeCompare(b.name));
 const owners=id=>S.data.users.filter(x=>x.role==='agence_proprio'&&x.agencyId===id);
 m.innerHTML=`<div class="head"><div><h1>${esc(t('agencies'))}</h1><p class="sub">${esc(t('agAdminSub'))}</p></div></div><div class="split" style="grid-template-columns:minmax(0,1fr) minmax(0,380px)"><div>
 <div class="group">${ags.map(a=>{const ow=owners(a.id);return`<div class="row inline asgrow"><span class="lgrow">${logoThumb(a.logo)}<span class="asgm"><b>${esc(a.name)}</b><span class="small mute">${ow.length?esc(t('ownerL'))+' '+esc(ow.map(x=>x.name+' ('+x.username+')').join(', ')):`<span class="warnt">${esc(t('noOwner'))}</span>`}${a.phone?' · '+esc(a.phone):''}</span><span class="small mute">${a.partnerOf.length?esc(t('worksAt'))+' '+esc(a.partnerOf.map(resName).join(', ')):esc(t('noResYet'))}</span>${logoBtns('ag',a.id,a.logo)}</span>
 </span><span class="asga"><span class="small mute">${a.employees} ${esc(t('staffN'))}</span>${ow.length?'':`<button class="btn s" data-act="addowner" data-id="${esc(a.id)}">${esc(t('addOwner'))}</button>`}${!ow.length&&!a.employees?`<button class="btn s d" data-act="agadel" data-id="${esc(a.id)}">${esc(t('del'))}</button>`:''}</span></div>`}).join('')||`<div class="row"><span class="mute">${esc(t('noAg'))}</span></div>`}</div>
 <p class="gf">${esc(t('agAdminH'))} ${esc(t('lgAgH'))}</p></div>
 ${S.ownerFor?`<form class="card stackf hl" id="fOwner"><h2>${esc(t('addOwner'))}</h2><p class="small mute" style="margin:0">${esc(byId('agencies',S.ownerFor)?.name||'')}</p>${acctFields('o')}<div class="filters" style="margin:0"><button class="btn p">${esc(t('create'))}</button><button type="button" class="btn" data-act="ownercancel">${esc(t('cancel'))}</button></div></form>`:
 `<form class="card stackf" id="fAgNew"><h2>${esc(t('newAg'))}</h2><label>${esc(t('agName'))}<input name="name" required maxlength="80"></label><label>${esc(t('phone'))}<input name="phone" type="tel" maxlength="30"></label><label>${esc(t('email'))}<input name="email" type="email" maxlength="120"></label>
 <div class="gh" style="margin:6px 0 0">${esc(t('agOwnerAcct'))}</div>${acctFields('o')}<p class="small mute" style="margin:0">${esc(t('agNewH'))}</p><button class="btn p">${esc(t('createAg'))}</button></form>`}</div>`}
const acctFields=p=>`<label>${esc(t('name'))}<input name="${p}name" required maxlength="80"></label><label>${esc(t('username'))}<input name="${p}user" required minlength="3" maxlength="30" pattern="[A-Za-z0-9._\\-]{3,30}" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="off"></label><label>${esc(t('password'))}<input name="${p}pw" type="password" required minlength="8" autocomplete="new-password" placeholder="${esc(t('pwMin'))}"></label>`;

/* ---------- the residence's schedule: who the agencies send, day by day ---------- */
function vPlanning(m,u){const td=today();const o=S.pl=S.pl||{start:td,day:td};const days=[...Array(7)].map((_,i)=>addDays(o.start,i));if(!days.includes(o.day))o.day=days[0];
 const on=d=>S.data.assignments.filter(a=>asgActive(a,d));
 const empIds=[...new Set(S.data.assignments.filter(a=>days.some(d=>asgActive(a,d))).map(a=>a.employeeId))];
 const emps=empIds.map(id=>byId('users',id)).filter(Boolean).sort((a,b)=>agname(a.agencyId).localeCompare(agname(b.agencyId))||a.name.localeCompare(b.name));
 const sheetOf=(e,d)=>S.data.sheets.find(s=>s.employeeId===e.id&&s.date===d);
 const dayList=on(o.day).map(a=>({a,e:byId('users',a.employeeId)})).filter(x=>x.e);
 const byAg={};dayList.forEach(x=>(byAg[x.e.agencyId]=byAg[x.e.agencyId]||[]).push(x));
 m.innerHTML=`<div class="head"><div><h1>${esc(t('planning'))}</h1><p class="sub">${esc(S.settings?.name||'')} · ${esc(t('planSub'))}</p></div></div>
 <div class="filters avfilt"><span class="avnav" style="margin-left:0"><button type="button" class="iconbtn" data-act="plwk" data-n="-7" aria-label="${esc(t('prevWeek'))}">${ic('back')}</button><button type="button" class="btn s" data-act="plwk" data-n="0">${esc(t('todayL'))}</button><button type="button" class="iconbtn fwd" data-act="plwk" data-n="7" aria-label="${esc(t('nextWeek'))}">${ic('back')}</button></span><b>${esc(dayLbl(days[0],{day:'numeric',month:'short'}))} – ${esc(dayLbl(days[6],{day:'numeric',month:'short',year:'numeric'}))}</b></div>
 <div class="avstrip" role="group">${days.map(d=>`<button type="button" data-act="plday" data-d="${d}" aria-pressed="${d===o.day}"><span>${esc(dayLbl(d,{weekday:'short'}))}</span><b>${esc(pd(d).getDate())}</b><small>${on(d).length} ${esc(nt('planN',on(d).length))}</small></button>`).join('')}</div>
 <div class="card flush avgridc"><table class="avgrid"><thead><tr><th>${esc(t('emp'))}</th>${days.map(d=>`<th class="${d===o.day?'sel':''}${d===td?' td':''}">${esc(dayLbl(d,{weekday:'short',day:'numeric'}))}</th>`).join('')}</tr></thead><tbody>
 ${emps.map(e=>`<tr><th><b>${esc(e.name)}</b><span class="small mute">${esc(agname(e.agencyId))}${e.profession?' · '+esc(profShort(e.profession)):''}</span></th>${days.map(d=>{const a=S.data.assignments.find(x=>x.employeeId===e.id&&asgActive(x,d)),s=sheetOf(e,d);return`<td class="${d===o.day?'sel':''}${a?' ok':''}" data-act="plday" data-d="${d}">${a?`<span class="avs s-jour">${esc(t('planned'))}</span>`:'<span class="mute small">—</span>'}${s?`<span class="plsheet">${chip(s.status)} ${esc(fh(s.hours))}</span>`:''}</td>`}).join('')}</tr>`).join('')||`<tr><td colspan="8" class="empty">${esc(t('planNone'))}</td></tr>`}
 </tbody></table></div>
 <div class="gh">${esc(t('planOn'))} ${esc(dayLbl(o.day,{weekday:'long',day:'numeric',month:'long'}))} <span class="badge ok">${dayList.length}</span></div>
 ${dayList.length?Object.entries(byAg).map(([aid,xs])=>{const ag=byId('agencies',aid);return`<div class="group" style="margin-bottom:14px"><div class="row inline plag"><span class="asgm"><b>${esc(ag?.name||agname(aid))}</b><span class="small mute">${xs.length} ${esc(nt('planN',xs.length))}${ag?.phone?' · '+esc(ag.phone):''}</span></span>${ag?.phone?`<a class="btn s" href="tel:${esc(ag.phone.replace(/[^0-9+]/g,''))}">${ic('phone')}${esc(t('callAg'))}</a>`:''}</div>
 ${xs.map(({a,e})=>{const s=sheetOf(e,o.day);return`<div class="row inline asgrow"><span class="asgm"><b>${esc(e.name)}</b><span class="small mute">${esc(e.profession||'')} · ${esc(asgDates(a))}${a.note?' · '+esc(a.note):''}</span></span><span class="asga">${s?`<button class="btn plain s" data-act="open" data-id="${esc(s.id)}">${chip(s.status)} ${esc(fh(s.hours))}</button>`:`<span class="small mute">${esc(o.day<=td?t('planNoSheet'):t('planUpcoming'))}</span>`}</span></div>`}).join('')}</div>`}).join(''):`<div class="card"><p class="empty">${esc(t('planDayNone'))}</p></div>`}
 <p class="gf">${esc(t('planH'))}</p>`}

/* ---------- end-of-shift presence code (coordinator's screen) ---------- */
async function codeFetch(){try{const d=await api('GET','/api/me/code');S.code={...d,skew:Date.now()-new Date(d.now).getTime()}}catch(e){S.code={err:true}}}
function vCode(m,u){const c=S.code;
 if(!c||(c.expiresAt&&new Date(c.expiresAt).getTime()+(c.skew||0)<=Date.now())){m.innerHTML=`<div class="codepage"><p class="mute">${esc(t('loading'))}</p></div>`;codeFetch().then(()=>{if(S.view==='code')vCode($('#main'),me())});return}
 if(c.err){m.innerHTML=`<div class="codepage"><div class="card"><p class="empty">${esc(t('err'))}</p></div></div>`;return}
 m.innerHTML=`<div class="codepage"><div class="head"><div><h1>${esc(t('codeT'))}</h1><p class="sub">${esc(S.settings?.name||'')} · ${esc(u.name)}</p></div></div>
 <div class="card codecard"><p class="small mute" style="margin:0">${esc(t('codeYours'))}</p>
 <div class="codedig" id="codeDig" aria-live="polite" aria-label="${esc(c.code.split('').join(' '))}">${c.code.slice(0,3)}<span></span>${c.code.slice(3)}</div>
 <div class="codebar"><i id="codeBar"></i></div><p class="codecd"><span id="codeCd">—</span> ${esc(t('codeLeft'))}</p></div>
 <div class="group" style="margin-top:18px"><div class="row inline"><span>${esc(t('codeStep1'))}</span></div><div class="row inline"><span>${esc(t('codeStep2'))}</span></div><div class="row inline"><span>${esc(t('codeStep3'))}</span></div></div>
 <p class="gf">${esc(t('codeH'))}</p></div>`;codeTick()}
function codeTick(){const c=S.code;if(S.view!=='code'||!c||!c.expiresAt)return;const left=new Date(c.expiresAt).getTime()+(c.skew||0)-Date.now();
 if(left<=0){S.code=null;vCode($('#main'),me());return}
 const cd=$('#codeCd'),bar=$('#codeBar');if(cd){const s2=Math.ceil(left/1000);cd.textContent=Math.floor(s2/60)+':'+String(s2%60).padStart(2,'0')}if(bar)bar.style.width=(100*left/c.window).toFixed(2)+'%'}
setInterval(codeTick,1000);

/* ---------- residences on the platform (administrator) ---------- */
async function vResidences(m,u){m.innerHTML=`<div class="head"><div><h1>${esc(t('residences'))}</h1><p class="sub">${esc(t('resSub'))}</p></div></div><div class="split" style="grid-template-columns:minmax(0,1fr) minmax(0,380px)"><div id="resList"><p class="mute">${esc(t('loading'))}</p></div>
 <form class="card stackf" id="fRes"><h2>${esc(t('newRes'))}</h2><label>${esc(t('resName'))}<input name="name" required maxlength="80"></label><label>${esc(t('address'))}<input name="address" maxlength="200"></label>
 <div class="gh" style="margin:6px 0 0">${esc(t('resDir'))}</div><label>${esc(t('name'))}<input name="dname" required maxlength="80"></label>
 <label>${esc(t('username'))}<input name="duser" required minlength="3" maxlength="30" autocapitalize="none" autocorrect="off" spellcheck="false"></label>
 <label>${esc(t('password'))}<input name="dpw" type="password" required minlength="8" autocomplete="new-password" placeholder="${esc(t('pwMin'))}"></label>
 <p class="small mute" style="margin:0">${esc(t('resNewH'))}</p><button class="btn p">${esc(t('createRes'))}</button></form></div>`;
 try{const d=await api('GET','/api/residences');const el=$('#resList');if(!el)return;
  el.innerHTML=`<div class="group">${d.residences.map(r=>`<div class="row inline asgrow"><span class="lgrow">${logoThumb(r.logo)}<span class="asgm"><b>${esc(r.name)}${r.id===u.residenceId?` <span class="badge ok">${esc(t('yours'))}</span>`:''}</b><span class="small mute">${esc(r.address||'')}${r.address?' · ':''}${esc(t('dirL'))} ${esc(r.directors||'—')}</span>${logoBtns('res',r.id,r.logo)}<label class="small fsw"><input type="checkbox" data-feat="${esc(r.id)}"${r.features?.horaire?' checked':''}> ${esc(t('featHor'))}</label><label class="small fsw orgsel">${esc(t('orgL'))} <select data-resorg="${esc(r.id)}">${opt('',t('orgNone'),!r.orgId)}${(S.data.orgs||[]).map(o=>opt(o.id,o.name,r.orgId===o.id)).join('')}</select></label></span></span><span class="asga"><span class="small mute resn">${r.staff} ${esc(t('staffN'))} · ${r.agencies} ${esc(t('agN'))} · ${r.sheets} ${esc(t('sheetsN'))}</span></span></div>`).join('')}</div><p class="gf">${esc(t('lgResH'))} ${esc(t('lgFmt'))}</p>${orgAdmin()}`}
 catch(e){const el=$('#resList');if(el)el.innerHTML=`<p class="empty">${esc(t('err'))}</p>`}}

/* ---------- agencies: marketplace (director) ---------- */
const listedRate=(a,p)=>a?.rates?.[p];
const agreedRate=(a,p)=>a?.agreed?.[p];
const effRate=(a,p)=>agreedRate(a,p)??listedRate(a,p);
const profShort=p=>{const m=String(p).match(/\(([A-Z0-9]{2,6})\)\s*$/);return m?m[1]:String(p)};
const AGC=['#c2185b','#3756a8','#18804f','#a35a00','#6b3fa0','#00838f','#8d4b2f'];
function agAvatar(a,big){const pr=a?.profile||{};const sz=big?' big':'';if(pr.logo)return`<span class="agav${sz}"><img src="${esc(pr.logo)}" alt=""></span>`;
 let h=0;for(const ch of String(a?.name||''))h=(h*31+ch.charCodeAt(0))>>>0;const ini=String(a?.name||'?').split(/\s+/).filter(w=>/^[A-Za-zÀ-ÿ]/.test(w)).slice(0,2).map(w=>w[0].toUpperCase()).join('');
 return`<span class="agav${sz}" style="--ac:${AGC[h%AGC.length]}">${esc(ini||'?')}</span>`}
const rateTxt=n=>n==null?'—':money(n);
function agStats(id){const [a]=range('30');const sh=S.data.sheets.filter(x=>x.agencyId===id);const r=sh.filter(x=>x.date>=a);
 return{emps:S.data.users.filter(x=>x.agencyId===id&&x.role==='agence_employe').length,shifts:r.length,hours:r.filter(x=>isAppr(x.status)).reduce((s,x)=>s+(+x.hours||0),0),
  billed:S.data.invoices.filter(v=>v.agencyId===id&&['approuvee','payee'].includes(v.status)).reduce((s,v)=>s+v.total,0),all:sh.length}}
function mkState(){if(!S.mk)S.mk={tab:'mine',prof:profs()[0],sort:'price',region:'',q:''};if(!profs().includes(S.mk.prof))S.mk.prof=profs()[0];return S.mk}
function mkList(){const k=mkState(),q=k.q.trim().toLowerCase();
 let l=S.data.agencies.filter(a=>(k.tab==='mine'?a.partner:k.tab==='find'?!a.partner:true)&&(!k.region||(a.profile?.regions||[]).includes(k.region))&&(!q||(a.name+' '+(a.profile?.regions||[]).join(' ')+' '+(a.profile?.about||'')).toLowerCase().includes(q)));
 const r=a=>effRate(a,k.prof);
 l.sort((x,y)=>k.sort==='name'?x.name.localeCompare(y.name):(r(x)==null)-(r(y)==null)||(r(x)??0)-(r(y)??0)||x.name.localeCompare(y.name));
 return l}
function agCard(a,minR){const k=S.mk,pr=a.profile||{},st=agStats(a.id),r=effRate(a,k.prof),ag=agreedRate(a,k.prof),li=listedRate(a,k.prof);
 const others=profs().filter(p=>p!==k.prof&&effRate(a,p)!=null);
 return`<article class="agc${a.partner?' on':''}"><button class="agc-hit" data-act="go" data-v="agency" data-id="${esc(a.id)}" aria-label="${esc(t('seeProfile'))} ${esc(a.name)}"></button>
 <div class="agc-h">${agAvatar(a)}<div class="agc-t"><h3>${esc(a.name)}</h3><p>${esc((pr.regions||[]).join(' · ')||t('noRegion'))}</p></div>${a.partner?`<span class="badge ok">${ic('check')}${esc(t('partner'))}</span>`:''}</div>
 <div class="agc-rate"><span class="k">${esc(profShort(k.prof))}</span><span class="v"><b>${r==null?'—':esc(money(r))}</b>${r==null?`<span class="mute small">${esc(t('notOffered'))}</span>`:'<span class="u">/ h</span>'}</span>${r!=null&&minR!=null&&r<=minR?`<span class="badge best">${esc(t('lowest'))}</span>`:''}</div>
 ${ag!=null&&li!=null&&ag!==li?`<p class="agc-note">${esc(t('agreedVs').replace('{a}',money(ag)).replace('{l}',money(li)))}</p>`:''}
 ${others.length?`<ul class="agc-rates">${others.slice(0,5).map(p=>`<li><span>${esc(profShort(p))}</span><b>${esc(money(effRate(a,p)))}</b></li>`).join('')}</ul>`:''}
 <div class="agc-meta">${pr.avail247?`<span>${esc(t('avail247'))}</span>`:''}${pr.notice?`<span>${esc(t('noticeS').replace('{n}',pr.notice))}</span>`:''}${a.partner?`<span>${st.emps} ${esc(t('empsS'))}</span><span>${esc(fh(st.hours))} · 30 j</span>`:''}</div>
 <div class="agc-f">${a.partner?`<button class="btn s" data-act="go" data-v="agency" data-id="${esc(a.id)}">${esc(t('seeProfile'))}</button>`:`<button class="btn s p" data-act="agpartner" data-id="${esc(a.id)}" data-on="1">${ic('new')}${esc(t('addToRes'))}</button><button class="btn s" data-act="go" data-v="agency" data-id="${esc(a.id)}">${esc(t('seeProfile'))}</button>`}</div></article>`}
function agCompare(list){const ps=profs();if(!list.length)return`<p class="empty">${esc(t('noAgFound'))}</p>`;
 return`<div class="card cmpw"><div class="scroll"><table class="cmp"><thead><tr><th>${esc(t('profession'))}</th>${list.map(a=>`<th><button class="cmph" data-act="go" data-v="agency" data-id="${esc(a.id)}">${agAvatar(a)}<span>${esc(a.name)}</span>${a.partner?`<i class="dot" title="${esc(t('partner'))}"></i>`:''}</button></th>`).join('')}</tr></thead>
 <tbody>${ps.map(p=>{const vals=list.map(a=>effRate(a,p));const nums=vals.filter(v=>v!=null);const mn=nums.length?Math.min(...nums):null;const avg=nums.length?nums.reduce((s,v)=>s+v,0)/nums.length:null;
  return`<tr${S.mk.prof===p?' class="sel"':''}><th scope="row"><b>${esc(profShort(p))}</b>${profShort(p)!==p?`<span class="mute small">${esc(p)}</span>`:''}${avg!=null?`<span class="mute small">${esc(t('avgL'))} ${esc(money(avg))}</span>`:''}</th>${vals.map(v=>`<td class="r${v!=null&&v===mn&&nums.length>1?' best':''}">${v==null?'<span class="mute">—</span>':esc(money(v))}</td>`).join('')}</tr>`}).join('')}</tbody></table></div></div>
 <p class="gf">${esc(t('cmpH'))}</p>`}
function vAgencies(m,u){const k=mkState();const list=mkList();const all=S.data.agencies;
 const regions=[...new Set(all.flatMap(a=>a.profile?.regions||[]))].sort((a,b)=>a.localeCompare(b));
 const nums=list.map(a=>effRate(a,k.prof)).filter(v=>v!=null);const minR=nums.length>1?Math.min(...nums):null;
 const cnt=on=>all.filter(a=>!!a.partner===on).length;
 m.innerHTML=`<div class="head"><div><h1>${esc(t('agencies'))}</h1><p class="sub">${esc(t('mkSub'))}</p></div></div><p class="gf" style="margin:-8px 4px 14px">${esc(t('agMissingH'))}</p>
 <div class="seg mktabs" role="tablist"><button data-act="mktab" data-v="mine" aria-pressed="${k.tab==='mine'}">${esc(t('mkMine'))} <span class="mute">${cnt(true)}</span></button><button data-act="mktab" data-v="find" aria-pressed="${k.tab==='find'}">${esc(t('mkFind'))} <span class="mute">${cnt(false)}</span></button><button data-act="mktab" data-v="cmp" aria-pressed="${k.tab==='cmp'}">${esc(t('mkCmp'))}</button></div>
 <div class="filters mkf"><label class="mkprof"><span>${esc(t('cmpFor'))}</span><select data-mk="prof">${profs().map(p=>opt(p,p,k.prof===p)).join('')}</select></label>
 ${k.tab!=='cmp'?`<select data-mk="sort" aria-label="${esc(t('sortL'))}">${opt('price',t('sortPrice'),k.sort==='price')}${opt('name',t('sortName'),k.sort==='name')}</select>`:''}
 <select data-mk="region" aria-label="${esc(t('region'))}">${opt('',t('allRegions'),!k.region)}${regions.map(r=>opt(r,r,k.region===r)).join('')}</select>
 <input type="search" data-mk="q" value="${esc(k.q)}" placeholder="${esc(t('searchAg'))}" aria-label="${esc(t('searchAg'))}"></div>
 ${k.tab==='cmp'?agCompare(list):list.length?`<div class="agrid">${list.map(a=>agCard(a,minR)).join('')}</div>`:`<div class="emptyc">${ic('agencies')}<p>${esc(k.tab==='mine'?t('noPartners'):t('noAgFound'))}</p>${k.tab==='mine'?`<button class="btn" data-act="mktab" data-v="find">${esc(t('mkFind'))}</button>`:''}</div>`}
 <div id="agDlg"></div>`;
 if(S.agDlg)agInviteDlg()}
function agInviteDlg(){const w=$('#agDlg');if(!w)return;if(!S.agDlg){w.innerHTML='';document.body.classList.remove('dlg');return}document.body.classList.add('dlg');S.editing=true;
 w.innerHTML=`<div class="fdlg-back" data-act="agdlgx"></div><form class="fdlg" id="fInvite" role="dialog" aria-modal="true" aria-labelledby="invT">
 <div class="fdlg-h"><h2 id="invT">${esc(t('inviteAg'))}</h2><button type="button" class="iconbtn" data-act="agdlgx" aria-label="${esc(t('close'))}">✕</button></div>
 <div class="group"><div class="row"><label for="ia_n">${esc(t('agName'))}</label><input id="ia_n" name="name" required maxlength="80"></div>
 <div class="row"><div class="two"><label>${esc(t('phone'))}<input name="phone" maxlength="30" inputmode="tel"></label><label>${esc(t('email'))}<input name="email" type="email" maxlength="120"></label></div></div>
 <div class="row inline"><label for="ia_p">${esc(t('addNow'))}</label><input id="ia_p" name="partner" type="checkbox" class="switch" checked></div></div>
 <div class="gh">${esc(t('ownerAcc'))}</div><div class="group"><div class="row"><label for="ia_on">${esc(t('name'))}</label><input id="ia_on" name="oname" maxlength="80"></div>
 <div class="row"><div class="two"><label>${esc(t('username'))}<input name="ouser" maxlength="30" autocapitalize="none" autocorrect="off" spellcheck="false"></label><label>${esc(t('password'))}<input name="opw" type="password" minlength="8" autocomplete="new-password" placeholder="${esc(t('pwMin'))}"></label></div></div></div>
 <p class="gf">${esc(t('ownerAccH'))}</p>
 <div class="fdlg-f"><button type="button" class="btn" data-act="agdlgx">${esc(t('cancel'))}</button><span style="flex:1"></span><button class="btn p">${esc(t('inviteBtn'))}</button></div></form>`;
 setTimeout(()=>$('#ia_n')?.focus(),30)}

/* one agency: profile, rates (listed and agreed with the residence), stats, recent activity */
function vAgency(m,u){const a=byId('agencies',S.arg);if(!a){m.innerHTML=`${navbar('go','agencies')}<p class="empty">${esc(t('noData'))}</p>`;return}
 const pr=a.profile||{},st=agStats(a.id),ps=profs(),hasUsers=S.data.users.some(x=>x.agencyId===a.id);
 const mkAvg=p=>{const v=S.data.agencies.map(x=>listedRate(x,p)).filter(x=>x!=null);return v.length?v.reduce((s,x)=>s+x,0)/v.length:null};
 m.innerHTML=`${navbar('go','agencies')}<div class="agp-h card">${agAvatar(a,true)}<div class="agp-t"><h1>${esc(a.name)}</h1><p class="sub">${esc((pr.regions||[]).join(' · ')||t('noRegion'))}</p>
  <div class="agp-tags">${a.partner?`<span class="badge ok">${ic('check')}${esc(t('partner'))}${a.partnerSince?' · '+esc(t('since'))+' '+esc(new Date(a.partnerSince).toLocaleDateString(loc(),{month:'long',year:'numeric'})):''}</span>`:`<span class="badge">${esc(t('notPartner'))}</span>`}${pr.avail247?`<span class="badge">${esc(t('avail247'))}</span>`:''}${pr.notice?`<span class="badge">${esc(t('noticeS').replace('{n}',pr.notice))}</span>`:''}</div></div>
  <div class="agp-a">${a.partner?`<button class="btn d" data-act="agpartner" data-id="${esc(a.id)}" data-on="0">${esc(t('removeFromRes'))}</button>`:`<button class="btn p" data-act="agpartner" data-id="${esc(a.id)}" data-on="1">${ic('new')}${esc(t('addToRes'))}</button>`}</div></div>
 <div class="split agp">
 <div>
  ${a.partner?`<div class="kpis"><div class="kpi"><b>${st.emps}</b><span>${esc(t('empsL'))}</span></div><div class="kpi"><b>${st.shifts}</b><span>${esc(t('shifts30'))}</span></div><div class="kpi"><b>${esc(fh(st.hours))}</b><span>${esc(t('hours30'))}</span></div><div class="kpi"><b>${esc(money(st.billed))}</b><span>${esc(t('billedL'))}</span></div></div>`:''}
  <form id="fAgr"><div class="gh">${esc(t('ratesT'))}</div><div class="group ratest"><div class="row rth"><span>${esc(t('profession'))}</span><span>${esc(t('listedR'))}</span><span>${esc(t('agreedR'))}</span></div>
  ${ps.map((p,i)=>{const li=listedRate(a,p),ag=agreedRate(a,p),av=mkAvg(p);const d=li!=null&&av!=null?li-av:null;
   return`<div class="row rtr"><span><b>${esc(profShort(p))}</b>${profShort(p)!==p?`<span class="mute small">${esc(p)}</span>`:''}</span><span class="lr">${li==null?'<span class="mute">—</span>':`<b>${esc(money(li))}</b>${d!=null&&Math.abs(d)>=0.25?`<span class="small ${d<0?'ok':'mute'}">${d<0?'−':'+'}${esc(money(Math.abs(d)))} ${esc(t('vsAvg'))}</span>`:''}`}</span>
   <span><input type="number" inputmode="decimal" step="0.01" min="0" name="ar_${i}" value="${esc(ag??'')}" placeholder="${esc(li!=null?String(li):'—')}" aria-label="${esc(t('agreedR'))} ${esc(p)}"></span></div>`}).join('')}</div>
  <p class="gf">${esc(a.partner?t('agreedH'):t('agreedNP'))}</p><p style="margin-top:10px"><button class="btn p"${a.partner?'':' disabled'}>${esc(t('saveRates'))}</button></p></form>
  <div class="gh">${esc(t('recentAct'))}</div><div class="group" id="agAct"><div class="row"><span class="mute">${esc(t('loading'))}</span></div></div>
 </div>
 <aside class="stackf">
  <div class="card"><h3>${esc(t('aboutAg'))}</h3><p class="pre">${esc(pr.about||t('noAbout'))}</p>
  <ul class="contact">${a.phone?`<li>${ic('phone')}<a href="tel:${esc(a.phone.replace(/[^0-9+]/g,''))}">${esc(a.phone)}</a></li>`:''}${pr.email?`<li>${ic('mail')}<a href="mailto:${esc(pr.email)}">${esc(pr.email)}</a></li>`:''}${pr.website?`<li>${ic('web')}<a href="${esc(pr.website)}" target="_blank" rel="noopener noreferrer">${esc(pr.website.replace(/^https?:\/\//,''))}</a></li>`:''}</ul></div>
  ${hasUsers?`<div class="card"><h3>${esc(t('agContact'))}</h3><p class="small mute" style="margin:0">${esc(t('agOwnedH'))}</p></div>`:`<form class="card stackf" id="fAg"><h3>${esc(t('agContact'))}</h3><label>${esc(t('agName'))}<input name="name" required maxlength="80" value="${esc(a.name)}"></label><label>${esc(t('phone'))}<input name="phone" maxlength="30" value="${esc(a.phone||'')}"></label>
  <div class="filters" style="margin:0"><button class="btn">${esc(t('save'))}</button></div></form>`}
 </aside></div>`;
 actFetch({agency:a.id,limit:8}).then(d=>{const el=$('#agAct');if(el&&S.view==='agency'&&S.arg===a.id)el.innerHTML=d.items.length?d.items.map(evRow).join(''):`<div class="row"><span class="mute">${esc(t('noAct'))}</span></div>`}).catch(()=>{const el=$('#agAct');if(el)el.innerHTML=`<div class="row"><span class="mute">${esc(t('err'))}</span></div>`})}

/* the agency owner's public profile and listed rates */
function vAgProfile(m,u){const a=byId('agencies',u.agencyId);if(!a){m.innerHTML=`<p class="empty">${esc(t('noData'))}</p>`;return}S.editing=true;
 const pr=S.agLogo!==undefined?{...(a.profile||{}),logo:S.agLogo}:(a.profile||{});
 m.innerHTML=`<div class="head"><div><h1>${esc(t('agProfile'))}</h1><p class="sub">${esc(t('agProfileSub'))}</p></div></div>
 <div class="split agpf"><form id="fProf">
  <div class="gh">${esc(t('identity'))}</div><div class="group">
   <div class="row logo-row">${agAvatar({...a,profile:pr},true)}<div class="stackf" style="gap:6px"><label class="btn s" style="width:max-content">${esc(t('chooseLogo'))}<input type="file" accept="image/png,image/jpeg,image/webp" data-logo hidden></label>${pr.logo?`<button type="button" class="btn s plain" data-act="logodel">${esc(t('removeLogo'))}</button>`:''}<span class="small mute">${esc(t('logoH'))}</span></div></div>
   <div class="row"><label for="pf_n">${esc(t('agName'))}</label><input id="pf_n" name="name" required maxlength="80" value="${esc(a.name)}"></div>
   <div class="row"><label for="pf_a">${esc(t('aboutAg'))}</label><textarea id="pf_a" name="about" rows="4" maxlength="1200" placeholder="${esc(t('aboutPh'))}">${esc(pr.about||'')}</textarea></div>
   <div class="row"><label for="pf_r">${esc(t('regionsL'))}</label><input id="pf_r" name="regions" maxlength="400" value="${esc((pr.regions||[]).join(', '))}" placeholder="Montréal, Laval"><span class="small mute" style="font-weight:400">${esc(t('regionsH'))}</span></div></div>
  <div class="gh">${esc(t('contactL'))}</div><div class="group">
   <div class="row"><div class="two"><label>${esc(t('phone'))}<input name="phone" maxlength="30" inputmode="tel" value="${esc(a.phone||'')}"></label><label>${esc(t('email'))}<input name="email" type="email" maxlength="120" value="${esc(pr.email||'')}"></label></div></div>
   <div class="row"><label for="pf_w">${esc(t('website'))}</label><input id="pf_w" name="website" type="url" maxlength="200" value="${esc(pr.website||'')}" placeholder="https://"></div></div>
  <div class="gh">${esc(t('availL'))}</div><div class="group">
   <div class="row inline"><label for="pf_247">${esc(t('avail247'))}</label><input id="pf_247" name="avail247" type="checkbox" class="switch"${pr.avail247?' checked':''}></div>
   <div class="row"><label for="pf_no">${esc(t('noticeL'))}</label><input id="pf_no" name="notice" maxlength="60" value="${esc(pr.notice||'')}" placeholder="${esc(t('noticePh'))}"></div></div>
  <div class="gh">${esc(t('myRates'))}</div><div class="group">${profs().map((p,i)=>`<div class="row inline rrow2"><label for="pr_${i}">${esc(p)}</label><span class="ratein"><input id="pr_${i}" type="number" inputmode="decimal" step="0.01" min="0" name="rate_${i}" value="${esc(listedRate(a,p)??'')}" placeholder="—"><span>$ / h</span></span></div>`).join('')}</div>
  <p class="gf">${esc(t('myRatesH'))}</p>
  <div class="actbar"><button class="btn p big">${esc(t('save'))}</button></div></form>
 <aside><div class="gh">${esc(t('previewCard'))}</div><div id="agPrev"></div><p class="gf">${esc((a.partnerOf||[]).length?t('youArePartner').replace('{r}',(a.partnerOf||[]).map(resName).join(', ')):t('notPartnerYet'))}</p></aside></div>`;
 agPrev()}
function profFromForm(f){const fd=new FormData(f);const rates={};profs().forEach((p,i)=>{const v=parseFloat(String(fd.get('rate_'+i)||'').replace(',','.'));if(v>0)rates[p]=v});
 return{name:(fd.get('name')||'').trim(),phone:(fd.get('phone')||'').trim(),email:(fd.get('email')||'').trim(),website:(fd.get('website')||'').trim(),about:fd.get('about')||'',regions:String(fd.get('regions')||'').split(',').map(s=>s.trim()).filter(Boolean),avail247:!!fd.get('avail247'),notice:(fd.get('notice')||'').trim(),rates}}
function agPrev(){const f=$('#fProf'),w=$('#agPrev');if(!f||!w)return;const a=byId('agencies',me().agencyId);const v=profFromForm(f);
 const fake={...a,name:v.name||a.name,phone:v.phone,rates:v.rates,billing:{},partner:false,profile:{...(a.profile||{}),...v,logo:S.agLogo!==undefined?S.agLogo:a.profile?.logo}};
 const keep=S.mk;S.mk={...mkState(),prof:profs().find(p=>v.rates[p]!=null)||profs()[0]};w.innerHTML=agCard(fake,null).replace(/<button class="agc-hit"[^>]*><\/button>/,'').replace(/<div class="agc-f">[\s\S]*?<\/div><\/article>$/,'</article>');S.mk=keep}
async function pickLogo(file){if(!file)return;try{S.agLogo=await shrinkLogo(file);S.agKeep=profFromForm($('#fProf'));vAgProfile($('#main'),me());restoreProf()}catch(e){toast(t('logoBad'))}}
/* logos: the residence's (top left of its sheets and forms) and the agency's (its invoices) */
// any image the browser can read -> a PNG (keeps transparency) or JPEG data URL, at most 800 x 400, never enlarged
async function shrinkLogo(file){if(!/^image\//.test(file.type||''))throw new Error('type');const url=URL.createObjectURL(file);
 try{const img=await new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=ko;i.src=url});if(!img.width||!img.height)throw new Error('size');
  const r=Math.min(1,800/img.width,400/img.height),w=Math.max(1,Math.round(img.width*r)),h=Math.max(1,Math.round(img.height*r));
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
  if(file.type==='image/jpeg'){x.fillStyle='#fff';x.fillRect(0,0,w,h);x.drawImage(img,0,0,w,h);return c.toDataURL('image/jpeg',0.9)}
  x.drawImage(img,0,0,w,h);let d=c.toDataURL('image/png');if(d.length>780000){x.globalCompositeOperation='destination-over';x.fillStyle='#fff';x.fillRect(0,0,w,h);d=c.toDataURL('image/jpeg',0.88)}return d}
 finally{URL.revokeObjectURL(url)}}
const logoThumb=url=>`<span class="lgth">${url?`<img src="${esc(url)}" alt="">`:''}</span>`;
const logoBtns=(k,id,url)=>`<span class="lgbtns"><label class="btn s">${esc(t(url?'lgChange':'lgPick'))}<input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" data-lg="${k}:${esc(id)}" hidden></label>${url?`<button type="button" class="btn s plain" data-act="lgdel" data-k="${k}" data-id="${esc(id)}">${esc(t('lgDel'))}</button>`:''}</span>`;
function logoCtl(k,id,url,help){return`<div class="lgctl"><div class="lgbig">${url?`<img src="${esc(url)}" alt="">`:`<span class="mute small">${esc(t('lgNone'))}</span>`}</div><div class="stackf" style="gap:6px">${logoBtns(k,id,url)}<span class="small mute">${esc(help)} ${esc(t('lgFmt'))}</span></div></div>`}
async function setLogo(k,id,file){let logo=null;if(file){try{logo=await shrinkLogo(file)}catch(e){toast(t('e_logo_invalid'));return}}
 const ok=await write(()=>api('PUT',(k==='res'?'/api/residences/':'/api/agencies/')+id+'/logo',{logo}),t(logo?'lgSaved':'lgGone'));if(ok)render()}
function restoreProf(){const v=S.agKeep,f=$('#fProf');if(!v||!f)return;S.agKeep=null;const E=f.elements;E.name.value=v.name;E.phone.value=v.phone;E.email.value=v.email;E.website.value=v.website;E.about.value=v.about;E.regions.value=v.regions.join(', ');E.avail247.checked=v.avail247;E.notice.value=v.notice;profs().forEach((p,i)=>{E['rate_'+i].value=v.rates[p]??''});agPrev()}

/* ---------- activity (director) ---------- */
const ACATS=['sheets','assignments','invoices','agencies','forms','users','logins'];
const roCls=r=>({directeur:'ro-dir',coordonnateur:'ro-coord',agence_employe:'ro-employe',agence_proprio:'ro-own',siege:'ro-hq',chef_unite:'ro-chef',chef_maint:'ro-maint',agent_horaire:'ro-employe',agente_admin:'ro-auto'})[r]||'ro-auto';
const initials=n=>String(n||'?').split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0].toUpperCase()).join('');
async function actFetch(p){const qs=new URLSearchParams(Object.entries(p).filter(([,v])=>v!==''&&v!=null)).toString();return api('GET','/api/activity?'+qs)}
function actParams(){const a=S.act,[f,to]=a.period==='all'?['','']:a.period==='today'?[today(),today()]:range(a.period);return{cat:a.cat,actor:a.actor,role:a.role,agency:a.agency,target:a.target||'',from:f,to:a.period==='all'?'':to,limit:80}}
async function actLoad(more){const a=S.act;const p=actParams();const key=JSON.stringify(p);if(!more){a.key=key;a.loading=true}
 try{const d=await actFetch({...p,...(more&&a.items.length?{before:a.items[a.items.length-1].cursor}:{})});if(a.key!==key)return;a.items=more?[...a.items,...d.items]:d.items;a.more=d.more;if(!more)a.counts=d.counts;a.err=false}
 catch(e){a.err=true}finally{a.loading=false}if(S.view==='activity')actBody()}
function evText(e){const m={...(e.meta||{})};if(m.quart&&e.action.startsWith('shift_'))m.quart=t('q_'+m.quart).toLowerCase();if(m.type&&e.action.startsWith('hr_'))m.typeL=t('hrT_'+m.type);const fill=s=>s.replace(/\{(\w+)\}/g,(_,k)=>k==='date'?(m.date?pd(m.date).toLocaleDateString(loc(),{day:'numeric',month:'short'}):''):k==='total'?money(m.total):k==='role'?t('r_'+(m.role||'')):`<b>${esc(m[k]??'')}</b>`);
 return fill(esc(t('a_'+e.action)))+(e.action==='user_update'&&m.pw?esc(t('a_pw')):'')+(e.action==='hr_sign'&&m.decision?' · '+esc(m.decision):'')+(e.action==='shift_add'&&m.renfort?' · '+esc(t('rfAt').replace('{r}',rfShort(m.renfort))):'')}
function evTarget(e){if(e.targetType==='hrdoc'&&byId('hrDocs',e.targetId))return['hropen',e.targetId];if(e.targetType==='sheet'&&byId('sheets',e.targetId))return['open',e.targetId];if(e.targetType==='invoice'&&byId('invoices',e.targetId))return['openinv',e.targetId];if(e.targetType==='agency'&&byId('agencies',e.targetId))return['agency',e.targetId];return null}
function evRow(e){const tg=evTarget(e),m=e.meta||{};const agn=e.agencyId&&e.actorRole?.startsWith('agence')?agname(e.agencyId):'';
 const tag=tg?(tg[0]==='agency'?`button class="ev" data-act="go" data-v="agency" data-id="${esc(tg[1])}"`:`button class="ev" data-act="${tg[0]}" data-id="${esc(tg[1])}"`):'div class="ev"';
 return`<${tag}><span class="av ${roCls(e.actorRole)}">${esc(initials(e.actorName))}</span><span class="evm"><span class="evt"><b>${esc(e.actorName||'—')}</b> ${evText(e)}</span><span class="evs">${esc(e.actorRole?t('r_'+e.actorRole):'')}${agn&&agn!=='—'?' · '+esc(agn):''}${m.note?` · « ${esc(m.note)} »`:''}</span></span><time datetime="${esc(e.at)}">${esc(new Date(e.at).toLocaleTimeString(loc(),{hour:'2-digit',minute:'2-digit'}))}</time>${tg?ic('chev'):''}</${tag.split(' ')[0]}>`}
function dayLabel(d){const k=ymd(d),td=today(),y=ymd(new Date(Date.now()-864e5));if(k===td)return t('todayL');if(k===y)return t('yesterday');return d.toLocaleDateString(loc(),{weekday:'long',day:'numeric',month:'long',year:d.getFullYear()!==new Date().getFullYear()?'numeric':undefined})}
function vActivity(m,u){if(!S.act)S.act={period:'30',cat:'',actor:'',role:'',agency:'',target:'',items:[],more:false,counts:{},key:''};const a=S.act;
 const people=[...S.data.users].sort((x,y)=>ROLES.indexOf(x.role)-ROLES.indexOf(y.role)||x.name.localeCompare(y.name));
 const tsheet=a.target?byId('sheets',a.target):null;
 m.innerHTML=`<div class="head"><div><h1>${esc(t('activity'))}</h1><p class="sub">${esc(t('actSub'))}</p></div><button class="btn s" data-act="actcsv">${ic('dl')}${esc(t('csv'))}</button></div>
 ${a.target?`<button class="alert" data-act="acttarget">${ic('list')}<span>${esc(t('actOneSheet'))} ${tsheet?`<b>${esc(byId('users',tsheet.employeeId)?.name||tsheet.empName)}</b> · ${esc(fdate(tsheet.date))}`:''} · <u>${esc(t('showAll'))}</u></span></button>`:''}
 <div class="filters"><select data-af="period" aria-label="${esc(t('period'))}">${['today','week','30','90','all'].map(p=>opt(p,p==='today'?t('todayL'):t('p_'+p),a.period===p)).join('')}</select>
 <select data-af="actor" aria-label="${esc(t('person'))}">${opt('',t('everyone'),!a.actor)}${ROLES.map(r=>{const g=people.filter(x=>x.role===r);return g.length?`<optgroup label="${esc(t('r_'+r))}">${g.map(x=>opt(x.id,x.name+(x.agencyId?' · '+agname(x.agencyId):''),a.actor===x.id)).join('')}</optgroup>`:''}).join('')}</select>
 <select data-af="role" aria-label="${esc(t('role'))}">${opt('',t('allRoles'),!a.role)}${ROLES.map(r=>opt(r,t('r_'+r),a.role===r)).join('')}</select>
 <select data-af="agency" aria-label="${esc(t('agency'))}">${opt('',t('allAg'),!a.agency)}${S.data.agencies.filter(x=>x.partner||S.data.users.some(y=>y.agencyId===x.id)).map(x=>opt(x.id,x.name,a.agency===x.id)).join('')}</select></div>
 <div class="chipbar" role="group" aria-label="${esc(t('actType'))}"><button data-act="acat" data-c="" aria-pressed="${!a.cat}">${esc(t('allActs'))}</button>${ACATS.map(c=>`<button data-act="acat" data-c="${c}" aria-pressed="${a.cat===c}">${esc(t('ac_'+c))}</button>`).join('')}</div>
 <div id="actBody"></div>`;
 const key=JSON.stringify(actParams());if(a.key!==key)actLoad(false);else actBody()}
function actBody(){const el=$('#actBody');if(!el)return;const a=S.act,c=a.counts||{};
 const n=(...k)=>k.reduce((s,x)=>s+(c[x]||0),0);
 const kp=[[n('sheet_submit','sheet_resubmit'),t('k_empSig'),'ro-employe'],[n('sheet_confirm'),t('k_coordSig'),'ro-coord'],[n('sheet_approve'),t('k_dirSig'),'ro-dir'],[n('sheet_return','inv_return'),t('k_returns'),'']];
 if(a.loading&&!a.items.length){el.innerHTML=`<p class="mute">${esc(t('loading'))}</p>`;return}
 if(a.err&&!a.items.length){el.innerHTML=`<p class="empty">${esc(t('err'))}</p>`;return}
 const groups=[];for(const e of a.items){const d=new Date(e.at),k=ymd(d);let g=groups[groups.length-1];if(!g||g.k!==k){g={k,d,l:[]};groups.push(g)}g.l.push(e)}
 el.innerHTML=`<div class="kpis actk">${kp.map(k=>`<div class="kpi ${k[2]}"><b>${k[0]}</b><span>${esc(k[1])}</span></div>`).join('')}</div>
 ${groups.length?`<div class="actfeed">${groups.map(g=>`<div class="gh">${esc(dayLabel(g.d))}</div><div class="group evs">${g.l.map(evRow).join('')}</div>`).join('')}</div>`:`<div class="emptyc">${ic('activity')}<p>${esc(t('noAct'))}</p></div>`}
 ${a.more?`<p style="text-align:center;margin-top:16px"><button class="btn" data-act="actmore">${esc(t('loadMore'))}</button></p>`:''}`}
function actCsv(){const rows=[[t('date'),t('hourL'),t('person'),t('role'),t('agency'),t('actionL'),t('note')],...S.act.items.map(e=>{const d=new Date(e.at);const tmp=document.createElement('div');tmp.innerHTML=evText(e);
 return[ymd(d),d.toLocaleTimeString(loc(),{hour:'2-digit',minute:'2-digit'}),e.actorName,e.actorRole?t('r_'+e.actorRole):'',e.agencyId?agname(e.agencyId):'',tmp.textContent,e.meta?.note||'']})];
 const csv='﻿'+rows.map(r=>r.map(v=>{let s=String(v??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return'"'+s.replace(/"/g,'""')+'"'}).join(';')).join('\r\n');
 const b=new Blob([csv],{type:'text/csv;charset=utf-8'});const l=document.createElement('a');l.href=URL.createObjectURL(b);l.download='activite-'+today()+'.csv';document.body.appendChild(l);l.click();setTimeout(()=>{URL.revokeObjectURL(l.href);l.remove()},500)}

/* sheet: who signed when, as steps */
function codeLine(x){return x.codeBy?`<p class="codeok">${ic('code')}<span>${esc(t('codeBy'))} <b>${esc(uname(x.codeBy))}</b> · ${esc(new Date(x.codeAt).toLocaleString(loc(),{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}))}</span></p>`:''}
function sigSteps(x,compact){const H=hist(x);const lastOf=a=>[...H].reverse().find(h=>h.action===a);
 const ret=x.status==='retourne'?[...H].reverse().find(h=>h.action==='return'):null;
 const full=s=>s?new Date(s).toLocaleString(loc(),compact?{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}:{weekday:'short',day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}):'';
 const steps=[['employe',t('sec_employe'),x.sigEmp,x.sigEmp?.by||x.employeeId,lastOf('resubmit')||lastOf('submit')],['coord',t('sec_coord'),x.sigCoord,x.sigCoord?.by,lastOf('confirm')],['dir',t('sec_dir'),x.sigDir,x.sigDir?.by,lastOf('approve')],['agency',t('sec_agency'),x.sigAgency,x.sigAgency?.by,lastOf('validate')]];
 let cur=x.status==='a_confirmer'?1:x.status==='a_verifier'?2:x.status==='retourne'?0:x.status==='approuve'?3:4;
 return`<ol class="steps${compact?' h':''}">${steps.map(([r,lab,sg,by,h],i)=>{const done=!!sg&&!(x.status==='retourne'&&i>0);const now=!done&&i===cur;
  return`<li class="ro-${r}${done?' done':now?' now':''}"><span class="sd">${done?ic('check'):i+1}</span><span class="sm"><span class="small mute">${esc(lab)}</span>${done?`<b>${esc(uname(by)!=='—'?uname(by):x.empName)}</b><span class="small">${compact?'':esc(t(i===0?'signedAt':i===1?'confirmedAt':i===2?'approvedAt':'validatedAt'))+' '}${esc(full(sg.at||h?.at))}</span>`:now?`<span class="small">${esc(i===0&&ret?t('waitFix'):t('waitingSig'))}</span>`:`<span class="small mute">${esc(t('notYet'))}</span>`}</span></li>`}).join('')}</ol>`}

/* ---------- events ---------- */
function armed(btn){if(btn.dataset.armed)return true;btn.dataset.armed='1';btn.textContent=t('sure');setTimeout(()=>{if(btn.isConnected){delete btn.dataset.armed;btn.textContent=t('del')}},3500);return false}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,u=me();
 if(a==='orbplay')return orbMount(true);
 if(a==='lang'){L=L==='fr'?'en':'fr';LS.set('ft-lang',L);document.documentElement.lang=L;if(S.view==='tpl'||S.view==='new'||S.view==='edit'){S.formKeep=$('#fSheet')?readSheetForm():null}render();return}
 if(a==='logout'){S.editing=false;S.np=false;S.notifs=[];S.unread=null;S.filt={period:'30',agency:'',status:'',q:'',from:'',to:''};const lo=await api('POST','/api/logout').catch(()=>({}));if(lo?.redirect){location.href=lo.redirect;return}S.meU=null;S.view=null;S.data={agencies:[],users:[],templates:[],sheets:[],invoices:[],residences:[],assignments:[],hrDocs:[]};S.hr=null;S.app=null;S.ap=false;render();return}
 if(a==='demo'){const f=$('#fLogin');f.elements.username.value=b.dataset.e;f.elements.password.value='demo1234';f.requestSubmit?f.requestSubmit():f.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}));return}
 if(a==='rvzoom'){setZoom(b.dataset.v);return}
 if(a==='notifs'){S.np=!S.np;S.ap=false;render();return}
 if(a==='apps'){S.ap=!S.ap;S.np=false;S.apAnim=S.ap;render();S.apAnim=false;$(S.ap?'#ap .apt':'.appsbtn')?.focus({preventScroll:true});return}
 if(a==='apx'){S.ap=false;render();return}
 if(a==='npx'){S.np=false;render();return}
 if(a==='nall'){await nRead('all');render();return}
 if(a==='nopen'){const n=(S.notifs||[]).find(x=>x.id===b.dataset.id);S.np=false;if(!n){render();return}if(!n.read)nRead([n.id]);nGo(n,u);return}
 if(a==='go'){S.np=false;go(b.dataset.v,b.dataset.id);return}
 if(a==='sbtog'){sbToggle();return}
 if(a==='stf'){S.filt.status=b.dataset.v||'';render();return}
 if(a==='fclear'){Object.assign(S.filt,{agency:'',status:'',q:'',from:'',to:''});render();return}
 if(a==='avw'){avKeepInputs();const d=+b.dataset.d,s2=b.dataset.s,w=S.av.week[d]||[];S.av.week[d]=w.includes(s2)?w.filter(x=>x!==s2):SLOTS.filter(x=>x===s2||w.includes(x));if(!S.av.week[d].length)delete S.av.week[d];avRerender();return}
 if(a==='avq'){avKeepInputs();const q=b.dataset.q;S.av.week={};if(q==='wk')[1,2,3,4,5].forEach(d=>S.av.week[d]=['jour']);if(q==='all')[0,1,2,3,4,5,6].forEach(d=>S.av.week[d]=[...SLOTS]);avRerender();return}
 if(a==='avd'){avKeepInputs();const s2=b.dataset.s;avSet(b.dataset.d,x=>{x.off=false;x.slots=x.slots.includes(s2)?x.slots.filter(y=>y!==s2):SLOTS.filter(y=>y===s2||x.slots.includes(y))});avRerender();return}
 if(a==='avoff'){avKeepInputs();avSet(b.dataset.d,x=>{x.off=!x.off;if(x.off){x.slots=[];delete x.start;delete x.end}});avRerender();return}
 if(a==='avreset'){avKeepInputs();delete S.av.dates[b.dataset.d];if(S.avHours===b.dataset.d)S.avHours=null;avRerender();return}
 if(a==='avhrs'){avKeepInputs();S.avHours=S.avHours===b.dataset.d?null:b.dataset.d;avRerender();return}
 if(a==='avhok'||a==='avhclr'){avKeepInputs();const st=$('[data-avh=start]')?.value,en=$('[data-avh=end]')?.value;if(a==='avhok'&&!(st&&en)){toast(t('avHoursNeed'));return}
  avSet(b.dataset.d,x=>{if(a==='avhok'){x.off=false;x.start=st;x.end=en}else{delete x.start;delete x.end}});S.avHours=null;avRerender();return}
 if(a==='avsave'){avKeepInputs();if(await write(()=>api('PUT','/api/me/availability',{avail:S.av,phone:S.avPhone.trim()}),t('avSaved'))){S.av=null;render()}return}
 if(a==='avslot'){S.avo.slot=b.dataset.s;render();return}
 if(a==='avday'){S.avo.day=b.dataset.d;render();return}
 if(a==='avwk'){const n=+b.dataset.n;S.avo.start=n?addDays(S.avo.start,n):today();S.avo.day=n?S.avo.start:today();render();return}
 if(a==='avassign'){const e=byId('users',b.dataset.id),ag=byId('agencies',u.agencyId);const pref=(e?.avail?.residences||[]).find(r=>(ag?.partnerOf||[]).includes(r));S.asgEdit=null;S.asgPre={employeeId:e.id,residenceId:pref||'',from:S.avo.day,to:S.avo.day,note:S.avo.slot?t('sl_'+S.avo.slot):''};go('users');setTimeout(()=>$('#fAsg')?.scrollIntoView({block:'center',behavior:'smooth'}),60);return}
 if(a==='plday'){S.pl.day=b.dataset.d;render();return}
 if(a==='plwk'){const n=+b.dataset.n;S.pl.start=n?addDays(S.pl.start,n):today();S.pl.day=n?S.pl.start:today();render();return}
 if(a==='addowner'){S.ownerFor=b.dataset.id;render();return}
 if(a==='ownercancel'){S.ownerFor=null;render();return}
 if(a==='agadel'){if(!armed(b))return;await write(()=>api('DELETE','/api/agencies/'+b.dataset.id),t('deleted'));return}
 if(a==='fillres'){S.formRes=b.dataset.id;S.formTpl=null;go('new');return}
 if(a==='asgedit'){S.asgPre=null;S.asgEdit=b.dataset.id;render();$('#fAsg')?.scrollIntoView({block:'nearest'});return}
 if(a==='asgcancel'){S.asgEdit=null;S.asgPre=null;render();return}
 if(a==='asgdel'){const x=byId('assignments',b.dataset.id);if(!x||!confirm(t('asgDelQ',{n:byId('users',x.employeeId)?.name||'',r:resName(x.residenceId)})))return;if(await write(()=>api('DELETE','/api/assignments/'+x.id),t('deleted'))&&S.asgEdit===x.id)S.asgEdit=null;render();return}
 if(a==='back'){if(S.retInv){go('inv',S.retInv);return}go(u.role==='agence_employe'?'list':S.prev||'list');return}
 if(a==='open'){const ri=S.view==='inv'?S.arg:null;go('sheet',b.dataset.id);S.retInv=ri;return}
 if(a==='openinv'){go('inv',b.dataset.id);return}
 if(a==='ifilt'){S.ifilt=b.dataset.s;render();return}
 if(a==='invpreset'){S.invNew=presetRange(b.dataset.p);vInvNew($('#main'),u);return}
 if(a==='mkinv'){const n=S.invNew;let nid;if(await write(async()=>{const j=await api('POST','/api/invoices',{from:n.from,to:n.to,residenceId:n.res});nid=j.id}))go('inv',nid);return}
 if(a==='ldel'){S.inv.lines.splice(+b.dataset.i,1);vInv($('#main'),u);return}
 if(a==='ladd'){S.inv.lines.push({id:'x'+Date.now().toString(36),kind:'extra',date:'',desc:'',hours:1,rate:0});vInv($('#main'),u);const ins=document.querySelectorAll('[data-lk=desc]');ins[ins.length-1]?.focus();return}
 if(a==='laddmiss'){const ck=invChecks(S.inv);for(const s of ck.missing)S.inv.lines.push(lineFromSheet(s,S.inv.agencyId));S.inv.lines.sort((x,y)=>(x.kind==='extra')-(y.kind==='extra')||String(x.date).localeCompare(String(y.date)));vInv($('#main'),u);return}
 if(a==='lcom'){if(b.dataset.off){delete S.invc[b.dataset.id]}else S.invc[b.dataset.id]='';vInv($('#main'),u);if(!b.dataset.off)document.querySelector(`[data-lc="${b.dataset.id}"]`)?.focus();return}
 if(a==='invprint'){printInv();return}
 if(a==='itp'){itpOpen(b.dataset.id);return}
 if(['invsave','invsend','invdel','invret','invappr','invpaid','invmsg'].includes(a)){b.disabled=true;try{await invAction(a.slice(3),b)}finally{if(b.isConnected)b.disabled=false}return}
 if(a==='csv'){const txt=(S.csv||[]).map(r=>r.map(c=>/[",;\n]/.test(String(c))?'"'+String(c).replace(/"/g,'""')+'"':c).join(',')).join('\n');try{await navigator.clipboard.writeText(txt);toast(t('copied'))}catch(er){const ta=document.createElement('textarea');ta.value=txt;b.after(ta);ta.select()}return}
 if(a==='clearpad'){pads[b.dataset.pad]?.clear();return}
 if(a==='pstep'){const i=$('#c_pause');i.value=Math.max(0,Math.min(240,(+i.value||0)+ +b.dataset.d));upTot();return}
 if(a==='pane'){S.pane=b.dataset.p;vTpl($('#main'));return}
 if(a==='setlang'){if(L!==b.dataset.l){L=b.dataset.l;LS.set('ft-lang',L);document.documentElement.lang=L;render()}return}
 if(a==='agvalidate'||a==='agreturn'){const x=byId('sheets',S.arg);const note=($('#note')?.value||'').trim();if(a==='agreturn'&&!note){toast(t('needNote'));$('#note')?.focus();return}
  b.disabled=true;const okk=await write(()=>api('POST','/api/sheets/'+x.id+'/agency/'+(a==='agvalidate'?'validate':'return'),{note}),a==='agvalidate'?t('agValidated'):t('returned'));if(b.isConnected)b.disabled=false;if(okk)go('queue');return}
 if(a==='confirm'||a==='approve'||a==='return'){b.disabled=true;await decide(a,u);b.disabled=false;return}
 if(a==='delsheet'){if(!armed(b))return;if(await write(()=>api('DELETE','/api/sheets/'+S.arg),t('deleted')))go('list');return}
 if(a==='place'){S.place=S.place===b.dataset.t?null:b.dataset.t;edPalette();return}
 if(a==='psec'){S.sec=b.dataset.s;edPalette();return}
 if(a==='psel'){edSelect(b.dataset.id);document.querySelector(`#edPages .eb[data-fid="${b.dataset.id}"]`)?.scrollIntoView({block:'center',behavior:'smooth'});return}
 if(a==='fopen'){if(S.sel)openDlg(S.sel);return}
 if(a==='fclose'){closeDlg();return}
 if(a==='placepause'){const f={id:'c'+Date.now().toString(36),type:'data',src:'pause',label:'',page:0,x:.4,y:.45,w:.14,h:.025};S.tpl.fields.push(f);edBoxes();edSelect(f.id);prevTpl();toast(t('pausePlaced'));return}
 if(a==='addhead'){const sec=b.dataset.s,items=FM.formItems(S.tpl.fields,sec);const h={id:'h'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),type:'head',label:'',role:sec};
  // a new heading goes first when nothing is ordered yet, so it can be dragged down to where it belongs
  items.forEach((x,i)=>{x.ord=i+1});h.ord=0;S.tpl.fields.push(h);S.sel=h.id;openDlg(h.id);edSide();prevTpl();return}
 if(a==='resetord'){S.tpl.fields.forEach(x=>{if(FM.roleOf(x)===b.dataset.s)delete x.ord});S.tpl.fields=S.tpl.fields.filter(x=>!(x.type==='head'&&FM.roleOf(x)===b.dataset.s&&!x.label));edSide();prevTpl();toast(t('ordReset'));return}
 if(a==='pdel'){S.tpl.fields=S.tpl.fields.filter(x=>x.id!==S.sel);S.sel=null;S.fedit=null;edDialog();edBoxes();edSide();prevTpl();return}
 if(a==='pdup'){const f=S.tpl.fields.find(x=>x.id===S.sel);if(!f)return;const c={...JSON.parse(JSON.stringify(f)),id:'c'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),y:Math.min(1-f.h,+(f.y+f.h+.006).toFixed(4))};S.tpl.fields.push(c);edBoxes();if(S.fedit)openDlg(c.id);else{edSelect(c.id)}return}
 if(a==='fmode'||a==='frole'||a==='fauto'||a==='pmark'){const f=S.tpl.fields.find(x=>x.id===S.fedit);if(!f)return;
  if(a==='fmode'&&modeOf(f)!==b.dataset.v)setMode(f,b.dataset.v);
  if(a==='frole'){if(f.type==='sig')f.src=SIG_OF[b.dataset.s];else f.role=b.dataset.s;S.sec=b.dataset.s}
  if(a==='fauto'&&f.type!==b.dataset.v){f.type=b.dataset.v;if(f.type==='check'){const mo=matchOpts(f.src);f.match=mo?mo[0]||'':'';f.mark=f.src==='shift'?'circle':'x'}else{delete f.match;delete f.mark}}
  if(a==='pmark')f.mark=b.dataset.v;
  if(a==='frole'){delete f.ord}
  edDialog();edBoxes();edSide();prevTpl();return}
 if(a==='prole'){S.prevRole=b.dataset.s;document.querySelectorAll('[data-act=prole]').forEach(x=>x.setAttribute('aria-pressed',x===b));prevTpl();return}
 if(a==='shv'){S.shv=b.dataset.v;vSheet($('#main'),u);return}
 if(a==='fview'){const pv=$('#pdfPrev'),fm=$('#fSheet');const sheet=b.dataset.v==='sheet';pv.hidden=!sheet;fm.hidden=sheet;$('#pvH').hidden=!sheet;document.querySelectorAll('[data-act=fview]').forEach(x=>x.setAttribute('aria-pressed',x===b));if(sheet)formPreview();return}
 if(a==='newtpl'){go('tpl');return}if(a==='edittpl'){go('tpl',b.dataset.id);return}
 if(a==='fadd'){S.tpl.fields.push({id:'c'+Date.now().toString(36),label:'',type:'text',req:false});vTpl($('#main'));return}
 if(a==='fdel'){S.tpl.fields.splice(+b.dataset.i,1);vTpl($('#main'));return}
 if(a==='fup'||a==='fdn'){const i=+b.dataset.i,j=a==='fup'?i-1:i+1,F=S.tpl.fields;if(j<0||j>=F.length)return;[F[i],F[j]]=[F[j],F[i]];vTpl($('#main'));return}
 if(a==='savetpl'){const T=S.tpl;if(!T.name.trim()){$('#tErr').textContent=t('needF')+t('tplName');return}const bad=T.fields.find(f=>(T.kind!=='pdf'||FM.fillable(f)||f.type==='head')&&!String(f.label||'').trim());if(bad){$('#tErr').textContent=T.kind==='pdf'?t('needLabel'):t('needF')+t('label');if(T.kind==='pdf'){openDlg(bad.id);toast(t('needLabel'))}return}
  const doc=T.kind==='pdf'?{name:T.name.trim(),desc:(T.desc||'').trim(),active:T.active!==false,kind:'pdf',pdf:{fileId:T.pdf.fileId},fields:T.fields.map(f=>({...f,label:String(f.label||'').trim(),...(f.type==='select'?{opts:(f.opts||[]).filter(Boolean)}:{})}))}
   :{name:T.name.trim(),desc:(T.desc||'').trim(),active:T.active!==false,fields:T.fields.map(f=>({id:f.id,label:f.label.trim(),type:f.type,req:!!f.req,...(f.type==='select'?{opts:(f.opts||[]).filter(Boolean)}:{})}))};
  if(await write(()=>api(S.arg?'PUT':'POST',S.arg?'/api/templates/'+S.arg:'/api/templates',doc),t('saved')))go('forms');return}
 if(a==='deltpl'){if(!armed(b))return;if(await write(()=>api('DELETE','/api/templates/'+S.arg),t('deleted')))go('forms');return}
 if(a==='edituser'){S.arg=b.dataset.id;render();return}
 if(a==='deluser'){if(!armed(b))return;await write(()=>api('DELETE','/api/users/'+b.dataset.id),t('deleted'));return}
 if(a==='delag'){if(!armed(b))return;if(await write(()=>api('DELETE','/api/agencies/'+b.dataset.id),t('deleted')))go('agencies');return}
 if(a==='mktab'){mkState().tab=b.dataset.v;render();return}
 if(a==='agpartner'){const on=b.dataset.on==='1';const ag=byId('agencies',b.dataset.id);if(!on&&!armed(b))return;await write(()=>api('POST','/api/agencies/'+b.dataset.id+'/partner',{partner:on}),(on?t('addedToRes'):t('removedFromRes')).replace('{n}',ag?.name||''));return}
 if(a==='aginvite'){S.agDlg=true;agInviteDlg();return}
 if(a==='agdlgx'){S.agDlg=false;S.editing=false;agInviteDlg();return}
 if(a==='lgdel'){if(!armed(b))return;await setLogo(b.dataset.k,b.dataset.id,null);return}
 if(a==='logodel'){S.agKeep=profFromForm($('#fProf'));S.agLogo='';vAgProfile($('#main'),u);restoreProf();return}
 if(a==='acat'){S.act.cat=b.dataset.c;vActivity($('#main'),u);return}
 if(a==='actmore'){b.disabled=true;await actLoad(true);return}
 if(a==='actcsv'){actCsv();return}
 if(a==='acttarget'){S.act.target='';vActivity($('#main'),u);return}
 if(a==='sheetact'){go('activity');S.act={...(S.act||{period:'all',cat:'',actor:'',role:'',agency:'',items:[],more:false,counts:{}}),period:'all',cat:'',actor:'',role:'',agency:'',target:b.dataset.id,key:''};vActivity($('#main'),u);return}
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('tr.click'))e.target.dataset.act==='openinv'?go('inv',e.target.dataset.id):go('sheet',e.target.dataset.id)});
document.addEventListener('input',e=>{const el=e.target;
 if(el.dataset.mk){mkState()[el.dataset.mk]=el.value;if(el.dataset.mk!=='q'){render()}else{clearTimeout(S.qt);S.qt=setTimeout(()=>{const pos=el.selectionStart;render();const n=document.querySelector('[data-mk=q]');if(n){n.focus();n.setSelectionRange(pos,pos)}},250)}return}
 if(el.dataset.af){S.act[el.dataset.af]=el.value;vActivity($('#main'),me());return}
 if(el.closest('#fProf')&&!el.dataset.logo){clearTimeout(S.pt);S.pt=setTimeout(agPrev,120);return}
 if(el.dataset.filt){S.filt[el.dataset.filt]=el.value;if(el.dataset.filt!=='q'){render()}else{clearTimeout(S.qt);S.qt=setTimeout(()=>{const pos=el.selectionStart;render();const n=document.querySelector('[data-filt=q]');if(n){n.focus();n.setSelectionRange(pos,pos)}},250)}return}
 if(el.dataset.nk&&S.invNew){S.invNew[el.dataset.nk]=el.value;if(el.dataset.nk==='res'){vInvNew($('#main'),me());return}S.invNew.p='';clearTimeout(S.nt);S.nt=setTimeout(()=>{if(S.view==='invnew'&&el.value)vInvNew($('#main'),me())},400);return}
 if(el.dataset.lc!=null){S.invc[el.dataset.lc]=el.value;const r=document.querySelector('[data-act=invret]');if(r){const n=Object.values(S.invc).filter(x=>String(x).trim()).length;r.textContent=t('returnInv')+(n?` (${n})`:'')}return}
 if(S.inv&&el.dataset.li!=null){const l=S.inv.lines[+el.dataset.li],k=el.dataset.lk;l[k]=k==='desc'?el.value:(parseFloat(el.value)||0);invUpdateLive();return}
 if(S.inv&&el.dataset.ik){S.inv[el.dataset.ik]=el.type==='checkbox'?el.checked:el.value;invUpdateLive();return}
 if(el.dataset.avf==='prof'){S.avo.prof=el.value;render();return}
 if(el.id==='resSel'){S.formKeep=readSheetForm();S.formRes=el.value;S.formTpl=null;vEdit($('#main'),me());return}
 if(el.id==='tplSel'){S.formKeep=readSheetForm();S.formTpl=el.value;vEdit($('#main'),me());return}
 if(el.closest('#fSheet')&&['start','end','pause'].includes(el.name)){upTot();return}
 if(S.tpl&&el.dataset.pk){const f=S.tpl.fields.find(x=>x.id===S.fedit);if(!f)return;const k=el.dataset.pk;
  if(k==='type'){f.type=el.value;if(f.type==='select'&&!f.opts)f.opts=[];edDialog();edBoxes();return}
  if(k==='req')f.req=el.checked;else if(k==='opts')f.opts=el.value.split(',').map(x=>x.trim());else f[k]=el.value;
  if(k==='src'&&f.type==='check'){const mo=matchOpts(f.src);f.match=mo?mo[0]||'':'';if(f.src==='shift')f.mark='circle';edDialog();edBoxes();return}
  if(k==='src'){edDialog()}
  const eb=document.querySelector(`#edPages .eb[data-fid="${f.id}"]`);if(eb){eb.title=edLabel(f);eb.querySelector('.lb').textContent=edLabel(f);eb.classList.toggle('notitle',!f.label&&FM.fillable(f))}return}
 if(el.closest('#fSheet')&&$('#pdfPrev')&&!$('#pdfPrev').hidden){formPreview()}
 if(S.tpl){if(el.dataset.tk){S.tpl[el.dataset.tk]=el.type==='checkbox'?el.checked:el.value;prevTpl();return}
  if(el.dataset.fi!=null){const f=S.tpl.fields[+el.dataset.fi],k=el.dataset.fk;if(k==='req')f.req=el.checked;else if(k==='opts')f.opts=el.value.split(',').map(s=>s.trim());else f[k]=el.value;if(k==='type')vTpl($('#main'));else prevTpl()}}});
document.addEventListener('change',e=>{const el=e.target;if(el.dataset.up){uploadPdf(el.files?.[0],el.dataset.up);el.value=''}if(el.dataset.logo!=null){pickLogo(el.files?.[0]);el.value=''}if(el.dataset.lg){const [k,id]=el.dataset.lg.split(':');const fl=el.files?.[0];el.value='';if(fl)setLogo(k,id,fl)}});
document.addEventListener('submit',async e=>{e.preventDefault();const f=e.target,u=me(),fd=new FormData(f);
 if(f.id==='fLogin'){const btn=f.querySelector('.btn.p');btn.disabled=true;try{await api('POST','/api/login',{username:String(fd.get('username')||'').trim().toLowerCase(),password:fd.get('password')});S.view=null;S.editing=false;await load()}catch(er){$('#pinErr').textContent=er.code==='too_many_attempts'?t('e_too_many_attempts'):er.code==='account_disabled'?t('e_account_disabled'):er.code==='hire_pending'?t('e_hire_pending'):er.code==='use_auth0'?t('e_use_auth0'):t('badpin')}finally{if(btn.isConnected)btn.disabled=false}return}
 if(f.id==='fSetup'){const body={name:fd.get('dir'),username:String(fd.get('username')||'').trim().toLowerCase(),password:fd.get('password')};if(String(body.password).length<8){toast(t('pwMin'));return}
  try{await api('POST','/api/setup',body);S.needsSetup=false;await load()}catch(er){toast(errMsg(er))}return}
 if(f.id==='fPw'){if(await write(()=>api('POST','/api/me/password',{current:fd.get('current'),password:fd.get('password')}),t('pwChanged')))f.reset();return}
 if(f.id==='fSheet'){const btn=f.querySelector('.btn.p');btn.disabled=true;await submitSheet(u);if(btn.isConnected)btn.disabled=false;return}
 if(f.id==='fUser'){await saveUser(u);return}
 if(f.id==='fAsg'){const body={employeeId:fd.get('employeeId'),residenceId:fd.get('residenceId'),from:fd.get('from'),to:fd.get('to')||null,note:(fd.get('note')||'').trim()};if(body.to&&body.to<body.from){toast(t('e_period'));return}
  const id=S.asgEdit;if(await write(()=>api(id?'PUT':'POST','/api/assignments'+(id?'/'+id:''),body),t(id?'saved':'asgAdded'))){S.asgEdit=null;S.asgPre=null;render()}return}
 if(f.id==='fAgNew'){const body={name:(fd.get('name')||'').trim(),phone:(fd.get('phone')||'').trim(),email:(fd.get('email')||'').trim(),owner:{name:(fd.get('oname')||'').trim(),username:String(fd.get('ouser')||'').trim().toLowerCase(),password:fd.get('opw')}};
  if(await write(()=>api('POST','/api/agencies',body),t('agCreated')))f.reset();return}
 if(f.id==='fOwner'){const body={role:'agence_proprio',agencyId:S.ownerFor,name:(fd.get('oname')||'').trim(),username:String(fd.get('ouser')||'').trim().toLowerCase(),password:fd.get('opw')};
  if(await write(()=>api('POST','/api/users',body),t('saved'))){S.ownerFor=null;render()}return}
 if(f.id==='fRes'){const body={name:(fd.get('name')||'').trim(),address:(fd.get('address')||'').trim(),director:{name:(fd.get('dname')||'').trim(),username:String(fd.get('duser')||'').trim().toLowerCase(),password:fd.get('dpw')}};
  if(await write(()=>api('POST','/api/residences',body),t('resCreated'))){S.view='residences';render()}return}
 if(f.id==='fAg'){await write(()=>api('PUT','/api/agencies/'+S.arg,{name:(fd.get('name')||'').trim(),phone:(fd.get('phone')||'').trim()}),t('saved'));return}
 if(f.id==='fAgr'){const rates={};profs().forEach((p,i)=>{const v=parseFloat(String(fd.get('ar_'+i)||'').replace(',','.'));if(v>0)rates[p]=v});await write(()=>api('PUT','/api/agencies/'+S.arg+'/rates',{rates}),t('ratesSaved'));return}
 if(f.id==='fInvite'){const body={name:(fd.get('name')||'').trim(),phone:(fd.get('phone')||'').trim(),email:(fd.get('email')||'').trim(),partner:!!fd.get('partner')};
  const on=(fd.get('oname')||'').trim(),ou=String(fd.get('ouser')||'').trim().toLowerCase(),op=fd.get('opw')||'';
  if(on||ou||op){if(!on||!ou){toast(t('ownerNeed'));return}if(op.length<8){toast(t('pwMin'));return}body.owner={name:on,username:ou,password:op}}
  let nid;if(await write(async()=>{const j=await api('POST','/api/agencies',body);nid=j.id},t('agInvited'))){S.agDlg=false;S.editing=false;document.body.classList.remove('dlg');go('agency',nid)}return}
 if(f.id==='fProf'){const v=profFromForm(f);if(S.agLogo!==undefined)v.logo=S.agLogo;if(await write(()=>api('PUT','/api/agencies/'+u.agencyId+'/profile',v),t('saved'))){S.agLogo=undefined}return}
 if(f.id==='fBill'){await write(()=>api('PUT','/api/agencies/'+u.agencyId+'/billing',{address:fd.get('address')||'',email:fd.get('email')||'',tps:fd.get('tps')||'',tvq:fd.get('tvq')||''}),t('saved'));return}
 if(f.id==='fSet'){const list=(fd.get('profs')||'').split('\n').map(s=>s.trim()).filter(Boolean);await write(()=>api('PUT','/api/settings',{name:(fd.get('name')||'').trim(),professions:list}),t('saved'));return}
});

/* ---------- internal HR forms of the residence (feuille verte, jaune, orange) and employees' files ---------- */
// The residence's own staff: internal documents, employee files and availability.
Object.assign(D.fr,{r_agente_admin:'Agente administrative',r_employe:'Employé(e) de la résidence',
 hrInternal:'Documents internes',sh_hrInternal:'Documents',hrMine:'Mes documents',sh_hrMine:'Documents',hrNewS:'Nouveau document',sh_hrNew:'Nouveau',hrSettings:'Compte et disponibilités',sh_hrSettings:'Compte',
 hrToSign:'À signer',sh_hrToSign:'À signer',dossiers:'Dossiers des employés',sh_dossiers:'Dossiers',hrEmps:'Employés',sh_hrEmps:'Employés',hrDispos:'Disponibilités',sh_hrDispos:'Dispos',
 hrT_verte:'feuille verte',hrT_jaune:'feuille jaune',hrT_dispo_rpa:'feuille de disponibilités (RI-RPA)',hrT_dispo_chsld:'feuille de disponibilités (CHSLD)',
 hrN_verte:'Non-conformité de pointage',hrN_jaune:'Demande d’absence autorisée',hrN_dispo_rpa:'Disponibilités · RI-RPA',hrN_dispo_chsld:'Disponibilités · CHSLD',
 hrP_verte:'Feuille verte',hrP_jaune:'Feuille jaune',hrP_dispo_rpa:'Feuille orange',hrP_dispo_chsld:'Feuille orange (CHSLD)',
 hrD_verte:'Un poinçon oublié ou impossible, un quart non standard, une pause non prise. Votre cadre signe, puis le service de la paie la traite.',
 hrD_jaune:'Congé, vacances, maladie, férié. L’agente aux horaires vérifie l’horaire, la direction signe, puis la demande est classée à votre dossier.',
 hrD_dispo:'Vos quarts disponibles sur deux semaines, et sur appel. Remise à l’agente aux horaires.',
 hs_a_signer_sup:'À signer (cadre)',hs_a_traiter:'À traiter (paie)',hs_traite:'Traitée',hs_a_valider:'À valider (horaires)',hs_a_signer_dir:'À signer (direction)',hs_a_classer:'À classer',hs_classe:'Classée au dossier',hs_a_recevoir:'À recevoir',hs_recu:'Reçue',hs_retourne:'Retournée',
 st_emp:'Employé(e)',st_sup:'Cadre de service',st_hor:'Agente aux horaires',st_dir:'Direction',st_adm:'Agente administrative',
 hrTodo:'À faire',hrAll:'Tous les documents',hrNoTodo:'Rien à faire pour l’instant.',hrNone:'Aucun document.',hrAllTypes:'Tous',hrTypeDispo:'Disponibilités',
 hrSub_directeur:'Les documents internes de vos employé(e)s. Signez les demandes d’absence et d’ajustement de paie après l’agente aux horaires.',hrSub_coordonnateur:'Les feuilles vertes que vos employé(e)s vous demandent de signer.',
 hrSub_agent_horaire:'Traitez les feuilles vertes, approuvez ou refusez les échanges de quart, validez les demandes d’absence et d’ajustement de paie, et recevez les disponibilités.',hrSub_agente_admin:'Classez les demandes d’absence signées dans le dossier des employé(e)s.',
 hrNewH:'Choisissez le formulaire à remplir. Vous le signez sur votre téléphone ; il suit ensuite son circuit et vous êtes averti(e) à chaque étape.',
 hrPunch:'Poinçon manqué',hrPeriod:'Du {a} au {b}',hrValid:'Valide à partir du {a}',hrSup:'Cadre de service qui signe',hrSupH:'La feuille lui est envoyée pour signature.',pickSup:'Choisissez…',
 hrSign:'Signer et envoyer',hrResend:'Corriger et renvoyer',hrSent:'Document signé et envoyé',hrSigL:'Votre signature',hrNeedSig:'Signez dans le cadre.',hrNeedSup:'Choisissez le cadre de service qui signe.',
 hrViewForm:'Formulaire',hrViewSheet:'Feuille',hrPrevH:'Voici votre feuille telle qu’elle sera imprimée.',hrSem:'Semaine {n}',hrYourStep:'Votre étape',hrReturn:'Retourner',hrReturnH:'Retourner à l’employé(e) pour correction (commentaire obligatoire).',
 hrAct_sup:'Signer (cadre de service)',hrAct_hor_verte:'Marquer traitée',hrAct_hor_jaune:'Envoyer à la direction',hrAct_dir:'Signer',hrAct_adm:'Classer au dossier',hrAct_hor_dispo:'Marquer reçue',
 hrLead_sup:'Vérifiez le pointage déclaré, puis signez pour l’approuver.',hrLead_hor_verte:'Inscrivez la correction dans Info Punch, puis marquez la feuille traitée.',
 hrLead_hor_jaune:'Vérifiez l’horaire : acceptez la demande, ou refusez-la en expliquant pourquoi. Elle part ensuite à la direction.',hrLead_dir:'Confirmez la décision de l’agente aux horaires (vous pouvez la changer), puis signez.',
 hrLead_adm:'Informez l’employé(e) de la décision, puis classez la demande dans son dossier.',hrLead_hor_dispo:'Prenez connaissance des disponibilités, puis marquez la feuille reçue (vos initiales et la date y sont inscrites).',
 hrWait:'En attente : {s}',hrDoneL:'Circuit terminé.',hrRetBy:'Retournée par {n} :',hrFix:'Corriger',hrWithdraw:'Retirer',hrEdit:'Modifier',hrDone2:'Terminé',hrDecision:'Décision',hrSigned:'Signé',hrFiled:'Classée',
 hrEmpFile:'Dossier',hrProfile:'Informations du dossier',empNo:'No d’employé(e)',service:'Service',poste:'Poste',phone2:'Téléphone 2',email:'Courriel',hrContact:'Mes coordonnées',
 hrAvailT:'Mes disponibilités (formulaire F9)',hrAvailH:'Remplissez une feuille par secteur. Elle est envoyée à l’agente aux horaires, qui bâtit l’horaire avec vos disponibilités.',hrFill:'Remplir',hrUpdate:'Mettre à jour',hrNotYet:'Pas encore remplie',hrLast:'Dernière : {d}',
 hrDocsOf:'Documents',hrAbsDays:'Jours d’absence acceptés (12 mois)',hrInProg:'En cours',hrNoEmp:'Aucun employé(e) de la résidence. Créez leurs comptes dans « Employés ».',hrOpenFile:'Ouvrir le dossier',
 hrDispoH:'Les disponibilités remises par les employé(e)s (la plus récente par secteur). N = nuit, J = jour, S = soir ; en italique : sur appel.',hrNoDispo:'Aucune feuille de disponibilités pour l’instant.',hrOnCall:'sur appel',
 hrEmpFields:'Dossier de l’employé(e)',a_hr_submit:'a signé et envoyé sa {typeL}',a_hr_resubmit:'a corrigé et renvoyé sa {typeL}',a_hr_sign:'a signé la {typeL} de {emp}',a_hr_return:'a retourné la {typeL} de {emp}',a_hr_file:'a classé la {typeL} de {emp} au dossier',a_hr_delete:'a supprimé la {typeL} de {emp}',a_hr_profile:'a mis à jour le dossier de {name}',ac_hr:'Documents internes',
 e_hr_need1_motif:'Cochez au moins un motif de la non-conformité.',e_hr_need1_nature:'Cochez au moins une nature d’absence.',e_supervisor:'Choisissez le cadre de service.',e_email:'Courriel invalide.',e_number:'Nombre invalide.',e_locked:'Ce document a déjà été traité.',hrSaved:'Dossier enregistré',hrReturned:'Document retourné à l’employé(e)',hrDoneMsg:'Étape enregistrée',
 hrWeekNote:'Maximum de 5 jours par semaine.',es_valide:'Validée',hrRedo:'Modifier et renvoyer',hrRedoH:'Changez votre demande (par exemple les dates) et renvoyez-la. La demande refusée reste à votre dossier.',hrRedone:'Une nouvelle demande a été envoyée.',hrSeeNew:'Voir la nouvelle demande',es_refuse:'Refusée',es_attente:'En attente',hrWhy:'Pourquoi :',hrMyDispo:'Mes disponibilités',sh_hrMyDispo:'Dispos',hrAccountS:'Compte',hrDispoSecH:'Remplissez une feuille par secteur. Elle est envoyée à l’agente aux horaires, qui bâtit l’horaire avec vos disponibilités. Pour changer vos disponibilités, mettez la feuille à jour.',hrFixH:'Corrigez le document et renvoyez-le.',hrOf:'Précisez',hrCount:'{n} document(s)',
 hrT_paie:'feuille bleue',hrT_echange:'feuille mauve',hrN_paie:'Demande d’ajustement de paie',hrN_echange:'Demande d’échange de quart',hrP_paie:'Feuille bleue',hrP_echange:'Feuille mauve',
 hrD_paie:'Prime soir/nuit, vacances ou temps supplémentaire non payés. L’agente aux horaires valide, puis la direction autorise et signe.',
 hrD_echange:'Échangez un quart avec un(e) collègue du même poste. Votre collègue accepte et signe, puis l’agente aux horaires approuve ou refuse l’échange et l’inscrit.',
 hs_a_accepter:'À accepter (collègue)',st_rep:'Collègue remplaçant(e)',hrRep:'Collègue qui vous remplace',hrRepH:'Seul(e)s les collègues de votre poste ({p}) peuvent vous remplacer. La demande lui est envoyée pour qu’il ou elle l’accepte.',hrRepNone:'Aucun(e) collègue de votre poste ({p}) dans la résidence.',hrNoPoste:'Votre poste n’est pas inscrit à votre dossier. Demandez à l’agente administrative de l’ajouter pour échanger un quart.',hrNeedRep:'Choisissez le ou la collègue qui vous remplace.',
 hrSupE:'Cadre qui approuve',hrAct_rep:'Accepter et signer',hrLead_rep:'Votre collègue vous demande d’échanger un quart. Vérifiez les dates et les quarts, puis acceptez et signez, ou refusez en expliquant pourquoi.',hrRefuse:'Refuser',hrRefuseH:'Refuser l’échange (raison obligatoire). La demande retourne à votre collègue.',
 hrLead_sup_echange:'Vérifiez l’échange (même poste, pas de temps supplémentaire), puis signez pour l’approuver.',hrAct_hor_paie:'Envoyer à la direction',hrLead_hor_paie:'Vérifiez les heures réclamées et le talon de paie : validez la demande, ou refusez-la en expliquant pourquoi. Elle part ensuite à la direction.',
 hrAct_hor_echange:'Signer la décision',hrLead_hor_echange:'Approuvez l’échange (même poste, pas de temps supplémentaire) et inscrivez-le à l’horaire, ou refusez-le en expliquant pourquoi. Votre signature va dans « Approuvé par ».',hrLead_dir_paie:'Confirmez la décision de l’agente aux horaires (vous pouvez la changer), puis autorisez et signez.',
 hrSwapTodo:'À faire',hrSwapsIn:'Échanges qu’on m’a demandés',hrSwapWith:'Échange avec {n}',hrSwapFor:'Remplace {n}',hrHours:'{n} h à corriger',
 e_hr_peer:'Choisissez un(e) collègue de la résidence.',e_hr_peer_poste:'Ce ou cette collègue n’a pas le même poste que vous.',e_hr_no_poste:'Votre poste n’est pas inscrit à votre dossier.'});
Object.assign(D.en,{r_agente_admin:'Administrative agent',r_employe:'Residence employee',
 hrInternal:'Internal documents',sh_hrInternal:'Documents',hrMine:'My documents',sh_hrMine:'Documents',hrNewS:'New document',sh_hrNew:'New',hrSettings:'Account & availability',sh_hrSettings:'Account',
 hrToSign:'To sign',sh_hrToSign:'To sign',dossiers:'Employee files',sh_dossiers:'Files',hrEmps:'Employees',sh_hrEmps:'Employees',hrDispos:'Availability',sh_hrDispos:'Avail.',
 hrT_verte:'green form',hrT_jaune:'yellow form',hrT_dispo_rpa:'availability form (RI-RPA)',hrT_dispo_chsld:'availability form (CHSLD)',
 hrN_verte:'Time-punch non-compliance',hrN_jaune:'Authorized absence request',hrN_dispo_rpa:'Availability · RI-RPA',hrN_dispo_chsld:'Availability · CHSLD',
 hrP_verte:'Green form',hrP_jaune:'Yellow form',hrP_dispo_rpa:'Orange form',hrP_dispo_chsld:'Orange form (CHSLD)',
 hrD_verte:'A forgotten or failed punch, a non-standard shift, a skipped break. Your supervisor signs, then payroll processes it.',
 hrD_jaune:'Leave, vacation, sick day, holiday. The scheduling agent checks the schedule, the director signs, then it is filed in your file.',
 hrD_dispo:'Your available shifts over two weeks, and on call. Handed to the scheduling agent.',
 hs_a_signer_sup:'To sign (supervisor)',hs_a_traiter:'To process (payroll)',hs_traite:'Processed',hs_a_valider:'To check (scheduling)',hs_a_signer_dir:'To sign (director)',hs_a_classer:'To file',hs_classe:'Filed',hs_a_recevoir:'To receive',hs_recu:'Received',hs_retourne:'Returned',
 st_emp:'Employee',st_sup:'Supervisor',st_hor:'Scheduling agent',st_dir:'Director',st_adm:'Administrative agent',
 hrTodo:'To do',hrAll:'All documents',hrNoTodo:'Nothing to do right now.',hrNone:'No documents.',hrAllTypes:'All',hrTypeDispo:'Availability',
 hrSub_directeur:'Your employees’ internal documents. Sign absence and pay adjustment requests after the scheduling agent.',hrSub_coordonnateur:'The green forms your employees ask you to sign.',
 hrSub_agent_horaire:'Process green forms, approve or refuse shift swaps, check absence and pay adjustment requests, and receive availability forms.',hrSub_agente_admin:'File signed absence requests in the employees’ files.',
 hrNewH:'Pick the form to fill in. You sign it on your phone; it then follows its route and you are notified at each step.',
 hrPunch:'Missed punch',hrPeriod:'From {a} to {b}',hrValid:'Valid from {a}',hrSup:'Supervisor who signs',hrSupH:'The form is sent to them to sign.',pickSup:'Choose…',
 hrSign:'Sign and send',hrResend:'Fix and resend',hrSent:'Document signed and sent',hrSigL:'Your signature',hrNeedSig:'Sign in the box.',hrNeedSup:'Choose the supervisor who signs.',
 hrViewForm:'Form',hrViewSheet:'Sheet',hrPrevH:'This is your form as it will be printed.',hrSem:'Week {n}',hrYourStep:'Your step',hrReturn:'Return',hrReturnH:'Return to the employee to fix (comment required).',
 hrAct_sup:'Sign (supervisor)',hrAct_hor_verte:'Mark processed',hrAct_hor_jaune:'Send to the director',hrAct_dir:'Sign',hrAct_adm:'File it',hrAct_hor_dispo:'Mark received',
 hrLead_sup:'Check the declared punch, then sign to approve it.',hrLead_hor_verte:'Enter the correction in Info Punch, then mark the form processed.',
 hrLead_hor_jaune:'Check the schedule: accept the request, or refuse it and explain why. It then goes to the director.',hrLead_dir:'Confirm the scheduling agent’s decision (you may change it), then sign.',
 hrLead_adm:'Tell the employee the decision, then file the request in their file.',hrLead_hor_dispo:'Read the availability, then mark the form received (your initials and the date are written on it).',
 hrWait:'Waiting: {s}',hrDoneL:'Route complete.',hrRetBy:'Returned by {n}:',hrFix:'Fix',hrWithdraw:'Withdraw',hrEdit:'Edit',hrDone2:'Done',hrDecision:'Decision',hrSigned:'Signed',hrFiled:'Filed',
 hrEmpFile:'File',hrProfile:'File details',empNo:'Employee no.',service:'Department',poste:'Job',phone2:'Phone 2',email:'Email',hrContact:'My contact details',
 hrAvailT:'My availability (form F9)',hrAvailH:'Fill in one form per sector. It goes to the scheduling agent, who builds the schedule from it.',hrFill:'Fill in',hrUpdate:'Update',hrNotYet:'Not filled in yet',hrLast:'Last: {d}',
 hrDocsOf:'Documents',hrAbsDays:'Accepted absence days (12 months)',hrInProg:'In progress',hrNoEmp:'No residence employees yet. Create their accounts under “Employees”.',hrOpenFile:'Open file',
 hrDispoH:'Availability handed in by employees (the latest per sector). N = night, J = day, S = evening; italics: on call.',hrNoDispo:'No availability forms yet.',hrOnCall:'on call',
 hrEmpFields:'Employee file',a_hr_submit:'signed and sent their {typeL}',a_hr_resubmit:'fixed and resent their {typeL}',a_hr_sign:'signed {emp}’s {typeL}',a_hr_return:'returned {emp}’s {typeL}',a_hr_file:'filed {emp}’s {typeL}',a_hr_delete:'deleted {emp}’s {typeL}',a_hr_profile:'updated {name}’s file',ac_hr:'Internal documents',
 e_hr_need1_motif:'Tick at least one reason.',e_hr_need1_nature:'Tick at least one kind of absence.',e_supervisor:'Choose the supervisor.',e_email:'Invalid email.',e_number:'Invalid number.',e_locked:'This document was already processed.',hrSaved:'File saved',hrReturned:'Document returned to the employee',hrDoneMsg:'Step saved',
 hrWeekNote:'At most 5 days per week.',es_valide:'Approved',hrRedo:'Change and resend',hrRedoH:'Change your request (the dates, for example) and send it again. The refused request stays in your file.',hrRedone:'A new request was sent.',hrSeeNew:'See the new request',es_refuse:'Refused',es_attente:'Pending',hrWhy:'Why:',hrMyDispo:'My availability',sh_hrMyDispo:'Avail.',hrAccountS:'Account',hrDispoSecH:'Fill in one form per sector. It goes to the scheduling agent, who builds the schedule from it. To change your availability, update the form.',hrFixH:'Fix the document and send it again.',hrOf:'Specify',hrCount:'{n} document(s)',
 hrT_paie:'blue form',hrT_echange:'purple form',hrN_paie:'Pay adjustment request',hrN_echange:'Shift swap request',hrP_paie:'Blue form',hrP_echange:'Purple form',
 hrD_paie:'Missing evening/night premium, unpaid vacation or overtime. The scheduling agent validates it, then the director authorizes and signs.',
 hrD_echange:'Swap a shift with a colleague who has the same job. Your colleague accepts and signs, then the scheduling agent approves or refuses the swap and records it.',
 hs_a_accepter:'To accept (colleague)',st_rep:'Replacing colleague',hrRep:'Colleague who replaces you',hrRepH:'Only colleagues with your job ({p}) can replace you. The request goes to them to accept.',hrRepNone:'No colleague with your job ({p}) at the residence.',hrNoPoste:'Your job is not in your file. Ask the administrative agent to add it to swap a shift.',hrNeedRep:'Choose the colleague who replaces you.',
 hrSupE:'Supervisor who approves',hrAct_rep:'Accept and sign',hrLead_rep:'A colleague asks to swap a shift with you. Check the dates and shifts, then accept and sign, or refuse and say why.',hrRefuse:'Refuse',hrRefuseH:'Refuse the swap (reason required). The request goes back to your colleague.',
 hrLead_sup_echange:'Check the swap (same job, no overtime), then sign to approve it.',hrAct_hor_paie:'Send to the director',hrLead_hor_paie:'Check the hours claimed and the pay stub: validate the request, or refuse it and say why. It then goes to the director.',
 hrAct_hor_echange:'Sign the decision',hrLead_hor_echange:'Approve the swap (same job, no overtime) and record it in the schedule, or refuse it and say why. Your signature goes in “Approved by”.',hrLead_dir_paie:'Confirm the scheduling agent’s decision (you may change it), then authorize and sign.',
 hrSwapTodo:'To do',hrSwapsIn:'Swaps I was asked to take',hrSwapWith:'Swap with {n}',hrSwapFor:'Replaces {n}',hrHours:'{n} h to fix',
 e_hr_peer:'Choose a colleague from the residence.',e_hr_peer_poste:'This colleague does not have the same job as you.',e_hr_no_poste:'Your job is not in your file.'});
Object.assign(IC,{hrdocs:'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M9 13h6M9 17h6',hrnew:'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M12 12v6M9 15h6',
 mydispo:'M8 2v4M16 2v4M3 9h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2M8 14h.01M12 14h.01M16 14h.01',dossiers:'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',hrdispos:'M8 2v4M16 2v4M3 9h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01'});
ACATS.splice(1,0,'hr');
const RES_STAFF=['directeur','coordonnateur','agent_horaire','agente_admin','chef_unite','chef_maint'];
// the head office and the section heads work only in the internal system (no agency sheets or invoices)
const INT_ONLY=['employe','siege','chef_unite','chef_maint'];
const hrDocs=()=>S.data.hrDocs||[];
const hrQueue=u=>hrDocs().filter(d=>HF.canAct(d,u));
const hrForm=type=>S.hr?.forms?.[type]||null;
const hrStatus=s=>`<span class="chip hst-${esc(s)}">${esc(t('hs_'+s))}</span>`;
const hrKey=type=>HF.isDispo(type)?'dispo':type;
// what the employee sees: approved, refused (with the reason) or pending
function empOutcome(d){const v=d.values||{},H=d.history||[];
 if(d.status==='retourne'){const r=[...H].reverse().find(h=>h.action==='return');return{k:'refuse',why:r?.note||'',by:r?.by}}
 if(HF.decided(d)){if(v.decision==='Refusée'){const dh=[...H].reverse().find(h=>h.step==='dir'),hh=[...H].reverse().find(h=>h.step==='hor');
   const both=v.dir_comm&&v.hor_comm;return{k:'refuse',why:both?`${t('st_dir')} : ${v.dir_comm} · ${t('st_hor')} : ${v.hor_comm}`:v.dir_comm||v.hor_comm||'',by:both?null:v.dir_comm?dh?.by:hh?.by}}return{k:'valide'}}
 if(HF.DONE.includes(d.status))return{k:'valide'};return{k:'attente'}}
// a refused yellow form: the employee changes it and sends it again as a new request
const hrRedoOf=d=>hrDocs().find(x=>x.values?.replaces===d.id);
function hrRedoBtn(d){if(d.status==='retourne')return`<div class="filters" style="margin:12px 0 0"><button class="btn p" data-act="go" data-v="hrform" data-id="${esc(d.id)}">${esc(t('hrFix'))}</button></div>`;
 if(!HF.TYPES[d.type]?.decides)return'';const n=hrRedoOf(d);return`<div class="filters" style="margin:12px 0 0">${n?`<span class="small">${esc(t('hrRedone'))}</span><button class="btn s" data-act="hropen" data-id="${esc(n.id)}">${esc(t('hrSeeNew'))}</button>`:`<button class="btn p" data-act="go" data-v="hrform" data-id="copy:${esc(d.id)}">${esc(t('hrRedo'))}</button>`}</div>`}
const empChip=d=>{const o=empOutcome(d);return`<span class="chip hst-e_${o.k}">${esc(t('es_'+o.k))}</span>`};
const ymdShort=s=>s?pd(s).toLocaleDateString(loc(),{day:'numeric',month:'short',year:'numeric'}):'';
const pcNav=(u,w)=>S.sched&&!S.sched.locked&&PC_ROLES.includes(u.role)?[['punch',t('punchNav'),0,t('sh_punch'),...(w?[w]:[])]]:[];
function hrNav(u){const q=hrQueue(u).length;
 if(u.role==='employe')return[...(S.sched?.locked?[]:[['horaire',t('myShifts'),myChanged(u),t('sh_horaire')]]),['hrnew',t('hrNewS'),0,t('sh_hrNew'),'w'],['hrdocs',t('hrMine'),hrDocs().filter(d=>d.status==='retourne'&&d.employeeId===u.id).length+q,t('sh_hrMine')],['formation',t('training'),(S.train?.must||[]).length,t('sh_training')],['annonces',t('annS'),annUnread(),t('sh_ann')],['mydispo',t('hrMyDispo'),0,t('sh_hrMyDispo'),'w'],['account',t('hrAccountS'),0,t('hrAccountS'),'n']];
 if(u.role==='coordonnateur')return[['hrdocs',t('hrToSign'),q,t('sh_hrToSign')],['horaire',t('horaire'),0,t('sh_horaire')],['annonces',t('annS'),annUnread(),t('sh_ann')]];
 // the head office: its residences (how each is run), the announcements and the training it pushes
 if(u.role==='siege')return[['orga',t('orgaRes'),0,t('orgaResS')],['annonces',t('annS'),0,t('sh_ann')],['formation',t('training'),0,t('sh_training')]];
 // a section head: the forms of their team, their team's files and training, the schedule
 if(HF.TEAMS[u.role])return[['hrdocs',t('hrTeamDocs'),q,t('sh_hrTeamDocs')],['dossiers',t('myTeam'),0,t('myTeam')],['formation',t('training'),0,t('sh_training')],['horaire',t('horaire'),0,t('sh_horaire')],['annonces',t('annS'),annUnread(),t('sh_ann')]];
 if(u.role==='agent_horaire')return[['horaire',t('repartNav'),schedShort(),t('sh_repart')],...pcNav(u),['hrdocs',t('hrInternal'),q,t('sh_hrInternal')],['hrdispos',t('hrDispos'),hrDocs().filter(d=>d.status==='a_recevoir').length,t('sh_hrDispos')],['annonces',t('annS'),annUnread(),t('sh_ann')]];
 if(u.role==='agente_admin')return[['hrdocs',t('hrInternal'),q,t('sh_hrInternal')],['dossiers',t('dossiers'),0,t('sh_dossiers')],['formation',t('training'),0,t('sh_training')],['annonces',t('annS'),annUnread(),t('sh_ann')],['horaire',t('repartNav'),0,t('sh_repart')],...pcNav(u),['hiring',t('hjNav'),S.hiringN||0,t('sh_hj')],['users',t('hrEmps'),0,t('sh_hrEmps')]];
 return[['hrdocs',t('hrInternal'),q,t('sh_hrInternal')],['horaire',t('repartNav'),schedShort(),t('sh_repart')],...pcNav(u),['annonces',t('annS'),anns().filter(a=>a.status==='a_approuver').length,t('sh_ann')],['formation',t('training'),0,t('sh_training')],['dossiers',t('dossiers'),0,t('sh_dossiers')],['hrdispos',t('hrDispos'),0,t('sh_hrDispos')],['orga',t('orgaMine'),0,t('orgaMine')],['hiring',t('hjNav'),S.hiringN||0,t('sh_hj')],['users',t('users'),0,t('sh_users')]]}
// the tab badges: short slots in the next 7 days (scheduling), shifts changed in the last two days (employee)
function schedShort(){if(!SC||!S.sched||S.sched.locked)return 0;if(S.sched.slots){const td=today();let n=0;for(const d of [td,SC.addDays(td,1)])for(const sl of S.sched.slots){const st=SC.slotState(sl,d,S.sched.shifts,S.sched.repart?.[d]).state;if(st==='open'||st==='absent')n++}return n}const td=today(),R=S.sched.rules;let n=0;for(const d of [...Array(7)].map((_,i)=>SC.addDays(td,i)))for(const q of SC.QUARTS)if(SC.coverage(d,q,S.sched.shifts,posteOf,R).short.length)n++;return n}
function myChanged(u){if(!S.sched||S.sched.locked)return 0;return S.sched.shifts.filter(s=>s.userId===u.id&&s.date>=today()&&s.updatedAt&&new Date(s.updatedAt)-new Date(s.createdAt)>6e4&&Date.now()-new Date(s.updatedAt)<2*864e5).length}
// one line of a document list
function hrSubline(d){const v=d.values||{};const mine=me()?.id;
 if(d.type==='paie')return[v.nb_heures?t('hrHours').replace('{n}',v.nb_heures):'',(v.decision&&(me()?.role!=='employe'||HF.decided(d)))?v.decision:''].filter(Boolean).join(' · ');
 if(d.type==='echange'){const other=d.repId===mine?(byId('users',d.employeeId)?.name||d.empName):(byId('users',d.repId)?.name||[v.rem_prenom,v.rem_nom].filter(Boolean).join(' '));return(d.repId===mine?t('hrSwapFor'):t('hrSwapWith')).replace('{n}',other)+(v.dem_prevu?' · '+ymdShort(v.dem_prevu):'')}
 if(d.type==='verte')return v.d_punch?t('hrPunch')+' : '+ymdShort(v.d_punch):'';
 if(d.type==='jaune')return v.du?t('hrPeriod').replace('{a}',ymdShort(v.du)).replace('{b}',ymdShort(v.au||v.du))+(v.decision&&(me()?.role!=='employe'||HF.decided(d))?' · '+v.decision:''):'';
 return v.valide_du?t('hrValid').replace('{a}',ymdShort(v.valide_du)):''}
function hrCards(list,showName){return`<div class="cards">${list.map(d=>{const sw=HF.TYPES[d.type];
 return`<button class="sc hrc" data-act="hropen" data-id="${esc(d.id)}"><span class="hrsw hr-${esc(sw?.color||'')}">${esc(sw?.code||'')}</span><span class="m"><b>${esc(showName?(byId('users',d.employeeId)?.name||d.empName):t('hrN_'+d.type))}</b><span>${esc(showName?t('hrN_'+d.type):'')}${showName&&hrSubline(d)?' · ':''}${esc(hrSubline(d))}</span></span><span class="h"><span class="small mute">${esc(fdShort((d.updatedAt||d.createdAt||'').slice(0,10)))}</span>${me()?.role==='employe'&&d.employeeId===me()?.id?empChip(d):hrStatus(d.status)}</span>${me()?.role==='employe'&&d.employeeId===me()?.id&&empOutcome(d).why?`<span class="hrwhy"><b>${esc(t('hrWhy'))}</b> ${esc(empOutcome(d).why)}${empOutcome(d).by?` <span class="mute">(${esc(uname(empOutcome(d).by))})</span>`:''}</span>`:''}</button>`}).join('')}</div>`}
function vHrDocs(m,u){const all=hrDocs();
 if(u.role==='employe'){const ret=all.filter(d=>d.status==='retourne'&&d.employeeId===u.id);const mineL=all.filter(d=>!HF.isDispo(d.type)&&d.employeeId===u.id);const todo=hrQueue(u);const swapsIn=all.filter(d=>d.repId===u.id&&!todo.includes(d));
  m.innerHTML=`<div style="max-width:640px;margin:0 auto"><div class="head"><div><h1>${esc(t('hrMine'))}</h1><p class="sub">${esc(u.name)} · ${esc(S.settings?.name||'')}</p></div></div>
  ${annUnread()?`<button class="alert annalert" data-act="go" data-v="annonces">${ic('annonces')}<span><b>${esc(nt('annUnread',annUnread()))}</b></span></button>`:''}
  ${ret.map(d=>`<button class="alert" data-act="hropen" data-id="${esc(d.id)}">${ic('alert')}<span><b>${esc(t('hrN_'+d.type))}</b> · ${esc(t('hs_retourne'))}</span></button>`).join('')}
  ${todo.length?`<div class="gh">${esc(t('hrSwapTodo'))} <span class="mute">${todo.length}</span></div>${hrCards(todo,true)}`:''}
  <div class="hrpick two">${['verte','jaune','paie','echange'].map(k=>hrPick(k,1)).join('')}</div>
  <div class="gh">${esc(t('hrDocsOf'))}</div>${mineL.length?hrCards(mineL,false):`<div class="card"><p class="empty">${esc(t('hrNone'))}</p></div>`}
  ${swapsIn.length?`<div class="gh">${esc(t('hrSwapsIn'))}</div>${hrCards(swapsIn,true)}`:''}</div>`;return}
 const f=S.hf||(S.hf={type:'',status:'',q:''});const qAll=hrQueue(u),q=qAll.filter(d=>!f.type||hrKey(d.type)===f.type);const qs=f.q.trim().toLowerCase();
 const list=all.filter(d=>(!f.type||hrKey(d.type)===f.type)&&(!f.status||d.status===f.status)&&(!qs||(byId('users',d.employeeId)?.name||d.empName||'').toLowerCase().includes(qs)));
 const types=[...new Set(all.map(d=>hrKey(d.type)))];
 m.innerHTML=`<div class="head"><div><h1>${esc(u.role==='coordonnateur'?t('hrToSign'):HF.TEAMS[u.role]?t('hrTeamDocs'):t('hrInternal'))}</h1><p class="sub">${esc(t('hrSub_'+u.role))}</p></div></div>
 ${types.length>1?`<div class="chipbar hrtypes" role="group" aria-label="${esc(t('hrTypeF'))}"><button data-act="hrft" data-v="" aria-pressed="${!f.type}">${esc(t('hrAllTypes'))}${qAll.length?` <span class="tdn">${qAll.length}</span>`:''}</button>${['verte','jaune','paie','echange','dispo'].filter(k=>types.includes(k)).map(k=>{const n=qAll.filter(d=>hrKey(d.type)===k).length;return`<button data-act="hrft" data-v="${k}" aria-pressed="${f.type===k}"><span class="hrdot hr-${k==='dispo'?'orange':HF.TYPES[k]?.color||k}"></span>${esc(k==='dispo'?t('hrTypeDispo'):t('hrP_'+k))}${n?` <span class="tdn" title="${esc(t('hrTodo'))}">${n}</span>`:''}</button>`}).join('')}</div>`:''}
 <div class="gh" style="margin-top:4px">${esc(t('hrTodo'))} <span class="mute">${q.length}</span></div>${q.length?hrCards(q,true):`<div class="card"><p class="empty">${esc(f.type&&qAll.length?t('hrNoTodoType'):t('hrNoTodo'))}</p></div>`}
 <div class="gh">${esc(t('hrAll'))}</div>
 <div class="filters"><select data-hf="status" aria-label="${esc(t('status'))}">${opt('',t('allSt'),!f.status)}${HF.STATUSES.filter(s=>all.some(d=>d.status===s)).map(s=>opt(s,t('hs_'+s),f.status===s)).join('')}</select>
 <input type="search" data-hf="q" placeholder="${esc(t('search'))}" value="${esc(f.q)}" aria-label="${esc(t('search'))}"></div>
 <p class="small mute fcount">${esc(nt('hrCount',list.length))}</p>${list.length?hrCards(list,true):`<div class="card"><p class="empty">${esc(t('hrNone'))}</p></div>`}`}
function hrPick(k,short){return`<button class="hrpk" data-act="go" data-v="hrform" data-id="${k}"><span class="hrsw${short?'':' big'} hr-${HF.TYPES[k].color}">${esc(HF.TYPES[k].code)}</span><span><b>${esc(t('hrN_'+k))}</b><span class="small mute">${esc(t('hrP_'+k))}${short?'':' · '+esc(t('hrD_'+hrKey(k)))}</span></span>${ic('chev')}</button>`}
function vHrNew(m,u){m.innerHTML=`<div style="max-width:640px;margin:0 auto"><div class="head"><div><h1>${esc(t('hrNewS'))}</h1><p class="sub">${esc(t('hrNewH'))}</p></div></div>
 <div class="hrpick">${['verte','jaune','paie','echange','dispo_rpa','dispo_chsld'].map(k=>hrPick(k)).join('')}</div></div>`}
/* the employee fills in a form (new, or a returned one to fix) */
function hrPrefill(u,type){const p=u.hr||{},parts=String(u.name||'').trim().split(/\s+/);const auto={initials:parts.map(w=>w[0]||'').join('').toUpperCase(),last:parts.length>1?parts[parts.length-1]:u.name,first:parts.length>1?parts.slice(0,-1).join(' '):'',empNo:p.empNo,service:p.service,poste:p.poste,phone:u.phone,phone2:p.phone2,email:p.email};
 // an availability form starts from the last one sent for this sector
 const last=HF.isDispo(type)?hrDocs().filter(d=>d.type===type).sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt)))[0]:null;
 const v={};if(last){const keep=HF.stepFields(type,'emp');keep.forEach(f=>{if(last.values[f.id]!=null)v[f.id]=last.values[f.id]})}
 HF.stepFields(type,'emp').forEach(f=>{if(f.auto&&!v[f.id]&&auto[f.auto])v[f.id]=String(auto[f.auto])});
 if(type==='dispo_rpa'||type==='dispo_chsld'){if(!v.valide_du||v.valide_du<today())v.valide_du=today()}
 if(v.service&&HF.isDispo(type)&&!HF.SERVICES.includes(v.service))delete v.service;if(v.poste&&!HF.POSTES.includes(v.poste))delete v.poste;return v}
function hrFieldHtml(f,v){const id='hv_'+f.id,val=v[f.id],rq=f.req?' <span class="req">*</span>':'';
 if(f.type==='checkbox')return`<div class="row inline"><label for="${id}">${esc(f.label)}${rq}</label><input type="checkbox" class="switch" id="${id}" data-hv="${esc(f.id)}"${val?' checked':''}></div>`;
 let inp;if(f.type==='textarea')inp=`<textarea id="${id}" data-hv="${esc(f.id)}" rows="3" maxlength="1000">${esc(val||'')}</textarea>`;
 else if(f.type==='select')inp=f.opts.length<=3?`<span class="seg wrap hrseg" role="radiogroup" aria-label="${esc(f.label)}">${f.opts.map(o=>`<button type="button"${o==='Acceptée'?' class="tone-ok"':o==='Refusée'?' class="tone-no"':''} data-act="hrsel" data-f="${esc(f.id)}" data-v="${esc(o)}" aria-pressed="${val===o}">${esc(o)}</button>`).join('')}</span><input type="hidden" id="${id}" data-hv="${esc(f.id)}" value="${esc(val||'')}">`:`<select id="${id}" data-hv="${esc(f.id)}">${opt('','—',!val)}${f.opts.map(o=>opt(o,o,val===o)).join('')}</select>`;
 else inp=`<input id="${id}" data-hv="${esc(f.id)}" type="${f.type==='number'?'text':f.type}"${f.type==='number'?' inputmode="decimal"':''} value="${esc(val||'')}" maxlength="200">`;
 return`<div class="row"><label for="${id}">${esc(f.label)}${rq}</label>${inp}</div>`}
const hrOfOn=(f,v)=>{const p=f.of;return p==='ts'?v.ts==='Oui':!!v[p]};
function hrGridHtml(g,v,ro){const W=[1,2].map(w=>`<div class="hrgw"><div class="hrgt">${esc(t('hrSem').replace('{n}',w))}</div><table class="hrgrid${ro?' ro':''}"><thead><tr><th></th>${HF.DAYS.map(d=>`<th>${d}</th>`).join('')}</tr></thead><tbody>
 ${HF.GSHIFTS.map(s=>`<tr><th>${esc(t('sl_'+s)!=='sl_'+s?t('sl_'+s):s)}</th>${HF.DAYS.map((_,d)=>{const k=HF.gridKey(g,w,d,s),on=!!v[k];return`<td>${ro?(on?'<span class="hrx">✕</span>':''):`<label class="hrcell"><input type="checkbox" data-hv="${k}"${on?' checked':''} aria-label="${esc(t('hrSem').replace('{n}',w))} ${HF.DAYS[d]} ${s}"><span></span></label>`}</td>`}).join('')}</tr>`).join('')}</tbody></table></div>`).join('');return`<div class="hrgwrap">${W}</div>`}
function hrSectionsHtml(type,step,v){return HF.TYPES[type].sections.filter(s=>s.step===step).map(s=>{
 if(s.grid)return`<div class="gh">${esc(s.title)}</div><p class="gf flh" style="margin:0 6px 8px">${esc(s.note||'')}</p>${hrGridHtml(s.grid,v)}`;
 const main=s.fields.filter(f=>!f.of),subs=s.fields.filter(f=>f.of);
 const rows=main.map(f=>hrFieldHtml(f,v)+subs.filter(x=>x.of===f.id).map(x=>`<div class="hrof" data-of="${esc(f.id)}"${hrOfOn(x,v)?'':' hidden'}>${hrFieldHtml(x,v)}</div>`).join('')).join('');
 return`<div class="gh">${esc(s.title)}</div>${s.note?`<p class="gf flh" style="margin:0 6px 8px">${esc(s.note)}</p>`:''}<div class="group">${rows}</div>`}).join('')}
function vHrForm(m,u){S.editing=true;const arg=S.arg||'verte';const src=String(arg).startsWith('copy:')?byId('hrDocs',arg.slice(5)):null;const ex=src?null:byId('hrDocs',arg);const type=src?src.type:ex?ex.type:arg;if(!HF.TYPES[type]){m.innerHTML=`<p class="empty">${esc(t('noData'))}</p>`;return}
 if(!S.hrf||S.hrf.key!==arg)S.hrf={key:arg,type,values:ex?{...ex.values}:src?Object.fromEntries(HF.stepFields(type,'emp').filter(f=>src.values[f.id]!=null).map(f=>[f.id,src.values[f.id]])):{...hrPrefill(u,type),...(S.hrPre?.type===type?S.hrPre.vals:{})},supId:ex?.supId||src?.supId||'',repId:ex?.repId||src?.repId||'',view:'form',replaces:src?.id||null};
 const F=S.hrf,v=F.values,T=HF.TYPES[type];const SUPO={coordonnateur:0,chef_unite:1,chef_maint:1,directeur:2};const sups=S.data.users.filter(x=>x.residenceId===u.residenceId&&HF.STEP_ROLES.sup.includes(x.role)&&HF.supsFor(x.role,u.hr)).sort((a,b)=>SUPO[a.role]-SUPO[b.role]||a.name.localeCompare(b.name));
 const last=ex?.status==='retourne'?[...ex.history].reverse().find(h=>h.action==='return'):null;const so=src?empOutcome(src):null;
 const myPoste=u.hr?.poste||'';const peers=S.data.users.filter(x=>x.role==='employe'&&x.id!==u.id&&x.residenceId===u.residenceId&&myPoste&&x.poste===myPoste).sort((a,b)=>a.name.localeCompare(b.name));
 const hasSup=T.flow.some(s=>s.k==='sup');
 const peerHtml=T.peer?`<div class="gh">${esc(t('hrRep'))}</div><div class="group"><div class="row">${!myPoste?`<p class="note" style="margin:0">${esc(t('hrNoPoste'))}</p>`:peers.length?`<label for="hrRepSel">${esc(t('hrRep'))} <span class="req">*</span></label><select id="hrRepSel">${opt('',t('pickSup'),!F.repId)}${peers.map(x=>opt(x.id,x.name+' · '+x.poste,F.repId===x.id)).join('')}</select><span class="small mute" style="font-weight:400">${esc(t('hrRepH').replace('{p}',myPoste))}</span>`:`<p class="note" style="margin:0">${esc(t('hrRepNone').replace('{p}',myPoste))}</p>`}</div></div>`:'';
 m.innerHTML=`${navbar('go',HF.isDispo(type)?'mydispo':'hrdocs')}<div class="hrform-w"><div class="head"><div><h1><span class="hrsw hr-${T.color}">${esc(T.code)}</span> ${esc(t('hrN_'+type))}</h1><p class="sub">${esc(t('hrP_'+type))}${T.sector?' · '+esc(T.sector):''}</p></div>
 <span class="seg"><button data-act="hrfview" data-v="form" aria-pressed="${F.view!=='sheet'}">${esc(t('hrViewForm'))}</button><button data-act="hrfview" data-v="sheet" aria-pressed="${F.view==='sheet'}">${esc(t('hrViewSheet'))}</button></span></div>
 ${last?`<p class="note">${esc(t('hrRetBy').replace('{n}',uname(last.by)))} <b>${esc(last.note)}</b></p>`:''}${so?`<div class="hrwhy big"><b>${esc(t('hrWhy'))}</b> ${esc(so.why||'—')}<br><span class="small">${esc(t('hrRedoH'))}</span></div>`:''}
 <div id="hrPrevW"${F.view==='sheet'?'':' hidden'}><p class="small mute" style="margin:0 4px 8px">${esc(t('hrPrevH'))}</p><div class="card flush pdfcard"><div id="hrPrev"></div></div></div>
 <div id="hrFormW"${F.view==='sheet'?' hidden':''}>
 ${(()=>{const h=hrSectionsHtml(type,'emp',v);if(!T.peer)return h;const i=h.indexOf('<div class="gh">Quart du remplaçant');return i<0?h:h.slice(0,i)+peerHtml+h.slice(i)})()}

 ${hasSup?`<div class="gh">${esc(T.peer?t('hrSupE'):t('hrSup'))}</div><div class="group"><div class="row"><label for="hrSupSel">${esc(T.peer?t('hrSupE'):t('hrSup'))} <span class="req">*</span></label><select id="hrSupSel">${opt('',t('pickSup'),!F.supId)}${sups.map(x=>opt(x.id,x.name+' · '+t('r_'+x.role),F.supId===x.id)).join('')}</select><span class="small mute" style="font-weight:400">${esc(t('hrSupH'))}</span></div></div>`:''}
 </div>
 <div class="gh">${esc(t('hrSigL'))}</div><div class="card" style="padding:12px">${padHtml('padH')}</div>
 <p id="hrErr" role="alert" style="color:var(--danger);font-weight:600;margin:12px 4px 0"></p>
 <div class="actionbar">${ex&&ex.status!=='retourne'?`<button class="btn d" data-act="hrdel" data-id="${esc(ex.id)}">${esc(t('hrWithdraw'))}</button><span style="flex:1"></span>`:''}<button class="btn" data-act="go" data-v="${HF.isDispo(type)?'mydispo':'hrdocs'}">${esc(t('cancel'))}</button><button class="btn p" data-act="hrsend">${esc(ex?t('hrResend'):t('hrSign'))}</button></div></div>`;
 pad('padH');pads.padH.onEnd=()=>{if(S.hrf.view==='sheet')hrFormPreview()};if(F.view==='sheet')hrFormPreview()}
const HR_MIRROR={dem_prevu:'rem_trav',dem_prevu_q:'rem_trav_q',dem_trav:'rem_prevu',dem_trav_q:'rem_prevu_q'};
function hrReadForm(){const F=S.hrf;if(!F)return{};document.querySelectorAll('#hrFormW [data-hv]').forEach(el=>{F.values[el.dataset.hv]=el.type==='checkbox'?el.checked:el.value.trim()});const s=$('#hrSupSel');if(s)F.supId=s.value;const r=$('#hrRepSel');if(r)F.repId=r.value;return F.values}
function hrFormPreview(){const el=$('#hrPrev'),F=S.hrf;if(!el||!F)return;const fm=hrForm(F.type);if(!fm)return;if(!el.dataset.m){mountPdf(el,fm);el.dataset.m='1'}
 const path=pads.padH?.path();const v={...hrReadForm(),emp_date:today()};if(!v.date)v.date=today();
 paintOverlay(el,fm,fm.fields,{values:HF.pdfValues({type:F.type,values:v},S.settings?.name),sigs:path?{emp:{d:path}}:{}})}
function hrCheck(type,step,v){for(const s of HF.TYPES[type].sections){if(s.step!==step||s.grid)continue;
  for(const f of s.fields){const need=f.req||(f.reqIf&&v[f.reqIf[0]]===f.reqIf[1]);if(need&&!v[f.id])return t('needF')+f.label}
  if(s.need1&&!s.fields.some(f=>f[s.need1]&&v[f.id]))return t('e_hr_need1_'+s.need1)}
 if(type==='jaune'&&step==='emp'&&v.du&&v.au&&v.au<v.du)return t('e_period');return''}
async function hrSend(btn){const F=S.hrf,u=me();const v=hrReadForm(),err=$('#hrErr');const ex=byId('hrDocs',F.key);
 const miss=hrCheck(F.type,'emp',v);if(miss){err.textContent=miss;if(F.view==='sheet')hrToggleView('form');return}
 if(HF.TYPES[F.type].peer&&!F.repId){err.textContent=u.hr?.poste?t('hrNeedRep'):t('hrNoPoste');$('#hrRepSel')?.focus();return}
 if(HF.TYPES[F.type].flow.some(s=>s.k==='sup')&&!F.supId){err.textContent=t('hrNeedSup');$('#hrSupSel')?.focus();return}
 const sg=pads.padH?.path();if(!sg){err.textContent=t('hrNeedSig');$('#padH')?.scrollIntoView({block:'center',behavior:'smooth'});return}
 err.textContent='';btn.disabled=true;let nid=ex?.id;
 const ok=await write(async()=>{const j=await api(ex?'PUT':'POST',ex?'/api/hr/docs/'+ex.id:'/api/hr/docs',{type:F.type,values:v,supId:F.supId,repId:F.repId,signature:sg,...(F.replaces?{replaces:F.replaces}:{})});nid=j.id},t('hrSent'));
 if(btn.isConnected)btn.disabled=false;if(ok){S.hrf=null;go('hrdoc',nid)}}
function hrToggleView(w){const F=S.hrf;if(!F)return;hrReadForm();F.view=w;$('#hrPrevW').hidden=w!=='sheet';$('#hrFormW').hidden=w==='sheet';document.querySelectorAll('[data-act=hrfview]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.v===w));if(w==='sheet')hrFormPreview()}
/* one document: the sheet (or a summary), its steps, and what the current person can do */
function hrStepsHtml(d){const T=HF.TYPES[d.type],H=d.history||[];const cur=HF.stepOf(d);const ret=d.status==='retourne';
 const RO={emp:'employe',rep:'employe',sup:'coord',hor:'agency',dir:'dir',adm:'own'};
 return`<ol class="steps h">${T.flow.map((st,i)=>{const h=[...H].reverse().find(x=>(i===0?(x.action==='submit'||x.action==='resubmit'):x.action==='sign'&&x.step===st.k));const lastRet=[...H].reverse().find(x=>x.action==='return');
  const done=!!h&&!(ret&&i>0&&lastRet&&h.at<lastRet.at)&&!(ret&&i===0);const now=!done&&(cur?cur.k===st.k:ret&&i===0);
  const pid=st.k==='sup'?d.supId:st.k==='rep'?d.repId:'';const who=pid?uname(pid):t('st_'+st.k);
  return`<li class="ro-${RO[st.k]}${done?' done':now?' now':''}"><span class="sd">${done?ic('check'):i+1}</span><span class="sm"><span class="small mute">${esc(t('st_'+st.k))}</span>${done?`<b>${esc(uname(h.by)!=='—'?uname(h.by):d.empName)}</b><span class="small">${esc(new Date(h.at).toLocaleString(loc(),{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}))}${h.decision?' · '+esc(h.decision):''}</span>`:now?`<span class="small">${esc(ret?t('waitFix'):pid?who:t('waitingSig'))}</span>`:`<span class="small mute">${esc(pid?who:t('notYet'))}</span>`}</span></li>`}).join('')}</ol>`}
function hrSummary(d){const v=d.values||{};const T=HF.TYPES[d.type];const shown=new Set();
 return T.sections.map(s=>{if(s.grid)return`<div class="gh">${esc(s.title)}</div>${hrGridHtml(s.grid,v,true)}`;
  const rows=s.fields.filter(f=>{if(shown.has(f.id+s.step))return false;shown.add(f.id+s.step);const x=v[f.id];return f.type==='checkbox'?x:x!==''&&x!=null}).map(f=>`<div class="row inline"><span>${esc(f.label)}</span><b>${esc(f.type==='checkbox'?'✓':f.type==='date'?ymdShort(v[f.id]):v[f.id])}</b></div>`).join('');
  return rows?`<div class="gh">${esc(s.title)}</div><div class="group">${rows}</div>`:''}).join('')}
const tv=(a,b)=>{const k=a+'_'+b,x=t(k);return x!==k?x:t(a)};
function hrActLabel(d,st){if(st.k==='hor')return t('hrAct_hor_'+hrKey(d.type));return tv('hrAct_'+st.k,hrKey(d.type))}
function hrLead(d,st){if(st.k==='hor')return t('hrLead_hor_'+hrKey(d.type));return tv('hrLead_'+st.k,hrKey(d.type))}
const hrWho=(d,st)=>st.k==='sup'?uname(d.supId):st.k==='rep'?uname(d.repId):t('st_'+st.k);
function vHrDoc(m,u){const d=byId('hrDocs',S.arg);if(!d){m.innerHTML=`${navbar('go','hrdocs')}<p class="empty">${esc(t('noData'))}</p>`;return}
 const T=HF.TYPES[d.type],st=HF.stepOf(d),can=HF.canAct(d,u),mine=u.role==='employe'&&d.employeeId===u.id;const H=d.history||[];
 const lastRet=d.status==='retourne'?[...H].reverse().find(h=>h.action==='return'):null;
 let act='';
 if(can){const fs=HF.stepFields(d.type,st.k);const v={...d.values};
  act=`<div class="card rv-act"><h2 class="rv-t">${esc(t('hrYourStep'))} · ${esc(t('st_'+st.k))}</h2><p class="rv-lead">${esc(hrLead(d,st))}</p>${st.k==='dir'&&d.values.hor_comm?`<p class="note">${esc(t('st_hor'))} (${esc(d.values.decision||'')}) : <b>${esc(d.values.hor_comm)}</b></p>`:''}${st.k==='adm'&&d.values.decision?`<p class="note">${esc(t('hrDecision'))} : <b>${esc(d.values.decision)}</b>${d.values.dir_comm?' · '+esc(d.values.dir_comm):d.values.hor_comm?' · '+esc(d.values.hor_comm):''}</p>`:''}
  ${fs.length?`<div id="hrActF">${hrSectionsHtml(d.type,st.k,v)}</div>`:''}
  ${st.sig?`<div class="rv-l rv-sigl"><span>${esc(t('sigL'))}</span><button type="button" class="btn s plain" data-act="clearpad" data-pad="padA">${esc(t('clear'))}</button></div><div class="pad" id="padA"><canvas></canvas><span>${esc(t('signHere'))}</span></div>`:''}
  <label class="rv-l rv-note" for="note">${esc(t('note'))}</label><textarea id="note" rows="2" maxlength="500" placeholder="${esc(st.k==='rep'?t('hrRefuseH'):t('hrReturnH'))}"></textarea>
  <p id="hrErr" role="alert" style="color:var(--danger);font-weight:600;margin:8px 0 0"></p>
  <div class="rv-btns"><button class="btn d" data-act="hrreturn" title="${esc(st.k==='rep'?t('hrRefuseH'):t('hrReturnH'))}">${esc(st.k==='rep'?t('hrRefuse'):t('hrReturn'))}</button><button class="btn p ok" data-act="hrsign">${esc(hrActLabel(d,st))}</button></div></div>`}
 else if(mine&&empOutcome(d).k==='refuse'&&d.status!=='retourne')act='';
 else if(mine&&(d.status==='retourne'||d.status===T.flow[0].to))act=`<div class="card rv-act">${lastRet?`<p class="rv-lead">${empChip(d)} ${esc(t('hrFixH'))}</p><p class="note"><b>${esc(t('hrWhy'))}</b> ${esc(lastRet.note)} <span class="mute">(${esc(uname(lastRet.by))})</span></p>`:`<p class="rv-lead">${esc(t('hrWait').replace('{s}',st?hrWho(d,st):''))}</p>`}<div class="rv-btns">${d.status!=='retourne'?`<button class="btn d" data-act="hrdel" data-id="${esc(d.id)}">${esc(t('hrWithdraw'))}</button>`:''}<button class="btn p" data-act="go" data-v="hrform" data-id="${esc(d.id)}">${esc(d.status==='retourne'?t('hrFix'):t('hrEdit'))}</button></div></div>`;
 else act=`<div class="card rv-act rv-info"><p class="rv-lead">${esc(st?t('hrWait').replace('{s}',hrWho(d,st)):d.status==='retourne'?t('hs_retourne'):t('hrDoneL'))}</p>${lastRet?`<p class="note">${esc(t('hrRetBy').replace('{n}',uname(lastRet.by)))} <b>${esc(lastRet.note)}</b></p>`:''}</div>`;
 const hx=`<details class="card rv-hist"${S.rvHist?' open':''}><summary>${esc(t('history'))} <span class="mute">${H.length}</span>${ic('chev')}</summary><ul class="hist">${H.map(h=>`<li><b>${esc(uname(h.by)!=='—'?uname(h.by):d.empName)}</b> ${esc(h.action==='sign'?t('st_'+h.step)+' · '+(h.step==='adm'?t('hrFiled'):t('hrSigned')):t('h_'+h.action))}${h.decision?' · '+esc(h.decision):''}<br><span class="mute">${esc(new Date(h.at).toLocaleString(loc(),{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}))}</span>${h.note?`<br>« ${esc(h.note)} »`:''}</li>`).join('')}</ul>
 ${u.role==='directeur'?`<div class="rv-hf"><button class="btn s d" data-act="hrdel" data-id="${esc(d.id)}">${esc(t('del'))}</button></div>`:''}</details>`;
 const shv=S.hrShv||(matchMedia('(max-width:760px)').matches&&can?'sum':'pdf');const emp=byId('users',d.employeeId)?.name||d.empName;
 m.classList.add('rv');
 const bk=S.hrBack||[u.role==='employe'&&HF.isDispo(d.type)?'mydispo':'hrdocs'];
  const bkb=cls=>`<button class="btn plain${cls}" data-act="go" data-v="${esc(bk[0])}"${bk[1]?` data-id="${esc(bk[1])}"`:''}>${ic('back')}${esc(t('back').replace(/^←\s*/,''))}</button>`;
 const info=rvInfo({back:bkb(' ri-back'),title:`<span class="hrsw hr-${T.color}">${esc(T.code)}</span> ${esc(u.role==='employe'?t('hrN_'+d.type):emp)}`,sub:esc(u.role==='employe'?t('hrP_'+d.type):t('hrN_'+d.type))+(hrSubline(d)?' · '+esc(hrSubline(d)):''),chip:mine?empChip(d):hrStatus(d.status),steps:hrStepsHtml(d),view:rvView('hrshv',shv,`/api/hr/docs/${esc(d.id)}/pdf`)});
 m.innerHTML=`<div class="navbar">${bkb('')}</div><div class="rv-grid">${info}<div class="rv-main"><div class="rv-head"><div class="rv-id"><h1><span class="hrsw hr-${T.color}">${esc(T.code)}</span> ${esc(u.role==='employe'?t('hrN_'+d.type):emp)}</h1><p class="sub">${esc(u.role==='employe'?t('hrP_'+d.type):t('hrN_'+d.type))}${hrSubline(d)?' · '+esc(hrSubline(d)):''}</p></div>
  <div class="rv-tools">${mine?empChip(d):hrStatus(d.status)}<div class="seg"><button data-act="hrshv" data-v="pdf" aria-pressed="${shv==='pdf'}">${esc(t('viewSheet'))}</button><button data-act="hrshv" data-v="sum" aria-pressed="${shv==='sum'}">${esc(t('summary'))}</button></div></div></div>
 <div class="card rv-rail">${hrStepsHtml(d)}</div>${mine&&empOutcome(d).k==='refuse'?`<div class="hrwhy big"><b>${esc(t('hrWhy'))}</b> ${esc(empOutcome(d).why||'—')}${empOutcome(d).by?` <span class="mute">(${esc(uname(empOutcome(d).by))})</span>`:''}${hrRedoBtn(d)}</div>`:''}
 <div class="rv-doc ${rvZoom()}" title="${shv==='pdf'?esc(t('zClick')):''}">${shv==='pdf'?`<div class="card flush pdfcard"><div id="hrPdf"></div></div><div class="filters" style="margin-top:10px"><a class="btn s" href="/api/hr/docs/${esc(d.id)}/pdf" target="_blank" rel="noopener">${ic('forms')}${esc(t('openPdf'))}</a><a class="btn s" href="/api/hr/docs/${esc(d.id)}/pdf?dl=1">${ic('dl')}${esc(t('dlPdf'))}</a></div>`:hrSummary(d)}</div></div>
 <aside class="rv-side">${act}${hrSchedInfo(d,u)}${hx}</aside></div>`;rvFit();
 if(shv==='pdf'){const el=$('#hrPdf'),fm=hrForm(d.type);if(el&&fm){mountPdf(el,fm);paintOverlay(el,fm,fm.fields,{values:HF.pdfValues(d,S.settings?.name),sigs:d.sigs||{}})}}
 const dt=$('.rv-hist');if(dt)dt.addEventListener('toggle',()=>{S.rvHist=dt.open});
 if(can){S.editing=true;if($('#padA'))pad('padA')}}
async function hrAct(kind,btn){const d=byId('hrDocs',S.arg);if(!d)return;const st=HF.stepOf(d);const note=($('#note')?.value||'').trim(),err=$('#hrErr');
 if(kind==='return'){if(!note){toast(t('needNote'));$('#note')?.focus();return}btn.disabled=true;const ok=await write(()=>api('POST','/api/hr/docs/'+d.id+'/act',{action:'return',note}),t('hrReturned'));if(btn.isConnected)btn.disabled=false;if(ok)go('hrdocs');return}
 const values={};document.querySelectorAll('#hrActF [data-hv]').forEach(el=>{values[el.dataset.hv]=el.type==='checkbox'?el.checked:el.value.trim()});
 const miss=hrCheck(d.type,st.k,{...d.values,...values});if(miss){err.textContent=miss;return}
 let signature;if(st.sig){signature=pads.padA?.path();if(!signature){err.textContent=t('hrNeedSig');return}}
 btn.disabled=true;const ok=await write(()=>api('POST','/api/hr/docs/'+d.id+'/act',{action:'sign',values,signature,note}),t('hrDoneMsg'));if(btn.isConnected)btn.disabled=false;if(ok){S.hrShv=null;go('hrdocs')}}
/* the employees' files (directrice, agente administrative) */
// a section head sees only their team (care, or housekeeping and maintenance)
const resEmps=u=>S.data.users.filter(x=>x.role==='employe'&&x.residenceId===u.residenceId&&HF.inTeam(u.role,x.hr)).sort((a,b)=>a.name.localeCompare(b.name));
function absDays(docs){const since=ymd(new Date(Date.now()-365*864e5));return docs.filter(d=>d.type==='jaune'&&(d.status==='classe'||d.status==='a_classer')&&d.values.decision==='Acceptée'&&(d.values.du||'')>=since).reduce((s,d)=>s+(parseFloat(String(d.values.nb_total||'').replace(',','.'))||0),0)}
function vDossiers(m,u){const q=(S.dq||'').trim().toLowerCase();const emps=resEmps(u).filter(x=>!q||x.name.toLowerCase().includes(q)||(x.hr?.empNo||'').includes(q));
 m.innerHTML=`<div class="head"><div><h1>${esc(HF.TEAMS[u.role]?t('myTeam'):t('dossiers'))}</h1><p class="sub">${esc(HF.TEAMS[u.role]?t('teamOf_'+u.role):S.settings?.name||'')}</p></div>${['directeur','agente_admin'].includes(u.role)?`<button class="btn s" data-act="go" data-v="users">${ic('users')}${esc(t('hrEmps'))}</button>`:''}</div>
 <div class="filters"><input type="search" data-dq="1" placeholder="${esc(t('search'))}" value="${esc(S.dq||'')}" aria-label="${esc(t('search'))}"></div>
 ${emps.length?`<div class="cards">${emps.map(x=>{const ds=hrDocs().filter(d=>d.employeeId===x.id);const prog=ds.filter(d=>!HF.DONE.includes(d.status)).length;
  return`<button class="sc hrc" data-act="go" data-v="dossier" data-id="${esc(x.id)}"><span class="hrav">${esc(x.name.split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase())}</span><span class="m"><b>${esc(x.name)}</b><span>${esc([x.hr?.empNo?'#'+x.hr.empNo:'',x.hr?.service,x.hr?.poste,secteurL(x.hr?.secteur)].filter(Boolean).join(' · ')||x.username||'')}</span></span><span class="h"><span class="small mute">${esc(nt('hrCount',ds.length))}</span>${prog?`<span class="chip hst-a_valider">${esc(t('hrInProg'))} ${prog}</span>`:''}</span></button>`}).join('')}</div>`:`<div class="card"><p class="empty">${esc(t('hrNoEmp'))}</p></div>`}`}
function vDossier(m,u){const x=byId('users',S.arg);if(!x){m.innerHTML=`${navbar('go','dossiers')}<p class="empty">${esc(t('noData'))}</p>`;return}S.editing=true;
 const ds=hrDocs().filter(d=>d.employeeId===x.id);const p=x.hr||{};const canEdit=['directeur','agente_admin'].includes(u.role);
 const sec=(title,list)=>list.length?`<div class="gh">${esc(title)} <span class="mute">${list.length}</span></div>${hrCards(list,false)}`:'';
 const dispo=['dispo_rpa','dispo_chsld'].map(k=>ds.filter(d=>d.type===k)[0]).filter(Boolean);
 m.innerHTML=`${navbar('go','dossiers')}<div class="head"><div><h1>${esc(x.name)}</h1><p class="sub">${esc(t('r_'+x.role))}${x.username?' · '+esc(x.username):''}</p></div></div>
 <div class="split" style="grid-template-columns:minmax(0,1fr) minmax(0,360px)"><div>
 <div class="kpis"><div class="kpi"><b>${ds.length}</b><span>${esc(t('hrDocsOf'))}</span></div><div class="kpi"><b>${ds.filter(d=>!HF.DONE.includes(d.status)).length}</b><span>${esc(t('hrInProg'))}</span></div><div class="kpi"><b>${absDays(ds).toLocaleString(loc())}</b><span>${esc(t('hrAbsDays'))}</span></div></div>${x.role==='employe'?dossierExtra(x,u):''}
 ${dispo.length?`<div class="gh">${esc(t('hrDispos'))}</div>${dispo.map(d=>`<div class="card" style="margin-bottom:10px"><div class="head" style="margin:0 0 8px;align-items:center"><div><b>${esc(t('hrN_'+d.type))}</b><p class="sub small">${esc(hrSubline(d))}</p></div><button class="btn s" data-act="hropen" data-id="${esc(d.id)}">${hrStatus(d.status)}</button></div>${hrGridHtml('g1',d.values,true)}</div>`).join('')}`:''}
 ${sec(t('hrP_jaune')+' · '+t('hrN_jaune'),ds.filter(d=>d.type==='jaune'))}${sec(t('hrP_verte')+' · '+t('hrN_verte'),ds.filter(d=>d.type==='verte'))}${sec(t('hrP_paie')+' · '+t('hrN_paie'),ds.filter(d=>d.type==='paie'))}${sec(t('hrP_echange')+' · '+t('hrN_echange'),ds.filter(d=>d.type==='echange'))}${sec(t('hrDispos'),ds.filter(d=>HF.isDispo(d.type)&&!dispo.includes(d)))}
 ${ds.length?'':`<div class="card"><p class="empty">${esc(t('hrNone'))}</p></div>`}</div>
 <form class="card stackf" id="fHrProf"><h2>${esc(t('hrProfile'))}</h2>
 ${[['empNo',t('empNo'),p.empNo],['service',t('service'),p.service],['poste',t('poste'),p.poste],['secteur'],['phone',t('phone'),x.phone],['phone2',t('phone2'),p.phone2],['email',t('email'),p.email]].map(([k,l,val])=>k==='secteur'?hrSecSel('secteur',p.secteur,!canEdit):`<label>${esc(l)}<input name="${k}" value="${esc(val||'')}" maxlength="${k==='email'?120:60}"${k==='service'?' list="hrSvcL"':k==='poste'?' list="hrPosL"':''}${k==='email'?' type="email"':k.startsWith('phone')?' type="tel"':''}${canEdit?'':' readonly'}></label>`).join('')}
 <datalist id="hrSvcL">${HF.SERVICES.map(s=>`<option value="${esc(s)}">`).join('')}</datalist><datalist id="hrPosL">${HF.POSTES.map(s=>`<option value="${esc(s)}">`).join('')}</datalist>
 ${canEdit?`<div class="filters"><button class="btn p">${esc(t('save'))}</button></div>`:''}</form></div>`}
/* the scheduling agent: everyone's availability at a glance */
function vHrDispos(m,u){const emps=resEmps(u);const o=S.hdv||(S.hdv={sec:'',sh:'',q:''});const all=[];
 for(const x of emps)for(const k of ['dispo_rpa','dispo_chsld']){const d=hrDocs().filter(y=>y.employeeId===x.id&&y.type===k)[0];if(d)all.push([x,d])}
 all.sort((a,b)=>a[0].name.localeCompare(b[0].name));
 const secs=[...new Set(all.map(([,d])=>HF.TYPES[d.type].sector))];
 const rows=all.filter(([,d])=>!o.sec||HF.TYPES[d.type].sector===o.sec);
 const SH=o.sh?[o.sh]:HF.GSHIFTS;const wk=i=>i===0||i===6;
 // one cell = the day's shifts, each a small bar: filled = available, outlined = on call, faint = no
 const st=(v,w,dd,sh)=>v[HF.gridKey('g1',w,dd,sh)]?'on':v[HF.gridKey('g2',w,dd,sh)]?'call':'';
 const cell=(v,w,dd)=>{const parts=SH.map(sh=>[sh,st(v,w,dd,sh)]);const tip=parts.map(([sh,x])=>`${t('sl_'+sh)} : ${x==='on'?t('dvOn'):x==='call'?t('dvCall'):t('dvNo')}`).join('\n');
  return`<td class="dvc${wk(dd)?' we':''}${dd===0?' wk':''}" title="${esc(HF_DAYL()[dd]+' — '+tip)}"><span class="dvb${o.sh?' one':''}">${parts.map(([sh,x])=>`<i class="sh-${sh}${x?' '+x:''}"></i>`).join('')}</span></td>`};
 const cnt=(w,dd,sh)=>rows.filter(([,d])=>st(d.values,w,dd,sh)==='on').length,cntC=(w,dd,sh)=>rows.filter(([,d])=>st(d.values,w,dd,sh)==='call').length;
 const sum=(w,dd)=>`<td class="dvc dvs${wk(dd)?' we':''}${dd===0?' wk':''}" title="${esc(HF_DAYL()[dd]+' — '+SH.map(sh=>`${t('sl_'+sh)} : ${cnt(w,dd,sh)} ${t('dvOn')}${cntC(w,dd,sh)?`, +${cntC(w,dd,sh)} ${t('dvCall')}`:''}`).join('\n'))}">${SH.map(sh=>{const n=cnt(w,dd,sh);return`<span class="sh-${sh}${n?'':' zero'}">${n}</span>`}).join('')}</td>`;
 const todo=all.filter(([,d])=>d.status!=='recu').length;
 const seg=(k,opts)=>`<div class="seg" role="group">${opts.map(([v,l])=>`<button type="button" data-act="hdv" data-k="${k}" data-v="${esc(v)}" aria-pressed="${o[k]===v}">${l}</button>`).join('')}</div>`;
 m.innerHTML=`<div class="head"><div><h1>${esc(t('hrDispos'))}</h1><p class="sub">${esc(t('dvSub'))}</p></div></div>
 ${all.length?`<div class="dvbar"><input type="search" data-hdq placeholder="${esc(t('search'))}" value="${esc(o.q)}" aria-label="${esc(t('search'))}">
 ${secs.length>1?seg('sec',[['',esc(t('annAllSec'))],...secs.map(x=>[x,esc(x)])]):''}
 ${seg('sh',[['',esc(t('dvAllSh'))],...HF.GSHIFTS.map(sh=>[sh,`<i class="dvsw sh-${sh}"></i>${esc(t('sl_'+sh))}`])])}
 <span class="dvleg"><span><i class="dvk on"></i>${esc(t('dvOn'))}</span><span><i class="dvk call"></i>${esc(t('dvCall'))}</span>${todo?`<span class="dvtodo">${hrStatus('a_recevoir')} ${todo}</span>`:''}</span></div>
 <div class="card flush dvcard"><div class="scroll"><table class="dvt${o.sh?' one':''}"><thead><tr class="dvw"><th class="dvn" rowspan="2">${esc(t('name'))}</th>${[1,2].map(w=>`<th colspan="7" class="wk">${esc(t('dvWeek').replace('{n}',w))}</th>`).join('')}</tr>
 <tr>${[1,2].map(()=>HF_DAYS().map((dd,i)=>`<th class="dvd${wk(i)?' we':''}${i===0?' wk':''}">${esc(dd)}</th>`).join('')).join('')}</tr>
 <tr class="dvsum"><th class="dvn"><b>${esc(t('dvAvail'))}</b><span class="small mute">${esc(t('dvAvailH'))}</span></th>${[1,2].map(w=>HF.DAYS.map((_,i)=>sum(w,i)).join('')).join('')}</tr></thead><tbody>
 ${rows.map(([x,d])=>`<tr class="click" data-act="hropen" data-id="${esc(d.id)}" data-n="${esc(x.name.toLowerCase())}" tabindex="0"${o.q&&!x.name.toLowerCase().includes(o.q.toLowerCase())?' hidden':''}><th class="dvn"><b>${esc(x.name)}</b><span class="small mute">${esc([HF.TYPES[d.type].sector,d.values.statut,d.values.valide_du?t('dvFrom').replace('{d}',ymdShort(d.values.valide_du)):''].filter(Boolean).join(' · '))}</span>${d.status!=='recu'?hrStatus(d.status):''}</th>${[1,2].map(w=>HF.DAYS.map((_,i)=>cell(d.values,w,i)).join('')).join('')}</tr>`).join('')}</tbody></table></div></div>`:`<div class="card"><p class="empty">${esc(t('hrNoDispo'))}</p></div>`}`}
const HF_DAYS=()=>L==='fr'?['Di','Lu','Ma','Me','Je','Ve','Sa']:['Su','Mo','Tu','We','Th','Fr','Sa'];
const HF_DAYL=()=>L==='fr'?['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi']:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
document.addEventListener('click',e=>{const b=e.target.closest('[data-act="hdv"]');if(!b)return;S.hdv[b.dataset.k]=b.dataset.v;render()});
document.addEventListener('input',e=>{const el=e.target;if(!el.matches?.('[data-hdq]'))return;const q=el.value.trim().toLowerCase();S.hdv.q=el.value;document.querySelectorAll('.dvt tbody tr').forEach(r=>{r.hidden=!!q&&!r.dataset.n.includes(q)})});
/* the residence employee's account: their file, contact details and availability forms */
function vMyDispo(m,u){const row=k=>{const d=hrDocs().filter(y=>y.type===k)[0];return`<div class="row inline"><span><b>${esc(t('hrN_'+k))}</b><br><span class="small mute">${d?esc(t('hrLast').replace('{d}',ymdShort(d.createdAt.slice(0,10))))+' · ':''}${d?empChip(d):esc(t('hrNotYet'))}</span></span><span class="filters" style="margin:0;flex-wrap:nowrap">${d?`<button class="btn s" data-act="hropen" data-id="${esc(d.id)}">${esc(t('viewSheet'))}</button>`:''}<button class="btn s p" data-act="go" data-v="hrform" data-id="${k}">${esc(d?t('hrUpdate'):t('hrFill'))}</button></span></div>`};
 m.innerHTML=`<div style="max-width:640px;margin:0 auto"><div class="head"><div><h1>${esc(t('hrMyDispo'))}</h1><p class="sub">${esc(t('hrDispoSecH'))}</p></div></div><div class="group">${row('dispo_rpa')}${row('dispo_chsld')}</div>${['dispo_rpa','dispo_chsld'].map(k=>hrDocs().filter(y=>y.type===k)[0]).filter(Boolean).map(d=>`<div class="gh">${esc(t('hrN_'+d.type))} · ${esc(hrSubline(d))}</div>${hrGridHtml('g1',d.values,true)}`).join('')}</div>`}
function hrAccount(u){const p=u.hr||{};
 return`<div class="group" style="margin-top:16px"><button class="row inline link r3" data-act="go" data-v="onboard"><span class="ln">${ic('onboard')}${esc(t('onbT'))}</span><span class="small ${SC.ready(p)?'okt':''}" style="${SC.ready(p)?'':'color:var(--danger);font-weight:600'}">${SC.onbCount(p)}/${SC.ONB.length}</span>${ic('chev')}</button><button class="row inline link" data-act="go" data-v="mydispo"><span class="ln">${ic('mydispo')}${esc(t('hrMyDispo'))}</span>${ic('chev')}</button></div>${rfCard(u)}<div class="gh">${esc(t('hrEmpFile'))}</div><div class="group">${[['empNo',p.empNo],['service',p.service],['poste',p.poste],['secteur',secteurL(p.secteur)]].map(([k,v])=>`<div class="row inline"><span>${esc(t(k))}</span><b>${esc(v||'—')}</b></div>`).join('')}</div>
 <form id="fMyProf"><div class="gh">${esc(t('hrContact'))}</div><div class="group"><div class="row"><label for="mp1">${esc(t('phone'))}</label><input id="mp1" name="phone" type="tel" maxlength="30" value="${esc(u.phone||'')}"></div><div class="row"><label for="mp2">${esc(t('phone2'))}</label><input id="mp2" name="phone2" type="tel" maxlength="60" value="${esc(p.phone2||'')}"></div><div class="row"><label for="mp3">${esc(t('email'))}</label><input id="mp3" name="email" type="email" maxlength="120" value="${esc(p.email||'')}"></div></div><p style="margin-top:12px"><button class="btn p">${esc(t('save'))}</button></p></form>`}
// a residence employee's file fields in the account form (directrice, agente administrative)
const hrSecSel=(name,v,ro)=>`<label>${esc(t('secteur'))}<select name="${name}"${ro?' disabled':''}><option value="">—</option>${HF.SECTEURS.map(s=>`<option value="${esc(s)}"${s===v?' selected':''}>${esc(secteurL(s))}</option>`).join('')}</select></label>`;
function hrUserFields(e,role){const p=e?.hr||{};return`<div data-hruf${role==='employe'?'':' hidden'} class="stackf" style="gap:12px;display:${role==='employe'?'grid':'none'}"><label>${esc(t('empNo'))}<input name="hr_empNo" maxlength="60" value="${esc(p.empNo||'')}"></label><label>${esc(t('service'))}<input name="hr_service" maxlength="60" list="hrSvcL2" value="${esc(p.service||'')}"></label><label>${esc(t('poste'))}<input name="hr_poste" maxlength="60" list="hrPosL2" value="${esc(p.poste||'')}"></label>${hrSecSel('hr_secteur',p.secteur)}
 <datalist id="hrSvcL2">${HF.SERVICES.map(s=>`<option value="${esc(s)}">`).join('')}</datalist><datalist id="hrPosL2">${HF.POSTES.map(s=>`<option value="${esc(s)}">`).join('')}</datalist></div>`}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,u=me();if(!a.startsWith('hr'))return;
 if(a==='hropen'){const from=S.view;S.hrBack=from==='dossier'?['dossier',S.arg]:['dossiers','hrdispos','mydispo','account','activity'].includes(from)?[from]:null;S.hrShv=null;go('hrdoc',b.dataset.id);return}
 if(a==='hrft'){S.hf.type=b.dataset.v;render();return}
 if(a==='hrsel'){const inp=document.getElementById('hv_'+b.dataset.f)||b.parentElement.nextElementSibling;const on=inp.value===b.dataset.v;inp.value=on?'':b.dataset.v;b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b&&!on));inp.dispatchEvent(new Event('input',{bubbles:true}));return}
 if(a==='hrfview'){hrToggleView(b.dataset.v);return}
 if(a==='hrsend'){await hrSend(b);return}
 if(a==='hrshv'){S.hrShv=b.dataset.v;vHrDoc($('#main'),u);return}
 if(a==='hrsign'||a==='hrreturn'){await hrAct(a==='hrsign'?'sign':'return',b);return}
 if(a==='hrdel'){if(!armed(b))return;if(await write(()=>api('DELETE','/api/hr/docs/'+b.dataset.id),t('deleted'))){S.hrf=null;go('hrdocs')}return}
});
document.addEventListener('input',e=>{const el=e.target;
 if(el.dataset.hv&&S.hrf&&el.closest('#hrFormW')){S.hrf.values[el.dataset.hv]=el.type==='checkbox'?el.checked:el.value;
  document.querySelectorAll(`#hrFormW [data-of="${el.dataset.hv}"]`).forEach(w=>{w.hidden=!(el.dataset.hv==='ts'?el.value==='Oui':el.checked)});
  // a shift swap: the colleague works the shift you leave and leaves the one you work (filled in for you until you change it)
  const mt=S.hrf.type==='echange'&&HR_MIRROR[el.dataset.hv],F=S.hrf;F.mir=F.mir||{};
  if(el.dataset.hv in F.mir&&!mt)delete F.mir[el.dataset.hv];
  if(mt&&(!F.values[mt]||F.mir[mt])){const o=document.getElementById('hv_'+mt);if(o){o.value=el.value;F.values[mt]=el.value;F.mir[mt]=1;o.previousElementSibling?.querySelectorAll?.('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.v===el.value))}}return}
 if(el.dataset.hv&&el.closest('#hrActF')){return}
 if(el.dataset.hf){S.hf[el.dataset.hf]=el.value;if(el.dataset.hf!=='q'){render()}else{clearTimeout(S.qt);S.qt=setTimeout(()=>{const pos=el.selectionStart;render();const n=document.querySelector('[data-hf=q]');if(n){n.focus();n.setSelectionRange(pos,pos)}},250)}return}
 if(el.dataset.dq){S.dq=el.value;clearTimeout(S.qt);S.qt=setTimeout(()=>{const pos=el.selectionStart;render();const n=document.querySelector('[data-dq]');if(n){n.focus();n.setSelectionRange(pos,pos)}},250);return}
 if(el.name==='role'&&el.closest('#fUser')){const w=$('[data-hruf]');if(w){w.hidden=el.value!=='employe';w.style.display=el.value==='employe'?'grid':'none'}}});
document.addEventListener('submit',async e=>{const f=e.target,fd=new FormData(f),u=me();
 if(f.id==='fHrProf'){const body=Object.fromEntries(['empNo','service','poste','secteur','phone','phone2','email'].map(k=>[k,String(fd.get(k)||'').trim()]));await write(()=>api('PUT','/api/hr/profile/'+S.arg,body),t('hrSaved'));return}
 if(f.id==='fMyProf'){await write(()=>api('PUT','/api/hr/profile/'+u.id,{phone:String(fd.get('phone')||'').trim(),phone2:String(fd.get('phone2')||'').trim(),email:String(fd.get('email')||'').trim()}),t('saved'));return}});

/* ---------- announcements: the directrice writes to everyone, a sector (CHSLD, RPA) or some services; employees read them ---------- */
Object.assign(D.fr,{annS:'Annonces',sh_ann:'Annonces',annSub:'Partagez une information avec les employés de la résidence.',annNew:'Nouvelle annonce',annTitle:'Titre',annBody:'Message',annTo:'Destinataires',annAll:'Tous les employés',annSector:'Secteur',annAllSec:'Tous',annSvc:'Catégories',annSvcH:'Aucune catégorie choisie : toutes les catégories.',annImp:'Important (mise en évidence)',annSend:'Publier l’annonce',annSent:'Annonce publiée',annCount:'Sera envoyée à {n} employé(s)',annNoOne:'Aucun employé ne correspond. Vérifiez le secteur et la catégorie dans les dossiers.',annMissing:'{n} employé(s) sans secteur ou catégorie au dossier ne la recevront pas.',annList:'Annonces publiées',annNone:'Aucune annonce pour le moment.',annRead:'Lue par {a} sur {b}',annFor:'Pour : {w}',annBy:'{n} · {d}',annNewB:'Nouveau',annImpB:'Important',annUnread:'{n} nouvelle(s) annonce(s) de la direction',annNeedT:'Écrivez un titre.',annNeedB:'Écrivez le message.',e_ann_title:'Écrivez un titre.',e_ann_body:'Écrivez le message.',
 secteur:'Secteur',a_ann_post:'a publié une annonce : {title}',a_ann_delete:'a supprimé l’annonce {title}',annEmpH:'Les annonces de la direction pour vous.'});
Object.assign(D.en,{annS:'Announcements',sh_ann:'News',annSub:'Share information with the residence’s employees.',annNew:'New announcement',annTitle:'Title',annBody:'Message',annTo:'Recipients',annAll:'All employees',annSector:'Sector',annAllSec:'All',annSvc:'Categories',annSvcH:'No category chosen: every category.',annImp:'Important (highlighted)',annSend:'Publish announcement',annSent:'Announcement published',annCount:'Will go to {n} employee(s)',annNoOne:'No employee matches. Check the sector and category in their files.',annMissing:'{n} employee(s) with no sector or category in their file will not get it.',annList:'Published announcements',annNone:'No announcements yet.',annRead:'Read by {a} of {b}',annFor:'For: {w}',annBy:'{n} · {d}',annNewB:'New',annImpB:'Important',annUnread:'{n} new announcement(s) from management',annNeedT:'Write a title.',annNeedB:'Write the message.',e_ann_title:'Write a title.',e_ann_body:'Write the message.',
 secteur:'Sector',a_ann_post:'published an announcement: {title}',a_ann_delete:'deleted the announcement {title}',annEmpH:'Announcements from management for you.'});
IC.annonces='M3 11v3a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13';
// RI and RPA are one section of the residence (user, 2026-12-18): the stored value stays 'RPA', it reads « RI-RPA »
const secteurL=v=>String(v||'').replace(/\bRPA\b/g,'RI-RPA');
const anns=()=>S.data.anns||[];
const annUnread=()=>anns().filter(a=>a.read===false).length;
const annMatch=(a,x)=>HF.annFor(a,x.role,x.hr||{});
const annAud=a=>!a||(!a.sector&&!a.services?.length)?t('annAll'):[a.sector?t('annSector')+' '+secteurL(a.sector):'',(a.services||[]).join(', ')].filter(Boolean).join(' · ');
const annWhen=at=>{const d=new Date(at);return d.toLocaleDateString(loc(),{day:'numeric',month:'long'})+' · '+d.toLocaleTimeString(loc(),{hour:'2-digit',minute:'2-digit'})};
// who wrote it: the residence's directrice, or a head-office director with their title
const annWho=a=>(a.authorName||'—')+(a.authorTitle?' · '+a.authorTitle:'');
const annSt=st=>`<span class="chip hst-${st==='a_approuver'?'a_signer_dir':st==='refusee'?'retourne':'recu'}">${esc(t('annSt_'+st))}</span>`;
/* An announcement is a printed notice: on a computer the app draws the very pages the printer gets (letter size, same margins,
   same line breaks, same page breaks), only scaled to the window. Phones reflow the same content to stay readable.
   The list on the left is its index; what can be done with it is beside the page. */
Object.assign(D.fr,{annDoc:'Avis aux employés',annDocHq:'Note du siège social',annFrom:'De',annToL:'À',annDateL:'Date',annObj:'Objet',annPrint:'Imprimer',annPick:'Choisissez une annonce pour la lire.',annSignL:'Signature',annResL:'Résidences',annCc:'CC',annCcH:'Ex. : chefs d’unité, agente aux horaires',annImpL:'Importance',annImpHigh:'Élevée',annImpNorm:'Normale',annPageN:'Page {a} de {b}',annZFit:'Page entière',annZFull:'Agrandir',annSigL:'Votre signature',annSigH:'Elle figure au bas de l’annonce imprimée, avec votre titre.',annNeedSig:'Signez l’annonce avant de la publier.',e_ann_sig:'Signez l’annonce avant de la publier.'});
Object.assign(D.en,{annDoc:'Notice to employees',annDocHq:'Head office memo',annFrom:'From',annToL:'To',annDateL:'Date',annObj:'Subject',annPrint:'Print',annPick:'Choose an announcement to read it.',annSignL:'Signature',annResL:'Residences',annCc:'CC',annCcH:'E.g. unit heads, scheduling agent',annImpL:'Importance',annImpHigh:'High',annImpNorm:'Normal',annPageN:'Page {a} of {b}',annZFit:'Whole page',annZFull:'Enlarge',annSigL:'Your signature',annSigH:'It appears at the bottom of the printed announcement, with your title.',annNeedSig:'Sign the announcement before publishing it.',e_ann_sig:'Sign the announcement before publishing it.'});
const annLong=at=>{const d=new Date(at),s=d.toLocaleDateString(loc(),{weekday:'long',day:'numeric',month:'long',year:'numeric'});return s.charAt(0).toUpperCase()+s.slice(1)};
const annShortD=at=>new Date(at).toLocaleDateString(loc(),{day:'numeric',month:'short'});
// rs: the residences a head-office post went to (the head office's own view); otherwise the announcement's residence
// the author's title under their name: the one written on the announcement, else their job or role
const annTitleOf=a=>a.authorTitle||(()=>{const x=byId('users',a.authorId);return x?(x.profession||t('r_'+x.role)):''})();
function annSheet(a,rs){const ttl=annTitleOf(a),hqView=!!rs,rid=a.residenceId,logo=hqView?'':resLogo(rid),brand=hqView?brandName():resName(rid);
 const when=a.status==='publiee'||!a.status?a.createdAt:a.writtenAt;
 const to=annAud(a.audience)+(rs?` · ${rs.map(x=>resName(x.residenceId)).join(', ')}`:'');
 // the residence's own format (user's model, 2026-12-18): Objet and CC top left, Importance top right,
 // the author's signature and title bottom left, the residence's logo bottom right
 return`<article class="annsheet${a.important?' imp':''}" aria-label="${esc(a.title)}">
 <header class="as-head"><dl class="as-memo"><dt>${esc(t('annObj'))} :</dt><dd class="as-title">${esc(a.title)}</dd>
 <dt>${esc(t('annToL'))} :</dt><dd>${esc(to)}</dd><dt>${esc(t('annCc'))} :</dt><dd>${a.cc?esc(a.cc):'<span class="as-none">—</span>'}</dd></dl>
 <div class="as-side"><span class="as-impl">${esc(t('annImpL'))}</span><span class="as-imp${a.important?' hi':''}">${esc(t(a.important?'annImpHigh':'annImpNorm'))}</span><time class="as-date">${esc(annLong(when))}</time></div></header>
 <div class="as-body">${esc(a.body)}</div>
 <footer class="as-foot"><div class="as-sign"><div class="as-sig">${a.sig?sigSvg(a.sig):''}</div><span class="as-line" aria-hidden="true"></span><b>${esc(a.authorName||'—')}</b>${ttl?`<span>${esc(ttl)}${a.fromHq?` · ${esc(t('fromHq'))}`:''}</span>`:a.fromHq?`<span>${esc(t('fromHq'))}</span>`:''}</div>
 <div class="as-logo">${logo?`<img src="${esc(logo)}" alt="${esc(brand)}">`:`<b>${esc(brand)}</b>`}</div></footer></article>`}
// the pages of a printed announcement: one, or more when the text is long (cut between words; the signature closes the last page)
function annPages(html){const H=11*96,box=document.createElement('div');box.className='annmeas';box.innerHTML=html;document.body.appendChild(box);
 try{const first=box.firstElementChild;if(first.offsetHeight<=H)return html;
  const title=first.querySelector('.as-title').textContent,foot=first.querySelector('.as-foot'),out=[];let rest=first.querySelector('.as-body').textContent,pg=first;
  for(;;){const body=pg.querySelector('.as-body');body.textContent=rest;
   if(pg!==first)pg.appendChild(foot);
   if(pg.offsetHeight<=H||out.length>20){out.push(pg);break}
   foot.remove();let lo=1,hi=rest.length;
   while(lo<hi){const mid=(lo+hi+1)>>1;body.textContent=rest.slice(0,mid);if(pg.offsetHeight<=H)lo=mid;else hi=mid-1}
   // everything fits but the signature: a few lines go with it, so it never stands alone on a page
   if(lo===rest.length)lo=Math.max(1,lo-240);
   const ws=Math.max(rest.lastIndexOf(' ',lo),rest.lastIndexOf('\n',lo)),cut=ws>0?ws:lo;
   body.textContent=rest.slice(0,cut).trimEnd();rest=rest.slice(cut).trimStart();out.push(pg);
   pg=document.createElement('article');pg.className='annsheet cont';pg.innerHTML='<div class="as-cont"><b></b><span></span></div><div class="as-body"></div>';pg.querySelector('b').textContent=title;pg.querySelector('span').textContent='0';box.appendChild(pg)}
  out.forEach((x,i)=>{const n=x.querySelector('.as-cont span');if(n)n.textContent=t('annPageN').replace('{a}',i+1).replace('{b}',out.length)});
  return out.map(x=>x.outerHTML).join('')}finally{box.remove()}}
function annPrint(html){let el=document.getElementById('printArea');if(!el){el=document.createElement('div');el.id='printArea';document.body.appendChild(el)}
 el.innerHTML=`<div class="annprint">${annPages(html)}</div>`;document.body.classList.add('printing-ann');
 const done=()=>{document.body.classList.remove('printing-ann');window.removeEventListener('afterprint',done)};window.addEventListener('afterprint',done);
 Promise.all([...el.querySelectorAll('img')].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r;setTimeout(r,3000)}))).then(()=>window.print())}
// one line of the index
function annRow(a,{key,sel,dir,count}){const nw=!dir&&a.read===false,pend=dir&&a.status==='a_approuver';
 const chips=[a.fromHq&&!S.meU?.role?.startsWith('siege')?`<span class="chip hqchip">${esc(t('fromHq'))}</span>`:'',a.important?`<span class="chip hst-retourne">${esc(t('annImpB'))}</span>`:'',nw?`<span class="chip hst-a_signer_sup">${esc(t('annNewB'))}</span>`:'',pend||(dir&&a.fromHq&&a.status!=='publiee')?annSt(a.status):''].filter(Boolean).join('');
 return`<button class="annrow${sel?' on':''}${nw?' un':''}" data-act="annsel" data-id="${esc(key)}"${sel?' aria-current="true"':''}><span class="ar-t">${esc(a.title)}</span>
 <span class="ar-s">${esc(annShortD(pend?a.writtenAt:a.createdAt))} · ${esc(annAud(a.audience))}${count?` · ${esc(count)}`:''}</span>${chips?`<span class="ar-c">${chips}</span>`:''}</button>`}
// above the page: back (phones), what is known about it, and what can be done with it
function annBar(a,{dir,hq,post}){const pend=dir&&a.status==='a_approuver',rf=S.annRef?.[a.id];
 const info=hq?'':dir&&a.status==='publiee'?`<span class="annstat">${ic('check')}${esc(t('annRead').replace('{a}',a.readBy).replace('{b}',a.sentTo))}</span>`:dir&&a.status==='refusee'?`<span class="annno"><b>${esc(t('annRefusedBy').replace('{n}',a.decidedName||'—'))}</b> « ${esc(a.refuseNote)} »</span>`:'';
 const acts=`${hq?`<button class="btn s d" data-act="annhqdel" data-id="${esc(a.post)}">${esc(t('annWithdraw'))}</button>`:dir&&a.status==='publiee'?`<button class="btn s d" data-act="anndel" data-id="${esc(a.id)}">${esc(t('del'))}</button>`:''}<button class="btn s" data-act="annprint">${ic('print')}${esc(t('annPrint'))}</button>`;
 const z=annZoom(),zoom=`<div class="seg annzoom" role="group" aria-label="${esc(t('zL'))}">${[['fit','annZFit'],['full','annZFull']].map(([v,l])=>`<button type="button" data-act="annzoom" data-v="${v}" aria-pressed="${z===v}">${esc(t(l))}</button>`).join('')}</div>`;
 return`<div class="annbar"><button class="btn s plain annback" data-act="annsel" data-id="">${ic('back')}${esc(t('annS'))}</button>${info}${zoom}<span class="annacts">${acts}</span></div>
 ${pend?`<div class="anndec">${rf!=null?`<label class="stackf small" style="flex:1">${esc(t('annWhy'))}<textarea data-annref="${esc(a.id)}" rows="2" maxlength="500" placeholder="${esc(t('annWhyH'))}">${esc(rf)}</textarea></label><div class="filters" style="margin:0"><button class="btn s plain" data-act="annrefx" data-id="${esc(a.id)}">${esc(t('cancel'))}</button><button class="btn d" data-act="annrefok" data-id="${esc(a.id)}">${esc(t('annRefuse'))}</button></div>`
  :`<p class="small" style="margin:0;flex:1">${esc(t('annPendH').replace('{n}',a.sentTo))}</p><div class="filters" style="margin:0"><button class="btn d" data-act="annref" data-id="${esc(a.id)}">${esc(t('annRefuse'))}</button><button class="btn p ok" data-act="annok" data-id="${esc(a.id)}">${esc(t('annApprove'))}</button></div>`}</div>`:''}
 ${hq&&post?`<div class="group annres">${post.map(x=>`<div class="row inline"><span><b>${esc(resName(x.residenceId))}</b>${x.status==='refusee'?`<br><span class="small annno">${esc(t('annRefusedBy').replace('{n}',x.decidedName||'—'))} « ${esc(x.refuseNote)} »</span>`:x.status==='publiee'?`<br><span class="small mute">${esc(t('annApprovedBy').replace('{n}',x.decidedName||'—').replace('{d}',annWhen(x.createdAt)))} · ${esc(t('annRead').replace('{a}',x.readBy).replace('{b}',x.sentTo))}</span>`:`<br><span class="small mute">${esc(t('annWaitDir').replace('{n}',dirsOf(x.residenceId)))}</span>`}</span>${annSt(x.status)}</div>`).join('')}</div>`:''}`}
const dirsOf=rid=>S.data.users.filter(x=>x.role==='directeur'&&x.residenceId===rid).map(x=>x.name).join(', ')||'—';
// a creation form opened from a "+ Nouvelle…" button, as a sheet over the page (bottom sheet on phones)
function formSheet(key,title,inner,cls){const anim=S.fsAnim===key;S.fsAnim=null;document.body.classList.add('dlg');
 return`<div class="fdlg-back" data-act="fsclose" data-k="${key}"></div><div class="fdlg formdlg${cls?' '+cls:''}${anim?' anim':''}" role="dialog" aria-modal="true" aria-labelledby="fsH_${key}"><div class="fdlg-h"><h2 id="fsH_${key}">${esc(title)}</h2><button type="button" class="iconbtn" data-act="fsclose" data-k="${key}" aria-label="${esc(t('close'))}" title="${esc(t('close'))}">${ic('xm')}</button></div>${inner}</div>`}
function fsOpen(key){S[key]=true;S.fsAnim=key;render();setTimeout(()=>$('.formdlg input:not([type=checkbox]),.formdlg textarea')?.focus(),60)}
function fsClose(key){S[key]=false;if(key==='synKO')S.synK=null;if(key==='tficheO')S.tfiche=null;if(key==='tsOpen')S.tsf=null;document.body.classList.remove('dlg');render();$(`[data-act="fsopen"][data-k="${key}"]`)?.focus()}
document.addEventListener('click',e=>{const t2=e.target.closest('[data-act="cseentab"]');if(t2&&S.seenOpen){S.seenOpen.tab=t2.dataset.v;render();return}const b=e.target.closest('[data-act="cseen"]');if(!b)return;S.seenOpen={c:b.dataset.c,p:b.dataset.p!=null?+b.dataset.p:null};S.fsAnim='seenOpen';render()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-act="fsopen"],[data-act="fsclose"]');if(!b)return;b.dataset.act==='fsopen'?fsOpen(b.dataset.k):fsClose(b.dataset.k)});
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const k=['tficheO','synKO','tsSel','tsOpen','annOpen','capOpen','seenOpen'].find(k=>S[k]||(k==='tficheO'&&S.tfiche)||(k==='synKO'&&S.synK));if(k&&$('.formdlg')){e.preventDefault();fsClose(k)}});
function vAnn(m,u){const emp=HF.ANN_READERS.includes(u.role),hq=u.role==='siege',dir=!emp&&!hq;
 const wide=matchMedia('(min-width: 1000px)').matches;
 // the index: what needs approval first, then everything else (the head office sees one line per post)
 const L=anns(),pend=dir?L.filter(a=>a.status==='a_approuver'):[],rest=L.filter(a=>!pend.includes(a));
 const posts=hq?[...rest.reduce((mp,a)=>mp.set(a.post,[...(mp.get(a.post)||[]),a]),new Map()).values()]:[];
 const items=hq?posts.map(p=>({key:p[0].post,a:p[0],post:p})):[...pend,...rest].map(a=>({key:a.id,a}));
 if(S.annSel&&!items.some(x=>x.key===S.annSel))S.annSel=null;
 if(!S.annSel&&wide&&items.length)S.annSel=items[0].key;
 const cur=items.find(x=>x.key===S.annSel)||null;
 // an employee has read what they opened
 if(emp&&cur&&cur.a.read===false&&!TR?.active()){const id=cur.a.id;cur.a.read=true;api('POST','/api/announcements/read',{ids:[id]}).then(()=>{for(const n of S.notifs||[])if(n.targetType==='announcement'&&n.targetId===id&&!n.read){n.read=true;S.unread=Math.max(0,(S.unread||0)-1)}const bb=$('.top .bell');if(bb)bb.outerHTML=bellBtn();const tb=[...document.querySelectorAll('.tabs button,.side button')].find(b=>b.dataset.v==='annonces');const n=tb?.querySelector('.n');if(n){const v=annUnread();if(v)n.textContent=v;else n.remove()}}).catch(e=>console.error(e))}
 let form='';
 if(!emp){const f=S.ann||(S.ann={title:'',body:'',sector:'',services:[],important:false,res:[]});
  const emps=S.data.users.filter(x=>HF.ANN_READERS.includes(x.role)&&(hq?(!f.res.length||f.res.includes(x.residenceId)):x.residenceId===u.residenceId));const to=emps.filter(x=>annMatch(f,x));
  const miss=emps.filter(x=>!to.includes(x)&&((f.sector&&!x.hr?.secteur)||(f.services.length&&!x.hr?.service))).length;
  S.editing=!!S.annOpen||!!(f.title||f.body)||Object.keys(S.annRef||{}).length>0;
  form=S.annOpen?formSheet('annOpen',t('annNew'),`<form class="stackf" id="fAnn">${hq?`<p class="small mute" style="margin:-4px 0 0">${esc(t('annNewHq'))}</p>`:''}
 <label>${esc(t('annTitle'))}<input name="title" data-ann="title" maxlength="120" value="${esc(f.title)}" required></label>
 <label>${esc(t('annBody'))}<textarea name="body" data-ann="body" rows="5" maxlength="4000" required>${esc(f.body)}</textarea></label>
 <label>${esc(t('annCc'))}<input name="cc" data-ann="cc" maxlength="300" value="${esc(f.cc||'')}" placeholder="${esc(t('annCcH'))}"></label>
 <div><div class="gh" style="margin:0 0 8px">${esc(t('annTo'))}</div>
 ${hq?`<div class="small mute" style="margin-bottom:6px">${esc(t('residences'))}</div><div class="chipbar wrapc" role="group" aria-label="${esc(t('residences'))}">${hqRes().map(r=>`<button type="button" data-act="annres" data-v="${esc(r.id)}" aria-pressed="${f.res.includes(r.id)}">${esc(r.name)}</button>`).join('')}</div>${f.res.length?'':`<p class="small mute" style="margin:-6px 0 10px">${esc(t('capResH'))}</p>`}`:''}
 <div class="small mute" style="margin-bottom:6px">${esc(t('annSector'))}</div><div class="seg" role="group" aria-label="${esc(t('annSector'))}">${[['',t('annAllSec')],['CHSLD','CHSLD'],['RPA','RI-RPA']].map(([v,l])=>`<button type="button" data-act="annsec" data-v="${v}" aria-pressed="${f.sector===v}">${esc(l)}</button>`).join('')}</div>
 <div class="small mute" style="margin:12px 0 6px">${esc(t('annSvc'))}</div><div class="chipbar wrapc" role="group" aria-label="${esc(t('annSvc'))}">${HF.SERVICES.map(s=>`<button type="button" data-act="annsvc" data-v="${esc(s)}" aria-pressed="${f.services.includes(s)}">${esc(s)}</button>`).join('')}</div>
 ${f.services.length?'':`<p class="small mute" style="margin:-6px 0 0">${esc(t('annSvcH'))}</p>`}</div>
 <label class="lblck"><input type="checkbox" data-ann="important"${f.important?' checked':''}> ${esc(t('annImp'))}</label>
 <div class="annsigw"><div class="rv-l rv-sigl"><span>${esc(t('annSigL'))}</span><button type="button" class="btn s plain" data-act="clearpad" data-pad="padAnn">${esc(t('clear'))}</button></div>${padHtml('padAnn')}<p class="small mute" style="margin:6px 0 0">${esc(t('annSigH'))}</p></div>
 <div class="annto${to.length?'':' none'}"><b>${esc(to.length?t(hq?'annCountHq':'annCount').replace('{n}',to.length):t('annNoOne'))}</b>${to.length&&!hq?`<span class="small mute">${esc(to.slice(0,12).map(x=>x.name).join(', '))}${to.length>12?' …':''}</span>`:''}${hq&&to.length?`<span class="small mute">${esc(t('annHqFlow'))}</span>`:''}${miss?`<span class="small">${esc(t('annMissing').replace('{n}',miss))}</span>`:''}</div>
 <div class="filters" style="margin:0"><button class="btn p"${to.length?'':' disabled'}>${ic('annonces')}${esc(t(hq?'annSendHq':'annSend'))}</button></div></form>`):''}
 const row=x=>annRow(x.a,{key:x.key,sel:x.key===S.annSel,dir,count:hq?t('orgResN').replace('{n}',x.post.length):dir&&x.a.status==='publiee'?`${x.a.readBy}/${x.a.sentTo}`:''});
 const none=`<div class="card"><p class="empty">${esc(t('annNone'))}</p></div>`;
 const index=items.length?`${pend.length?`<div class="gh">${esc(t('annToApprove'))} <span class="mute">${pend.length}</span></div><p class="small mute annidxh">${esc(t('annToApproveH'))}</p><div class="group annidx">${items.slice(0,pend.length).map(row).join('')}</div>`:''}
  ${items.length>pend.length?`<div class="gh">${esc(t(emp?'annS':hq?'annListHq':'annList'))} <span class="mute">${items.length-pend.length}</span></div><div class="group annidx">${items.slice(pend.length).map(row).join('')}</div>`:''}`:none;
 annHtml=cur?annSheet(cur.a,hq?cur.post:null):'';
 const page=cur?`<div class="annctx">${annBar(cur.a,{dir,hq,post:cur.post})}</div><div class="annpaper"><div class="annstack">${matchMedia(ANN_PAGE).matches?annPages(annHtml):annHtml}</div></div>`:`<div class="annpick"><p class="empty">${esc(t('annPick'))}</p></div>`;
 const keepSig=pads.padAnn?.strokes;
 // on a computer the heading sits above the index, so the page gets the whole window height
 const head=`<div class="head"><div><h1>${esc(t('annS'))}</h1><p class="sub">${esc(t(emp?'annEmpH':hq?'annSubHq':'annSub'))}</p></div>${emp?'':`<button class="btn p" data-act="fsopen" data-k="annOpen">${ic('new')}${esc(t('annNew'))}</button>`}</div>`;
 m.innerHTML=`<div class="anntop${cur&&!wide?' reading':''}">${wide?'':head}${form}
 <div class="annws ${annZoom()}${cur?' has':''}"><nav class="annnav" aria-label="${esc(t('annS'))}">${wide?head:''}${index}</nav><section class="annview" aria-live="polite">${page}</section></div></div>`;
 if($('#padAnn'))pad('padAnn',S.annOpen?keepSig:null);else delete pads.padAnn;
 annFit()}
// the open announcement, as one flowing sheet (annPages cuts it into pages)
let annHtml='';
const ANN_PAGE='(min-width: 761px)',annZoom=()=>S.annZoom||(S.annZoom=LS.get('pp-annzoom')==='full'?'full':'fit');
// scale the real 8.5 x 11 in pages: the whole page in the window, or as wide as the column allows (never above real size)
function annFit(){const st=$('.annstack'),p=$('.annpaper');if(!st)return;
 if(!matchMedia(ANN_PAGE).matches){p.style.height='';st.style.transform='';return}
 const w=p.clientWidth/816,h=(innerHeight-(p.getBoundingClientRect().top+scrollY)-24)/1056;
 const k=Math.min(1,w,annZoom()==='fit'?Math.max(.62,h):1);
 st.style.transform=`translateX(${Math.max(0,(p.clientWidth-816*k)/2)}px) scale(${k})`;p.style.height=st.offsetHeight*k+'px'}
addEventListener('resize',()=>requestAnimationFrame(annFit));
for(const q of [ANN_PAGE,'(min-width: 1000px)'])matchMedia(q).addEventListener('change',()=>{if($('.annws'))render()});
function setAnnZoom(z){S.annZoom=z;LS.set('pp-annzoom',z);const w=$('.annws');if(!w)return;w.classList.toggle('fit',z==='fit');w.classList.toggle('full',z==='full');
 w.querySelectorAll('[data-act=annzoom]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===z));annFit()}
document.addEventListener('click',e=>{if(!e.target.closest('.annview .annsheet')||!matchMedia(ANN_PAGE).matches||String(getSelection()))return;setAnnZoom(annZoom()==='fit'?'full':'fit')});
// the Annonces tab opens on the index (phones) or the newest announcement
document.addEventListener('click',e=>{const b=e.target.closest('[data-act=go][data-v=annonces]');if(b)S.annSel=null},true);
document.addEventListener('click',async e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;if(!a.startsWith('ann'))return;
 if(a==='annsel'){S.annSel=b.dataset.id||null;render();window.scrollTo(0,0);return}
 if(a==='annprint'){if(annHtml)annPrint(annHtml);return}
 if(a==='annzoom'){setAnnZoom(b.dataset.v);return}
 if(a==='annsec'){S.ann.sector=b.dataset.v;render();return}
 if(a==='annsvc'){const s=b.dataset.v,L=S.ann.services;S.ann.services=L.includes(s)?L.filter(x=>x!==s):[...L,s];render();return}
 if(a==='anndel'){if(!armed(b))return;await write(()=>api('DELETE','/api/announcements/'+b.dataset.id),t('deleted'));return}
 if(a==='annres'){const s=b.dataset.v,L=S.ann.res||[];S.ann.res=L.includes(s)?L.filter(x=>x!==s):[...L,s];render();return}
 if(a==='annhqdel'){if(!armed(b))return;await write(()=>api('DELETE','/api/org/announcements/'+b.dataset.id),t('annWithdrawn'));return}
 // the directrice approves a head-office announcement (it goes out to her employees), or refuses it with a reason
 if(a==='annok'){b.disabled=true;await write(()=>api('POST','/api/announcements/'+b.dataset.id+'/approve',{}),t('annApproved'));return}
 if(a==='annref'){S.annRef={...(S.annRef||{}),[b.dataset.id]:''};render();document.querySelector(`[data-annref="${CSS.escape(b.dataset.id)}"]`)?.focus();return}
 if(a==='annrefx'){delete S.annRef[b.dataset.id];render();return}
 if(a==='annrefok'){const id=b.dataset.id,why=(S.annRef?.[id]||'').trim();if(!why){toast(t('annWhyNeed'));document.querySelector(`[data-annref="${CSS.escape(id)}"]`)?.focus();return}
  const ok=await write(()=>api('POST','/api/announcements/'+id+'/refuse',{note:why}),t('annRefusedT'));if(ok){delete S.annRef[id];render()}return}});
document.addEventListener('input',e=>{const el=e.target;if(!el.dataset?.annref||!S.annRef)return;S.annRef[el.dataset.annref]=el.value;S.editing=true});
document.addEventListener('input',e=>{const el=e.target;if(!el.dataset.ann||!S.ann)return;S.ann[el.dataset.ann]=el.type==='checkbox'?el.checked:el.value;S.editing=!!(S.ann.title||S.ann.body)});
document.addEventListener('submit',async e=>{const f=e.target;if(f.id!=='fAnn')return;e.preventDefault();const A=S.ann;
 if(!A.title.trim())return toast(t('annNeedT'));if(!A.body.trim())return toast(t('annNeedB'));
 const sg=pads.padAnn?.path()||'';if(!sg){toast(t('annNeedSig'));$('#padAnn')?.scrollIntoView({block:'center'});return}
 const hq=me()?.role==='siege',body={title:A.title.trim(),body:A.body.trim(),cc:(A.cc||'').trim(),sig:sg,important:A.important,audience:{sector:A.sector,services:A.services},...(hq?{residences:A.res||[]}:{})};
 let res=null;const ok=await write(async()=>{res=await api('POST',hq?'/api/org/announcements':'/api/announcements',body)},t(hq?'annSentHq':'annSent'));
 if(ok){S.annSel=res?.post||res?.id||null;S.ann=null;S.annOpen=false;delete pads.padAnn;document.body.classList.remove('dlg');render()}});

/* ---------- data ---------- */
/* ---------- the residence's schedule (Horaire), its safeguards, training capsules and the hiring file ----------
   public/js/sched.mjs holds the rules (shared with the server, which enforces them). */
// the schedule is a paid module (residences.features.horaire, switched on by the platform admin): when it is off the server sends {locked:true}
const hLocked=()=>!!S.sched?.locked;
const sched=()=>S.sched&&!S.sched.locked?S.sched:{shifts:[],rules:SC?.rulesOf({})||{},canEdit:false};
const train=()=>S.train||{caps:[],watched:{},must:[],pushes:[]};
const QH={nuit:'23 h – 7 h',jour:'7 h – 15 h',soir:'15 h – 23 h'};
const qL=q=>t('q_'+q);
const fdDay=s=>pd(s).toLocaleDateString(loc(),{weekday:'short',day:'numeric',month:'short'});
const fdLong=s=>pd(s).toLocaleDateString(loc(),{weekday:'long',day:'numeric',month:'long'});
const tsFull=iso=>new Date(iso).toLocaleString(loc(),{weekday:'short',day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit'});
const tsShort=iso=>new Date(iso).toLocaleString(loc(),{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
Object.assign(IC,{horaire:'M8 2v4M16 2v4M3 9h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM7 13h3M7 17h3M14 13h3M14 17h3',
 formation:'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM10 9.5v5l4.5-2.5z',onboard:'M9 4h6v3H9zM9 5H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-3M9 14l2 2 4-4',
 prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',sliders:'M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M16 4v4M10 10v4M18 16v4',user:'M12 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5.5 20a7 7 0 0 1 13 0',
 swap:'M7 7h12l-3-3M17 17H5l3 3',moon:'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z',sun:'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4',
 csv:'M14 3H6v18h12V7zM14 3v4h4M8 13h8M8 17h8M12 10v10'});
const CAPI={hands:'M7 11V5a1.5 1.5 0 0 1 3 0v5M10 10V3.5a1.5 1.5 0 0 1 3 0V10M13 10V4.5a1.5 1.5 0 0 1 3 0V12M16 8.5a1.5 1.5 0 0 1 3 0V15a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-2.7L3.5 15a1.5 1.5 0 0 1 2.5-1.7L7 15',
 lift:'M12 5.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4M6 10l6-2 6 2M12 8v7M9 22l3-7 3 7M4 14h4M16 14h4',moon:IC.moon,pill:'M10.5 20.5a5 5 0 0 1-7-7l10-10a5 5 0 0 1 7 7zM8.5 8.5l7 7',
 heart:'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z',flask:'M9 3h6M10 3v6L4 19a2 2 0 0 0 1.7 3h12.6a2 2 0 0 0 1.7-3L14 9V3M7 15h10',
 chef:'M6 13.9A4 4 0 0 1 7.5 6a5 5 0 0 1 9 0A4 4 0 0 1 18 13.9V21H6zM6 17h12',alert:IC.alert,tray:'M3 15h18M5 15a7 7 0 0 1 14 0M12 6V4M10 4h4M2 19h20',lock:IC.lock,
 shield:'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4',hand:'M18 11V6a2 2 0 0 0-4 0M14 10V4a2 2 0 0 0-4 0v2M10 10.5V6a2 2 0 0 0-4 0v8M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.4l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15',bolt:'M13 2L3 14h9l-1 8 10-12h-9z'};
const durL=s=>s<60?s+' s':Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
// a capsule's thumbnail (the videos come later): its colour, a large icon, the category and the length
function capThumb(c,big){return`<div class="cthumb${big?' big':''}" style="--cc:${esc(c.color||'#1a62d6')}"><svg class="ci" viewBox="0 0 24 24" aria-hidden="true"><path d="${CAPI[c.icon]||CAPI.bolt}"/></svg><span class="ccat">${esc(c.custom?t('capFlash'):c.cat||'')}</span><span class="cdur"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>${esc(durL(c.dur||60))}</span><span class="cplay"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span></div>`}
const capById=id=>train().caps.find(c=>c.id===id)||SC?.CAPSULES.find(c=>c.id===id);
const empsOf=u=>S.data.users.filter(x=>x.role==='employe'&&(u.role==='siege'?(!S.capf?.res?.length||S.capf.res.includes(x.residenceId)):x.residenceId===u.residenceId&&HF.inTeam(u.role,x.hr))).sort((a,b)=>a.name.localeCompare(b.name));
const posteOf=uid=>byId('users',uid)?.hr?.poste||byId('users',uid)?.poste||'';
// what the checks need about one employee (the server checks again when it saves)
function shCtx(uid){const e=byId('users',uid);return{hr:e?.hr||{},shifts:sched().ext?.length?[...sched().shifts,...sched().ext]:sched().shifts,leaves:SC.leavesFrom(hrDocs()),caps:train().caps,watched:(me()?.role==='employe'?train().watched:train().watched?.[uid]||e?.watched)||{},rules:sched().rules}}
const chkTxt=c=>{const p=c;switch(c.code){
 case'conge':return t('ck_conge').replace('{a}',ymdShort(p.du)).replace('{b}',ymdShort(p.au));
 case'conge_att':return t('ck_conge_att').replace('{a}',ymdShort(p.du)).replace('{b}',ymdShort(p.au));
 case'dossier':return t('ck_dossier').replace('{n}',p.n).replace('{of}',p.of);
 case'double':return t('ck_double').replace('{q}',qL(p.quart)).replace('{d}',fdShort(p.date));
 case'formation':return t('ck_formation').replace('{w}',p.needs.map(x=>t('lock_'+x)).join(', ')).replace('{c}',p.titles.join(' · '));
 case'ts':return t('ck_ts').replace('{h}',fmtH(p.h)).replace('{m}',p.max).replace('{o}',fmtH(p.over));
 case'repos':return t('ck_repos').replace('{h}',fmtH(p.h)).replace('{m}',p.min).replace('{q}',qL(p.quart)).replace('{d}',fdShort(p.date));
 default:return c.code}};
const fmtH=h=>(Math.round(h*10)/10).toLocaleString(loc())+' h';
const chkList=list=>list.length?`<ul class="cklist">${list.map(c=>`<li class="ck-${c.level}">${ic(c.level==='block'?'lock':'alert')}<span><b>${esc(t(c.level==='block'?'ckBlock':'ckWarn'))}</b> ${esc(chkTxt(c))}</span></li>`).join('')}</ul>`:`<p class="ckok">${ic('check')}${esc(t('ckOk'))}</p>`;

/* the scheduling agent's week grid */
function vHoraire(m,u){if(hLocked())return vHLocked(m,u);if(u.role==='employe')return S.hmode==='rep'&&sched().board?vRepart(m,u):vMyShifts(m,u);if((S.hmode||'rep')==='rep')return vRepart(m,u);
 const o=S.hor=S.hor||{start:SC.weekStart(today()),poste:''};const days=[...Array(7)].map((_,i)=>SC.addDays(o.start,i));const sc=sched(),R=sc.rules,can=sc.canEdit;
 const emps=empsOf(u),leaves=SC.leavesFrom(hrDocs());const sh=sc.shifts.filter(s=>s.date>=days[0]&&s.date<=days[6]);
 const postes=[...new Set([...Object.values(R.ratios).flatMap(r=>Object.keys(r)),...emps.map(e=>e.hr?.poste||e.poste).filter(Boolean)])];
 const list=emps.filter(e=>!o.poste||(o.poste==='-'?!postes.includes(e.hr?.poste||''):(e.hr?.poste||e.poste)===o.poste));
 const groups=[...postes,'-'].map(p=>[p,list.filter(e=>p==='-'?!(e.hr?.poste||e.poste):(e.hr?.poste||e.poste)===p)]).filter(g=>g[1].length);
 const cov=(d,q)=>SC.coverage(d,q,sc.shifts,posteOf,R);
 const short=days.flatMap(d=>SC.QUARTS.map(q=>[d,q,cov(d,q)])).filter(x=>x[2].short.length&&x[0]>=today());
 const sick=sh.filter(s=>s.status==='absent');
 const notReady=emps.filter(e=>e.hr&&!SC.ready(e.hr));
 const wkH=e=>SC.weekHours(e.id,days[0],sc.shifts);
 const ots=emps.filter(e=>wkH(e)>R.maxWeek);
 const td=today();
 const covRow=q=>`<tr class="covr"><th scope="row"><span class="qn q-${q}">${esc(qL(q))}</span><span class="small mute">${esc(QH[q])}</span></th>${days.map(d=>{const c=cov(d,q);const bad=c.short.length>0;const lbl=`${c.total}/${c.min}`;
  return`<td><button class="covc${bad?' bad':c.min?' good':''}${d<td?' past':''}" ${can&&bad&&d>=td?`data-act="hfill" data-d="${d}" data-q="${q}"`:'data-act="hnone"'} title="${esc(bad?c.short.map(x=>t('covMiss').replace('{n}',x.miss).replace('{p}',x.poste)).join(', '):t('covOk'))}"><b>${lbl}</b>${bad?`<span>${esc(c.short.map(x=>'−'+x.miss+' '+x.poste).join(' · '))}</span>`:''}</button></td>`}).join('')}<td></td></tr>`;
 const cell=(e,d)=>{const mine=sh.filter(s=>s.userId===e.id&&s.date===d);const lv=SC.leaveOn(leaves,e.id,d);const ok=lv.find(l=>l.ok),pend=lv.find(l=>!l.ok);
  const chips=mine.map(s=>shChip(s,can)).join('');
  if(ok)return`<td class="lv"><button class="lvc" data-act="hleave" data-id="${esc(ok.docId)}" title="${esc(t('lvLocked'))}">${ic('lock')}<span>${esc(t('lv_'+ok.nature)!=='lv_'+ok.nature?t('lv_'+ok.nature):t('lvConge'))}</span></button>${chips}</td>`;
  return`<td class="${pend?'lvp':''}">${chips}${pend?`<span class="lvtag" title="${esc(t('lvPendT'))}">${esc(t('lvPend'))}</span>`:''}${can&&d>=td?`<button class="addc" data-act="hadd" data-u="${esc(e.id)}" data-d="${d}" aria-label="${esc(t('hAdd'))} · ${esc(e.name)} · ${esc(fdDay(d))}">+</button>`:''}</td>`};
 const badge=e=>{const out=[];if(e.hr&&!SC.ready(e.hr))out.push(`<span class="bdg red" title="${esc(t('ck_dossier').replace('{n}',SC.onbCount(e.hr)).replace('{of}',SC.ONB.length))}">${esc(t('bdgFile'))} ${SC.onbCount(e.hr)}/${SC.ONB.length}</span>`);
  const w=train().watched?.[e.id]||{};const miss=['nuit','meds','unite'].filter(k=>SC.missingFor({quart:k==='nuit'?'nuit':'jour',tasks:k==='nuit'?[]:[k]},e.hr,train().caps,w).length&&train().caps.some(c=>(c.locks||[]).includes(k)&&SC.capFor(c,e.hr)));
  if(miss.length)out.push(`<span class="bdg amb" title="${esc(t('bdgTrainT').replace('{w}',miss.map(k=>t('lock_'+k)).join(', ')))}">${ic('formation')}${esc(miss.map(k=>t('lockS_'+k)).join(' · '))}</span>`);return out.join('')};
 m.innerHTML=`<div class="head"><div><h1>${esc(t(['directeur','agent_horaire','agente_admin'].includes(u.role)?'repartNav':'horaire'))}</h1><p class="sub">${esc(S.settings?.name||'')} · ${esc(fdShort(days[0]))} – ${esc(ymdShort(days[6]))}</p></div>
 <div class="filters" style="margin:0"><div class="seg"><button data-act="hmode" data-v="rep" aria-pressed="false">${esc(t('rpSheet'))}</button><button data-act="hmode" data-v="week" aria-pressed="true">${esc(t('rpWeek'))}</button></div><div class="seg wkseg"><button data-act="hweek" data-v="-1" aria-label="${esc(t('prevWeek'))}">${ic('prev')}</button><button data-act="hweek" data-v="0">${esc(t('hToday'))}</button><button data-act="hweek" data-v="1" aria-label="${esc(t('nextWeek'))}">${ic('next')}</button></div><button class="btn s" data-act="hsrules">${ic('sliders')}${esc(t('hRules'))}</button></div></div>
 <div class="hsum">
  <div class="hs ${short.length?'red':'ok'}">${ic(short.length?'alert':'check')}<span><b>${short.length?esc(t('hShort').replace('{n}',short.length)):esc(t('hCovered'))}</b><span class="small">${esc(t('hShortH').replace('{r}',SC.QUARTS.map(q=>`${qL(q)} ${Object.entries(R.ratios[q]).map(([p,n])=>n+' '+p).join(' + ')||'—'}`).join(' · ')))}</span></span></div>
  ${sick.length?`<div class="hs red">${ic('user')}<span><b>${esc(t('hSick').replace('{n}',sick.length))}</b><span class="small">${esc(sick.map(s=>uname(s.userId)+' · '+fdShort(s.date)+' '+qL(s.quart).toLowerCase()).join(', '))}</span></span></div>`:''}
  ${ots.length?`<div class="hs amb">${ic('alert')}<span><b>${esc(t('hOt').replace('{n}',ots.length))}</b><span class="small">${esc(ots.map(e=>e.name+' '+fmtH(wkH(e))).join(', '))}</span></span></div>`:''}
  ${notReady.length?`<div class="hs amb">${ic('onboard')}<span><b>${esc(t('hNotReady').replace('{n}',notReady.length))}</b><span class="small">${esc(notReady.map(e=>e.name+' '+SC.onbCount(e.hr)+'/'+SC.ONB.length).join(', '))}</span></span></div>`:''}
 </div>
 <div class="chipbar" role="group" aria-label="${esc(t('poste'))}"><button data-act="hposte" data-v="" aria-pressed="${!o.poste}">${esc(t('hAll'))} <span class="mute">${emps.length}</span></button>${postes.map(p=>`<button data-act="hposte" data-v="${esc(p)}" aria-pressed="${o.poste===p}">${esc(p)} <span class="mute">${emps.filter(e=>(e.hr?.poste||e.poste)===p).length}</span></button>`).join('')}${emps.some(e=>!(e.hr?.poste||e.poste))?`<button data-act="hposte" data-v="-" aria-pressed="${o.poste==='-'}">${esc(t('otherJobs'))}</button>`:''}</div>
 <div class="card flush hgridw"><div class="scroll"><table class="hgrid"><thead><tr><th class="hn">${esc(t('hFloor'))}</th>${days.map(d=>`<th class="${d===td?'tdy':''}"><span>${esc(pd(d).toLocaleDateString(loc(),{weekday:'short'}))}</span><b>${pd(d).getDate()}</b></th>`).join('')}<th class="hh">${esc(t('hHours'))}</th></tr></thead>
 <tbody>${SC.QUARTS.map(covRow).join('')}</tbody>
 ${groups.map(([p,es])=>`<tbody><tr class="grp"><th colspan="9">${esc(p==='-'?t('otherJobs'):p)} <span class="mute">${es.length}</span></th></tr>${es.map(e=>{const h=wkH(e);return`<tr><th scope="row" class="hn"><button class="hname" data-act="hemp" data-id="${esc(e.id)}"><b>${esc(e.name)}</b><span class="hb">${badge(e)}</span></button></th>${days.map(d=>cell(e,d)).join('')}<td class="hh${h>R.maxWeek?' over':''}">${h?esc(fmtH(h)):''}</td></tr>`}).join('')}</tbody>`).join('')}
 </table></div></div>
 <p class="small mute hleg"><span class="shc q-nuit">N</span> ${esc(qL('nuit'))} ${esc(QH.nuit)} <span class="shc q-jour">J</span> ${esc(qL('jour'))} ${esc(QH.jour)} <span class="shc q-soir">S</span> ${esc(qL('soir'))} ${esc(QH.soir)} · <span class="tk">${esc(t('task_meds_s'))}</span> ${esc(t('task_meds'))} · <span class="tk">${esc(t('task_unite_s'))}</span> ${esc(t('task_unite'))} · ${ic('lock')} ${esc(t('lvLockedS'))}</p>
 <div id="hDlg"></div>`;
 hDlg()}
function shChip(s,can){const tk=(s.tasks||[]).map(k=>`<span class="tk">${esc(t('task_'+k+'_s'))}</span>`).join('');
 const flags=[s.status==='absent'?t('abs_'+(s.absence||'maladie')):'',s.forced?t('forcedT').replace('{r}',s.forced.reason||''):'',s.swapDoc?t('swappedT'):''].filter(Boolean).join(' · ');
 return`<button class="shc q-${s.quart}${s.status==='absent'?' abs':''}${s.forced?' frc':''}" ${can?`data-act="hedit" data-id="${esc(s.id)}"`:'data-act="hnone"'} title="${esc(qL(s.quart)+' '+QH[s.quart]+(flags?' · '+flags:''))}">${esc(qL(s.quart)[0])}${tk}${s.swapDoc?ic('swap'):''}</button>`}
// the dialog: assign, change, or fill a short slot (candidates ranked by what the checks say)
function hDlg(){const w=$('#hDlg');if(!w)return;const D=S.hd;if(!D){w.innerHTML='';document.body.classList.remove('dlg');return}document.body.classList.add('dlg');S.editing=true;const u=me();
 if(D.kind==='rules')return hRulesDlg(w);
 if(D.kind==='recs')return rpRecsDlg(w);
 if(D.kind==='ag')return rpAgDlg(w);
 if(D.kind==='aj')return rpAjDlg(w);
 if(D.kind==='new')return rpNewDlg(w);
 if(D.kind==='slots')return slDlg(w);
 if(D.kind==='fill'){const c=SC.coverage(D.date,D.quart,sched().shifts,posteOf,sched().rules);const need=c.short.map(x=>x.poste);
  const on=new Set(sched().shifts.filter(s=>s.date===D.date&&s.quart===D.quart&&s.status!=='absent').map(s=>s.userId));
  const cands=empsOf(u).filter(e=>need.includes(e.hr?.poste)&&!on.has(e.id)).map(e=>{const ck=SC.checkShift({id:'-',userId:e.id,date:D.date,quart:D.quart,tasks:[]},shCtx(e.id));return{e,ck,b:SC.blocks(ck).length,w:SC.warns(ck).length}}).sort((a,b)=>a.b-b.b||a.w-b.w||a.e.name.localeCompare(b.e.name));
  w.innerHTML=`<div class="fdlg-back" data-act="hdx"></div><div class="fdlg hdlg" role="dialog" aria-modal="true" aria-labelledby="hdT" style="--fc:var(--sRed)"><div class="fdlg-h"><h2 id="hdT">${esc(t('fillT'))}</h2><button type="button" class="iconbtn" data-act="hdx" aria-label="${esc(t('close'))}">✕</button></div>
  <p class="sub" style="margin:0 0 10px">${esc(fdLong(D.date))} · ${esc(qL(D.quart))} ${esc(QH[D.quart])} · <b style="color:var(--danger)">${esc(c.short.map(x=>t('covMiss').replace('{n}',x.miss).replace('{p}',x.poste)).join(', '))}</b></p>
  ${cands.length?`<div class="group">${cands.map(x=>`<button class="row inline link fillc${x.b?' off':''}" data-act="${x.b?'hnone':'hpick'}" data-u="${esc(x.e.id)}"><span><b>${esc(x.e.name)}</b> <span class="small mute">${esc(x.e.hr?.poste||'')} · ${esc(fmtH(SC.weekHours(x.e.id,D.date,sched().shifts)))} ${esc(t('thisWeek'))}</span>${x.ck.length?`<span class="small ck-line ${x.b?'b':'w'}">${esc(x.ck.map(chkTxt).join(' · '))}</span>`:`<span class="small ck-line ok">${esc(t('ckOk'))}</span>`}</span>${x.b?ic('lock'):x.w?`<span class="chip" style="color:var(--warn)">${esc(t('ckWarnS'))}</span>`:`<span class="chip" style="color:var(--ok)">${esc(t('ckFree'))}</span>`}</button>`).join('')}</div>`:`<p class="empty">${esc(t('fillNone'))}</p>`}
  <div class="fdlg-f"><button class="btn" data-act="hdx">${esc(t('close'))}</button></div></div>`;return}
 const e=byId('users',D.userId),x=D.id?sched().shifts.find(s=>s.id===D.id):null;
 const ck=SC.checkShift({id:D.id||'-',userId:D.userId,date:D.date,quart:D.quart,tasks:D.tasks},shCtx(D.userId));const B=SC.blocks(ck),W=SC.warns(ck);
 const lockOk=SC.TASKS.map(k=>[k,SC.missingFor({quart:'jour',tasks:[k]},e?.hr,train().caps,train().watched?.[D.userId]||e?.watched||{})]);
 w.innerHTML=`<div class="fdlg-back" data-act="hdx"></div><form class="fdlg hdlg" id="fShift" role="dialog" aria-modal="true" aria-labelledby="hdT" style="--fc:var(--q-${esc(D.quart)})"><div class="fdlg-h"><h2 id="hdT">${esc(x?t('hEditT'):D.skind==='repl'?t('rpRecRepl'):D.slot?t('rpRecReg'):t('hAddT'))}</h2><button type="button" class="iconbtn" data-act="hdx" aria-label="${esc(t('close'))}">✕</button></div>
 <p class="sub" style="margin:0 0 12px"><b>${esc(e?.name||'')}</b>${rfTag(D.userId)} · ${esc(e?.hr?.poste||'')}${e?.hr?.service?' · '+esc(e.hr.service):''}<br>${esc(fdLong(D.date))}${(()=>{const sl=slotsAll().find(z=>z.id===(D.slot||x?.slot));return sl?`<br><span class="rptag">${esc(slotLbl(sl))}</span> ${esc(t((D.skind||x?.kind)==='repl'?'rpKindRepl':'rpKindReg'))}`:''})()}${(()=>{const av=SC.availOn(hrDocs(),D.userId,D.date,D.quart);return` · <span class="rpav av-${av.a||'x'}">${esc(avL(av))}</span>`})()}</p>
 ${x?.status==='absent'?`<p class="note">${esc(t('abs_'+(x.absence||'maladie')))}${x.note?' · '+esc(x.note):''}. ${esc(t('absBackH'))}</p>`:''}
 <div class="gh" style="margin-top:0">${esc(t('quart'))}</div><div class="seg wide">${SC.QUARTS.map(q=>`<button type="button" data-act="hq" data-v="${q}" aria-pressed="${D.quart===q}"${D.slot&&!D.id?' disabled':''}>${esc(qL(q))}<span class="small mute" style="display:block;font-weight:500">${esc(QH[q])}</span></button>`).join('')}</div>
 <div class="gh">${esc(t('tasks'))}</div><div class="group">${lockOk.map(([k,miss])=>`<label class="row inline"><span>${esc(t('task_'+k))}${miss.length?`<br><span class="small" style="color:var(--warn)">${esc(t('needsCap').replace('{c}',miss.map(c=>c.title).join(' · ')))}</span>`:''}</span><input type="checkbox" class="switch" data-act="htask" data-v="${k}"${D.tasks.includes(k)?' checked':''}></label>`).join('')}</div>
 <div class="gh">${esc(t('ckTitle'))}</div>${chkList(ck)}
 ${!B.length&&W.length?`<label class="rv-l" for="hReason" style="margin-top:12px;display:block">${esc(t('forceL'))} <span class="req">*</span></label><textarea id="hReason" rows="2" maxlength="300" placeholder="${esc(t('forceH'))}">${esc(D.reason||'')}</textarea>`:''}
 <p id="hErr" role="alert" style="color:var(--danger);font-weight:600;margin:8px 0 0"></p>
 <div class="fdlg-f">${x?`<button type="button" class="btn d" data-act="hdel">${esc(t('del'))}</button>${x.status!=='absent'?`<button type="button" class="btn" data-act="hsick">${esc(t('markSick'))}</button>`:''}`:''}<span style="flex:1"></span><button type="button" class="btn" data-act="hdx">${esc(t('cancel'))}</button><button class="btn p"${B.length?' disabled':''}>${esc(B.length?t('blockedBtn'):W.length?t('forceBtn'):t('save'))}</button></div></form>`}
function hRulesDlg(w){const R=S.hd.r,can=sched().canEdit;const ps=[...new Set(['PAB','Inf. Aux.','Inf.',...SC.QUARTS.flatMap(q=>Object.keys(R.ratios[q]||{}))])];
 w.innerHTML=`<div class="fdlg-back" data-act="hdx"></div><form class="fdlg hdlg" id="fRules" role="dialog" aria-modal="true" aria-labelledby="hdT" style="--fc:var(--acc)"><div class="fdlg-h"><h2 id="hdT">${esc(t('hRules'))}</h2><button type="button" class="iconbtn" data-act="hdx" aria-label="${esc(t('close'))}">✕</button></div>
 <div class="gh" style="margin-top:0">${esc(t('rRatios'))}</div><p class="small mute" style="margin:-4px 16px 8px">${esc(t('rRatiosH'))}</p>
 <div class="card flush"><table class="rtab"><thead><tr><th></th>${ps.map(p=>`<th>${esc(p)}</th>`).join('')}</tr></thead><tbody>${SC.QUARTS.map(q=>`<tr><th><span class="qn q-${q}">${esc(qL(q))}</span></th>${ps.map(p=>`<td><input type="number" min="0" max="50" inputmode="numeric" data-rq="${q}" data-rp="${esc(p)}" value="${R.ratios[q]?.[p]||0}"${can?'':' disabled'} aria-label="${esc(qL(q)+' '+p)}"></td>`).join('')}</tr>`).join('')}</tbody></table></div>
 <div class="gh">${esc(t('rLimits'))}</div><div class="group">
 <div class="row inline"><label for="rMax">${esc(t('rMax'))}<br><span class="small mute" style="font-weight:400">${esc(t('rMaxH'))}</span></label><input id="rMax" type="number" min="10" max="80" value="${R.maxWeek}" style="width:90px"${can?'':' disabled'}></div>
 <div class="row inline"><label for="rRest">${esc(t('rRest'))}<br><span class="small mute" style="font-weight:400">${esc(t('rRestH'))}</span></label><input id="rRest" type="number" min="0" max="24" value="${R.minRest}" style="width:90px"${can?'':' disabled'}></div>
 <div class="row inline"><span>${esc(t('rTrain'))}<br><span class="small mute">${esc(t('rTrainH'))}</span></span><span class="seg"><button type="button" data-act="hstr" data-v="block" aria-pressed="${R.training==='block'}"${can?'':' disabled'}>${esc(t('rBlock'))}</button><button type="button" data-act="hstr" data-v="warn" aria-pressed="${R.training==='warn'}"${can?'':' disabled'}>${esc(t('rWarn'))}</button></span></div></div>
 <p class="small mute" style="margin:10px 16px 0">${esc(t('rAlways'))}</p>
 <div class="gh">${esc(t('slLines'))}</div><div class="group"><div class="row inline"><span>${esc(SC.SECS.map(s=>secL(s)+' '+slotsAll().filter(x=>SC.secOf(x)===s).length).join(' · '))}<br><span class="small mute">${esc(t('slLinesH'))}</span></span>${can?`<button type="button" class="btn s" data-act="slopen">${esc(t('slEdit'))}</button>`:''}</div></div>
 <div class="fdlg-f"><span style="flex:1"></span><button type="button" class="btn" data-act="hdx">${esc(can?t('cancel'):t('close'))}</button>${can?`<button class="btn p">${esc(t('save'))}</button>`:''}</div></form>`}
async function hSave(){const D=S.hd,err=$('#hErr');const ck=SC.checkShift({id:D.id||'-',userId:D.userId,date:D.date,quart:D.quart,tasks:D.tasks},shCtx(D.userId));
 if(SC.blocks(ck).length)return;const W=SC.warns(ck);const reason=($('#hReason')?.value||'').trim();if(W.length&&!reason){err.textContent=t('forceNeed');$('#hReason')?.focus();return}
 const body={userId:D.userId,date:D.date,quart:D.quart,tasks:D.tasks,force:W.length>0,reason,...(D.slot&&!D.id?{slot:D.slot,kind:D.skind||'reg'}:{})};
 const ok=await write(()=>D.id?api('PUT','/api/shifts/'+D.id,body):api('POST','/api/shifts',body),D.id?t('hSaved'):t('hAdded'));if(ok){S.hd=null;render()}else if(err)err.textContent=''}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;if(!/^h(week|poste|add|edit|fill|pick|dx|q|task|del|sick|srules|str|leave|emp|none)$/.test(a))return;const o=S.hor;
 if(a==='hnone')return;
 if(a==='hweek'){const v=+b.dataset.v;o.start=v?SC.addDays(o.start,7*v):SC.weekStart(today());render();return}
 if(a==='hposte'){o.poste=b.dataset.v;render();return}
 if(a==='hadd'){S.hd={kind:'shift',userId:b.dataset.u,date:b.dataset.d,quart:'jour',tasks:[]};const pf=byId('users',b.dataset.u);const last=sched().shifts.filter(s=>s.userId===pf?.id).slice(-1)[0];if(last)S.hd.quart=last.quart;hDlg();return}
 if(a==='hedit'){const s=sched().shifts.find(x=>x.id===b.dataset.id);if(!s)return;S.hd={kind:'shift',id:s.id,userId:s.userId,date:s.date,quart:s.quart,tasks:[...(s.tasks||[])]};hDlg();return}
 if(a==='hfill'){S.hd={kind:'fill',date:b.dataset.d,quart:b.dataset.q};hDlg();return}
 if(a==='hpick'){S.hd={kind:'shift',userId:b.dataset.u,date:S.hd.date,quart:S.hd.quart,tasks:[],back:'fill'};hDlg();return}
 if(a==='hdx'){S.hd=null;S.editing=false;hDlg();return}
 if(a==='hq'){S.hd.reason=$('#hReason')?.value||S.hd.reason;S.hd.quart=b.dataset.v;hDlg();return}
 if(a==='htask'){S.hd.reason=$('#hReason')?.value||S.hd.reason;const k=b.dataset.v,T=S.hd.tasks;S.hd.tasks=b.checked?[...new Set([...T,k])]:T.filter(x=>x!==k);hDlg();return}
 if(a==='hdel'){if(!armed(b))return;const ok=await write(()=>api('DELETE','/api/shifts/'+S.hd.id),t('deleted'));if(ok){S.hd=null;render()}return}
 if(a==='hsick'){if(!b.dataset.armed){b.dataset.armed='1';b.textContent=t('sickSure');setTimeout(()=>{if(b.isConnected){delete b.dataset.armed;b.textContent=t('markSick')}},3500);return}
  const ok=await write(()=>api('PUT','/api/shifts/'+S.hd.id,{status:'absent',absence:'maladie'}),t('sickDone'));if(ok){S.hd=null;render()}return}
 if(a==='hsrules'){S.hd={kind:'rules',r:JSON.parse(JSON.stringify(sched().rules))};hDlg();return}
 if(a==='hstr'){hRulesRead();S.hd.r.training=b.dataset.v;hDlg();return}
 if(a==='hleave'){S.hrBack=['horaire'];S.hrShv=null;go('hrdoc',b.dataset.id);return}
 if(a==='hemp'){const x=byId('users',b.dataset.id);if(x&&['directeur','agente_admin','agent_horaire','chef_unite','chef_maint'].includes(me().role))go('dossier',x.id);return}});
function hRulesRead(){const R=S.hd?.r;if(!R)return;document.querySelectorAll('[data-rq]').forEach(i=>{const q=i.dataset.rq,p=i.dataset.rp;(R.ratios[q]||(R.ratios[q]={}))[p]=Math.max(0,Math.round(+i.value||0))});const mx=$('#rMax'),rs=$('#rRest');if(mx)R.maxWeek=+mx.value||R.maxWeek;if(rs)R.minRest=+rs.value;}
document.addEventListener('submit',async e=>{const f=e.target;if(f.id==='fShift'){e.preventDefault();await hSave();return}
 if(f.id==='fRules'){e.preventDefault();hRulesRead();const ok=await write(()=>api('PUT','/api/sched/rules',S.hd.r),t('rSaved'));if(ok){S.hd=null;render()}}});

/* ---------- the feuille de répartition: the agent's daily sheet, laid out like the paper one (Soins jour, soir, nuit, then the general one in orange)
   Each line is a post. Open posts and absences are red, with the best people to call right on the line
   (availability from the feuille orange, leave, hiring file, training, hours and rest checked); the agency columns,
   the temporary additions and the CNESST assignments are kept as on paper. ---------- */
const slotsAll=()=>sched().slots||SC.DEFAULT_SLOTS;
const rpS=()=>me()?.role==='employe'?(sched().board||{shifts:[],repart:{},names:{}}):sched();
const rpOf=d=>rpS().repart?.[d]||{};
const nowSec=()=>{const h=new Date().getHours();return h>=7&&h<15?'jour':h>=15&&h<23?'soir':'nuit'};
const secL=s=>s==='gen'?t('rpGen'):t('rpSoins')+' · '+qL(s);
const shortName=n=>{const p=String(n||'').trim().split(/\s+/);return p.length>1?p[0]+' '+p[p.length-1][0]+'.':String(n||'')};
const hmL=iso=>new Date(iso).toLocaleTimeString(loc(),{hour:'2-digit',minute:'2-digit'});
const avL=av=>t('av_'+(av.a||'x'));
const slotLbl=sl=>sl.service+(sl.etage?' · '+sl.etage:'');
// which agency employees can hold the post (by their profession)
const profFits=(sl,p)=>{p=String(p||'');if(sl.postes.some(x=>x==='PAB'||x==='Loi 90'))return/PAB|bénéficiaires/i.test(p);if(sl.postes.includes('Inf. Aux.'))return/auxiliaire/i.test(p);if(sl.postes.some(x=>x==='Inf.'||x==='Coord.'))return/^infirmi/i.test(p)&&!/auxiliaire/i.test(p);
 return sl.serv==='Serv. alimentaire'?/cuisin|aide/i.test(p):sl.serv==='Ménage'||sl.serv==='Buanderie'?/entretien|ménag|aide/i.test(p):false};
function rpSecCount(sec,date){let n=0;for(const sl of slotsAll())if(SC.secOf(sl)===sec){const st=SC.slotState(sl,date,rpS().shifts,rpOf(date)).state;if(st==='open'||st==='absent')n++}return n}
function recChips(sl,date,kind,u,n=3){const r=SC.recommend(sl,date,empsOf(u),shCtx,hrDocs()).filter(x=>!x.b).slice(0,n);
 return`<span class="rprec">${r.map(x=>`<button class="rpc${x.w?' w':''} av-${x.av.a||'x'}" data-act="rppick" data-s="${esc(sl.id)}" data-d="${date}" data-k="${kind}" data-u="${esc(x.e.id)}" title="${esc(x.ck.length?x.ck.map(chkTxt).join(' · '):t('ckOk'))}"><b>${esc(x.e.name)}</b><span>${esc(avL(x.av))}${x.av.ts?' · '+esc(t('av_tsS')):''} · ${esc(fmtH(SC.weekHours(x.e.id,date,sched().shifts)))}${x.w?' · '+esc(t('ckWarnS')):''}</span></button>`).join('')}${r.length?'':`<span class="small mute">${esc(t('rpNobody'))}</span>`}</span>`}
// what holds a post: the regular employee, then whoever replaces them
function rpHolder(st){if(st.repl)return{name:uname(st.repl.userId),how:rfFrom(st.repl.userId)?t('rfHow').replace('{r}',rfFrom(st.repl.userId)):t('rpHowInt'),cls:'int',id:st.repl.id};if(st.ag)return{name:st.ag.name,how:(st.ag.agency?st.ag.agency+' · ':'')+t(st.ag.plan==='np'?'rpAgNPL':'rpAgPL'),cls:'ag',ag:1};return null}
const rpState=(st,sl)=>st.state==='ok'?(st.repl||st.ag?['rep',t('rpStRep')]:['ok',t('rpStOk')]):st.state==='off'?['off',sl.opt?t('rpStMgr'):t(sl.when==='fds'?'rpStFds':'rpStSem')]:st.state==='cont'?['cont',t('rpCont')]:st.state==='absent'?['abs',t('rpStAbs')]:['open',t('rpOpen')];
function rpRow(sl,date,rp,can){const st=SC.slotState(sl,date,rpS().shifts,rp),[sk,sl2]=rpState(st,sl),h=rpHolder(st),reg=st.reg;
 const emp=reg?`<button class="rpn${reg.status==='absent'?' abs':''}" ${can?`data-act="hedit" data-id="${esc(reg.id)}"`:'data-act="hnone"'}>${esc(uname(reg.userId))}</button>${reg.status==='absent'?`<span class="rpwhy">${esc(t('abs_'+('absence' in reg?reg.absence||'maladie':'absence')))}${reg.note?' · '+esc(reg.note):''}</span>`:''}`:'<span class="rpnone">—</span>';
 const rep=h?`<button class="rpn" ${can?(h.ag?`data-act="rpag" data-s="${esc(sl.id)}" data-d="${date}"`:`data-act="hedit" data-id="${esc(h.id)}"`):'data-act="hnone"'}>${esc(h.name)}</button><span class="rphow ${h.cls}">${esc(h.how)}</span>`:'';
 return`<tr class="rp-${sk}${sl.when==='fds'?' rp-fds':''}" id="rp-${esc(sl.id)}"><td class="rpst"><span class="rpstat ${sk}">${esc(sl2)}</span></td>
 <th scope="row" class="rps"><span class="rpsv">${esc(sl.service)}</span>${sl.etage||sl.sec==='gen'?`<span class="rpet">${esc([sl.sec==='gen'?(sl.when==='fds'?'FDS':qL(sl.quart)):'',sl.etage].filter(Boolean).join(' · '))}</span>`:''}</th>
 <td class="rpemp">${emp}</td><td class="rprep">${rep}</td>
 <td class="c">${sl.opt?'':`<input type="checkbox" class="rpchk" data-act="rpcont" data-s="${esc(sl.id)}" data-d="${date}"${st.cont?' checked':''}${can?'':' disabled'} aria-label="${esc(t('rpCont')+' · '+slotLbl(sl))}">`}</td></tr>`}
// the agent's worklist: every post of the sheet nobody holds, with the people to call
function rpTodo(sl,date,rp,can,u){const st=SC.slotState(sl,date,sched().shifts,rp),reg=st.reg,fut=date>=today();
 return`<li class="rptd"><div class="rptd-h"><span class="rpstat ${st.state==='absent'?'abs':'open'}">${esc(st.state==='absent'?t('rpStAbs'):t('rpOpen'))}</span><b>${esc(slotLbl(sl))}</b>${reg?`<span class="rpwhy">${esc(t('rpReplaces').replace('{n}',uname(reg.userId)))} · ${esc(t('abs_'+(reg.absence||'maladie')))}${reg.note?' · '+esc(reg.note):''}</span>`:''}</div>
 ${can&&fut?`<div class="rptd-b">${recChips(sl,date,reg?'repl':'reg',u)}<span class="rptd-a"><button class="btn s plain" data-act="rprecs" data-s="${esc(sl.id)}" data-d="${date}" data-k="${reg?'repl':'reg'}">${esc(t('rpMore'))}</button><button class="btn s plain rpagb" data-act="rpag" data-s="${esc(sl.id)}" data-d="${date}">${esc(t('rpAgency'))}</button><button class="btn s plain" data-act="rpcont" data-s="${esc(sl.id)}" data-d="${date}" data-v="1">${esc(t('rpLeave'))}</button></span></div>`:''}</li>`}
// the sheet as one person sees it: the agente aux horaires builds it (Excel-like grid on a computer), everyone else of the
// residence reads it; employees get the read-only copy the server prepares for them (sched().board)
const rpWide=matchMedia('(min-width: 1000px)');rpWide.addEventListener('change',()=>{if(document.querySelector('.rphead'))render()});
function rpHead(u,date,sec,can,sum){const td=today(),emp=u.role==='employe',min=localStorage.getItem('pp-rpmin')==='1',b=rpS();
 const lo=emp?b.from:null,hi=emp?b.to:null;
 return`<div class="rphead${min?' min':''}"><div class="rph-t"><h1>${esc(t('rpSheet'))} <span class="rpsecname${sec==='gen'?' gen':''}">${esc(secL(sec))}</span>${min?`<span class="rph-d">${esc(fdLong(date))}</span>`:''}</h1>${min?'':`<p class="sub">${esc(S.settings?.name||'')} · ${esc(fdLong(date))}${date===td?' · '+esc(t('hToday')):''}${sum?' · '+esc(sum):''}</p>`}</div>
 <div class="rpnav"><div class="seg wkseg"><button data-act="rpday" data-v="-1" aria-label="${esc(t('rpPrev'))}"${lo&&date<=lo?' disabled':''}>${ic('prev')}</button><button data-act="rpday" data-v="0">${esc(t('hToday'))}</button><button data-act="rpday" data-v="1" aria-label="${esc(t('rpNext'))}"${hi&&date>=hi?' disabled':''}>${ic('next')}</button></div><input type="date" id="rpDate" value="${date}"${lo?` min="${lo}" max="${hi}"`:''} aria-label="${esc(t('rpDate'))}">
 ${can?`<button class="btn s rpnewb" data-act="rpnew"><b aria-hidden="true">+</b>${esc(t('rpNew'))}</button><button class="btn s rpp1" data-act="rpprint" data-v="${sec}">${ic('print')}${esc(t('rpPrint'))}</button><button class="btn s p" data-act="rpprint" data-v="all">${ic('print')}${esc(t('rpPrintAll'))}</button>`:''}
 ${emp?`<div class="seg"><button data-act="hmode" data-v="mine" aria-pressed="false">${esc(t('myShifts'))}</button><button data-act="hmode" data-v="rep" aria-pressed="true">${esc(t('rpSheet'))}</button></div>`
  :`<div class="seg"><button data-act="hmode" data-v="rep" aria-pressed="true">${esc(t('rpSheet'))}</button><button data-act="hmode" data-v="week" aria-pressed="false">${esc(t('rpWeek'))}</button></div>`}${can&&!min?`<button class="btn s" data-act="hsrules">${ic('sliders')}${esc(t('hRules'))}</button>`:''}
 <button class="iconbtn rpfold" data-act="rpfold" aria-expanded="${!min}" title="${esc(t(min?'rpUnfold':'rpFold'))}" aria-label="${esc(t(min?'rpUnfold':'rpFold'))}">${ic(min?'down':'up')}</button></div></div>`}
function rpTabs(date){const can=!!sched().canEdit;return`<div class="rptabs" role="tablist">${SC.SECS.map(s=>{const n=rpSecCount(s,date);return`<button role="tab" class="rptab${s==='gen'?' gen':''}" data-act="rpsec" data-v="${s}" aria-selected="${s===S.rp.sec}"><span>${esc(secL(s))}</span>${n?`<b class="rpn-b" aria-label="${esc(nt('rpToFill',n))}">${n}</b>`:`<span class="rpok" aria-label="${esc(t('rpAllHeld'))}">${ic('check')}</span>`}</button>`}).join('')}${can?`<button class="rptab rpnewt" data-act="rpnew" title="${esc(t('rpNewEmpty'))}" aria-label="${esc(t('rpNewEmpty'))}">+</button>`:''}</div>`}
// one line of the agente's grid: the same columns as her Excel sheet, each cell clickable, the best person to call in every empty one
function rpXlRow(sl,i,date,rp,u,ro){const st=SC.slotState(sl,date,rpS().shifts,rp),reg=st.reg,gen=sl.sec==='gen',fut=date>=today(),off=st.state==='off',S_=esc(sl.id);
 const sug=k=>{if(!fut)return'';const x=SC.recommend(sl,date,empsOf(u),shCtx,hrDocs()).find(y=>!y.b);return x?`<button class="xsug av-${x.av.a||'x'}" data-act="rppick" data-s="${S_}" data-d="${date}" data-k="${k}" data-u="${esc(x.e.id)}" title="${esc(avL(x.av)+' · '+fmtH(SC.weekHours(x.e.id,date,rpS().shifts)))}">${esc(shortName(x.e.name))}</button>`:''};
 const ask=(k,l)=>ro?`<span class="xopen">${esc(l)}</span>`:`<div class="xfill"><input class="xin" list="rpEmps" data-rpname="${S_}" data-k="${k}" placeholder="${esc(l)}" aria-label="${esc(l+' · '+slotLbl(sl))}" autocomplete="off"><button class="xadd" data-act="rprecs" data-s="${S_}" data-d="${date}" data-k="${k}" title="${esc(t('rpMore'))}" aria-label="${esc(t('rpMore'))}">${ic('chev')}</button>${sug(k)}</div>`;
 const why=reg?.status==='absent'?`<span class="xwhy">${esc(t('abs_'+('absence' in reg?reg.absence||'maladie':'absence')))}${reg.note?' · '+esc(reg.note):''}</span>`:'';
 const emp=off?`<span class="xoff">${esc(rpState(st,sl)[1])}</span>`:reg&&ro?`<span class="xt${reg.status==='absent'?' abs':''}">${esc(uname(reg.userId))}${rfMini(reg.userId)}</span>${why}`:reg?`<button class="xc${reg.status==='absent'?' abs':''}" data-act="hedit" data-id="${esc(reg.id)}">${esc(uname(reg.userId))}${rfMini(reg.userId)}</button>${reg.status==='absent'?`<span class="xwhy">${esc(t('abs_'+(reg.absence||'maladie')))}${reg.note?' · '+esc(reg.note):''}</span>`:''}`
  :st.cont?`<span class="xoff">${esc(t('rpCont'))}</span>`:st.ag?'':ask('reg',t('rpOpen'));
 const needRep=reg&&reg.status==='absent'&&!st.repl&&!st.ag&&!st.cont;if(ro){/* read only: no suggestions */}
 const rep=st.repl&&ro?`<span class="xt">${esc(uname(st.repl.userId))}${rfMini(st.repl.userId)}</span>`:st.repl?`<button class="xc" data-act="hedit" data-id="${esc(st.repl.id)}">${esc(uname(st.repl.userId))}${rfMini(st.repl.userId)}</button>`:needRep?ask('repl',t('rpReplace')):'';
 const red=(!off&&!st.cont&&!reg&&!st.ag)||needRep;
 const box=p=>ro?`<span class="xbox ro${st.ag?.plan===p?' on':''}${off?' dim':''}" role="img" aria-label="${esc(t(p==='p'?'rpAgPL':'rpAgNPL'))}${st.ag?.plan===p?' ✓':''}">${st.ag?.plan===p?ic('check'):''}</span>`:`<button class="xbox${st.ag?.plan===p?' on':''}" data-act="rpag" data-s="${S_}" data-d="${date}" data-p="${p}" aria-pressed="${st.ag?.plan===p}" aria-label="${esc(t(p==='p'?'rpAgPL':'rpAgNPL')+' · '+slotLbl(sl))}"${off?' disabled':''}>${st.ag?.plan===p?ic('check'):''}</button>`;
 const agc=v=>ro?(st.ag?`<span class="xt">${esc(v||'')}</span>`:''):st.ag?`<button class="xc" data-act="rpag" data-s="${S_}" data-d="${date}">${esc(v||'')}</button>`:off?'':`<button class="xc xghost" data-act="rpag" data-s="${S_}" data-d="${date}" aria-label="${esc(t('rpAgency')+' · '+slotLbl(sl))}">+</button>`;
 return`<tr class="${off?'x-off':''}${red?' x-red':''}" id="rp-${S_}"><td class="rn"><span>${i+1}</span>${ro?'':`<button class="xins" data-act="rpslins" data-s="${S_}" title="${esc(t('rpLineIns'))}" aria-label="${esc(t('rpLineIns')+' · '+slotLbl(sl))}">+</button>`}</td><td class="xsv${sl.when==='fds'?' red':''}">${esc(sl.service)}</td><td class="xq ${gen?(sl.when==='fds'?'fds':'g '+sl.quart):sl.quart}">${esc(gen&&sl.when==='fds'?'FDS':qL(sl.quart))}</td><td class="xet">${esc(sl.etage||'')}</td>
 <td class="xemp">${emp}</td><td class="xcb">${sl.opt?'':ro?`<span class="xbox ro${st.cont?' on':''}" role="img" aria-label="${esc(t('rpCont'))}${st.cont?' ✓':''}">${st.cont?ic('check'):''}</span>`:`<input type="checkbox" class="rpchk" data-act="rpcont" data-s="${S_}" data-d="${date}"${st.cont?' checked':''} aria-label="${esc(t('rpCont')+' · '+slotLbl(sl))}">`}</td>
 <td class="xrep">${rep}</td><td class="xcb">${box('p')}</td><td class="xcb">${box('np')}</td><td class="xag">${agc(st.ag?.name)}</td><td class="xag">${agc(st.ag?.agency)}</td></tr>`}
function rpXl(u,date,sec,rp,ro){const emp=u.role==='employe',lines=slotsAll().filter(sl=>SC.secOf(sl)===sec),gen=sec==='gen',aj=(rp.ajouts||[]).filter(a=>a.sec===sec),cn=rp.cnesst?.[sec]||[];
 const B=on=>`<span class="xbox ro${on?' on':''}">${on?ic('check'):''}</span>`;
 return`<section class="card flush rpxlw${gen?' gen':''}" aria-label="${esc(secL(sec))}"><div class="rpxl-s"><table class="rpxl">
 <colgroup><col class="c-rn"><col class="c-sv"><col class="c-q"><col class="c-et"><col class="c-emp"><col class="c-cb"><col class="c-rep"><col class="c-cb"><col class="c-cb"><col class="c-ag"><col class="c-ag"></colgroup>
 <thead><tr><th class="rn" rowspan="2"></th><th class="xh-soins">${gen?'':esc(t('ppSoins'))}</th><th colspan="3">${esc(t('ppRegular'))}</th><th rowspan="2" class="xh-v">${esc(t('ppCont'))}</th><th>${esc(t('ppInternal'))}</th><th colspan="2" class="y">${esc(t('ppMark'))}</th><th colspan="2" class="y">${esc(t('ppAgency'))}</th></tr>
 <tr class="xh2"><th>${esc(t('ppServices'))}</th><th>${esc(t('ppQuart'))}</th><th>${esc(t('ppFloor'))}</th><th>${esc(t('ppEmp'))}</th><th>${esc(t('ppRepName'))}</th><th class="y">${esc(t('ppAgP'))}</th><th class="y">${esc(t('ppAgNP'))}</th><th class="y">${esc(t('ppAgName'))}</th><th class="y">${esc(t('ppAgAgency'))}</th></tr></thead>
 <tbody>${lines.map((sl,i)=>rpXlRow(sl,i,date,rp,u,ro)).join('')}${ro?'':`<tr class="xnew"><td colspan="11"><button class="xadd plus" data-act="rpslnew">+ ${esc(t('rpLineAdd'))}</button></td></tr>`}</tbody></table></div></section>
 <section class="card flush rpxlw" aria-labelledby="xAjT"><div class="rpxl-s"><table class="rpxl rpxl-aj"><caption id="xAjT"><span>${esc(t('ppAjouts'))}</span>${ro?'':`<button class="xadd plus" data-act="rpaj">+ ${esc(t('rpAjAdd'))}</button>`}</caption><colgroup><col style="width:16%"><col style="width:11%"><col style="width:14%"><col style="width:6%"><col><col style="width:9%"><col style="width:9%"><col style="width:12%"><col style="width:44px"></colgroup>
 <thead><tr><th>${esc(t(gen?'ppAjNameG':'ppAjName'))}</th><th>${esc(t('ppHeures'))}</th><th>${esc(t(gen?'ppAjPosteH':'ppChambre'))}</th><th class="y">${esc(t('ppSiAg'))}</th><th class="y">${esc(t('ppAjMotifs'))}</th><th>${esc(t('ppRhI'))}</th><th class="y">${esc(t('ppRhA'))}</th><th class="y">${esc(t('ppAjAg'))}</th><th class="xact"></th></tr></thead>
 <tbody>${aj.map(a=>`<tr><td class="xred">${esc(a.name)}</td><td class="xred">${esc(a.heures||'')}</td><td class="xred">${esc(a.poste||'')}</td><td class="xcb">${B(a.siAgence)}</td><td class="xmo">${a.motifs.map(x=>esc(t('mo_'+x))).join(' · ')}</td><td class="xcb">${B(a.rehaus==='interne')}</td><td class="xcb">${B(a.rehaus==='agence')}</td><td>${esc(a.agency||'')}</td><td class="xact">${ro?'':`<button class="iconbtn" data-act="rpajx" data-id="${esc(a.id)}" aria-label="${esc(t('del'))} · ${esc(a.name)}">${ic('trash')}</button>`}</td></tr>`).join('')}
 ${ro?(aj.length?'':`<tr><td colspan="9" class="xempty">${esc(t('rpAjNone'))}</td></tr>`):`<tr class="xnew"><td colspan="9"><button class="xadd plus" data-act="rpaj">+ ${esc(t('rpAjAdd'))}</button></td></tr>`}</tbody></table></div></section>
 <div class="rpxl-foot${emp?' one':''}">${emp?'':`<section class="card flush rpxlw" aria-labelledby="xCnT"><table class="rpxl"><caption id="xCnT"><span>${esc(t('ppCnesst'))}</span>${ro?'':`<button class="xadd plus" type="button" data-act="rpcnf">+ ${esc(t('rpAjAdd'))}</button>`}</caption><thead><tr><th>${esc(t('ppCnName'))}</th><th>${esc(t('ppCnPoste'))}</th><th class="xact"></th></tr></thead>
  <tbody>${cn.map((c,i)=>`<tr><td>${esc(c.name)}</td><td>${esc(c.poste)}</td><td class="xact">${ro?'':`<button class="iconbtn" data-act="rpcnx" data-i="${i}" aria-label="${esc(t('del'))}">${ic('trash')}</button>`}</td></tr>`).join('')}${ro&&!cn.length?`<tr><td colspan="3" class="xempty">—</td></tr>`:''}</tbody></table>
  ${ro?'':`<form id="fCn" class="rpcnf xcnf"><input name="name" maxlength="80" placeholder="${esc(t('rpCnName'))}" list="rpPeople" required aria-label="${esc(t('rpCnName'))}"><input name="poste" maxlength="80" placeholder="${esc(t('rpCnPoste'))}" aria-label="${esc(t('rpCnPoste'))}"><button class="btn s">${esc(t('rpCnAdd'))}</button></form>`}</section>`}
 <section class="card flush rpxlw xnotes">${ro?`<span class="xcap">${esc(t('ppNotes'))}</span><p class="rpnote-ro">${esc(rp.notes?.[sec]||'—')}</p>`:`<label for="rpNotes" class="xcap">${esc(t('ppNotes'))}</label><textarea id="rpNotes" rows="3" maxlength="2000" placeholder="${esc(t('rpNotesH'))}">${esc(rp.notes?.[sec]||'')}</textarea>`}</section></div>`}
function vRepart(m,u){const td=today();const o=S.rp=S.rp||{date:td,sec:nowSec()};const emp=u.role==='employe',b=rpS();
 if(emp){if(o.date<b.from)o.date=b.from;if(o.date>b.to)o.date=b.to}
 const date=o.date,sec=o.sec,rp=rpOf(date),sc=rpS(),can=!!sched().canEdit;
 const lines=slotsAll().filter(sl=>SC.secOf(sl)===sec);const quarts=sec==='gen'?['jour','soir']:[sec];
 const states=lines.map(sl=>[sl,SC.slotState(sl,date,sc.shifts,rp)]);const todo=states.filter(([,x])=>x.state==='open'||x.state==='absent');
 const agN=states.filter(([,x])=>x.ag).length,agNp=states.filter(([,x])=>x.ag?.plan==='np').length,held=states.filter(([,x])=>x.state==='ok').length,need=states.filter(([,x])=>x.needed).length;
 const sum=t('rpHeldN').replace('{a}',held).replace('{b}',need)+(todo.length?' · '+nt('rpToFill',todo.length):'');
 const aj=(rp.ajouts||[]).filter(a=>a.sec===sec),cn=rp.cnesst?.[sec]||[],R=rp.resp||{};
 const people=`<datalist id="rpPeople">${S.data.users.filter(x=>x.residenceId===u.residenceId&&x.role!=='admin').map(x=>`<option value="${esc(x.name)}">`).join('')}</datalist>`;
 // on a computer everyone sees the agente's Excel sheet, with the building managers in the header as on paper; only she can change it
 if(rpWide.matches){const min=localStorage.getItem('pp-rpmin')==='1';
  m.innerHTML=`<div class="rpx">${rpHead(u,date,sec,can,sum)}${min?'':`<div class="rpresp-x"><span class="xcap">${esc(t('ppResp'))}</span>${['jour','soir','nuit'].map(q=>can?`<label class="rpresp"><span>${esc(qL(q))}</span><input data-rpresp="${q}" value="${esc(R[q]||'')}" maxlength="80" list="rpPeople" placeholder="—"></label>`:`<span class="rpresp ro"><span>${esc(qL(q))}</span><b>${esc(R[q]||'—')}</b></span>`).join('')}</div>`}
  ${rpTabs(date)}${rpLoose(u,date,sec,lines,quarts,can)}${rpXl(u,date,sec,rp,!can)}</div>${can?people+`<datalist id="rpEmps">${empsOf(u).map(e=>`<option value="${esc(e.name)}">${esc([e.hr?.poste,e.hr?.service].filter(Boolean).join(' · '))}</option>`).join('')}${(S.sched?.renforts||[]).map(e=>`<option value="${esc(e.name)}">${esc(t('rfHow').replace('{r}',rfShort(e.resName))+(e.hr?.poste?' · '+e.hr.poste:''))}</option>`).join('')}</datalist>`:''}<div id="hDlg"></div>`;return hDlg()}
 m.innerHTML=`${rpHead(u,date,sec,can,sum)}${rpTabs(date)}
 <div class="rpgrid"><div class="rpmain">
 ${can?`<section class="card rptodo${todo.length?'':' done'}" aria-labelledby="rpTodoT"><div class="rptodo-h"><h2 id="rpTodoT">${esc(todo.length?nt('rpToFill',todo.length):t('rpAllHeld'))}</h2><span class="small mute">${esc(t('rpHeldN').replace('{a}',held).replace('{b}',need))}${agN?' · '+esc(t('rpAgNH2').replace('{n}',agN).replace('{np}',agNp)):''}</span></div>
  ${todo.length?`<p class="small mute rptodo-p">${esc(t('rpToFillH2'))}</p><ul class="rptdl">${todo.map(([sl])=>rpTodo(sl,date,rp,can,u)).join('')}</ul>`:`<p class="small mute rptodo-p">${esc(t('rpAllHeldH'))}</p>`}</section>`:''}
 ${rpLoose(u,date,sec,lines,quarts,can)}
 <section class="card flush rpwrap${sec==='gen'?' gen':''}" aria-label="${esc(secL(sec))}"><table class="rpt"><thead><tr><th class="rpst">${esc(t('rpState'))}</th><th>${esc(t('rpPost'))}</th><th>${esc(t('rpEmp'))}</th><th>${esc(t('rpRepCol'))}</th><th class="c">${esc(t('rpCont'))}</th></tr></thead>
 <tbody>${lines.map(sl=>rpRow(sl,date,rp,can)).join('')}</tbody></table></section></div>
 <aside class="rpside">
  <section class="card rpbox"><h2>${esc(t('rpResp'))}</h2>${['jour','soir','nuit'].map(q=>can?`<label class="rpresp"><span>${esc(qL(q))}</span><input data-rpresp="${q}" value="${esc(R[q]||'')}" maxlength="80" list="rpPeople" placeholder="—"></label>`:`<div class="rpresp"><span>${esc(qL(q))}</span><b>${esc(R[q]||'—')}</b></div>`).join('')}</section>
  <section class="card rpbox"><div class="rpbox-h"><h2>${esc(t('rpAjouts'))}</h2>${can?`<button class="btn s" data-act="rpaj">${esc(t('rpAjAdd'))}</button>`:''}</div>
   ${aj.length?`<ul class="rpajl">${aj.map(a=>`<li><div><b>${esc(a.name)}</b><span class="small mute">${esc([a.heures,a.poste].filter(Boolean).join(' · '))}</span>${a.motifs.length||a.rehaus?`<span class="rptags">${a.motifs.map(x=>`<span class="rptag">${esc(t('mo_'+x))}</span>`).join('')}${a.rehaus?`<span class="rptag ${a.rehaus==='agence'?'amb':''}">${esc(t(a.rehaus==='agence'?'rpAjRhA':'rpAjRhI'))}${a.agency?' · '+esc(a.agency):''}</span>`:''}</span>`:''}</div>${can?`<button class="iconbtn" data-act="rpajx" data-id="${esc(a.id)}" aria-label="${esc(t('del'))} · ${esc(a.name)}">${ic('trash')}</button>`:''}</li>`).join('')}</ul>`:`<p class="small mute">${esc(t('rpAjNone'))}</p>`}</section>
  ${emp?'':`<section class="card rpbox"><h2>${esc(t('rpCnesst'))}</h2>${cn.map((c,i)=>`<div class="rpcnr"><div><b>${esc(c.name)}</b><span class="small mute">${esc(c.poste)}</span></div>${can?`<button class="iconbtn" data-act="rpcnx" data-i="${i}" aria-label="${esc(t('del'))}">${ic('trash')}</button>`:''}</div>`).join('')}
   ${can?`<form id="fCn" class="rpcnf"><input name="name" maxlength="80" placeholder="${esc(t('rpCnName'))}" list="rpPeople" required aria-label="${esc(t('rpCnName'))}"><input name="poste" maxlength="80" placeholder="${esc(t('rpCnPoste'))}" aria-label="${esc(t('rpCnPoste'))}"><button class="btn s">${esc(t('rpCnAdd'))}</button></form>`:cn.length?'':`<p class="small mute">—</p>`}</section>`}
  ${can?`<section class="card rpbox"><h2><label for="rpNotes">${esc(t('rpNotes'))}</label></h2><textarea id="rpNotes" rows="4" maxlength="2000" placeholder="${esc(t('rpNotesH'))}">${esc(rp.notes?.[sec]||'')}</textarea></section>`
   :`<section class="card rpbox"><h2>${esc(t('rpNotes'))}</h2><p class="rpnote-ro">${esc(rp.notes?.[sec]||'—')}</p></section>`}
 </aside></div>${can?people:''}<div id="hDlg"></div>`;
 hDlg()}
// a new répartition: an empty sheet for a date, or a copy of another day (each post gets the same person when every check passes)
function rpNewRead(){const D=S.hd;if(!D)return;const d=$('#nwD'),f=$('#nwF'),r=$('#nwR');if(d)D.date=d.value;if(f)D.from=f.value;if(r)D.resp=r.checked}
function rpNewDlg(w){const D=S.hd,sc=rpS(),filled=sc.shifts.filter(x=>x.date===D.date&&x.slot&&x.kind==='reg').length,src=sc.shifts.filter(x=>x.date===D.from&&x.slot&&x.kind==='reg').length;
 const res=D.res;
 w.innerHTML=`<div class="fdlg-back" data-act="hdx"></div><form class="fdlg hdlg" id="fRpNew" role="dialog" aria-modal="true" aria-labelledby="hdT" style="--fc:var(--acc)"><div class="fdlg-h"><h2 id="hdT">${esc(t('rpNew'))}</h2><button type="button" class="iconbtn" data-act="hdx" aria-label="${esc(t('close'))}">✕</button></div>
 ${res?`<p class="note ok">${esc(t('rpNewDone').replace('{n}',res.made).replace('{d}',fdLong(D.date)))}</p>
  ${res.skipped.length?`<div class="gh">${esc(t('rpNewSkip').replace('{n}',res.skipped.length))}</div><div class="group">${res.skipped.map(k=>{const sl=slotsAll().find(z=>z.id===k.slot);return`<div class="row"><span><b>${esc(k.name)}</b> · ${esc(sl?slotLbl(sl):'')}<br><span class="small ck-line w">${esc(k.checks?.length?k.checks.map(chkTxt).join(' · '):t('rpSkip_'+k.code))}</span></span></div>`}).join('')}</div><p class="small mute" style="margin:8px 4px 0">${esc(t('rpNewSkipH'))}</p>`:''}
  <div class="fdlg-f"><span style="flex:1"></span><button type="button" class="btn p" data-act="rpnewgo">${esc(t('rpNewOpen'))}</button></div></form>`:
 `<label class="rv-l" for="nwD" style="display:block">${esc(t('rpNewDate'))}</label><input type="date" id="nwD" value="${esc(D.date)}" required>
 ${filled?`<p class="small" style="color:var(--warn);margin:6px 0 0">${esc(t('rpNewHas').replace('{n}',filled))}</p>`:''}
 <div class="gh">${esc(t('rpNewStart'))}</div><div class="seg wide"><button type="button" data-act="rpnewm" data-v="blank" aria-pressed="${D.mode==='blank'}">${esc(t('rpNewBlank'))}</button><button type="button" data-act="rpnewm" data-v="copy" aria-pressed="${D.mode==='copy'}">${esc(t('rpNewCopy'))}</button></div>
 ${D.mode==='copy'?`<label class="rv-l" for="nwF" style="display:block;margin-top:12px">${esc(t('rpNewFrom'))}</label><input type="date" id="nwF" value="${esc(D.from||'')}" required>
  <p class="small mute" style="margin:6px 0 0">${esc(t('rpNewFromH').replace('{n}',src))}</p>
  <label class="row inline" style="margin-top:10px"><span>${esc(t('rpNewResp'))}</span><input type="checkbox" class="switch" id="nwR"${D.resp?' checked':''}></label>`
  :`<p class="small mute" style="margin:10px 0 0">${esc(t('rpNewBlankH'))}</p>`}
 <div class="fdlg-f"><span style="flex:1"></span><button type="button" class="btn" data-act="hdx">${esc(t('cancel'))}</button><button class="btn p">${esc(t(D.mode==='copy'?'rpNewCopyBtn':'rpNewBlankBtn'))}</button></div></form>`}`}
// shifts of the day not placed on a post yet (only the agente can place them)
function rpLoose(u,date,sec,lines,quarts,can){if(!can)return'';const sc=rpS();
 const loose=sc.shifts.filter(s=>s.date===date&&quarts.includes(s.quart)&&!s.slot&&s.kind==='reg'&&(sec==='gen')===(byId('users',s.userId)?.hr?.service!=='Soins'));
 return loose.length?`<div class="card rploose"><b>${esc(nt('rpLoose',loose.length))}</b> <span class="small mute">${esc(t('rpLooseH'))}</span><div class="rplo">${loose.map(s=>{const e=byId('users',s.userId);const free=lines.filter(sl=>sl.quart===s.quart&&SC.fitsSlot(sl,e?.hr)&&!sc.shifts.some(x=>x.date===date&&x.slot===sl.id&&x.kind!=='repl'));
  return`<span class="rplitem"><b>${esc(e?.name||'—')}</b> · ${esc(qL(s.quart))}${free.length?` <select data-rpplace="${esc(s.id)}" aria-label="${esc(t('rpPlace'))}"><option value="">${esc(t('rpPlace'))}</option>${free.map(sl=>`<option value="${esc(sl.id)}">${esc(slotLbl(sl))}</option>`).join('')}</select>`:''}</span>`}).join('')}</div></div>`:''}
/* ---------- the printed sheet: a 1:1 copy of the paper répartition, legal paper in landscape, signed by hand ---------- */
function rpPrint(date,secs){const rp=rpOf(date),sc=sched(),R=rp.resp||{},res=S.settings?.name||'',logo=S.settings?.logo||'';const yr=date.slice(0,4);
 const box=on=>`<span class="pb">${on?'X':''}</span>`;
 const resp=`<table class="pp-resp"><tr><th>${esc(t('ppResp'))}</th></tr>${['jour','soir','nuit'].map(q=>`<tr><td><b>${esc(qL(q).toUpperCase())}:</b> ${esc(R[q]||'')}</td></tr>`).join('')}</table>`;
 const per=`<table class="pp-per"><tr><td>${esc(t('ppPeriod'))}</td></tr><tr><td>Date: ${esc(date.split('-').reverse().join('/'))}</td></tr></table>`;
 const clock=`<svg class="pp-clock" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 12a8.5 8.5 0 1 1-2.5-6M20.5 3.5V8H16M12 7v5l3 2"/></svg>`;
 const page=sec=>{const gen=sec==='gen',lines=slotsAll().filter(sl=>SC.secOf(sl)===sec),aj=(rp.ajouts||[]).filter(a=>a.sec===sec),cn=rp.cnesst?.[sec]||[];
  const title=gen?`${t('ppRepart')} ${res.toUpperCase()} - ${yr}`:`${res.toUpperCase()} - ${t('ppRepart')} ${qL(sec).toUpperCase()} - ${yr}`;
  const rows=lines.map(sl=>{const st=SC.slotState(sl,date,sc.shifts,rp),reg=st.reg,qc=sl.when==='fds'&&gen?'FDS':qL(sl.quart);
   return`<tr><td class="pp-sv${sl.when==='fds'?' red':''}">${esc(sl.service)}</td><td class="pp-q ${gen?'g '+(sl.when==='fds'?'':sl.quart):sl.quart}${sl.when==='fds'&&gen?' red':''}">${esc(qc)}</td><td>${esc(sl.etage)}</td><td class="pp-n">${reg?(reg.status==='absent'?`<s>${esc(uname(reg.userId))}</s>`:esc(uname(reg.userId))):''}</td><td></td><td class="c">${box(st.cont)}</td>
   <td class="pp-n">${st.repl?esc(uname(st.repl.userId)):''}</td><td></td><td class="c">${box(st.ag?.plan==='p')}</td><td class="c">${box(st.ag?.plan==='np')}</td><td class="pp-n">${st.ag?esc(st.ag.name):''}</td><td>${st.ag?esc(st.ag.agency||''):''}</td><td></td><td></td></tr>`}).join('');
  const ajRows=[...aj,...Array(Math.max(0,(gen?4:5)-aj.length)).fill(null)].map(a=>{const mo=k=>`${esc(t('pmo_'+k))} ${box(a?.motifs?.includes(k))}`;
   return gen?`<tr><td class="pp-red">${esc(a?.name||'')}</td><td class="pp-red">${esc(a?[a.poste,a.heures].filter(Boolean).join(' · '):'')}</td><td></td><td class="c">${box(a?.siAgence)}</td><td class="pp-mo">${['acc_ri','formation','orientation','urgence'].map(mo).join(' ')}</td><td class="c">${box(a?.rehaus==='interne')}</td><td class="c">${box(a?.rehaus==='agence')}</td><td>${esc(a?.agency||'')}</td></tr>`
   :`<tr><td class="pp-red">${esc(a?.name||'')}</td><td class="pp-red">${esc(a?.heures||'')}</td><td class="pp-red">${esc(a?.poste||'')}</td><td></td><td class="c">${box(a?.siAgence)}</td><td class="pp-mo">${SC.MOTIFS.map(mo).join(' ')}</td><td class="c">${box(a?.rehaus==='interne')}</td><td class="c">${box(a?.rehaus==='agence')}</td><td>${esc(a?.agency||'')}</td></tr>`}).join('');
  return`<section class="rpp${gen?' gen':''}"><header class="pp-h"><div class="pp-t">${logo?`<img src="${esc(logo)}" alt="">`:''}<h1>${esc(title)}</h1></div>${clock}${resp}${per}</header>
  <table class="pp-tab"><colgroup>${gen?'<col style="width:15%"><col style="width:3%"><col style="width:4%"><col style="width:10%">':'<col style="width:11%"><col style="width:4%"><col style="width:6%"><col style="width:11%">'}<col style="width:10%"><col style="width:5%"><col style="width:8.5%"><col style="width:8%"><col style="width:3.5%"><col style="width:3.5%"><col style="width:8%"><col style="width:7%"><col style="width:8%"><col style="width:6.5%"></colgroup>
  <thead><tr><th class="pp-soins">${gen?'':esc(t('ppSoins'))}</th><th colspan="4" class="pp-hr">${esc(t('ppRegular'))}</th><th rowspan="2" class="pp-cont">${esc(t('ppCont'))}</th><th colspan="2" class="pp-int">${esc(t('ppInternal'))}</th><th colspan="2" class="pp-y">${gen?'':esc(t('ppMark'))}</th><th colspan="3" class="pp-y">${esc(t('ppAgency'))}</th><th rowspan="2" class="pp-y pp-req">→ ${esc(t('ppReq'))} ←</th></tr>
  <tr class="pp-sub"><th>${esc(t('ppServices'))}</th><th>${esc(t('ppQuart'))}</th><th>${esc(t('ppFloor'))}</th><th>${esc(t('ppEmp'))}</th><th>${esc(t('ppSig'))}</th><th>${esc(t('ppRepName'))}</th><th>${esc(t('ppRepSig'))}</th><th class="pp-y">${esc(t('ppAgP'))}</th><th class="pp-y">${esc(t('ppAgNP'))}</th><th class="pp-y">${esc(t('ppAgName'))}</th><th class="pp-y">${esc(t('ppAgAgency'))}</th><th class="pp-y">${esc(t('ppAgSig'))}</th></tr></thead>
  <tbody>${rows}</tbody></table>
  ${gen||sec==='nuit'?`<p class="pp-aj-l">${esc(t('ppAjouts'))}</p>`:''}
  <table class="pp-tab pp-aj">${gen?`<colgroup><col style="width:21%"><col style="width:12%"><col style="width:11%"><col style="width:4%"><col style="width:27%"><col style="width:6.5%"><col style="width:6.5%"><col style="width:12%"></colgroup>
   <thead><tr><th>${esc(t('ppAjNameG'))}</th><th>${esc(t('ppAjPosteH'))}</th><th>${esc(t('ppSig'))}</th><th class="pp-y">${esc(t('ppSiAg'))}</th><th class="pp-y">${esc(t('ppAjMotifs'))}</th><th>${esc(t('ppRhI'))}</th><th class="pp-y">${esc(t('ppRhA'))}</th><th class="pp-y">${esc(t('ppAjAg'))}</th></tr></thead>`
   :`<colgroup><col style="width:12%"><col style="width:6%"><col style="width:11%"><col style="width:10%"><col style="width:3.5%"><col style="width:31%"><col style="width:6.5%"><col style="width:6.5%"><col style="width:13.5%"></colgroup>
   <thead><tr><th>${esc(t('ppAjName'))}</th><th>${esc(t('ppHeures'))}</th><th>${esc(t('ppChambre'))}</th><th>${esc(t('ppSig'))}</th><th class="pp-y">${esc(t('ppSiAg'))}</th><th class="pp-y">${esc(t('ppAjMotifs'))}</th><th>${esc(t('ppRhI'))}</th><th class="pp-y">${esc(t('ppRhA'))}</th><th class="pp-y">${esc(t('ppAjAg'))}</th></tr></thead>`}<tbody>${ajRows}</tbody></table>
  ${sec==='nuit'?`<div class="pp-foot"><table class="pp-tab pp-cn"><thead><tr><th colspan="2">${esc(t('ppCnesst'))}</th></tr><tr class="pp-sub"><th>${esc(t('ppCnName'))}</th><th>${esc(t('ppCnPoste'))}</th></tr></thead><tbody>${[...cn,null].slice(0,Math.max(1,cn.length)).map(c=>`<tr><td>${esc(c?.name||'')}</td><td>${esc(c?.poste||'')}</td></tr>`).join('')}</tbody></table>
   <table class="pp-tab pp-notes"><thead><tr><th>${esc(t('ppNotes'))}</th></tr></thead><tbody><tr><td>${esc(rp.notes?.nuit||'')}</td></tr></tbody></table></div>`:rp.notes?.[sec]||cn.length?`<p class="pp-note">${cn.length?`<b>${esc(t('ppCnesst'))} :</b> ${esc(cn.map(c=>c.name+(c.poste?' ('+c.poste+')':'')).join(', '))}. `:''}${rp.notes?.[sec]?`<b>${esc(t('ppNotes'))} :</b> ${esc(rp.notes[sec])}`:''}</p>`:''}
  </section>`};
 let el=document.getElementById('printArea');if(!el){el=document.createElement('div');el.id='printArea';document.body.appendChild(el)}
 el.innerHTML=`<div class="rpprint">${secs.map(page).join('')}</div>`;document.body.classList.add('printing-rp');
 const done=()=>{document.body.classList.remove('printing-rp');window.removeEventListener('afterprint',done)};window.addEventListener('afterprint',done);
 Promise.all([...el.querySelectorAll('img')].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r;setTimeout(r,3000)}))).then(()=>window.print())}
async function rpOp(date,body,ok){return write(()=>api('PUT','/api/repart/'+date,body),ok)}
// the list of everyone who could hold a post, best first, with why (and the agency people sent that day)
function rpRecsDlg(w){const D=S.hd,u=me(),sl=slotsAll().find(x=>x.id===D.slot);if(!sl){S.hd=null;return hDlg()}
 const r=SC.recommend(sl,D.date,empsOf(u),shCtx,hrDocs());const st=SC.slotState(sl,D.date,sched().shifts,rpOf(D.date));
 w.innerHTML=`<div class="fdlg-back" data-act="hdx"></div><div class="fdlg hdlg" role="dialog" aria-modal="true" aria-labelledby="hdT" style="--fc:var(--sRed)"><div class="fdlg-h"><h2 id="hdT">${esc(t(D.skind==='repl'?'rpRecRepl':'rpRecReg'))}</h2><button type="button" class="iconbtn" data-act="hdx" aria-label="${esc(t('close'))}">✕</button></div>
 <p class="sub" style="margin:0 0 10px"><b>${esc(slotLbl(sl))}</b> · ${esc(fdLong(D.date))} · ${esc(qL(sl.quart))} ${esc(QH[sl.quart])}${st.reg?.status==='absent'?`<br><span style="color:var(--danger)">${esc(t('rpReplaces').replace('{n}',uname(st.reg.userId)))}</span>`:''}</p>
 ${r.some(x=>!x.b&&!x.w)?'':rfRecs(sl,D)}${r.length?`<div class="group">${r.map(x=>`<button class="row inline link fillc${x.b?' off':''}" data-act="${x.b?'hnone':'rppick'}" data-s="${esc(sl.id)}" data-d="${D.date}" data-k="${D.skind}" data-u="${esc(x.e.id)}"><span><b>${esc(x.e.name)}</b> <span class="small mute">${esc(x.e.hr?.poste||x.e.hr?.service||'')} · ${esc(fmtH(SC.weekHours(x.e.id,D.date,sched().shifts)))} ${esc(t('thisWeek'))}</span><span class="small rpav av-${x.av.a||'x'}">${esc(avL(x.av))}${x.av.ts?' · '+esc(t('av_ts')):''}</span>${x.ck.length?`<span class="small ck-line ${x.b?'b':'w'}">${esc(x.ck.map(chkTxt).join(' · '))}</span>`:''}</span>${x.b?ic('lock'):x.w?`<span class="chip" style="color:var(--warn)">${esc(t('ckWarnS'))}</span>`:`<span class="chip" style="color:var(--ok)">${esc(t('ckFree'))}</span>`}</button>`).join('')}</div>`:`<p class="empty">${esc(t('fillNone'))}</p>`}
 ${r.some(x=>!x.b&&!x.w)?rfRecs(sl,D):''}
 <div class="fdlg-f"><button class="btn" data-act="rpag" data-s="${esc(sl.id)}" data-d="${D.date}">+ ${esc(t('rpAgency'))}</button><span style="flex:1"></span><button class="btn" data-act="hdx">${esc(t('close'))}</button></div></div>`}
// the agency replacement on a post
function rpAgDlg(w){const D=S.hd,sl=slotsAll().find(x=>x.id===D.slot);const v=D.v;
 const sent=S.data.assignments.filter(a=>asgActive(a,D.date)).map(a=>byId('users',a.employeeId)).filter(e=>e&&profFits(sl,e.profession));
 const used=new Set(Object.values(rpOf(D.date).ag||{}).map(x=>x.empId).filter(Boolean));
 w.innerHTML=`<div class="fdlg-back" data-act="hdx"></div><form class="fdlg hdlg" id="fRpAg" role="dialog" aria-modal="true" aria-labelledby="hdT" style="--fc:var(--sOra)"><div class="fdlg-h"><h2 id="hdT">${esc(t('rpAgencyRep'))}</h2><button type="button" class="iconbtn" data-act="hdx" aria-label="${esc(t('close'))}">✕</button></div>
 <p class="sub" style="margin:0 0 10px"><b>${esc(slotLbl(sl))}</b> · ${esc(fdLong(D.date))} · ${esc(qL(sl.quart))}</p>
 <div class="seg wide"><button type="button" data-act="rpagp" data-v="p" aria-pressed="${v.plan!=='np'}">${esc(t('rpAgPL'))}</button><button type="button" data-act="rpagp" data-v="np" aria-pressed="${v.plan==='np'}">${esc(t('rpAgNPL'))}</button></div>
 ${sent.length?`<div class="gh">${esc(t('rpAgSent'))}</div><div class="group">${sent.map(e=>`<button type="button" class="row inline link" data-act="rpagpick" data-u="${esc(e.id)}"><span><b>${esc(e.name)}</b> <span class="small mute">${esc(agname(e.agencyId))} · ${esc(profShort(e.profession))}</span>${used.has(e.id)&&v.empId!==e.id?`<br><span class="small ck-line w">${esc(t('rpAgUsed'))}</span>`:''}</span>${v.empId===e.id?ic('check'):''}</button>`).join('')}</div>`:''}
 <label class="rv-l" for="agN" style="display:block;margin-top:12px">${esc(t('rpAgName'))}</label><input id="agN" maxlength="80" value="${esc(v.name||'')}">
 <label class="rv-l" for="agA" style="display:block;margin-top:10px">${esc(t('rpAgAgency'))}</label><input id="agA" maxlength="80" value="${esc(v.agency||'')}" list="rpAgs"><datalist id="rpAgs">${S.data.agencies.map(a=>`<option value="${esc(a.name)}">`).join('')}</datalist>
 <div class="fdlg-f">${D.had?`<button type="button" class="btn d" data-act="rpagdel">${esc(t('rpAgDel'))}</button>`:''}<span style="flex:1"></span><button type="button" class="btn" data-act="hdx">${esc(t('cancel'))}</button><button class="btn p">${esc(t('save'))}</button></div></form>`}
// a temporary addition: someone of the residence (gets a shift, checked like any other) or an agency person
function rpAjDlg(w){const D=S.hd,v=D.v,u=me();const quart=D.sec==='gen'?(v.quart||'jour'):D.sec;
 const emps=empsOf(u);const busy=new Set(sched().shifts.filter(s=>s.date===D.date&&s.status!=='absent').map(s=>s.userId));
 const ck=!v.siAgence&&v.userId?SC.checkShift({id:'-',userId:v.userId,date:D.date,quart,tasks:[]},shCtx(v.userId)):[];const B=SC.blocks(ck),W=SC.warns(ck);
 const sug=emps.filter(e=>!busy.has(e.id)).map(e=>({e,av:SC.availOn(hrDocs(),e.id,D.date,quart)})).sort((a,b)=>((D.sec==='gen')!==(b.e.hr?.service==='Soins'))-((D.sec==='gen')!==(a.e.hr?.service==='Soins'))||(b.av.a==='dispo')-(a.av.a==='dispo')||(b.av.a==='appel')-(a.av.a==='appel')||a.e.name.localeCompare(b.e.name));
 w.innerHTML=`<div class="fdlg-back" data-act="hdx"></div><form class="fdlg hdlg" id="fRpAj" role="dialog" aria-modal="true" aria-labelledby="hdT" style="--fc:var(--acc)"><div class="fdlg-h"><h2 id="hdT">${esc(t('rpAjAdd'))}</h2><button type="button" class="iconbtn" data-act="hdx" aria-label="${esc(t('close'))}">✕</button></div>
 <p class="sub" style="margin:0 0 10px">${esc(secL(D.sec))} · ${esc(fdLong(D.date))}</p>
 <div class="seg wide"><button type="button" data-act="rpajk" data-v="0" aria-pressed="${!v.siAgence}">${esc(t('rpAjInt'))}</button><button type="button" data-act="rpajk" data-v="1" aria-pressed="${!!v.siAgence}">${esc(t('rpAjAg'))}</button></div>
 ${D.sec==='gen'?`<div class="seg wide" style="margin-top:8px">${['jour','soir'].map(q=>`<button type="button" data-act="rpajq" data-v="${q}" aria-pressed="${quart===q}">${esc(qL(q))}</button>`).join('')}</div>`:''}
 ${v.siAgence?`<label class="rv-l" for="ajN" style="display:block;margin-top:12px">${esc(t('rpAjName'))} <span class="req">*</span></label><input id="ajN" maxlength="80" value="${esc(v.name||'')}" required>
  <label class="rv-l" for="ajA" style="display:block;margin-top:10px">${esc(t('rpAjAgency'))}</label><input id="ajA" maxlength="80" value="${esc(v.agency||'')}" list="rpAgs2"><datalist id="rpAgs2">${S.data.agencies.map(a=>`<option value="${esc(a.name)}">`).join('')}</datalist>`
  :`<label class="rv-l" for="ajU" style="display:block;margin-top:12px">${esc(t('rpEmp'))} <span class="req">*</span></label><select id="ajU" data-act="rpaju" required><option value="">${esc(t('rpAjPick'))}</option>${sug.map(x=>`<option value="${esc(x.e.id)}"${v.userId===x.e.id?' selected':''}>${esc(x.e.name)} · ${esc(x.e.hr?.poste||x.e.hr?.service||'')} · ${esc(avL(x.av))}</option>`).join('')}</select>${v.userId?chkList(ck):''}`}
 <div class="rpgrid2"><label><span class="rv-l">${esc(t('rpAjHours'))}</span><input id="ajH" maxlength="40" value="${esc(v.heures||QH[quart])}"></label><label><span class="rv-l">${esc(t('rpAjPoste'))}</span><input id="ajP" maxlength="120" value="${esc(v.poste||'')}" placeholder="${esc(t('rpAjPosteH'))}"></label></div>
 <div class="gh">${esc(t('rpAjMotif'))}</div><div class="rpmot">${SC.MOTIFS.map(k=>`<label><input type="checkbox" data-mo="${k}"${(v.motifs||[]).includes(k)?' checked':''}> ${esc(t('mo_'+k))}</label>`).join('')}</div>
 <div class="gh">${esc(t('rpAjRh'))}</div><div class="seg wide"><button type="button" data-act="rpajr" data-v="" aria-pressed="${!v.rehaus}">${esc(t('rpAjRhNo'))}</button><button type="button" data-act="rpajr" data-v="interne" aria-pressed="${v.rehaus==='interne'}">${esc(t('rpAjRhI'))}</button><button type="button" data-act="rpajr" data-v="agence" aria-pressed="${v.rehaus==='agence'}">${esc(t('rpAjRhA'))}</button></div>
 ${!B.length&&W.length?`<label class="rv-l" for="hReason" style="margin-top:12px;display:block">${esc(t('forceL'))} <span class="req">*</span></label><textarea id="hReason" rows="2" maxlength="300" placeholder="${esc(t('forceH'))}"></textarea>`:''}
 <p id="hErr" role="alert" style="color:var(--danger);font-weight:600;margin:8px 0 0"></p>
 <div class="fdlg-f"><span style="flex:1"></span><button type="button" class="btn" data-act="hdx">${esc(t('cancel'))}</button><button class="btn p"${B.length?' disabled':''}>${esc(B.length?t('blockedBtn'):W.length?t('forceBtn'):t('save'))}</button></div></form>`}
function rpAjRead(){const v=S.hd?.v;if(!v)return;const g=id=>$('#'+id);if(g('ajN'))v.name=g('ajN').value;if(g('ajA'))v.agency=g('ajA').value;if(g('ajH'))v.heures=g('ajH').value;if(g('ajP'))v.poste=g('ajP').value;v.motifs=[...document.querySelectorAll('[data-mo]')].filter(i=>i.checked).map(i=>i.dataset.mo)}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;if(!/^(rp\w+|hmode)$/.test(a))return;const o=S.rp;
 if(a==='hmode'){S.hmode=b.dataset.v;render();return}
 if(a==='rpnew'){const o2=S.rp;let d=SC.addDays(today(),1);for(let i=0;i<60&&rpS().shifts.some(x=>x.date===d&&x.slot);i++)d=SC.addDays(d,1);S.hd={kind:'new',date:d,mode:'blank',from:SC.addDays(d,-7),resp:true};hDlg();return}
 if(a==='rpnewm'){rpNewRead();S.hd.mode=b.dataset.v;hDlg();return}
 if(a==='rpnewgo'){const d=S.hd.date;S.hd=null;S.rp.date=d;render();return}
 if(a==='rpslins'||a==='rpslnew'){const L=JSON.parse(JSON.stringify(slotsAll()));if(a==='rpslnew'){S.hd={kind:'slots',sec:o.sec,list:L};const g=o.sec==='gen';L.push({id:'l'+Date.now().toString(36),sec:g?'gen':'soins',quart:g?'jour':o.sec,service:'',etage:'',postes:g?[]:['PAB','Loi 90'],serv:g?'Ménage':'Soins',secteur:'',when:'all',opt:false,tasks:[]});hDlg();setTimeout(()=>{const ins=[...document.querySelectorAll('#fSlots input[data-f=service]')];ins[ins.length-1]?.focus()},50);return}
  const i=L.findIndex(x=>x.id===b.dataset.s);if(i<0)return;const c={...L[i],id:'l'+Date.now().toString(36),opt:false};L.splice(i+1,0,c);if(await write(()=>api('PUT','/api/sched/slots',{slots:L}),t('rpLineAdded'))){setTimeout(()=>document.getElementById('rp-'+c.id)?.querySelector('.xin')?.focus(),80)}return}
 if(a==='rpcnf'){document.querySelector('#fCn input[name=name]')?.focus();return}
 if(a==='rpfold'){localStorage.setItem('pp-rpmin',localStorage.getItem('pp-rpmin')==='1'?'0':'1');render();return}
 if(a==='rpsec'){o.sec=b.dataset.v;render();return}
 if(a==='rpday'){const v=+b.dataset.v;o.date=v?SC.addDays(o.date,v):today();render();return}
 if(a==='rppick'){const sl=slotsAll().find(x=>x.id===b.dataset.s);if(!sl)return;S.hd={kind:'shift',userId:b.dataset.u,date:b.dataset.d,quart:sl.quart,tasks:[...(sl.tasks||[])],slot:sl.id,skind:b.dataset.k};hDlg();return}
 if(a==='rprecs'){S.hd={kind:'recs',slot:b.dataset.s,date:b.dataset.d,skind:b.dataset.k};hDlg();return}
 if(a==='rpag'){const cur=rpOf(b.dataset.d).ag?.[b.dataset.s];S.hd={kind:'ag',slot:b.dataset.s,date:b.dataset.d,had:!!cur,v:cur?{...cur,...(b.dataset.p?{plan:b.dataset.p}:{})}:{plan:b.dataset.p||(b.dataset.d===today()?'np':'p')}};hDlg();return}
 if(a==='rpagp'){S.hd.v.name=$('#agN')?.value??S.hd.v.name;S.hd.v.agency=$('#agA')?.value??S.hd.v.agency;S.hd.v.plan=b.dataset.v;hDlg();return}
 if(a==='rpagpick'){const x=byId('users',b.dataset.u);if(!x)return;Object.assign(S.hd.v,{name:x.name,agency:agname(x.agencyId),agencyId:x.agencyId,empId:x.id});hDlg();return}
 if(a==='rpagdel'){if(!armed(b))return;const ok=await rpOp(S.hd.date,{op:'ag',slot:S.hd.slot,value:null},t('rpAgRemoved'));if(ok){S.hd=null;render()}return}
 if(a==='rpprint'){rpPrint(o.date,b.dataset.v==='all'?SC.SECS:[b.dataset.v]);return}
 if(a==='rpcont'){const on=b.dataset.v?true:b.checked;await rpOp(b.dataset.d,{op:'cont',slot:b.dataset.s,value:on},on?t('rpContOn'):t('rpContOff'));return}
 if(a==='rpaj'){S.hd={kind:'aj',sec:o.sec,date:o.date,v:{motifs:[],rehaus:'interne'}};hDlg();return}
 if(a==='rpajk'){rpAjRead();S.hd.v.siAgence=b.dataset.v==='1';S.hd.v.rehaus=S.hd.v.siAgence?'agence':'interne';hDlg();return}
 if(a==='rpajq'){rpAjRead();S.hd.v.quart=b.dataset.v;S.hd.v.heures='';hDlg();return}
 if(a==='rpajr'){rpAjRead();S.hd.v.rehaus=b.dataset.v;hDlg();return}
 if(a==='rpajx'){if(!armed(b))return;await rpOp(o.date,{op:'ajout_del',id:b.dataset.id},t('deleted'));return}
 if(a==='rpcnx'){const list=(rpOf(o.date).cnesst?.[o.sec]||[]).filter((_,i)=>i!==+b.dataset.i);await rpOp(o.date,{op:'cnesst',sec:o.sec,value:list},t('saved'));return}});
document.addEventListener('change',async e=>{const x=e.target;
 if((x.id==='nwD'||x.id==='nwF'||x.id==='nwR')&&S.hd?.kind==='new'){rpNewRead();hDlg();return}
 if(x.id==='ajU'&&S.hd?.kind==='aj'){rpAjRead();S.hd.v.userId=x.value;hDlg();return}
 if(!S.rp||S.view!=='horaire')return;const o=S.rp;
 if(x.id==='rpDate'&&x.value){o.date=x.value;render();return}
 if(x.dataset.rpresp){await rpOp(o.date,{op:'resp',quart:x.dataset.rpresp,value:x.value},t('saved'));return}
 if(x.id==='rpNotes'){await rpOp(o.date,{op:'notes',sec:o.sec,value:x.value},t('saved'));return}
 if(x.dataset.rpname&&x.value){const e2=[...empsOf(me()),...(S.sched?.renforts||[])].find(z=>z.name.toLowerCase()===x.value.trim().toLowerCase());if(!e2){toast(t('rpNoEmp'));x.value='';return}const sl=slotsAll().find(z=>z.id===x.dataset.rpname);if(!sl)return;S.hd={kind:'shift',userId:e2.id,date:o.date,quart:sl.quart,tasks:[...(sl.tasks||[])],slot:sl.id,skind:x.dataset.k};hDlg();return}
 if(x.dataset.rpplace&&x.value){await write(()=>api('PUT','/api/shifts/'+x.dataset.rpplace,{slot:x.value}),t('hSaved'));return}});
document.addEventListener('submit',async e=>{const f=e.target;
 if(f.id==='fRpNew'){e.preventDefault();rpNewRead();const D=S.hd;if(!D.date)return;
  if(D.mode==='blank'){S.hd=null;S.rp.date=D.date;render();toast(t('rpNewBlankOk'));return}
  if(!D.from||D.from===D.date)return;if(S.busy)return;S.busy=true;try{const r=await api('POST','/api/repart/'+D.date+'/copy',{from:D.from,resp:D.resp});await load();D.res=r;S.rp.date=D.date;render()}catch(er){toast(errMsg(er))}finally{S.busy=false}return}
 if(f.id==='fCn'){e.preventDefault();const o=S.rp,fd=new FormData(f);const list=[...(rpOf(o.date).cnesst?.[o.sec]||[]),{name:String(fd.get('name')),poste:String(fd.get('poste'))}];await rpOp(o.date,{op:'cnesst',sec:o.sec,value:list},t('saved'));return}
 if(f.id==='fRpAg'){e.preventDefault();const D=S.hd,v={...D.v,name:$('#agN').value.trim(),agency:$('#agA').value.trim()};if(!v.name){$('#agN').focus();return}
  if(v.agency&&!v.agencyId)v.agencyId=S.data.agencies.find(a=>a.name===v.agency)?.id||'';
  const ok=await rpOp(D.date,{op:'ag',slot:D.slot,value:v},t('rpAgSaved'));if(ok){S.hd=null;render()}return}
 if(f.id==='fRpAj'){e.preventDefault();rpAjRead();const D=S.hd,v=D.v,err=$('#hErr');if(v.siAgence&&!String(v.name||'').trim()){$('#ajN')?.focus();return}if(!v.siAgence&&!v.userId){$('#ajU')?.focus();return}
  const reason=($('#hReason')?.value||'').trim();if($('#hReason')&&!reason){err.textContent=t('forceNeed');$('#hReason').focus();return}
  const ok=await rpOp(D.date,{op:'ajout',sec:D.sec,value:{...v,heures:v.heures||QH[D.sec==='gen'?(v.quart||'jour'):D.sec]},force:!!reason,reason},t('rpAjSaved'));if(ok){S.hd=null;render()}}});


// the lines of the sheet (each residence has its own floors and posts): one table per sheet
function slDlg(w){const D=S.hd,L=D.list.filter(x=>SC.secOf(x)===D.sec);const P=['PAB','Loi 90','Inf. Aux.','Inf.','Coord.'];
 w.innerHTML=`<div class="fdlg-back" data-act="hdx"></div><form class="fdlg hdlg sldlg" id="fSlots" role="dialog" aria-modal="true" aria-labelledby="hdT" style="--fc:var(--acc)"><div class="fdlg-h"><h2 id="hdT">${esc(t('slEdit'))}</h2><button type="button" class="iconbtn" data-act="hdx" aria-label="${esc(t('close'))}">✕</button></div>
 <div class="rptabs">${SC.SECS.map(s=>`<button type="button" class="rptab${s==='gen'?' gen':''}" data-act="slsec" data-v="${s}" aria-selected="${s===D.sec}">${esc(secteurL(s))}</button>`).join('')}</div>
 <div class="scroll"><table class="rptab-t sltab"><thead><tr class="rpg2"><th>${esc(t('rpServ'))}</th><th>${esc(t('rpFloor'))}</th>${D.sec==='gen'?`<th>${esc(t('quart'))}</th>`:''}<th>${esc(t('slWho'))}</th><th>${esc(t('slWhen'))}</th><th></th></tr></thead><tbody>
 ${L.map(x=>{const i=D.list.indexOf(x);return`<tr><td><input data-sl="${i}" data-f="service" value="${esc(x.service)}" maxlength="80"></td><td><input data-sl="${i}" data-f="etage" value="${esc(x.etage)}" maxlength="40"></td>
  ${D.sec==='gen'?`<td><select data-sl="${i}" data-f="quart">${['jour','soir','nuit'].map(q=>`<option value="${q}"${x.quart===q?' selected':''}>${esc(qL(q))}</option>`).join('')}</select></td>`:''}
  <td><select data-sl="${i}" data-f="who"><option value="">${esc(t('slManager'))}</option>${D.sec==='gen'?HF.SERVICES.filter(v=>v!=='Soins').map(v=>`<option value="s:${esc(v)}"${!x.opt&&!x.postes.length&&x.serv===v?' selected':''}>${esc(v)}</option>`).join(''):[['PAB','Loi 90'],['Loi 90'],['Inf. Aux.'],['Inf.'],['Coord.','Inf.']].map(ps=>`<option value="p:${esc(ps.join('|'))}"${!x.opt&&x.postes.join('|')===ps.join('|')?' selected':''}>${esc(ps.join(' / '))}</option>`).join('')}</select></td>
  <td><select data-sl="${i}" data-f="when">${['all','fds','sem'].map(v=>`<option value="${v}"${x.when===v?' selected':''}>${esc(t('slw_'+v))}</option>`).join('')}</select></td>
  <td><button type="button" class="iconbtn" data-act="sldel" data-i="${i}" aria-label="${esc(t('del'))}">${ic('trash')}</button></td></tr>`}).join('')}</tbody></table></div>
 <button type="button" class="btn s" data-act="sladd" style="margin-top:10px">+ ${esc(t('slAdd'))}</button>
 <div class="fdlg-f"><button type="button" class="btn d" data-act="slreset">${esc(t('slReset'))}</button><span style="flex:1"></span><button type="button" class="btn" data-act="hdx">${esc(t('cancel'))}</button><button class="btn p">${esc(t('save'))}</button></div></form>`;void P}
function slRead(){const D=S.hd;if(!D?.list)return;document.querySelectorAll('[data-sl]').forEach(i=>{const x=D.list[+i.dataset.sl],f=i.dataset.f,v=i.value;if(!x)return;
 if(f==='who'){x.opt=!v;x.postes=v.startsWith('p:')?v.slice(2).split('|'):[];x.serv=v.startsWith('s:')?v.slice(2):x.sec==='gen'?x.serv:'Soins'}else x[f]=v})}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-act]');if(!b||!/^sl(open|sec|add|del|reset)$/.test(b.dataset.act))return;const a=b.dataset.act;
 if(a==='slopen'){S.hd={kind:'slots',sec:S.rp?.sec||'jour',list:JSON.parse(JSON.stringify(slotsAll()))};hDlg();return}
 slRead();const D=S.hd;
 if(a==='slsec'){D.sec=b.dataset.v;hDlg();return}
 if(a==='sladd'){const g=D.sec==='gen';D.list.push({id:'l'+Date.now().toString(36),sec:g?'gen':'soins',quart:g?'jour':D.sec,service:'',etage:'',postes:g?[]:['PAB','Loi 90'],serv:g?'Ménage':'Soins',secteur:'',when:'all',opt:false,tasks:[]});hDlg();return}
 if(a==='sldel'){D.list.splice(+b.dataset.i,1);hDlg();return}
 if(a==='slreset'){if(!armed(b))return;const ok=await write(()=>api('PUT','/api/sched/slots',{slots:[]}),t('saved'));if(ok){S.hd=null;render()}}});
document.addEventListener('submit',async e=>{if(e.target.id!=='fSlots')return;e.preventDefault();slRead();const L=S.hd.list.filter(x=>x.service.trim());L.forEach(x=>{x.tasks=/loi 90/i.test(x.etage)?['meds']:x.postes.includes('Inf. Aux.')?['meds']:[]});
 const ok=await write(()=>api('PUT','/api/sched/slots',{slots:L}),t('saved'));if(ok){S.hd=null;render()}});

/* the employee: my schedule, live on the phone */
function vMyShifts(m,u){const td=today();const mine=sched().shifts.filter(s=>s.userId===u.id).sort((a,b)=>a.date.localeCompare(b.date)||SC.QUARTS.indexOf(a.quart)-SC.QUARTS.indexOf(b.quart));
 const up=mine.filter(s=>s.date>=td),next=up.find(s=>s.status!=='absent');const leaves=SC.leavesFrom(hrDocs()).filter(l=>l.userId===u.id);
 const start=SC.weekStart(td),weeks=[0,1,2].map(i=>SC.addDays(start,7*i));const ready=SC.ready(u.hr);
 const changed=s=>s.updatedAt&&s.createdAt&&new Date(s.updatedAt)-new Date(s.createdAt)>6e4&&Date.now()-new Date(s.updatedAt)<7*864e5;
 const bal=SC.leaveBalance(hrDocs(),u.id,u.hr?.bank,+td.slice(0,4));
 m.innerHTML=`<div style="max-width:640px;margin:0 auto"><div class="head"><div><h1>${esc(t('myShifts'))}</h1><p class="sub">${esc(u.name)} · ${esc(S.settings?.name||'')}</p></div>${sched().board?`<div class="seg"><button data-act="hmode" data-v="mine" aria-pressed="true">${esc(t('myShifts'))}</button><button data-act="hmode" data-v="rep" aria-pressed="false">${esc(t('rpSheet'))}</button></div>`:''}</div>
 ${ready?'':onbBanner(u)}
 ${next?`<div class="nextsh q-${next.quart}"><span class="small">${esc(t('nextShift'))}</span><b>${esc(fdLong(next.date))}</b><span>${esc(qL(next.quart))} · ${esc(QH[next.quart])}${rfAway(next,u)?' · '+esc(t('rfAt').replace('{r}',rfAway(next,u))):''}${(next.tasks||[]).map(k=>' · '+t('task_'+k)).join('')}</span>${changed(next)?`<span class="chip solid" style="background:var(--sOra)">${esc(t('changedB'))}</span>`:''}</div>`:`<div class="card"><p class="empty">${esc(t('noShift'))}</p></div>`}
 ${weeks.map(w=>{const ds=[...Array(7)].map((_,i)=>SC.addDays(w,i));const h=SC.weekHours(u.id,w,mine);
  if(w!==start&&!sched().shifts.some(s=>s.date>=w&&s.date<SC.addDays(w,7)))return`<div class="gh">${esc(t('weekOf').replace('{d}',fdShort(w)))}</div><div class="group"><div class="row"><span class="small mute">${esc(t('notPublished'))}</span></div></div>`;
  return`<div class="gh">${esc(w===start?t('thisWeek'):t('weekOf').replace('{d}',fdShort(w)))} <span class="mute">${h?esc(fmtH(h)):''}</span></div><div class="group">${ds.map(d=>{const ss=mine.filter(s=>s.date===d);const lv=SC.leaveOn(leaves,u.id,d)[0];
   return`<div class="row inline myday${d===td?' tdy':''}${d<td?' past':''}"><span class="dd"><b>${esc(pd(d).toLocaleDateString(loc(),{weekday:'short'}))}</b><span>${pd(d).getDate()}</span></span><span class="ms">${ss.length?ss.map(s=>`<span class="msl"><span class="shc q-${s.quart}${s.status==='absent'?' abs':''}">${esc(qL(s.quart)[0])}</span><span><b>${esc(qL(s.quart))}</b> <span class="small mute">${esc(QH[s.quart])}</span>${(s.tasks||[]).length?`<br><span class="small">${esc(s.tasks.map(k=>t('task_'+k)).join(' · '))}</span>`:''}${rfAway(s,u)?`<br><span class="rfaway">${ic('renfort')}${esc(t('rfAt').replace('{r}',rfAway(s,u)))}</span>`:(()=>{const sl=s.slot&&slotsAll().find(z=>z.id===s.slot);return sl?`<br><span class="small">${esc(slotLbl(sl))}</span>`:''})()}${s.status==='absent'?`<br><span class="small" style="color:var(--danger)">${esc(t('abs_'+(s.absence||'maladie')))}</span>`:''}${s.swapDoc?`<br><span class="small" style="color:var(--info)">${esc(t('swappedT'))}</span>`:''}</span>${changed(s)?`<span class="chip solid" style="background:var(--sOra)">${esc(t('changedB'))}</span>`:''}${s.status!=='absent'&&d>td?`<button class="btn s plain swb" data-act="myswap" data-id="${esc(s.id)}" title="${esc(t('askSwap'))}">${ic('swap')}<span class="only-wide">${esc(t('askSwapS'))}</span></button>`:''}</span>`).join(''):lv?`<span class="small" style="color:${lv.ok?'var(--ok)':'var(--warn)'}">${ic(lv.ok?'lock':'alert')} ${esc(lv.ok?t('lvMine'):t('lvMinePend'))}</span>`:`<span class="small mute">${esc(t('off'))}</span>`}</span></div>`}).join('')}</div>`}).join('')}
 <div class="gh">${esc(t('myBank').replace('{y}',td.slice(0,4)))}</div>${bankHtml(bal)}
 <p class="small mute" style="margin:12px 16px">${esc(t('swapH'))}</p></div>`}
function bankHtml(b){return`<div class="bank">${['vac','mal'].map(k=>`<div class="bk"><span class="small mute">${esc(t('bank_'+k))}</span><b>${esc(String(b.left[k]).replace('.',','))}</b><span class="small">${esc(t('bankLeft').replace('{u}',String(b.used[k]).replace('.',',')).replace('{t}',String(b.bank[k]).replace('.',',')))}${b.pend[k]?` · <span style="color:var(--warn)">${esc(t('bankPend').replace('{n}',String(b.pend[k]).replace('.',',')))}</span>`:''}</span><i style="--p:${Math.max(0,Math.min(100,b.bank[k]?b.used[k]/b.bank[k]*100:0))}%;--q:${Math.max(0,Math.min(100,b.bank[k]?(b.used[k]+b.pend[k])/b.bank[k]*100:0))}%"></i></div>`).join('')}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act="myswap"]');if(!b)return;const s=sched().shifts.find(x=>x.id===b.dataset.id);if(!s)return;
 S.hrPre={type:'echange',vals:{dem_prevu:s.date,dem_prevu_q:qL(s.quart)}};S.hrf=null;go('hrform','echange')});

/* the hiring file: four steps before the first shift */
function onbBanner(u){const n=SC.onbCount(u.hr);return`<button class="alert onbal" data-act="go" data-v="onboard">${ic('onboard')}<span><b>${esc(t('onbBanner').replace('{n}',n).replace('{of}',SC.ONB.length))}</b><br><span class="small">${esc(t('onbBannerH'))}</span></span>${ic('chev')}</button>`}
function vOnboard(m,u){S.editing=true;const hr=u.hr||{},o=hr.onb||{};const cur=S.onbStep&&!SC.onbDone(hr,S.onbStep)?S.onbStep:SC.ONB.find(k=>!SC.onbDone(hr,k));const n=SC.onbCount(hr);
 const step=(k,i)=>{const done=SC.onbDone(hr,k),open=k===cur;return`<div class="onbs${done?' done':''}${open?' open':''}"><button class="onbh" data-act="onbopen" data-v="${k}"${done?' disabled':''}><span class="onbn">${done?ic('check'):i+1}</span><span><b>${esc(t('onb_'+k))}</b><br><span class="small mute">${done?esc(t('onbDoneAt').replace('{d}',tsShort(o[k].at)))+(o[k].paper?' · '+esc(t('onbPaper')):''):esc(t('onbH_'+k))}</span></span></button>${open&&!done?`<form class="onbf stackf" id="fOnb" data-step="${k}">${onbForm(k,u)}<p id="onbErr" role="alert" style="color:var(--danger);font-weight:600;margin:0"></p><div class="filters" style="margin:0"><button class="btn p">${esc(k==='confid'?t('onbSign'):k==='cheque'?t('onbSend'):t('onbSave'))}</button></div></form>`:''}</div>`};
 m.innerHTML=`<div style="max-width:640px;margin:0 auto">${navbar('go',hLocked()?'account':'horaire')}<div class="head"><div><h1>${esc(t('onbT'))}</h1><p class="sub">${esc(t('onbSub'))}</p></div></div>
 <div class="onbprog"><b>${n} / ${SC.ONB.length}</b><span class="bar"><i style="width:${n/SC.ONB.length*100}%"></i></span><span class="small ${n===SC.ONB.length?'':'mute'}">${esc(n===SC.ONB.length?t('onbReady'):t('onbNotReady'))}</span></div>
 <div class="onbl">${SC.ONB.map(step).join('')}</div></div>`;
 if(cur==='confid'&&$('#padO'))pad('padO')}
function onbForm(k,u){const v=S.onbV||(S.onbV={});
 if(k==='urgence')return`<label>${esc(t('onbNom'))} <span class="req">*</span><input name="nom" maxlength="80" required value="${esc(v.nom||'')}"></label><label>${esc(t('onbLien'))} <span class="req">*</span><select name="lien" required>${opt('',t('pick'),!v.lien)}${['Conjoint(e)','Parent','Enfant','Frère ou sœur','Ami(e)','Autre'].map(x=>opt(x,x,v.lien===x)).join('')}</select></label><div class="two"><label>${esc(t('phone'))} <span class="req">*</span><input name="tel" type="tel" maxlength="30" required value="${esc(v.tel||'')}"></label><label>${esc(t('phone2'))}<input name="tel2" type="tel" maxlength="30" value="${esc(v.tel2||'')}"></label></div>`;
 if(k==='impots')return`<p class="note" style="margin:0">${esc(t('onbTaxH'))}</p>${[['fed','TD1'],['qc','TP-1015.3-V']].map(([f,code])=>`<fieldset class="onbfs"><legend><b>${esc(t('onbTax_'+f))}</b> <span class="small mute">${esc(code)}</span></legend><label class="lblck"><input type="radio" name="${f}" value="base"${v[f]!=='autre'?' checked':''}> ${esc(t('onbBase'))}</label><label class="lblck"><input type="radio" name="${f}" value="autre"${v[f]==='autre'?' checked':''}> ${esc(t('onbOther'))}</label><label>${esc(t('onbAmt'))}<input name="${f}Montant" inputmode="decimal" maxlength="12" placeholder="0,00 $" value="${esc(v[f+'Montant']||'')}"></label></fieldset>`).join('')}<label class="lblck"><input type="checkbox" name="atteste"> ${esc(t('onbAttest'))}</label>`;
 if(k==='confid')return`<div class="confid">${(train().confidText||[]).map(p=>`<p>${esc(p)}</p>`).join('')}</div><div class="rv-l rv-sigl"><span>${esc(t('sigL'))}</span><button type="button" class="btn s plain" data-act="clearpad" data-pad="padO">${esc(t('clear'))}</button></div><div class="pad" id="padO"><canvas></canvas><span>${esc(t('signHere'))}</span></div>`;
 return`<p class="note" style="margin:0">${esc(t('onbChequeH'))}</p><label class="filepick">${ic('dl')}<span>${esc(S.onbFile?.name||t('onbPick'))}</span><input type="file" name="file" accept="image/png,image/jpeg,application/pdf" data-act="onbfile" hidden></label>${S.onbFile?.url&&S.onbFile.mime!=='application/pdf'?`<img class="chqprev" src="${S.onbFile.url}" alt="">`:''}`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act="onbopen"]');if(!b)return;S.onbStep=b.dataset.v;S.onbV={};S.onbFile=null;render()});
document.addEventListener('change',async e=>{const el=e.target;if(el.dataset?.act!=='onbfile'||!el.files?.[0])return;const f=el.files[0];
 try{if(f.type==='application/pdf'){if(f.size>600*1024){toast(t('e_onb_big'));return}S.onbFile={name:f.name,mime:f.type,url:await new Promise((ok,ko)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=ko;r.readAsDataURL(f)})}}
  else{const img=await createImageBitmap(f);const s=Math.min(1,1400/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);c.getContext('2d').drawImage(img,0,0,c.width,c.height);S.onbFile={name:f.name,mime:'image/jpeg',url:c.toDataURL('image/jpeg',.82)}}
  render()}catch(er){console.error(er);toast(t('e_onb_cheque'))}});
document.addEventListener('submit',async e=>{const f=e.target;if(f.id!=='fOnb')return;e.preventDefault();const k=f.dataset.step,err=$('#onbErr');const fd=new FormData(f);let body={};
 if(k==='urgence'){body=Object.fromEntries(['nom','lien','tel','tel2'].map(x=>[x,String(fd.get(x)||'').trim()]));S.onbV=body}
 else if(k==='impots'){body={fed:fd.get('fed'),qc:fd.get('qc'),fedMontant:fd.get('fedMontant'),qcMontant:fd.get('qcMontant'),atteste:fd.get('atteste')==='on'};S.onbV=body;if(!body.atteste){err.textContent=t('onbNeedAttest');return}}
 else if(k==='confid'){const s=pads.padO?.path();if(!s){err.textContent=t('hrNeedSig');return}body={signature:s}}
 else{if(!S.onbFile){err.textContent=t('onbNeedFile');return}body={file:S.onbFile.url,fname:S.onbFile.name}}
 const ok=await write(()=>api('PUT','/api/onboard/'+k,body),t('onbSaved'));if(ok){S.onbV={};S.onbFile=null;S.onbStep=null;const mu=me();if(mu?.hr?.newHire&&SC.ready(mu.hr)){S.view=null;render();window.scrollTo(0,0)}else render()}});

/* training capsules */
function vFormation(m,u){if(u.role==='employe')return vMyTraining(m,u);
 // the section heads follow their team's training (capsules, calendar, summary); the full register is kept by the director, the administrative agent and the head office
 const reg=!HF.TEAMS[u.role];const tabs=['caps','cal','syn',...(reg?['reg']:[])];const tab=tabs.includes(S.ftab)?S.ftab:'caps';const hq=u.role==='siege';
 m.innerHTML=`<div class="head"><div><h1>${esc(t({caps:'capsT',cal:'calT',syn:'synT',reg:'regT'}[tab]))}</h1><p class="sub">${esc(t({reg:'regSub',cal:'calSub',syn:'synSub'}[tab]||(hq?'trainSubHq':'trainSubRes')))}</p></div>${hq&&tab==='caps'?`<button class="btn p" data-act="fsopen" data-k="capOpen">${ic('new')}${esc(t('capNew'))}</button>`:''}${tab==='cal'&&canPlan(u)?`<button class="btn p" data-act="tsnew">${ic('new')}${esc(t('tsNewT'))}</button>`:''}</div><div id="fBody"></div>`;
 ({caps:capsAdmin,cal:calView,syn:synView,reg:regView})[tab]($('#fBody'),u)}
// the head office's residences (the ones a capsule or a push goes to)
const hqRes=()=>[...S.data.residences].sort((a,b)=>a.name.localeCompare(b.name));
const capResOk=(c,rid)=>!c?.targets?.length||c.targets.includes(rid);
// who watched a capsule (or a mandatory refresher, counted from the day it was sent) and who hasn't yet, for the managers
function seenSheet(u,hq,forC,pushSeen){const o=S.seenOpen,T=train(),c=capById(o.c);if(!c){S.seenOpen=false;return''}
 const p=o.p!=null?T.pushes?.[o.p]:null;
 const who=p?S.data.users.filter(e=>e.role==='employe'&&(!hq||e.residenceId===p.residenceId)&&(hq||empsOf(u).includes(e))&&SC.capFor(c,e.hr)&&(!p.services.length||p.services.includes(e.hr?.service))):forC(c);
 const at=e=>T.watched?.[e.id]?.[c.id];const ok=e=>{const w=at(e);return w&&(!p||new Date(w)>=new Date(p.at))};
 const yes=who.filter(ok).sort((a,b)=>new Date(at(b))-new Date(at(a))),no=who.filter(e=>!ok(e)).sort((a,b)=>a.name.localeCompare(b.name));
 const sub=e=>[e.hr?.poste,e.hr?.service,hq?resName(e.residenceId):''].filter(Boolean).join(' · '),tab=o.tab||(no.length?'no':'yes');
 const row=(e,on)=>`<div class="row inline"><span><b>${esc(e.name)}</b><br><span class="small mute">${esc(sub(e))}</span></span><span class="small ${on?'okt':''}" style="text-align:right">${on?esc(t('seenOn').replace('{d}',tsShort(at(e)))):at(e)?esc(t('seenBefore').replace('{d}',tsShort(at(e)))):`<span style="color:var(--warn)">${esc(t('notYet'))}</span>`}</span></div>`;
 return formSheet('seenOpen',c.title,`<p class="small mute" style="margin:-4px 0 4px">${esc(t('seenBy').replace('{a}',yes.length).replace('{b}',who.length))}${p?' · '+esc(t('seenSince').replace('{d}',tsShort(p.at))):''}</p>
 ${who.length?`<div class="seg wide" style="margin:6px 0 10px;grid-template-columns:1fr 1fr"><button type="button" data-act="cseentab" data-v="no" aria-pressed="${tab==='no'}">${esc(t('seenNo').replace('{n}',no.length))}</button><button type="button" data-act="cseentab" data-v="yes" aria-pressed="${tab==='yes'}">${esc(t('seenYes').replace('{n}',yes.length))}</button></div>
 ${tab==='no'?(no.length?`<div class="group">${no.map(e=>row(e,false)).join('')}</div>`:`<p class="small mute">${esc(t('seenAll'))}</p>`):(yes.length?`<div class="group">${yes.map(e=>row(e,true)).join('')}</div>`:`<p class="small mute">—</p>`)}`:`<p class="empty">${esc(t('seenNone'))}</p>`}`)}
function capsAdmin(el,u){const hq=u.role==='siege';const f=S.capf||(S.capf={title:'',body:'',services:[],dur:60,must:true,note:'',res:[]});const emps=empsOf(u);const T=train();
 const forC=c=>emps.filter(e=>SC.capFor(c,e.hr)&&(!hq||capResOk(c,e.residenceId)));const seen=c=>forC(c).filter(e=>T.watched?.[e.id]?.[c.id]).length;
 const pushSeen=p=>{const c=capById(p.capId);const to=S.data.users.filter(e=>e.role==='employe'&&(!hq||e.residenceId===p.residenceId)&&(hq||emps.includes(e))&&c&&SC.capFor(c,e.hr)&&(!p.services.length||p.services.includes(e.hr?.service)));return[to.filter(e=>{const w=T.watched?.[e.id]?.[p.capId];return w&&new Date(w)>=new Date(p.at)}).length,to.length]};
 const resL=()=>f.res.length?f.res.map(resName).join(', '):t('allRes');
 S.editing=!!S.capOpen||!!(f.title||f.body);
 const list=`<div>
 ${hq?'':`<div class="note hqnote">${ic('formation')}<span>${esc(t('trainFromHq'))}</span></div>`}
 ${T.pushes?.length?`<div class="gh" style="margin-top:0">${esc(t('pushesT'))}</div><div class="group">${T.pushes.slice(0,hq?9:6).map(p=>{const c=capById(p.capId),[a,b]=pushSeen(p);return c?`<div class="row inline"><span><b>${esc(c.title)}</b><br><span class="small mute">${hq?`<b>${esc(resName(p.residenceId))}</b> · `:''}${esc(t('pushBy').replace('{n}',p.authorName).replace('{d}',tsShort(p.at)))}${p.services.length?' · '+esc(p.services.join(', ')):''}${p.note?' · « '+esc(p.note)+' »':''}</span></span><button class="chip seenb" data-act="cseen" data-c="${esc(p.capId)}" data-p="${T.pushes.indexOf(p)}" style="color:${a<b?'var(--warn)':'var(--ok)'}" title="${esc(t('seenWho'))}">${esc(t('seenBy').replace('{a}',a).replace('{b}',b))}${ic('next')}</button></div>`:''}).join('')}</div>`:''}
 <div class="gh"${T.pushes?.length?'':' style="margin-top:0"'}>${esc(t('catalogT'))} <span class="mute">${T.caps.length}</span></div>
 <div class="capgrid">${T.caps.map(c=>{const n=forC(c).length,s=seen(c);return`<div class="capc">${capThumb(c)}<div class="capm"><b>${esc(c.title)}</b><span class="small mute">${esc(c.services?.length?c.services.join(', '):t('everyone'))}${c.postes?.length?' · '+esc(c.postes.join(', ')):''}${hq&&c.targets?.length?' · '+esc(c.targets.map(resName).join(', ')):''}</span>${c.hq?`<span class="small hqtag">${esc(t('fromHq'))}${c.authorName?' · '+esc(c.authorName):''}</span>`:''}${(c.locks||[]).length?`<span class="small lockl">${ic('lock')}${esc(t('requiredFor').replace('{w}',c.locks.map(k=>t('lock_'+k)).join(', ')))}</span>`:''}<span class="capfoot"><button class="seenl small ${s<n?'':'okt'}" data-act="cseen" data-c="${esc(c.id)}" title="${esc(t('seenWho'))}">${esc(t('seenBy').replace('{a}',s).replace('{b}',n))}${ic('next')}</button>${hq?`<span class="small"><button class="btn s plain" data-act="cpush" data-id="${esc(c.id)}" title="${esc(t('pushTo').replace('{r}',resL()))}">${esc(t('makeMust'))}</button>${c.hq?`<button class="btn s plain d" data-act="cdel" data-id="${esc(c.id)}">${esc(t('del'))}</button>`:''}</span>`:''}</span></div></div>`}).join('')}</div></div>`;
 const sheet=S.seenOpen?seenSheet(u,hq,forC,pushSeen):'';
 if(!hq){el.innerHTML=list+sheet;return}
 el.innerHTML=`${sheet}${list}${S.capOpen?formSheet('capOpen',t('capNew'),`<form class="stackf" id="fCap"><p class="small mute" style="margin:-4px 0 0">${esc(t('capNewHq'))}</p>
 <div><div class="small mute" style="margin-bottom:6px">${esc(t('capRes'))}</div><div class="chipbar wrapc">${hqRes().map(r=>`<button type="button" data-act="cres" data-v="${esc(r.id)}" aria-pressed="${f.res.includes(r.id)}">${esc(r.name)}</button>`).join('')}</div>${f.res.length?'':`<p class="small mute" style="margin:-6px 0 0">${esc(t('capResH'))}</p>`}</div>
 ${capThumb({title:f.title,icon:f.icon||'bolt',color:f.color||'#d92d20',dur:+f.dur||60,custom:true},false)}
 <label>${esc(t('capTitle'))}<input data-capf="title" maxlength="120" value="${esc(f.title)}" placeholder="${esc(t('capTitleH'))}" required></label>
 <label>${esc(t('capBody'))}<textarea data-capf="body" rows="4" maxlength="2000" placeholder="${esc(t('capBodyH'))}">${esc(f.body)}</textarea></label>
 <div><div class="small mute" style="margin-bottom:6px">${esc(t('capIcon'))}</div><div class="iconpick">${['bolt','hands','tray','alert','shield','chef','lift','pill','flask','moon','heart','lock'].map(k=>`<button type="button" data-act="cicon" data-v="${k}" aria-pressed="${(f.icon||'bolt')===k}" aria-label="${k}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${CAPI[k]}"/></svg></button>`).join('')}</div><div class="colpick">${['#d92d20','#d4520c','#16803c','#1a62d6','#6a3fd4','#0b7a70','#b0306a','#475569'].map(c=>`<button type="button" data-act="ccol" data-v="${c}" aria-pressed="${(f.color||'#d92d20')===c}" style="--cc:${c}" aria-label="${c}"></button>`).join('')}</div></div>
 <label>${esc(t('capDur'))}<select data-capf="dur">${[30,45,60,90,120,180].map(s=>opt(s,durL(s),+f.dur===s)).join('')}</select></label>
 <div><div class="small mute" style="margin-bottom:6px">${esc(t('capFor'))}</div><div class="chipbar wrapc">${HF.SERVICES.map(s=>`<button type="button" data-act="csvc" data-v="${esc(s)}" aria-pressed="${f.services.includes(s)}">${esc(s)}</button>`).join('')}</div>${f.services.length?'':`<p class="small mute" style="margin:-6px 0 0">${esc(t('annSvcH'))}</p>`}</div>
 <label class="lblck"><input type="checkbox" data-capf="must"${f.must?' checked':''}> ${esc(t('capMust'))}</label>
 ${f.must?`<label>${esc(t('capNote'))}<input data-capf="note" maxlength="300" value="${esc(f.note)}" placeholder="${esc(t('capNoteH'))}"></label>`:''}
 <div class="annto"><b>${esc(nt('annCount',emps.filter(e=>!f.services.length||f.services.includes(e.hr?.service)).length))}</b><span class="small mute">${esc(resL())}</span></div>
 <div class="filters" style="margin:0"><button class="btn p">${ic('formation')}${esc(f.must?t('capPublishMust'):t('capPublish'))}</button></div></form>`):''}`}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;if(!/^(ftab|cicon|ccol|csvc|cres|cpush|cdel|cplay|cwatch|cclose|regx)$/.test(a))return;
 if(a==='ftab'){S.ftab=b.dataset.v;render();return}
 if(a==='cicon'){S.capf.icon=b.dataset.v;render();return}
 if(a==='ccol'){S.capf.color=b.dataset.v;render();return}
 if(a==='csvc'){const s=b.dataset.v,L=S.capf.services;S.capf.services=L.includes(s)?L.filter(x=>x!==s):[...L,s];render();return}
 if(a==='cres'){const s=b.dataset.v,L=S.capf.res||[];S.capf.res=L.includes(s)?L.filter(x=>x!==s):[...L,s];render();return}
 if(a==='cpush'){if(!b.dataset.armed){b.dataset.armed='1';b.textContent=t('mustSure');setTimeout(()=>{if(b.isConnected){delete b.dataset.armed;b.textContent=t('makeMust')}},3500);return}
  await write(()=>api('POST','/api/capsules/'+b.dataset.id+'/push',{residences:S.capf?.res||[]}),t('mustDone'));return}
 if(a==='cdel'){if(!armed(b))return;await write(()=>api('DELETE','/api/capsules/'+b.dataset.id),t('deleted'));return}
 if(a==='cplay'){S.cap=b.dataset.id;capDlg();return}
 if(a==='cclose'){S.cap=null;capDlg();return}
 if(a==='cwatch'){const id=S.cap;b.disabled=true;const ok=await write(()=>api('POST','/api/capsules/'+id+'/watch'),t('watchedMsg'));if(b.isConnected)b.disabled=false;if(ok){S.cap=null;document.body.classList.remove('dlg');render()}return}
 if(a==='regx'){S.reg=null;render();return}});
document.addEventListener('input',e=>{const el=e.target;if(!el.dataset?.capf||!S.capf)return;S.capf[el.dataset.capf]=el.type==='checkbox'?el.checked:el.value;if(el.dataset.capf==='must'||el.dataset.capf==='title')render();else S.editing=true});
document.addEventListener('submit',async e=>{const f=e.target;if(f.id!=='fCap')return;e.preventDefault();const C=S.capf;if(!C.title.trim())return toast(t('e_cap_title'));
 const ok=await write(()=>api('POST','/api/capsules',{title:C.title.trim(),body:C.body.trim(),services:C.services,dur:+C.dur,icon:C.icon||'bolt',color:C.color||'#d92d20',must:C.must,note:C.note,residences:C.res||[]}),C.must?t('capPushed'):t('capSaved'));if(ok){S.capf={title:'',body:'',services:[],dur:60,must:true,note:'',res:C.res||[]};S.capOpen=false;document.body.classList.remove('dlg');render()}});
// the employee: only the capsules of their service and job
function vMyTraining(m,u){const T=train(),w=T.watched||{};const must=(T.must||[]).map(p=>({p,c:capById(p.capId)})).filter(x=>x.c);
 const todo=T.caps.filter(c=>!w[c.id]&&!must.some(x=>x.c.id===c.id)),done=T.caps.filter(c=>w[c.id]&&!must.some(x=>x.c.id===c.id));
 const lk=c=>(c.locks||[]).filter(k=>k==='nuit'||u.hr?.service==='Soins');const card=(c,extra='')=>`<button class="capc click" data-act="cplay" data-id="${esc(c.id)}">${capThumb(c)}<span class="capm"><b>${esc(c.title)}</b>${lk(c).length?`<span class="small lockl">${ic('lock')}${esc(t('requiredFor').replace('{w}',lk(c).map(k=>t('lock_'+k)).join(', ')))}</span>`:''}${w[c.id]&&!extra?`<span class="small okt">${ic('check')}${esc(t('watchedOn').replace('{d}',tsShort(w[c.id])))}</span>`:''}${extra}</span></button>`;
 m.innerHTML=`<div style="max-width:880px;margin:0 auto"><div class="head"><div><h1>${esc(t('training'))}</h1><p class="sub">${esc(t('myTrainSub').replace('{s}',[u.hr?.service,u.hr?.poste].filter(Boolean).join(' · ')||t('everyone')))}</p></div></div>
 <div class="kpis"><div class="kpi"><b>${done.length}</b><span>${esc(t('kWatched'))}</span></div><div class="kpi"><b>${todo.length+must.length}</b><span>${esc(t('kTodo'))}</span></div></div>
 ${myTrainSessions(u)}
 ${must.length?`<div class="gh mustgh">${ic('alert')}${esc(t('mustT'))}</div><div class="capgrid">${must.map(x=>card(x.c,`<span class="small" style="color:var(--danger);font-weight:600">${esc(t('mustFrom').replace('{n}',x.p.authorName).replace('{d}',tsShort(x.p.at)))}</span>${x.p.note?`<span class="small">« ${esc(x.p.note)} »</span>`:''}`)).join('')}</div>`:''}
 ${todo.length?`<div class="gh">${esc(t('toWatch'))} <span class="mute">${todo.length}</span></div><div class="capgrid">${todo.map(c=>card(c)).join('')}</div>`:''}
 ${done.length?`<div class="gh">${esc(t('watchedT'))} <span class="mute">${done.length}</span></div><div class="capgrid">${done.map(c=>card(c)).join('')}</div>`:''}
 <p class="small mute" style="margin:16px">${esc(t('onlyMine'))}</p></div><div id="capDlg"></div>`;capDlg()}
function capDlg(){const w=$('#capDlg');if(!w)return;const c=S.cap&&capById(S.cap);if(!c){w.innerHTML='';document.body.classList.remove('dlg');return}document.body.classList.add('dlg');const seen=train().watched?.[c.id];const isMust=(train().must||[]).some(p=>p.capId===c.id);
 w.innerHTML=`<div class="fdlg-back" data-act="cclose"></div><div class="fdlg capdlg" role="dialog" aria-modal="true" aria-labelledby="capT" style="--fc:${esc(c.color)}"><div class="fdlg-h"><h2 id="capT">${esc(c.title)}</h2><button type="button" class="iconbtn" data-act="cclose" aria-label="${esc(t('close'))}">✕</button></div>
 ${capThumb(c,true)}<p class="small mute" style="margin:10px 0">${esc(t('videoSoon'))}</p>${c.body?`<div class="note">${esc(c.body)}</div>`:''}
 ${seen&&!isMust?`<p class="small okt">${ic('check')}${esc(t('watchedOn').replace('{d}',tsFull(seen)))}</p>`:''}
 <div class="fdlg-f"><span style="flex:1"></span><button class="btn" data-act="cclose">${esc(t('close'))}</button><button class="btn p" data-act="cwatch">${ic('check')}${esc(seen&&!isMust?t('watchAgain'):t('iWatched'))}</button></div></div>`}
// must-watch refreshers come first: the employee watches them before anything else
function mustGate(m,u){const must=(train().must||[]).map(p=>({p,c:capById(p.capId)})).filter(x=>x.c);if(!must.length)return false;
 m.innerHTML=`<div style="max-width:560px;margin:0 auto"><div class="mustgate"><span class="mg-i">${ic('alert')}</span><h1>${esc(t('mustGateT'))}</h1><p class="sub">${esc(t('mustGateH'))}</p></div>
 ${must.map(x=>`<button class="capc click wide" data-act="cplay" data-id="${esc(x.c.id)}">${capThumb(x.c)}<span class="capm"><b>${esc(x.c.title)}</b><span class="small" style="color:var(--danger);font-weight:600">${esc(t('mustFrom').replace('{n}',x.p.authorName).replace('{d}',tsShort(x.p.at)))}</span>${x.p.note?`<span class="small">« ${esc(x.p.note)} »</span>`:''}</span></button>`).join('')}</div><div id="capDlg"></div>`;capDlg();return true}

/* the training register: every capsule watched, policy signed and hiring form, timestamped (RPA certification) */
async function regLoad(){const r=S.reg;const qs=new URLSearchParams(Object.entries({residence:r.res||'',user:r.user,kind:r.kind}).filter(([,v])=>v)).toString();r.loading=true;try{const d=await api('GET','/api/training/log?'+qs);r.items=d.items;r.err=false}catch(e){r.err=true}r.loading=false;if(S.view==='formation'&&S.ftab==='reg')regBody()}
function regView(el,u){const r=S.reg||(S.reg={user:'',kind:'',res:'',items:null});const hq=u.role==='siege';const emps=empsOf(u).filter(e=>!r.res||e.residenceId===r.res);
 el.innerHTML=`<div class="filters">${hq?`<select data-reg="res" aria-label="${esc(t('residence'))}">${opt('',t('allRes'),!r.res)}${hqRes().map(x=>opt(x.id,x.name,r.res===x.id)).join('')}</select>`:''}<select data-reg="user" aria-label="${esc(t('employee'))}">${opt('',t('allEmps'),!r.user)}${emps.map(e=>opt(e.id,e.name,r.user===e.id)).join('')}</select><select data-reg="kind" aria-label="${esc(t('type'))}">${opt('',t('allTypes'),!r.kind)}${['capsule','session','policy','onboard'].map(k=>opt(k,t('rk_'+k),r.kind===k)).join('')}</select>
 <span style="flex:1"></span><a class="btn s" href="/api/training/log?format=csv${r.res?'&residence='+encodeURIComponent(r.res):''}${r.user?'&user='+encodeURIComponent(r.user):''}${r.kind?'&kind='+r.kind:''}">${ic('csv')}${esc(t('exportCsv'))}</a><button class="btn s" data-act="regprint">${ic('print')}${esc(t('print'))}</button></div><div id="regB"></div>`;
 if(!r.items&&!r.loading)regLoad();regBody()}
function regBody(){const el=$('#regB');if(!el)return;const r=S.reg;if(!r.items){el.innerHTML=`<div class="card"><p class="empty">${esc(r.err?t('err'):t('loading'))}</p></div>`;return}
 const fs=S.tfiche?ficheSheet(me()):'';el.innerHTML=fs+(r.items.length?`<div class="card flush"><div class="scroll"><table class="regt"><thead><tr><th>${esc(t('regWhen'))}</th><th>${esc(t('employee'))}</th><th>${esc(t('poste'))}</th><th>${esc(t('type'))}</th><th>${esc(t('regWhat'))}</th><th>${esc(t('regBy'))}</th></tr></thead><tbody>${r.items.map(i=>`<tr><td class="nw">${esc(tsFull(i.at))}</td><td><button class="linkb tal" data-act="tfiche" data-id="${esc(i.userId)}"><b>${esc(i.name)}</b></button>${me()?.role==='siege'?`<br><span class="small mute">${esc(resName(i.residenceId))}</span>`:''}</td><td>${esc([i.poste,i.service].filter(Boolean).join(' · ')||'—')}</td><td><span class="chip rk-${esc(i.kind)}">${esc(t('rk_'+i.kind))}</span></td><td>${esc(i.title)}</td><td class="small">${esc(i.byOther?i.byName+' · '+t('onbPaper'):t('regSelf'))}</td></tr>`).join('')}</tbody></table></div></div><p class="small mute" style="margin:10px 16px">${esc(t('regCount').replace('{n}',r.items.length))}</p>`:`<div class="card"><p class="empty">${esc(t('regNone'))}</p></div>`)}
document.addEventListener('change',e=>{const el=e.target;if(!el.dataset?.reg||!S.reg)return;S.reg[el.dataset.reg]=el.value;S.reg.items=null;if(el.dataset.reg==='res'){S.reg.user='';render();return}regLoad();regBody()});
document.addEventListener('click',e=>{if(!e.target.closest('[data-act="regprint"]')||!S.reg?.items)return;let el=document.getElementById('printArea');if(!el){el=document.createElement('div');el.id='printArea';document.body.appendChild(el)}
 const who=S.reg.user?uname(S.reg.user):t('allEmps');el.innerHTML=`<div class="invdoc"><div class="ih"><div><h1>${esc(t('regPrintT'))}</h1><p>${esc(S.settings?.name||(S.reg.res?resName(S.reg.res):brandName()))}<br>${esc(who)}${S.reg.kind?' · '+esc(t('rk_'+S.reg.kind)):''}</p></div><div class="r"><p>${esc(t('regPrinted').replace('{d}',tsFull(new Date().toISOString())))}</p></div></div>
 <table><thead><tr><th>${esc(t('regWhen'))}</th><th>${esc(t('employee'))}</th><th>${esc(t('poste'))}</th><th>${esc(t('type'))}</th><th>${esc(t('regWhat'))}</th><th>${esc(t('regBy'))}</th></tr></thead><tbody>${S.reg.items.map(i=>`<tr><td>${esc(tsFull(i.at))}</td><td>${esc(i.name)}</td><td>${esc([i.poste,i.service].filter(Boolean).join(' · '))}</td><td>${esc(t('rk_'+i.kind))}</td><td>${esc(i.title)}</td><td>${esc(i.byOther?i.byName+' ('+t('onbPaper')+')':t('regSelf'))}</td></tr>`).join('')}</tbody></table></div>`;window.print()});

/* ---------- training calendar, summary register and each employee's training file (user's ask, 2026-12-20) ----------
   Sessions (RCR, PDSB, fire drill...) are planned in the calendar; attendance taken there writes the training to the register.
   The summary register shows, for each employee, where they stand for each required training (done, expiring, expired, to do). */
const tSess=()=>train().sessions||[];
const tsById=id=>tSess().find(x=>x.id===id);
const canPlan=u=>!!train().canPlan&&['directeur','agente_admin','siege'].includes(u.role);
const tsDateL=s=>pd(s).toLocaleDateString(loc(),{weekday:'short',day:'numeric',month:'short',year:'numeric'});
const tsDay=s=>pd(s).toLocaleDateString(loc(),{day:'numeric',month:'short',year:'numeric'});
const hm=v=>v.replace(/^0(\d)/,'$1').replace(':',' h ').replace(/ h 00$/,' h');
const tsTime=x=>x.start?hm(x.start)+(x.end?' – '+hm(x.end):''):'';
const ttL=id=>L==='en'?t('tt_'+id):SC.ttype(id).label;
const ttS=id=>L==='en'?t('tts_'+id):SC.ttype(id).short;
// the employees a manager follows: the head office's residences (or one of them), a section head's team, a residence's employees
function trEmps(u,res){return S.data.users.filter(x=>x.role==='employe'&&(u.role==='siege'?(!res||x.residenceId===res)&&S.data.residences.some(r=>r.id===x.residenceId):x.residenceId===u.residenceId&&HF.inTeam(u.role,x.hr))).sort((a,b)=>a.name.localeCompare(b.name))}
// the training types shown as columns: the required ones and any that has a session
const trCols=emps=>SC.TRAIN_TYPES.filter(tt=>tt.id!=='autre'&&(emps.some(e=>SC.ttReq(tt,e.hr))||tSess().some(s=>s.type===tt.id)));
const trCaps=e=>train().caps.filter(c=>SC.capFor(c,e.hr)&&capResOk(c,e.residenceId));
const sessOfRes=rid=>tSess().filter(s=>s.residenceId===rid);
function trRow(e,cols,td){const ss=sessOfRes(e.residenceId);const st=Object.fromEntries(cols.map(tt=>[tt.id,SC.ttState(tt,e.hr,e.id,ss,td)]));
 const caps=trCaps(e),w=train().watched?.[e.id]||{};const capN=caps.filter(c=>w[c.id]).length;
 const req=cols.filter(tt=>st[tt.id].state!=='na');const bad=req.filter(tt=>['exp','todo'].includes(st[tt.id].state)||(st[tt.id].state==='plan'&&SC.ttReq(tt,e.hr))).length,soon=req.filter(tt=>st[tt.id].state==='soon').length;
 return{e,st,capN,capT:caps.length,onb:SC.onbCount(e.hr),bad,soon,okN:req.filter(tt=>['ok','soon'].includes(st[tt.id].state)).length,reqN:req.length}}
// one cell of the summary register
function trCell(s,short){const nx=s.next?`<span class="trnx">${esc(t('trPlanned').replace('{d}',tsDay(s.next.date)))}</span>`:'';
 if(s.state==='na')return`<span class="mute">—</span>${nx}`;
 if(s.state==='todo')return`<span class="chip tst-todo">${esc(t('trTodo'))}</span>${nx}`;
 if(s.state==='plan')return`<span class="chip tst-plan">${esc(t('trPlannedS'))}</span><span class="trnx">${esc(tsDay(s.next.date))}</span>`;
 const lbl=s.state==='exp'?t('trExpired'):s.state==='soon'?t('trSoon'):t('trOk');
 return`<span class="chip tst-${s.state}" title="${esc(t('trFDone').replace('{d}',tsDay(s.last.date)))}">${esc(lbl)}</span><span class="trd">${s.exp?esc(t(s.state==='exp'?'trExpOn':'trExpS').replace('{d}',tsDay(s.exp))):esc(tsDay(s.last.date))}</span>${short?'':nx}`}

/* the summary register (registre de synthèse) */
function synView(el,u){const f=S.syn||(S.syn={res:'',svc:'',q:'',st:''});const hq=u.role==='siege',td=today();
 const all=trEmps(u,f.res),cols=trCols(all);const svcs=[...new Set(all.map(e=>e.hr?.service).filter(Boolean))].sort();
 const rows=all.filter(e=>(!f.svc||e.hr?.service===f.svc)).map(e=>trRow(e,cols,td));
 const q=f.q.trim().toLowerCase();const shown=rows.filter(r=>(!q||r.e.name.toLowerCase().includes(q)||(r.e.hr?.poste||'').toLowerCase().includes(q))&&(!f.st||(f.st==='bad'?r.bad:f.st==='soon'?r.soon:!r.bad&&!r.soon)));
 const cnt=k=>rows.reduce((n,r)=>n+cols.filter(tt=>r.st[tt.id].state===k).length,0);const reqT=rows.reduce((n,r)=>n+r.reqN,0),okT=rows.reduce((n,r)=>n+r.okN,0);
 const kb=(k,v,lbl,fc)=>`<button type="button" class="kpi kpib" data-act="synkpi" data-v="${k}"${fc?` style="--fc:${fc}"`:''} title="${esc(t('trKSee'))}"><b>${v}</b><span>${esc(lbl)}</span>${ic('next')}</button>`;
 el.innerHTML=`<div class="kpis trk">${kb('ok',(reqT?Math.round(okT*100/reqT):100)+' %',t('trKOk'))}${kb('soon',cnt('soon'),t('trKSoon'),'var(--warn)')}${kb('exp',cnt('exp'),t('trKExp'),'var(--danger)')}${kb('todo',cnt('todo')+cnt('plan'),t('trKTodo'),'var(--danger)')}</div>
 <div class="filters">${hq?`<select data-syn="res" aria-label="${esc(t('residence'))}">${opt('',t('allRes'),!f.res)}${hqRes().map(x=>opt(x.id,x.name,f.res===x.id)).join('')}</select>`:''}<select data-syn="svc" aria-label="${esc(t('trSvc'))}">${opt('',t('trAllSvc'),!f.svc)}${svcs.map(s=>opt(s,s,f.svc===s)).join('')}</select><select data-syn="st" aria-label="${esc(t('trState'))}">${opt('',t('trAllSt'),!f.st)}${opt('bad',t('trStBad'),f.st==='bad')}${opt('soon',t('trStSoon'),f.st==='soon')}${opt('ok',t('trStOk'),f.st==='ok')}</select><input type="search" data-syn="q" value="${esc(f.q)}" placeholder="${esc(t('trSearch'))}" aria-label="${esc(t('trSearch'))}">
 <span style="flex:1"></span><button class="btn s icb" data-act="syncsv" title="${esc(t('exportCsv'))}" aria-label="${esc(t('exportCsv'))}">${ic('csv')}<span>CSV</span></button><button class="btn s icb" data-act="synprint" title="${esc(t('print'))}" aria-label="${esc(t('print'))}">${ic('print')}<span>PDF</span></button></div>
 ${shown.length?`<div class="card flush synbox"><button type="button" class="synnav l" data-act="synslide" data-v="-1" aria-label="${esc(t('trSlideL'))}" title="${esc(t('trSlideL'))}">${ic('prev')}</button><button type="button" class="synnav r" data-act="synslide" data-v="1" aria-label="${esc(t('trSlideR'))}" title="${esc(t('trSlideR'))}">${ic('next')}</button><div class="scroll synwrap"><table class="regt synt"><thead><tr><th class="syn-n">${esc(t('employee'))}</th>${cols.map(tt=>`<th title="${esc(ttL(tt.id))}${tt.valid?' · '+esc(t('trValidM').replace('{n}',tt.valid)):''}"><span class="ttdot" style="--tc:${tt.color}"></span>${esc(ttS(tt.id))}</th>`).join('')}<th>${esc(t('capsT'))}</th><th>${esc(t('onbT'))}</th></tr></thead><tbody>
 ${shown.map(r=>`<tr class="click" data-act="tfiche" data-id="${esc(r.e.id)}" tabindex="0"><td class="syn-n"><b>${esc(r.e.name)}</b><br><span class="small mute">${esc([r.e.hr?.poste,r.e.hr?.service,hq&&!f.res?resName(r.e.residenceId):''].filter(Boolean).join(' · '))}</span></td>${cols.map(tt=>`<td>${trCell(r.st[tt.id])}</td>`).join('')}<td class="nw"><span class="trbar" style="--p:${r.capT?Math.round(r.capN*100/r.capT):100}%"></span>${r.capN}/${r.capT}</td><td class="nw ${r.onb===SC.ONB.length?'okt':''}" style="${r.onb===SC.ONB.length?'':'color:var(--danger)'}">${r.onb}/${SC.ONB.length}</td></tr>`).join('')}</tbody></table></div></div>
 <p class="small mute" style="margin:10px 16px">${esc(nt('trSynFoot',shown.length))}</p>`:`<div class="card"><p class="empty">${esc(t('trNone'))}</p></div>`}${S.tfiche?ficheSheet(u):S.synK?synKSheet(u):''}`;requestAnimationFrame(synFit)}
// a total clicked: who is concerned, and for which training (grouped by training), with a shortcut to plan it for them
function synKSheet(u){const{f,cols,rows}=synData(),k=S.synK,hq=u.role==='siege',plan=canPlan(u);const want=k==='todo'?['todo','plan']:[k];
 const sub=e=>[e.hr?.poste,e.hr?.service,hq&&!f.res?resShort(e.residenceId):''].filter(Boolean).join(' · ');
 const det=s=>s.state==='todo'?t('trFNever'):s.state==='plan'?t('trPlanned').replace('{d}',tsDay(s.next.date)):(s.exp?t(s.state==='exp'?'trExpOn':'trExpS').replace('{d}',tsDay(s.exp)):t('trFDone').replace('{d}',tsDay(s.last.date)))+(s.next?' · '+t('trPlanned').replace('{d}',tsDay(s.next.date)):'');
 let inner;
 if(k==='ok'){inner=`<p class="small mute" style="margin:-4px 0 10px">${esc(t('trKOkH'))}</p><div class="group">${cols.map(tt=>{const req=rows.filter(r=>r.st[tt.id].state!=='na'),ok=req.filter(r=>['ok','soon'].includes(r.st[tt.id].state)).length;if(!req.length)return'';const pc=Math.round(ok*100/req.length);
  return`<div class="row inline"><span><span class="ttdot" style="--tc:${tt.color}"></span><b>${esc(ttL(tt.id))}</b><br><span class="small mute">${esc(t('trKOkOf').replace('{a}',ok).replace('{b}',req.length))}</span></span><span class="nw small"><span class="trbar" style="--p:${pc}%"></span><b>${pc} %</b></span></div>`}).join('')}</div>`}
 else{const groups=cols.map(tt=>({tt,list:rows.filter(r=>want.includes(r.st[tt.id].state)).sort((a,b)=>a.e.name.localeCompare(b.e.name))})).filter(g=>g.list.length);
  inner=`<p class="small mute" style="margin:-4px 0 6px">${esc(t('trKH_'+k).replace('{n}',groups.reduce((n,g)=>n+g.list.length,0)))}</p>${groups.map(g=>{const due=g.list.filter(r=>!r.st[g.tt.id].next);return`<div class="gh flexgh"><span class="ttdot" style="--tc:${g.tt.color}"></span>${esc(ttL(g.tt.id))} <span class="mute">${g.list.length}</span>${plan&&due.length?`<button class="btn s plain" data-act="synplan" data-t="${g.tt.id}" style="margin-left:auto;text-transform:none;letter-spacing:0">${ic('new')}${esc(t('trKPlan').replace('{n}',due.length))}</button>`:''}</div>
  <div class="group">${g.list.map(r=>{const st=r.st[g.tt.id];return`<button class="row inline link" data-act="tfiche" data-id="${esc(r.e.id)}"><span><b>${esc(r.e.name)}</b><br><span class="small mute">${esc(sub(r.e))}</span></span><span class="small" style="text-align:right"><span class="chip tst-${st.state}">${esc(t({ok:'trOk',soon:'trSoon',exp:'trExpired',todo:'trTodo',plan:'trPlannedS'}[st.state]))}</span><br><span class="mute nw">${esc(det(st))}</span></span></button>`}).join('')}</div>`}).join('')||`<p class="empty">${esc(t('trKNone'))}</p>`}`}
 return formSheet('synKO',t('trKT_'+k),inner,'wide')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act="synkpi"]');if(!b)return;S.synK=b.dataset.v;S.fsAnim='synKO';render()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-act="synplan"]');if(!b||!S.syn)return;const{rows}=synData(),k=S.synK,want=k==='todo'?['todo','plan']:[k],type=b.dataset.t;
 const ids=rows.filter(r=>want.includes(r.st[type].state)&&!r.st[type].next).map(r=>r.e.id);const res=[...new Set(ids.map(id=>byId('users',id)?.residenceId).filter(Boolean))];
 S.synK=null;S.tfiche=null;S.tsSel=null;S.ftab='cal';S.tsf={...tsBlank(),type,invited:ids,res:me().role==='siege'?res:[]};S.tsOpen=true;S.fsAnim='tsOpen';render()});
// the summary fills the window: the table scrolls inside it, sideways with the arrows, the trackpad or by dragging it
function synFit(){const w=$('.synwrap');if(!w)return;const wide=innerWidth>=761;w.style.maxHeight=wide?Math.max(360,innerHeight-(w.getBoundingClientRect().top+scrollY)-52)+'px':'';const b=w.closest('.synbox');if(!b)return;const max=w.scrollWidth-w.clientWidth;b.classList.toggle('canl',w.scrollLeft>2);b.classList.toggle('canr',w.scrollLeft<max-2)}
addEventListener('resize',()=>requestAnimationFrame(()=>{synFit();calFit()}));
document.addEventListener('scroll',e=>{if(e.target?.classList?.contains('synwrap'))synFit()},true);
document.addEventListener('click',e=>{const b=e.target.closest('[data-act="synslide"]');if(!b)return;const w=b.closest('.synbox')?.querySelector('.synwrap');if(!w)return;const first=w.querySelector('th.syn-n')?.offsetWidth||200;w.scrollBy({left:+b.dataset.v*Math.max(240,(w.clientWidth-first)*.8),behavior:RM.matches?'auto':'smooth'})});
// drag the table sideways with the mouse (a drag does not open the employee's record)
{let d=null;document.addEventListener('pointerdown',e=>{const w=e.target.closest?.('.synwrap');if(!w||e.pointerType!=='mouse'||e.button!==0||e.target.closest('button,a,input,select'))return;d={w,x:e.clientX,l:w.scrollLeft,moved:false}});
 document.addEventListener('pointermove',e=>{if(!d)return;const dx=e.clientX-d.x;if(!d.moved&&Math.abs(dx)<6)return;d.moved=true;d.w.classList.add('dragging');d.w.scrollLeft=d.l-dx});
 document.addEventListener('pointerup',()=>{if(!d)return;const was=d.moved;d.w.classList.remove('dragging');d=null;if(was){const stop=ev=>{ev.stopPropagation();ev.preventDefault()};document.addEventListener('click',stop,{capture:true,once:true});setTimeout(()=>document.removeEventListener('click',stop,{capture:true}),50)}})}
document.addEventListener('input',e=>{const el=e.target;if(el.dataset?.syn!=='q'||!S.syn)return;S.syn.q=el.value;const p=el.selectionStart;render();const n=$('[data-syn="q"]');if(n){n.focus();n.setSelectionRange(p,p)}});
document.addEventListener('change',e=>{const el=e.target;if(!el.dataset?.syn||el.dataset.syn==='q'||!S.syn)return;S.syn[el.dataset.syn]=el.value;render()});
function synData(){const u=me(),f=S.syn,td=today(),all=trEmps(u,f.res).filter(e=>!f.svc||e.hr?.service===f.svc),cols=trCols(all);return{u,f,td,cols,rows:all.map(e=>trRow(e,cols,td))}}
const trTxt=s=>s.state==='na'?'—':s.state==='todo'?t('trTodo')+(s.next?' · '+t('trPlanned').replace('{d}',tsDay(s.next.date)):''):s.state==='plan'?t('trPlanned').replace('{d}',tsDay(s.next.date)):tsDay(s.last.date)+(s.exp?' · '+t(s.state==='exp'?'trExpOn':'trExpS').replace('{d}',tsDay(s.exp)):'')+(s.next?' · '+t('trPlanned').replace('{d}',tsDay(s.next.date)):'');
document.addEventListener('click',e=>{const b=e.target.closest('[data-act="syncsv"],[data-act="synprint"]');if(!b||!S.syn)return;const{u,f,cols,rows}=synData();
 if(b.dataset.act==='syncsv'){const cell=v=>`"${String(v??'').replace(/"/g,'""')}"`;const head=[t('employee'),t('poste'),t('trSvc'),...(u.role==='siege'?[t('residence')]:[]),...cols.map(tt=>ttS(tt.id)),t('capsT'),t('onbT')];
  const lines=[head.map(cell).join(';'),...rows.map(r=>[r.e.name,r.e.hr?.poste,r.e.hr?.service,...(u.role==='siege'?[resName(r.e.residenceId)]:[]),...cols.map(tt=>trTxt(r.st[tt.id])),`${r.capN}/${r.capT}`,`${r.onb}/${SC.ONB.length}`].map(cell).join(';'))];
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download=`registre-synthese-formation-${today()}.csv`;document.body.appendChild(a);a.click();a.remove();return}
 const el=printEl();el.innerHTML=`<div class="invdoc synprint"><div class="ih"><div><h1>${esc(t('trSynPrintT'))}</h1><p>${esc(f.res?resName(f.res):u.role==='siege'?(S.data.orgs?.[0]?.name||brandName()):(S.settings?.name||resName(u.residenceId)))}${f.svc?' · '+esc(f.svc):''}</p></div><div class="r"><p>${esc(t('regPrinted').replace('{d}',tsFull(new Date().toISOString())))}</p></div></div>
 <table><thead><tr><th>${esc(t('employee'))}</th><th>${esc(t('poste'))}</th>${cols.map(tt=>`<th>${esc(ttS(tt.id))}</th>`).join('')}<th>${esc(t('capsT'))}</th><th>${esc(t('onbT'))}</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(r.e.name)}${u.role==='siege'&&!f.res?'<br>'+esc(resName(r.e.residenceId)):''}</td><td>${esc([r.e.hr?.poste,r.e.hr?.service].filter(Boolean).join(' · '))}</td>${cols.map(tt=>{const s=r.st[tt.id];return`<td class="ps-${s.state}">${esc(trTxt(s))}</td>`}).join('')}<td>${r.capN}/${r.capT}</td><td>${r.onb}/${SC.ONB.length}</td></tr>`).join('')}</tbody></table>
 <p class="small">${esc(t('trPrintLegend'))}</p></div>`;document.body.classList.add('print-land');window.print();setTimeout(()=>document.body.classList.remove('print-land'),500)});
function printEl(){let el=document.getElementById('printArea');if(!el){el=document.createElement('div');el.id='printArea';document.body.appendChild(el)}return el}

/* one employee's training file: everything they did, what is due and what is planned */
function ficheData(e){const td=today(),ss=sessOfRes(e.residenceId),cols=SC.TRAIN_TYPES.filter(tt=>tt.id!=='autre');
 const st=cols.map(tt=>({tt,s:SC.ttState(tt,e.hr,e.id,ss,td)})).filter(x=>x.s.state!=='na'||x.s.last);
 const caps=trCaps(e),w=train().watched?.[e.id]||{};
 const hist=[...ss.filter(s=>s.attendance?.[e.id]==='present').map(s=>({at:s.date+'T'+(s.start||'09:00'),kind:'session',title:s.title,sub:[ttS(s.type),s.trainer,tsTime(s)].filter(Boolean).join(' · '),id:s.id})),
  ...caps.filter(c=>w[c.id]).map(c=>({at:w[c.id],kind:'capsule',title:c.title,sub:durL(c.dur||60)})),
  ...SC.ONB.filter(k=>e.hr?.onb?.[k]?.at).map(k=>({at:e.hr.onb[k].at,kind:k==='confid'?'policy':'onboard',title:t('onb_'+k),sub:e.hr.onb[k].paper?t('onbPaperBy').replace('{n}',e.hr.onb[k].by||''):''}))].sort((a,b)=>String(b.at).localeCompare(String(a.at)));
 const next=ss.filter(s=>s.date>=td&&s.invited?.includes(e.id)&&s.attendance?.[e.id]!=='absent').sort((a,b)=>a.date.localeCompare(b.date));
 const missed=ss.filter(s=>s.attendance?.[e.id]==='absent');
 return{st,caps,w,hist,next,missed,capN:caps.filter(c=>w[c.id]).length}}
const hDate=at=>String(at).length<=16?tsDay(String(at).slice(0,10)):tsShort(at);
function ficheSheet(u){const e=byId('users',S.tfiche);if(!e){S.tfiche=null;return''}const d=ficheData(e),hq=u.role==='siege';
 const okN=d.st.filter(x=>['ok','soon'].includes(x.s.state)).length;const dossier=['directeur','agente_admin','chef_unite','chef_maint'].includes(u.role);
 return formSheet('tficheO',e.name,`<p class="small mute" style="margin:-6px 0 10px">${esc([e.hr?.poste,e.hr?.service,resName(e.residenceId),e.hr?.empNo?'#'+e.hr.empNo:''].filter(Boolean).join(' · '))}</p>
 <div class="kpis trk3"><div class="kpi"><b>${okN}/${d.st.length}</b><span>${esc(t('trFOk'))}</span></div><div class="kpi"><b>${d.capN}/${d.caps.length}</b><span>${esc(t('trFCaps'))}</span></div><div class="kpi"><b>${SC.onbCount(e.hr)}/${SC.ONB.length}</b><span>${esc(t('onbT'))}</span></div></div>
 <div class="gh" style="margin-top:4px">${esc(t('trFReq'))}</div><div class="group">${d.st.map(({tt,s})=>`<div class="row inline"><span><span class="ttdot" style="--tc:${tt.color}"></span><b>${esc(ttL(tt.id))}</b><br><span class="small mute">${s.last?esc(t('trFDone').replace('{d}',tsDay(s.last.date)))+(s.exp?' · '+esc(t(s.state==='exp'?'trExpOn':'trExpS').replace('{d}',tsDay(s.exp))):' · '+esc(t('trNoExp'))):esc(t('trFNever'))}${s.next?' · '+esc(t('trPlanned').replace('{d}',tsDay(s.next.date))):''}</span></span>${s.state==='na'?'':`<span class="chip tst-${s.state}">${esc(t({ok:'trOk',soon:'trSoon',exp:'trExpired',todo:'trTodo',plan:'trPlannedS'}[s.state]))}</span>`}</div>`).join('')||`<div class="row"><span class="mute">${esc(t('hNoData'))}</span></div>`}</div>
 ${d.next.length?`<div class="gh">${esc(t('trFNext'))} <span class="mute">${d.next.length}</span></div><div class="group">${d.next.map(s=>`<button class="row inline link" data-act="tsopen" data-id="${esc(s.id)}"><span><b>${esc(s.title)}</b><br><span class="small mute">${esc([tsDateL(s.date),tsTime(s),s.place].filter(Boolean).join(' · '))}</span></span>${ic('next')}</button>`).join('')}</div>`:''}
 <div class="gh">${esc(t('trFHist'))} <span class="mute">${d.hist.length}</span></div><div class="group">${d.hist.map(h=>`<div class="row inline"><span><b>${esc(h.title)}</b>${h.sub?`<br><span class="small mute">${esc(h.sub)}</span>`:''}</span><span class="small" style="text-align:right"><span class="chip rk-${h.kind}">${esc(t('rk_'+h.kind))}</span><br><span class="mute nw">${esc(hDate(h.at))}</span></span></div>`).join('')||`<div class="row"><span class="mute">${esc(t('regNone'))}</span></div>`}</div>
 ${d.caps.length>d.capN?`<div class="gh">${esc(t('trFCapTodo'))} <span class="mute">${d.caps.length-d.capN}</span></div><div class="group">${d.caps.filter(c=>!d.w[c.id]).map(c=>`<div class="row inline"><span>${esc(c.title)}</span><span class="small" style="color:var(--warn)">${esc(t('notWatched'))}</span></div>`).join('')}</div>`:''}
 ${d.missed.length?`<div class="gh">${esc(t('trFMissed'))}</div><div class="group">${d.missed.map(s=>`<div class="row inline"><span>${esc(s.title)}<br><span class="small mute">${esc(tsDateL(s.date))}</span></span><span class="chip tst-exp">${esc(t('tsAbsent'))}</span></div>`).join('')}</div>`:''}
 <div class="fdlg-f"><span style="flex:1"></span>${dossier&&!hq?`<button class="btn" data-act="go" data-v="dossier" data-id="${esc(e.id)}">${ic('user')}${esc(t('trFDossier'))}</button>`:''}<button class="btn p" data-act="ficheprint">${ic('print')}${esc(t('trFPrint'))}</button></div>`,'wide')}
function openFiche(id){S.synK=null;if(S.view!=='formation'||!['syn','reg','cal'].includes(S.ftab)){S.ftab='syn';go('formation')}S.tsSel=null;S.tfiche=id;S.fsAnim='tficheO';render()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act="tfiche"]');if(!b)return;openFiche(b.dataset.id)});
document.addEventListener('keydown',e=>{if(e.key!=='Enter')return;const b=e.target.closest?.('tr[data-act="tfiche"]');if(b)openFiche(b.dataset.id)});
document.addEventListener('click',e=>{if(!e.target.closest('[data-act="ficheprint"]'))return;const x=byId('users',S.tfiche);if(!x)return;const d=ficheData(x);const el=printEl();
 el.innerHTML=`<div class="invdoc"><div class="ih"><div><h1>${esc(t('trFPrintT'))}</h1><p><b>${esc(x.name)}</b><br>${esc([x.hr?.poste,x.hr?.service].filter(Boolean).join(' · '))}<br>${esc(resName(x.residenceId))}</p></div><div class="r"><p>${esc(t('regPrinted').replace('{d}',tsFull(new Date().toISOString())))}</p></div></div>
 <h3>${esc(t('trFReq'))}</h3><table><thead><tr><th>${esc(t('trType'))}</th><th>${esc(t('trLast'))}</th><th>${esc(t('trExp'))}</th><th>${esc(t('trNext'))}</th></tr></thead><tbody>${d.st.map(({tt,s})=>`<tr><td>${esc(ttL(tt.id))}</td><td>${s.last?esc(tsDay(s.last.date)):esc(t(s.state==='na'?'trNotReq':'trTodo'))}</td><td>${s.exp?esc(tsDay(s.exp))+(s.state==='exp'?' ('+esc(t('trExpired'))+')':''):s.last?esc(t('trNoExp')):''}</td><td>${s.next?esc(tsDay(s.next.date)):''}</td></tr>`).join('')}</tbody></table>
 <h3>${esc(t('trFHist'))}</h3><table><thead><tr><th>${esc(t('regWhen'))}</th><th>${esc(t('type'))}</th><th>${esc(t('regWhat'))}</th><th></th></tr></thead><tbody>${d.hist.map(h=>`<tr><td>${esc(hDate(h.at))}</td><td>${esc(t('rk_'+h.kind))}</td><td>${esc(h.title)}</td><td>${esc(h.sub||'')}</td></tr>`).join('')}</tbody></table>
 ${d.caps.length>d.capN?`<h3>${esc(t('trFCapTodo'))}</h3><p>${d.caps.filter(c=>!d.w[c.id]).map(c=>esc(c.title)).join(' · ')}</p>`:''}</div>`;window.print()});

/* the training calendar */
function calView(el,u){const f=S.tcal||(S.tcal={m:today().slice(0,7),res:'',type:''});const hq=u.role==='siege',plan=canPlan(u),td=today();
 const team=new Set(trEmps(u,'').map(e=>e.id));const mine=s=>(!f.res||s.residenceId===f.res)&&(!f.type||s.type===f.type)&&(hq||!HF.TEAMS[u.role]||s.invited.some(x=>team.has(x)));
 const list=tSess().filter(mine);const [y,mo]=f.m.split('-').map(Number);const first=new Date(y,mo-1,1),start=SC.addDays(ymd(first),-first.getDay());
 const days=[];for(let i=0;i<42;i++){const d=SC.addDays(start,i);if(i>=35&&d.slice(0,7)!==f.m)break;days.push(d)}
 const todo=plan?list.filter(s=>s.date<=td&&s.invited.length&&s.invited.some(x=>!s.attendance[x])).sort((a,b)=>b.date.localeCompare(a.date)):[];
 const month=list.filter(s=>s.date.slice(0,7)===f.m).sort((a,b)=>(a.date+a.start).localeCompare(b.date+b.start));
 const upcoming=list.filter(s=>s.date>=td).sort((a,b)=>(a.date+a.start).localeCompare(b.date+b.start)).slice(0,8);
 const pill=s=>`<button class="tspill${s.date<td?' past':''}" data-act="tsopen" data-id="${esc(s.id)}" style="--tc:${SC.ttype(s.type).color}" title="${esc(s.title)}"><b>${esc(s.start?hm(s.start):'')}</b> ${esc(ttS(s.type))}${hq&&!f.res?` · ${esc(resShort(s.residenceId))}`:''}</button>`;
 const wd=[...Array(7)].map((_,i)=>pd(SC.addDays(start,i)).toLocaleDateString(loc(),{weekday:'short'}));
 const ag=s=>{const n=s.invited.length,p=Object.values(s.attendance).filter(v=>v==='present').length;return`<button class="row inline link tsrow" data-act="tsopen" data-id="${esc(s.id)}" style="--tc:${SC.ttype(s.type).color}"><span class="tsdate"><b>${pd(s.date).getDate()}</b><span>${esc(pd(s.date).toLocaleDateString(loc(),{month:'short'}))}</span></span><span style="min-width:0"><b>${esc(s.title)}</b><br><span class="small mute">${esc([tsTime(s),hq?resShort(s.residenceId):s.place].filter(Boolean).join(' · '))}</span><br><span class="small ${s.date<=td&&s.invited.some(x=>!s.attendance[x])?'':'mute'}" style="${s.date<=td&&s.invited.some(x=>!s.attendance[x])?'color:var(--warn);font-weight:600':''}">${s.date<=td?(p||!n?esc(t('tsPresentN').replace('{a}',p).replace('{b}',n)):esc(t('tsNoAtt'))):esc(nt('tsInvitedN',n))}</span></span></button>`};
 el.innerHTML=`${todo.length?`<div class="tstodo">${ic('alert')}<span><b>${esc(t('tsTodoT').replace('{n}',todo.length))}</b> ${todo.slice(0,3).map(s=>`<button class="linkb" data-act="tsopen" data-id="${esc(s.id)}">${esc(s.title)} (${esc(tsDay(s.date))})</button>`).join(', ')}</span></div>`:''}
 <div class="filters calbar"><div class="seg"><button data-act="tcalm" data-v="-1" aria-label="${esc(t('prevM'))}">${ic('prev')}</button><button data-act="tcalm" data-v="0">${esc(t('hToday'))}</button><button data-act="tcalm" data-v="1" aria-label="${esc(t('nextM'))}">${ic('next')}</button></div><h2 class="calm">${esc(first.toLocaleDateString(loc(),{month:'long',year:'numeric'}))}</h2>
 <span style="flex:1"></span>${hq?`<select data-tcal="res" aria-label="${esc(t('residence'))}">${opt('',t('allRes'),!f.res)}${hqRes().map(x=>opt(x.id,x.name,f.res===x.id)).join('')}</select>`:''}<select data-tcal="type" aria-label="${esc(t('trType'))}">${opt('',t('trAllTypes'),!f.type)}${SC.TRAIN_TYPES.map(tt=>opt(tt.id,ttS(tt.id),f.type===tt.id)).join('')}</select></div>
 <div class="calwrap"><div class="card flush tcal"><div class="tcal-h">${wd.map(w=>`<span>${esc(w)}</span>`).join('')}</div><div class="tcal-g">${days.map(d=>{const ds=list.filter(s=>s.date===d);return`<div class="tcd${d.slice(0,7)!==f.m?' out':''}${d===td?' today':''}"><span class="tcn">${pd(d).getDate()}</span>${ds.slice(0,3).map(pill).join('')}${ds.length>3?`<span class="small mute">+${ds.length-3}</span>`:''}</div>`}).join('')}</div></div>
 <div class="calside"><div class="gh" style="margin-top:0">${esc(t('tsMonth'))} <span class="mute">${month.length}</span></div><div class="group">${month.map(ag).join('')||`<div class="row"><span class="mute">${esc(t('tsNoneM'))}</span></div>`}</div>
 <div class="gh">${esc(t('tsUpcoming'))}</div><div class="group">${upcoming.map(ag).join('')||`<div class="row"><span class="mute">${esc(t('tsNone'))}</span></div>`}</div>
 <div class="ttlegend">${SC.TRAIN_TYPES.filter(tt=>list.some(s=>s.type===tt.id)).map(tt=>`<span><span class="ttdot" style="--tc:${tt.color}"></span>${esc(ttS(tt.id))}</span>`).join('')}</div></div></div>
 ${S.tsSel?tsSheet(u):''}${S.tsOpen&&plan?tsForm(u):''}${S.tfiche?ficheSheet(u):''}`;requestAnimationFrame(calFit)}
// the whole month fits in the window, with no scrolling: the weeks share the height left under the header
function calFit(){const c=$('.tcal');if(!c)return;const side=$('.calside');if(innerWidth<761){c.style.height='';if(side)side.style.maxHeight='';return}
 const h=Math.max(430,innerHeight-(c.getBoundingClientRect().top+scrollY)-20);c.style.height=h+'px';if(side)side.style.maxHeight=innerWidth>=1100?h+'px':''}
const resShort=id=>resName(id).replace(/^Résidence\s+/,'').replace(/^(Le|Les|La)\s+/,'').split(/\s+/).slice(0,2).join(' ');
document.addEventListener('click',e=>{const b=e.target.closest('[data-act="tcalm"]');if(!b||!S.tcal)return;const v=+b.dataset.v;if(!v)S.tcal.m=today().slice(0,7);else{const [y,m]=S.tcal.m.split('-').map(Number);const d=new Date(y,m-1+v,1);S.tcal.m=d.getFullYear()+'-'+p2(d.getMonth()+1)}render()});
document.addEventListener('change',e=>{const el=e.target;if(!el.dataset?.tcal||!S.tcal)return;S.tcal[el.dataset.tcal]=el.value;render()});

/* one session: its details, who is invited and the attendance */
function tsSheet(u){const s=tsById(S.tsSel);if(!s){S.tsSel=null;return''}const td=today(),plan=canPlan(u),tt=SC.ttype(s.type),open=s.date<=td;
 const emps=s.invited.map(id=>byId('users',id)).filter(Boolean).sort((a,b)=>a.name.localeCompare(b.name));const p=emps.filter(e=>s.attendance[e.id]==='present').length,a=emps.filter(e=>s.attendance[e.id]==='absent').length;
 const months=s.valid!=null?s.valid:tt.valid;const hasP=p>0;
 const row=e=>{const v=s.attendance[e.id]||'';return`<div class="row inline"><button class="linkb tal" data-act="tfiche" data-id="${esc(e.id)}"><b>${esc(e.name)}</b><br><span class="small mute">${esc([e.hr?.poste,e.hr?.service].filter(Boolean).join(' · '))}</span></button>${plan&&open?`<span class="seg tsatt"><button type="button" class="tone-no" data-act="tsatt" data-u="${esc(e.id)}" data-v="absent" aria-pressed="${v==='absent'}">${esc(t('tsAbsent'))}</button><button type="button" class="tone-ok" data-act="tsatt" data-u="${esc(e.id)}" data-v="present" aria-pressed="${v==='present'}">${esc(t('tsPresent'))}</button></span>`:v?`<span class="chip tst-${v==='present'?'ok':'exp'}">${esc(t(v==='present'?'tsPresent':'tsAbsent'))}</span>`:`<span class="small mute">${esc(open?t('tsNoAtt'):t('tsInvited'))}</span>`}</div>`};
 return formSheet('tsSel',s.title,`<div class="tsinfo" style="--tc:${tt.color}"><span class="chip tst-type" style="--sc:${tt.color}">${esc(ttS(s.type))}</span>
 <dl><dt>${esc(t('tsWhen'))}</dt><dd>${esc(tsDateL(s.date))}${s.start?' · '+esc(tsTime(s)):''}</dd>${s.place?`<dt>${esc(t('tsPlace'))}</dt><dd>${esc(s.place)}</dd>`:''}${s.trainer?`<dt>${esc(t('tsTrainer'))}</dt><dd>${esc(s.trainer)}</dd>`:''}<dt>${esc(t('tsValid'))}</dt><dd>${months?esc(t('trValidM').replace('{n}',months)):esc(t('trNoExp'))}</dd>${u.role==='siege'?`<dt>${esc(t('residence'))}</dt><dd>${esc(resName(s.residenceId))}</dd>`:''}<dt>${esc(t('tsBy'))}</dt><dd>${esc(s.authorName||'—')}</dd></dl>${s.notes?`<div class="note">${esc(s.notes)}</div>`:''}</div>
 <div class="gh flexgh">${esc(open?t('tsAttT'):t('tsInvT'))} <span class="mute">${open?esc(t('tsPresentN').replace('{a}',p).replace('{b}',emps.length))+(a?' · '+esc(nt('tsAbsentN',a)):''):emps.length}</span>${plan&&open&&emps.length&&p<emps.length?`<button class="btn s p ok" data-act="tsall" style="margin-left:auto;text-transform:none;letter-spacing:0">${ic('check')}${esc(t('tsAllPresent'))}</button>`:''}</div>
 ${plan&&!open?`<p class="small mute" style="margin:-4px 0 8px">${esc(t('tsAttLater'))}</p>`:''}
 <div class="group">${emps.map(row).join('')||`<div class="row"><span class="mute">${esc(t('tsNobody'))}</span></div>`}</div>
 ${plan?`<div class="fdlg-f">${hasP?`<span class="small mute">${esc(t('tsKeep'))}</span>`:`<button class="btn s d" data-act="tsdel">${esc(t('del'))}</button>`}<span style="flex:1"></span><button class="btn" data-act="tsedit">${esc(t('edit'))}</button></div>`:''}`,'wide')}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;if(!/^(tsopen|tsatt|tsall|tsdel|tsedit|tsnew)$/.test(a))return;
 if(a==='tsopen'){S.tfiche=null;S.tsSel=b.dataset.id;S.fsAnim='tsSel';if(S.view!=='formation'||S.ftab!=='cal'){S.ftab='cal';const s=tsById(b.dataset.id);if(s&&S.tcal)S.tcal.m=s.date.slice(0,7);else if(s)S.tcal={m:s.date.slice(0,7),res:'',type:''}}if(S.view!=='formation')go('formation');else render();return}
 const s=tsById(S.tsSel);
 if(a==='tsnew'){S.tsf=tsBlank();S.tsOpen=true;S.fsAnim='tsOpen';render();return}
 if(a==='tsedit'&&s){S.tsf={id:s.id,type:s.type,title:s.title,date:s.date,start:s.start,end:s.end,place:s.place,trainer:s.trainer,valid:s.valid==null?'':String(s.valid),notes:s.notes,invited:[...s.invited],res:[s.residenceId],svc:''};S.tsSel=null;S.tsOpen=true;S.fsAnim='tsOpen';render();return}
 if(!s)return;
 if(a==='tsatt'){const v=s.attendance[b.dataset.u]===b.dataset.v?'':b.dataset.v;await write(()=>api('PUT',`/api/training/sessions/${s.id}/attendance`,{users:[b.dataset.u],v}));return}
 if(a==='tsall'){await write(()=>api('PUT',`/api/training/sessions/${s.id}/attendance`,{users:s.invited.filter(x=>!s.attendance[x]),v:'present'}),t('tsSavedAtt'));return}
 if(a==='tsdel'){if(!armed(b))return;const ok=await write(()=>api('DELETE','/api/training/sessions/'+s.id),t('deleted'));if(ok){S.tsSel=null;document.body.classList.remove('dlg');render()}}});

/* plan a session (or change one) */
const tsBlank=()=>({id:null,type:'rcr',title:'',date:SC.addDays(today(),14),start:'09:00',end:'12:00',place:'',trainer:'',valid:'',notes:'',invited:[],res:[],svc:''});
function tsForm(u){const f=S.tsf||(S.tsf=tsBlank());S.editing=true;const hq=u.role==='siege',tt=SC.ttype(f.type),td=today();
 const pool=S.data.users.filter(x=>x.role==='employe'&&(hq?(f.res.length?f.res.includes(x.residenceId):S.data.residences.some(r=>r.id===x.residenceId)):x.residenceId===u.residenceId)).sort((a,b)=>a.name.localeCompare(b.name));
 const shown=pool.filter(e=>!f.svc||e.hr?.service===f.svc);const svcs=[...new Set(pool.map(e=>e.hr?.service).filter(Boolean))].sort();
 const stOf=e=>SC.ttState(tt,e.hr,e.id,sessOfRes(e.residenceId).filter(s=>s.id!==f.id),td);const due=e=>{const s=stOf(e);return['exp','soon','todo'].includes(s.state)&&!s.next};
 const badge=e=>{const s=stOf(e);return s.state==='na'?'':`<span class="chip tst-${s.state}">${esc(t({ok:'trOk',soon:'trSoon',exp:'trExpired',todo:'trTodo',plan:'trPlannedS'}[s.state]))}</span>`};
 return formSheet('tsOpen',f.id?t('tsEditT'):t('tsNewT'),`<form class="stackf" id="fTs">
 ${hq&&!f.id?`<div><div class="small mute" style="margin-bottom:6px">${esc(t('capRes'))}</div><div class="chipbar wrapc">${hqRes().map(r=>`<button type="button" data-act="tsres" data-v="${esc(r.id)}" aria-pressed="${f.res.includes(r.id)}">${esc(r.name)}</button>`).join('')}</div>${f.res.length?'':`<p class="small mute" style="margin:-6px 0 0">${esc(t('tsResH'))}</p>`}</div>`:''}
 <label>${esc(t('trType'))}<select data-tsf="type">${SC.TRAIN_TYPES.map(x=>opt(x.id,ttL(x.id),f.type===x.id)).join('')}</select></label>
 <label>${esc(t('capTitle'))}<input data-tsf="title" maxlength="140" value="${esc(f.title)}" placeholder="${esc(ttL(f.type))}"></label>
 <div class="tsgrid"><label>${esc(t('tsDate'))}<input type="date" data-tsf="date" value="${esc(f.date)}" required></label><label>${esc(t('tsStart'))}<input type="time" data-tsf="start" value="${esc(f.start)}"></label><label>${esc(t('tsEnd'))}<input type="time" data-tsf="end" value="${esc(f.end)}"></label></div>
 <div class="tsgrid2"><label>${esc(t('tsPlace'))}<input data-tsf="place" maxlength="120" value="${esc(f.place)}" placeholder="${esc(t('tsPlaceH'))}"></label><label>${esc(t('tsTrainer'))}<input data-tsf="trainer" maxlength="120" value="${esc(f.trainer)}" placeholder="${esc(t('tsTrainerH'))}"></label></div>
 <label>${esc(t('tsValidL'))}<input data-tsf="valid" inputmode="numeric" maxlength="3" value="${esc(f.valid)}" placeholder="${esc(tt.valid?t('trValidM').replace('{n}',tt.valid):t('trNoExp'))}"></label>
 <label>${esc(t('tsNotes'))}<textarea data-tsf="notes" rows="2" maxlength="1000" placeholder="${esc(t('tsNotesH'))}">${esc(f.notes)}</textarea></label>
 <div><div class="tsinvh"><b>${esc(t('tsInvL'))}</b> <span class="mute small">${esc(nt('tsInvCount',f.invited.length))}</span><span style="flex:1"></span><button type="button" class="btn s plain" data-act="tsinv" data-v="due">${esc(t('tsInvDue').replace('{n}',shown.filter(due).length))}</button><button type="button" class="btn s plain" data-act="tsinv" data-v="all">${esc(t('tsInvAll'))}</button><button type="button" class="btn s plain" data-act="tsinv" data-v="none">${esc(t('tsInvNone'))}</button></div>
 <div class="filters" style="margin:6px 0"><select data-tsf="svc" aria-label="${esc(t('trSvc'))}">${opt('',t('trAllSvc'),!f.svc)}${svcs.map(s=>opt(s,s,f.svc===s)).join('')}</select></div>
 <div class="group tsinv">${shown.map(e=>`<label class="row inline tsck"><span><input type="checkbox" data-tsinv="${esc(e.id)}"${f.invited.includes(e.id)?' checked':''}> <b>${esc(e.name)}</b> <span class="small mute">${esc([e.hr?.poste,e.hr?.service,hq?resShort(e.residenceId):''].filter(Boolean).join(' · '))}</span></span>${badge(e)}</label>`).join('')||`<div class="row"><span class="mute">${esc(t('trNone'))}</span></div>`}</div></div>
 <div class="filters" style="margin:0"><button class="btn p">${ic('horaire')}${esc(f.id?t('save'):t('tsCreate'))}</button></div></form>`,'wide')}
document.addEventListener('input',e=>{const el=e.target;if(!S.tsf)return;if(el.dataset?.tsf){const k=el.dataset.tsf;S.tsf[k]=el.value;if(k==='type'||k==='svc')render();return}if(el.dataset?.tsinv){const id=el.dataset.tsinv,L2=S.tsf.invited;S.tsf.invited=el.checked?[...new Set([...L2,id])]:L2.filter(x=>x!==id);const c=$('.tsinvh .small');if(c)c.textContent=nt('tsInvCount',S.tsf.invited.length)}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-act="tsinv"],[data-act="tsres"]');if(!b||!S.tsf)return;const f=S.tsf,u=me();
 if(b.dataset.act==='tsres'){const v=b.dataset.v;f.res=f.res.includes(v)?f.res.filter(x=>x!==v):[...f.res,v];const ok=new Set(S.data.users.filter(x=>!f.res.length||f.res.includes(x.residenceId)).map(x=>x.id));f.invited=f.invited.filter(x=>ok.has(x));render();return}
 const hq=u.role==='siege',tt=SC.ttype(f.type),td=today();const shown=S.data.users.filter(x=>x.role==='employe'&&(hq?(f.res.length?f.res.includes(x.residenceId):S.data.residences.some(r=>r.id===x.residenceId)):x.residenceId===u.residenceId)&&(!f.svc||x.hr?.service===f.svc));
 const v=b.dataset.v;if(v==='none'){const ids=new Set(shown.map(x=>x.id));f.invited=f.invited.filter(x=>!ids.has(x))}else{const add=v==='all'?shown:shown.filter(x=>{const s=SC.ttState(tt,x.hr,x.id,sessOfRes(x.residenceId).filter(s=>s.id!==f.id),td);return['exp','soon','todo'].includes(s.state)&&!s.next});f.invited=[...new Set([...f.invited,...add.map(x=>x.id)])]}render()});
document.addEventListener('submit',async e=>{const fm=e.target;if(fm.id!=='fTs')return;e.preventDefault();const f=S.tsf;if(!f.date)return toast(t('e_ts_date'));
 const body={type:f.type,title:f.title.trim(),date:f.date,start:f.start,end:f.end,place:f.place,trainer:f.trainer,valid:String(f.valid).trim(),notes:f.notes,invited:f.invited,residences:f.res};
 const ok=await write(()=>f.id?api('PUT','/api/training/sessions/'+f.id,body):api('POST','/api/training/sessions',body),f.id?t('saved'):t('tsCreated'));
 if(ok){const id=f.id;S.tsf=null;S.tsOpen=false;S.tcal=S.tcal||{m:f.date.slice(0,7),res:'',type:''};S.tcal.m=f.date.slice(0,7);if(id)S.tsSel=id;else document.body.classList.remove('dlg');render()}});

/* the employee: the sessions they are invited to and the ones they attended */
function myTrainSessions(u){const td=today(),ss=tSess();const next=ss.filter(s=>s.date>=td&&s.attendance[u.id]!=='absent').sort((a,b)=>(a.date+a.start).localeCompare(b.date+b.start));
 const done=ss.filter(s=>s.attendance[u.id]==='present').sort((a,b)=>b.date.localeCompare(a.date));if(!next.length&&!done.length)return'';
 const card=(s,past)=>{const tt=SC.ttype(s.type),m=s.valid!=null?s.valid:tt.valid,exp=past&&m?SC.addMonths(s.date,m):null;return`<div class="row inline tsrow" style="--tc:${tt.color}"><span class="tsdate"><b>${pd(s.date).getDate()}</b><span>${esc(pd(s.date).toLocaleDateString(loc(),{month:'short'}))}</span></span><span style="flex:1;min-width:0"><b>${esc(s.title)}</b><br><span class="small mute">${esc(past?[tsDay(s.date),exp?t(exp<td?'trExpOn':'trExpS').replace('{d}',tsDay(exp)):''].filter(Boolean).join(' · '):[pd(s.date).toLocaleDateString(loc(),{weekday:'long'}),tsTime(s),s.place].filter(Boolean).join(' · '))}</span>${!past&&s.notes?`<br><span class="small">${esc(s.notes)}</span>`:''}</span>${past?(k=>`<span class="chip tst-${k}">${esc(t({exp:'trExpired',soon:'trSoon',ok:'trOk'}[k]))}</span>`)(exp&&exp<td?'exp':exp&&exp<=SC.addDays(td,60)?'soon':'ok'):''}</div>`};
 return`${next.length?`<div class="gh">${ic('horaire')} ${esc(t('tsMineNext'))} <span class="mute">${next.length}</span></div><div class="group">${next.map(s=>card(s,false)).join('')}</div>`:''}
 ${done.length?`<div class="gh">${esc(t('tsMineDone'))} <span class="mute">${done.length}</span></div><div class="group">${done.map(s=>card(s,true)).join('')}</div>`:''}`}

Object.assign(D.fr,{calT:'Calendrier',synT:'Synthèse',calSub:'Les formations en salle et externes planifiées, et les présences.',synSub:'Registre de synthèse : où en est chaque employé pour chaque formation obligatoire. Cliquez sur un nom pour voir toutes ses formations.',
 tsNewT:'Planifier une formation',tsEditT:'Modifier la formation',trPlanned:'Prévue le {d}',trPlannedS:'Prévue',trTodo:'À faire',trExpired:'Expirée',trSoon:'Expire bientôt',trOk:'À jour',trExpOn:'expirée le {d}',trExpS:'exp. {d}',
 trKOk:'des formations obligatoires à jour',trKSoon:'expirent d’ici 60 jours',trKExp:'expirées',trKTodo:'jamais faites',trSvc:'Service',trAllSvc:'Tous les services',trState:'État',trAllSt:'Tous les états',trStBad:'À régler (expirée ou à faire)',trStSoon:'Expire bientôt',trStOk:'Tout est à jour',trSearch:'Chercher un employé ou un poste',
 trValidM:'Valide {n} mois',trSynFoot:'{n} employé(s). Une formation suivie compte à partir de la présence prise au calendrier.',trNone:'Aucun employé ne correspond.',trSynPrintT:'Registre de synthèse des formations',trPrintLegend:'Date de la dernière formation suivie, date d’expiration et prochaine formation prévue. « À faire » : formation obligatoire jamais suivie.',
 trFOk:'formations obligatoires à jour',trFCaps:'capsules visionnées',trFReq:'Formations obligatoires',trFDone:'Suivie le {d}',trNoExp:'sans expiration',trFNever:'Jamais suivie',trFNext:'Formations prévues',trFHist:'Historique de toutes ses formations',trFCapTodo:'Capsules pas encore vues',trFMissed:'Absences à une formation',
 trFDossier:'Dossier de l’employé',trFPrint:'Imprimer la fiche',trFPrintT:'Fiche de formation de l’employé',trFOpen:'Fiche de formation',trType:'Formation',trLast:'Dernière fois',trExp:'Expiration',trNext:'Prochaine',trNotReq:'Non requise',trAllTypes:'Toutes les formations',prevM:'Mois précédent',nextM:'Mois suivant',
 tsMonth:'Ce mois-ci',tsNoneM:'Aucune formation ce mois-ci.',tsUpcoming:'À venir',tsNone:'Aucune formation à venir.',tsTodoT:'Présences à prendre ({n}) :',tsPresentN:'{a}/{b} présents',tsInvitedN:'{n} invité(s)',tsNoAtt:'Présence à prendre',tsInvited:'Invité(e)',
 tsWhen:'Date',tsPlace:'Lieu',tsTrainer:'Formateur',tsValid:'Validité',tsBy:'Planifiée par',tsAttT:'Présences',tsInvT:'Employés invités',tsAbsentN:'{n} absent(s)',tsAllPresent:'Tous présents',tsAttLater:'Les présences se prennent le jour de la formation.',tsNobody:'Personne n’est invité.',
 tsKeep:'Des présences sont inscrites au registre : la formation ne peut plus être supprimée.',tsSavedAtt:'Présences inscrites au registre',tsPresent:'Présent(e)',tsAbsent:'Absent(e)',tsDate:'Date',tsStart:'Début',tsEnd:'Fin',tsPlaceH:'Ex. : salle polyvalente',tsTrainerH:'Ex. : formateur accrédité',
 tsValidL:'Validité en mois (avant de refaire la formation)',tsNotes:'Note aux employés',tsNotesH:'Ex. : apportez une tenue confortable.',tsInvL:'Employés invités',tsInvCount:'{n} choisi(s)',tsInvDue:'Ceux qui sont dus ({n})',tsInvAll:'Tous',tsInvNone:'Aucun',
 tsCreate:'Planifier et aviser les employés',tsCreated:'Formation planifiée : les employés invités sont avisés.',tsResH:'Aucune résidence choisie : toutes les résidences.',e_ts_date:'Choisissez une date.',e_ts_nobody:'Choisissez au moins un employé.',e_ts_future:'Les présences se prennent le jour de la formation.',e_ts_has_presence:'Des présences sont inscrites : impossible de supprimer.',
 tsMineNext:'Mes formations à venir',trKSee:'Voir les personnes concernées',trKT_ok:'Formations obligatoires à jour',trKT_soon:'Expirent d’ici 60 jours',trKT_exp:'Formations expirées',trKT_todo:'Formations jamais faites',trKOkH:'La part des employés à jour, pour chaque formation obligatoire.',trKOkOf:'{a} sur {b} employé(s) à jour',trKH_soon:'{n} formation(s) à refaire bientôt, par formation. Cliquez sur une personne pour voir sa fiche.',trKH_exp:'{n} formation(s) expirée(s), par formation. Cliquez sur une personne pour voir sa fiche.',trKH_todo:'{n} formation(s) obligatoire(s) jamais suivie(s), par formation. Cliquez sur une personne pour voir sa fiche.',trKPlan:'Planifier pour eux ({n})',trKNone:'Personne.',trSlideL:'Colonnes précédentes',trSlideR:'Voir les autres colonnes',tsMineDone:'Formations suivies',rk_session:'Formation suivie',
 a_ts_new:'a planifié la formation {title} le {date}',a_ts_update:'a modifié la formation {title} du {date}',a_ts_delete:'a annulé la formation {title} du {date}',a_ts_presence:'a pris les présences de la formation {title} du {date}'});
Object.assign(D.en,{calT:'Calendar',synT:'Summary',calSub:'Planned classroom and external trainings, and attendance.',synSub:'Summary register: where each employee stands for each required training. Click a name to see all their training.',
 tsNewT:'Plan a training',tsEditT:'Edit the training',trPlanned:'Planned {d}',trPlannedS:'Planned',trTodo:'To do',trExpired:'Expired',trSoon:'Expires soon',trOk:'Up to date',trExpOn:'expired {d}',trExpS:'exp. {d}',
 trKOk:'of required trainings up to date',trKSoon:'expire within 60 days',trKExp:'expired',trKTodo:'never done',trSvc:'Service',trAllSvc:'All services',trState:'Status',trAllSt:'All statuses',trStBad:'To fix (expired or to do)',trStSoon:'Expires soon',trStOk:'All up to date',trSearch:'Search an employee or job',
 trValidM:'Valid {n} months',trSynFoot:'{n} employee(s). A training counts once attendance is taken in the calendar.',trNone:'No employee matches.',trSynPrintT:'Training summary register',trPrintLegend:'Date of the last training attended, expiry date and next planned training. "To do": required training never attended.',
 trFOk:'required trainings up to date',trFCaps:'capsules watched',trFReq:'Required trainings',trFDone:'Attended {d}',trNoExp:'no expiry',trFNever:'Never attended',trFNext:'Planned trainings',trFHist:'History of all their training',trFCapTodo:'Capsules not watched yet',trFMissed:'Missed trainings',
 trFDossier:'Employee file',trFPrint:'Print the record',trFPrintT:'Employee training record',trFOpen:'Training record',trType:'Training',trLast:'Last time',trExp:'Expiry',trNext:'Next',trNotReq:'Not required',trAllTypes:'All trainings',prevM:'Previous month',nextM:'Next month',
 tsMonth:'This month',tsNoneM:'No training this month.',tsUpcoming:'Upcoming',tsNone:'No upcoming training.',tsTodoT:'Attendance to take ({n}):',tsPresentN:'{a}/{b} present',tsInvitedN:'{n} invited',tsNoAtt:'Attendance to take',tsInvited:'Invited',
 tsWhen:'Date',tsPlace:'Place',tsTrainer:'Trainer',tsValid:'Validity',tsBy:'Planned by',tsAttT:'Attendance',tsInvT:'Invited employees',tsAbsentN:'{n} absent',tsAllPresent:'All present',tsAttLater:'Attendance is taken on the day of the training.',tsNobody:'Nobody is invited.',
 tsKeep:'Attendance is in the register: the training can no longer be deleted.',tsSavedAtt:'Attendance written to the register',tsPresent:'Present',tsAbsent:'Absent',tsDate:'Date',tsStart:'Start',tsEnd:'End',tsPlaceH:'E.g. multipurpose room',tsTrainerH:'E.g. accredited trainer',
 tsValidL:'Validity in months (before a refresher)',tsNotes:'Note to employees',tsNotesH:'E.g. wear comfortable clothes.',tsInvL:'Invited employees',tsInvCount:'{n} chosen',tsInvDue:'Those who are due ({n})',tsInvAll:'All',tsInvNone:'None',
 tsCreate:'Plan and notify employees',tsCreated:'Training planned: invited employees are notified.',tsResH:'No residence chosen: every residence.',e_ts_date:'Choose a date.',e_ts_nobody:'Choose at least one employee.',e_ts_future:'Attendance is taken on the day of the training.',e_ts_has_presence:'Attendance is recorded: it cannot be deleted.',
 tsMineNext:'My upcoming trainings',trKSee:'See the people concerned',trKT_ok:'Required trainings up to date',trKT_soon:'Expiring within 60 days',trKT_exp:'Expired trainings',trKT_todo:'Trainings never done',trKOkH:'The share of employees up to date, for each required training.',trKOkOf:'{a} of {b} employee(s) up to date',trKH_soon:'{n} training(s) to renew soon, by training. Click a person to see their record.',trKH_exp:'{n} expired training(s), by training. Click a person to see their record.',trKH_todo:'{n} required training(s) never attended, by training. Click a person to see their record.',trKPlan:'Plan it for them ({n})',trKNone:'Nobody.',trSlideL:'Previous columns',trSlideR:'See the other columns',tsMineDone:'Trainings attended',rk_session:'Training attended',
 tt_rcr:'CPR and general first aid',tt_pdsb:'PDSB: safe patient handling',tt_aprpa:'Basic training for attendants in seniors’ residences',tt_meds:'Medication administration (delegated acts)',tt_maltr:'Preventing mistreatment of seniors',tt_feu:'Fire safety and evacuation drill',tt_pci:'Infection prevention and control (classroom)',tt_autre:'Other training',
 tts_rcr:'CPR / First aid',tts_pdsb:'PDSB',tts_aprpa:'Attendant basics',tts_meds:'Medication',tts_maltr:'Mistreatment',tts_feu:'Fire',tts_pci:'IPC',tts_autre:'Other',
 a_ts_new:'planned the training {title} on {date}',a_ts_update:'changed the training {title} on {date}',a_ts_delete:'cancelled the training {title} on {date}',a_ts_presence:'took attendance for {title} on {date}'});

/* in an employee's file: hiring file, leave bank, training */
function dossierExtra(x,u){const hr=x.hr||{},o=hr.onb||{},staff=['directeur','agente_admin'].includes(u.role);const td=today();const bal=SC.leaveBalance(hrDocs(),x.id,hr.bank,+td.slice(0,4));
 const caps=train().caps.filter(c=>SC.capFor(c,hr)),w=train().watched?.[x.id]||{};
 return`<div class="gh">${esc(t('onbT'))} <span class="mute">${SC.onbCount(hr)}/${SC.ONB.length}</span>${SC.ready(hr)?` <span class="chip" style="color:var(--ok)">${esc(t('onbReadyS'))}</span>`:` <span class="chip" style="color:var(--danger)">${esc(t('onbNotReadyS'))}</span>`}</div>
 <div class="group">${SC.ONB.map(k=>`<div class="row inline"><span><b>${esc(t('onb_'+k))}</b><br><span class="small mute">${o[k]?.at?esc(tsShort(o[k].at))+(o[k].paper?' · '+esc(t('onbPaperBy').replace('{n}',o[k].by||'')):''):esc(t('onbMissing'))}${k==='urgence'&&o[k]?.nom?' · '+esc(o[k].nom+' ('+o[k].lien+') '+o[k].tel):''}</span></span><span class="filters" style="margin:0;flex-wrap:nowrap">${k==='cheque'&&o[k]?.file?`<a class="btn s" href="/api/files/${esc(o[k].file)}" target="_blank" rel="noopener">${esc(t('viewB'))}</a>`:''}${o[k]?.at?ic('check'):staff?`<button class="btn s" data-act="onbpaper" data-u="${esc(x.id)}" data-v="${k}">${esc(t('onbPaperBtn'))}</button>`:''}</span></div>`).join('')}</div>
 <div class="gh">${esc(t('myBank').replace('{y}',td.slice(0,4)))}</div>${bankHtml(bal)}
 ${staff?`<form class="bankf" id="fBank" data-u="${esc(x.id)}"><label>${esc(t('bank_vac'))}<input name="vac" inputmode="decimal" value="${esc(String(bal.bank.vac).replace('.',','))}"></label><label>${esc(t('bank_mal'))}<input name="mal" inputmode="decimal" value="${esc(String(bal.bank.mal).replace('.',','))}"></label><button class="btn s">${esc(t('save'))}</button></form>`:''}
 <div class="gh flexgh">${esc(t('training'))} <span class="mute">${caps.filter(c=>w[c.id]).length}/${caps.length}</span><button class="btn s plain" data-act="tfiche" data-id="${esc(x.id)}" style="margin-left:auto;text-transform:none;letter-spacing:0">${esc(t('trFOpen'))}${ic('next')}</button></div><div class="group">${caps.map(c=>`<div class="row inline"><span>${esc(c.title)}${(c.locks||[]).length?`<br><span class="small mute">${esc(t('requiredFor').replace('{w}',c.locks.map(k=>t('lock_'+k)).join(', ')))}</span>`:''}</span>${w[c.id]?`<span class="small okt">${ic('check')}${esc(tsShort(w[c.id]))}</span>`:`<span class="small" style="color:var(--warn)">${esc(t('notWatched'))}</span>`}</div>`).join('')||`<div class="row"><span class="mute">${esc(t('hNoData'))}</span></div>`}</div>`}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-act="onbpaper"]');if(!b)return;if(!b.dataset.armed){b.dataset.armed='1';b.textContent=t('sure');setTimeout(()=>{if(b.isConnected){delete b.dataset.armed;b.textContent=t('onbPaperBtn')}},3500);return}
 await write(()=>api('POST',`/api/onboard/${b.dataset.u}/${b.dataset.v}/paper`),t('onbSaved'))});
document.addEventListener('submit',async e=>{const f=e.target;if(f.id!=='fBank')return;e.preventDefault();const fd=new FormData(f);await write(()=>api('PUT','/api/hr/bank/'+f.dataset.u,{vac:String(fd.get('vac')).replace(',','.'),mal:String(fd.get('mal')).replace(',','.')}),t('saved'))});

/* on an absence request: exact time it was received, the other requests for the same days (seniority), the balance;
   on a shift swap: what the schedule checks say about the two moves */
function vHLocked(m,u){m.innerHTML=`<div class="hlock"><div class="hlock-ic">${ic('lock')}</div><h1>${esc(t('hLockT'))}</h1><p class="sub">${esc(t('hLockSub'))}</p>
 <ul class="hlock-l">${['hLock1','hLock2','hLock3','hLock4','hLock5'].map(k=>`<li>${ic('check')} ${esc(t(k))}</li>`).join('')}</ul>
 <p class="small mute">${esc(t(u.role==='employe'?'hLockEmp':'hLockH'))}</p>${navAll(u).some(x=>x[0]==='formation')?`<button class="btn" data-act="go" data-v="formation">${esc(t('hLockTrain'))}</button>`:''}</div>`}
function hrSchedInfo(d,u){const v=d.values||{};
 if(d.type==='jaune'&&v.du){const others=hrDocs().filter(x=>x.type==='jaune'&&x.id!==d.id&&(x.values?.du||'')<=(v.au||v.du)&&(x.values?.au||x.values?.du||'')>=v.du&&!['retourne'].includes(x.status)&&x.values?.decision!=='Refusée');
  const all=[d,...others].sort((a,b)=>new Date(a.createdAt)-new Date(b.createdAt));const rank=all.indexOf(d)+1;const emp=byId('users',d.employeeId);
  const bal=emp&&u.role!=='employe'?SC.leaveBalance(hrDocs(),d.employeeId,emp.hr?.bank,+String(v.du).slice(0,4)):u.role==='employe'?SC.leaveBalance(hrDocs(),u.id,u.hr?.bank,+String(v.du).slice(0,4)):null;
  const shOn=sched().shifts.filter(s=>s.userId===d.employeeId&&s.date>=v.du&&s.date<=(v.au||v.du)&&s.status!=='absent');
  return`<div class="card rv-act schinfo"><p class="small mute" style="margin:0">${esc(t('rcvdAt'))}</p><p style="margin:2px 0 0"><b>${esc(tsFull(d.createdAt))}</b></p>
  ${u.role!=='employe'&&others.length?`<p class="small" style="margin:10px 0 4px"><b>${esc(t('samePeriod').replace('{n}',others.length))}</b> ${esc(t('rankH'))}</p><ol class="rankl">${all.map(x=>`<li${x.id===d.id?' class="me"':''}><b>${esc(byId('users',x.employeeId)?.name||x.empName)}</b> · ${esc(byId('users',x.employeeId)?.poste||'')} · <span class="small">${esc(tsFull(x.createdAt))}</span>${x.id===d.id?'':` <button class="btn s plain" data-act="hropen" data-id="${esc(x.id)}">${esc(t('viewB'))}</button>`}</li>`).join('')}</ol><p class="small mute" style="margin:0">${esc(t('rankIs').replace('{n}',rank))}</p>`:''}
  ${bal?`<div style="margin-top:10px">${bankHtml(bal)}</div>`:''}
  ${u.role!=='employe'&&shOn.length&&v.decision!=='Refusée'?`<p class="note" style="margin:10px 0 0">${ic('alert')} ${esc(t('lvHasShifts').replace('{n}',shOn.length))} ${esc(shOn.map(s=>fdShort(s.date)+' '+qL(s.quart).toLowerCase()).join(', '))}</p>`:''}</div>`}
 if(d.type==='echange'&&u.role!=='employe'&&v.dem_prevu&&!hLocked()){const q=s=>String(s||'').toLowerCase();const moves=[[d.employeeId,v.dem_prevu,q(v.dem_prevu_q),d.repId],[d.repId,v.rem_prevu,q(v.rem_prevu_q),d.employeeId]];
  const rows=moves.map(([from,date,quart,to])=>{if(!from||!to||!date||!SC.QUARTS.includes(quart))return'';const s=sched().shifts.find(x=>x.userId===from&&x.date===date&&x.quart===quart&&x.status!=='absent');
   const ck=SC.checkShift({id:s?.id||'-',userId:to,date,quart,tasks:s?.tasks||[]},{...shCtx(to),shifts:sched().shifts.filter(x=>x.id!==s?.id)});
   return`<div style="margin-top:8px"><b>${esc(uname(to))}</b> · ${esc(fdShort(date))} ${esc(qL(quart).toLowerCase())}${s?'':` <span class="small" style="color:var(--warn)">${esc(t('swapNoShift').replace('{n}',uname(from)))}</span>`}${chkList(ck)}</div>`}).join('');
  return`<div class="card rv-act schinfo"><h2 class="rv-t">${esc(t('swapCheckT'))}</h2><p class="small mute" style="margin:0">${esc(t('swapCheckH'))}</p>${rows}</div>`}
 return''}
document.addEventListener('change',async e=>{const c=e.target.closest('[data-feat]');if(!c)return;await write(()=>api('PUT',`/api/residences/${c.dataset.feat}/features`,{horaire:c.checked}),t(c.checked?'featOn':'featOff'));if(S.view==='residences')render()});
Object.assign(D.fr,{rpGen:'Générale',rpSoins:'Soins',av_dispo:'Disponible',av_appel:'Sur appel',av_non:'Pas disponible',av_x:'Dispo inconnue',av_ts:'accepte le TS',rpMore:'Tous…',rpWho:'Qui appeler ?',
 rpSignedT:'Signé par {n}, {t}',rpSign:'Signer',rpSignSure:'Confirmer',rpSignedOk:'Signature inscrite.',rpOpen:'À combler',rpFdsOnly:'Fin de semaine seulement',rpSemOnly:'Semaine seulement',rpAgency:'Agence',rpCont:'Contingence',
 rpTitle:'{s} · Répartition',rpResp:'Responsables bâtisse',rpPrev:'Jour précédent',rpNext:'Jour suivant',rpDate:'Date',rpSheet:'Répartition',rpWeek:'Semaine',
 rpToFill:'{n} poste(s) à combler',rpOpenN:'{n} sans personne',rpAbsN:'{n} absence(s)',rpToFillH:'les personnes à appeler sont sur la ligne',rpAllHeld:'Tous les postes sont tenus',rpAllHeldH:'Personne à remplacer sur cette feuille.',
 rpAgN:'Agence : {n} poste(s)',rpAgNH:'{p} planifié(s), {np} non planifié(s)',rpAgNone:'Aucun remplacement d’agence.',rpSigN:'Signatures {a} sur {b}',rpSigNH:'Les employés signent à leur arrivée, sur leur téléphone ou ici.',
 rpLoose:'{n} quart(s) hors de la répartition',rpLooseH:'Ajoutés depuis la semaine : choisissez leur poste.',rpPlace:'Placer sur…',
 rpServices:'Services',rpSoinsU:'SOINS',rpRegular:'Horaire régulier',rpInternal:'Remplacement absence interne',rpMark:'Mettre un X',rpAgencyRep:'Remplacement agence',rpReq:'Signature du requérant',
 rpServ:'Services',rpFloor:'Horaire / étage',rpEmp:'Nom employé',rpSig:'Signature',rpRepName:'Nom remplaçant',rpRepSig:'Signature du remplaçant',rpEmpSig:'Nom employé · signature',rpRepNameSig:'Nom remplaçant · signature',rpAgNameSig:'Remplaçant agence, agence · signature',rpAgP:'AG planifié',rpAgNP:'AG non planif.',rpAgName:'Nom du remplaçant agence',rpAgAgency:'Nom de l’agence',rpAgSig:'Signature remplaçant agence',
 rpAjouts:'Ajouts temporaires',rpAjAdd:'Ajout',rpAjName:'Nom personne en ajout (incluant agence)',rpAjHours:'Heures',rpAjPoste:'# chambre - poste - nom du résident',rpAjPosteH:'ex. 1/1 ch. 412',rpAjSiAg:'Si agence',rpAjMotif:'Accompagnement - formation - orientation - urgence',
 rpAjRh:'Rehaussement',rpAjRhNo:'Aucun',rpAjRhI:'Rehaussement interne',rpAjRhA:'Rehaussement avec agence',rpAjAgency:'Nom de l’agence',rpAgencyS:'agence',rpAjNone:'Aucun ajout sur cette feuille.',rpAjInt:'Employé(e) de la résidence',rpAjAg:'Personne d’agence',rpAjPick:'Choisir…',
 mo_acc_ri:'Accompagnement RI-RPA',mo_acc_chsld:'Accompagnement CHSLD',mo_formation:'Formation',mo_orientation:'Orientation',mo_urgence:'Urgence (éclosions, bris)',
 rpCnesst:'CNESST · assignation temporaire',rpCnesstH:'Personne en assignation temporaire, son poste et ses heures.',rpCnName:'Nom de la personne',rpCnPoste:'Poste et heures',rpCnAdd:'Ajouter',rpNotes:'Notes explicatives',rpNotesH:'Ce que l’équipe suivante doit savoir.',
 rpRecRepl:'Remplacer l’absence',rpRecReg:'Combler le poste',rpReplaces:'Remplace {n}',rpAgPL:'AG planifié',rpAgNPL:'AG non planifié',rpAgSent:'Personnel d’agence affecté à la résidence ce jour-là',rpAgUsed:'Déjà sur un autre poste de cette date',
 rpAgSigned:'Le remplaçant a signé à son arrivée',rpAgDel:'Retirer',rpAgRemoved:'Remplacement d’agence retiré.',rpAgSaved:'Remplacement d’agence inscrit.',rpAjSaved:'Ajout inscrit.',rpContOn:'Poste en contingence.',rpContOff:'Contingence retirée.',
 rpKindRepl:'remplacement',rpKindReg:'poste régulier',e_slot_taken:'Ce poste est déjà tenu à cette date.',e_shift_slot:'Ce poste n’existe pas sur la feuille de ce quart.',e_sign_day:'On signe seulement le jour du quart.',
 mySign:'Signer mon arrivée',slLines:'Lignes de la feuille de répartition',slLinesH:'Les postes de chaque feuille, comme sur votre fichier Excel.',slEdit:'Modifier les lignes',slWho:'Qui peut tenir le poste',slWhen:'Quand',slManager:'Cadre (jamais à combler)',slAdd:'Ajouter une ligne',slReset:'Revenir au modèle',slw_all:'Tous les jours',slw_fds:'Fin de semaine (FDS)',slw_sem:'Semaine seulement',mySigned:'Arrivée signée à {t}',mySignedOk:'Arrivée signée.'});
Object.assign(D.en,{rpGen:'General',rpSoins:'Care',av_dispo:'Available',av_appel:'On call',av_non:'Not available',av_x:'Availability unknown',av_ts:'accepts overtime',rpMore:'All…',rpWho:'Who to call?',
 rpSignedT:'Signed by {n}, {t}',rpSign:'Sign',rpSignSure:'Confirm',rpSignedOk:'Signature recorded.',rpOpen:'To fill',rpFdsOnly:'Weekends only',rpSemOnly:'Weekdays only',rpAgency:'Agency',rpCont:'Contingency',
 rpTitle:'{s} · Staffing sheet',rpResp:'Building managers',rpPrev:'Previous day',rpNext:'Next day',rpDate:'Date',rpSheet:'Staffing sheet',rpWeek:'Week',
 rpToFill:'{n} post(s) to fill',rpOpenN:'{n} with nobody',rpAbsN:'{n} absence(s)',rpToFillH:'the people to call are on the line',rpAllHeld:'Every post is held',rpAllHeldH:'Nobody to replace on this sheet.',
 rpAgN:'Agency: {n} post(s)',rpAgNH:'{p} planned, {np} unplanned',rpAgNone:'No agency replacement.',rpSigN:'Signatures {a} of {b}',rpSigNH:'Employees sign in on arrival, on their phone or here.',
 rpLoose:'{n} shift(s) not on the sheet',rpLooseH:'Added from the week: pick their post.',rpPlace:'Put on…',
 rpServices:'Services',rpSoinsU:'CARE',rpRegular:'Regular schedule',rpInternal:'Internal replacement',rpMark:'Mark with an X',rpAgencyRep:'Agency replacement',rpReq:'Requester’s signature',
 rpServ:'Services',rpFloor:'Schedule / floor',rpEmp:'Employee',rpSig:'Signature',rpRepName:'Replacement',rpRepSig:'Replacement’s signature',rpEmpSig:'Employee · signature',rpRepNameSig:'Replacement · signature',rpAgNameSig:'Agency replacement, agency · signature',rpAgP:'AG planned',rpAgNP:'AG unplanned',rpAgName:'Agency replacement',rpAgAgency:'Agency',rpAgSig:'Agency replacement’s signature',
 rpAjouts:'Temporary additions',rpAjAdd:'Addition',rpAjName:'Person added (agency included)',rpAjHours:'Hours',rpAjPoste:'# room - post - resident',rpAjPosteH:'e.g. 1:1 room 412',rpAjSiAg:'If agency',rpAjMotif:'Accompaniment - training - orientation - emergency',
 rpAjRh:'Added staffing',rpAjRhNo:'None',rpAjRhI:'Internal',rpAjRhA:'With an agency',rpAjAgency:'Agency',rpAgencyS:'agency',rpAjNone:'No addition on this sheet.',rpAjInt:'Residence employee',rpAjAg:'Agency person',rpAjPick:'Pick…',
 mo_acc_ri:'RI-RPA accompaniment',mo_acc_chsld:'CHSLD accompaniment',mo_formation:'Training',mo_orientation:'Orientation',mo_urgence:'Emergency (outbreaks, breakdowns)',
 rpCnesst:'CNESST · temporary assignment',rpCnesstH:'Person on temporary assignment, their post and hours.',rpCnName:'Person’s name',rpCnPoste:'Post and hours',rpCnAdd:'Add',rpNotes:'Explanatory notes',rpNotesH:'What the next team needs to know.',
 rpRecRepl:'Replace the absence',rpRecReg:'Fill the post',rpReplaces:'Replaces {n}',rpAgPL:'AG planned',rpAgNPL:'AG unplanned',rpAgSent:'Agency staff assigned to the residence that day',rpAgUsed:'Already on another post that day',
 rpAgSigned:'The replacement signed in on arrival',rpAgDel:'Remove',rpAgRemoved:'Agency replacement removed.',rpAgSaved:'Agency replacement saved.',rpAjSaved:'Addition saved.',rpContOn:'Post set to contingency.',rpContOff:'Contingency removed.',
 rpKindRepl:'replacement',rpKindReg:'regular post',e_slot_taken:'This post is already held on that date.',e_shift_slot:'This post is not on that shift’s sheet.',e_sign_day:'You can only sign in on the day of the shift.',
 mySign:'Sign in on arrival',slLines:'Staffing sheet lines',slLinesH:'The posts of each sheet, as in your Excel file.',slEdit:'Edit the lines',slWho:'Who can hold the post',slWhen:'When',slManager:'Manager (never to fill)',slAdd:'Add a line',slReset:'Back to the template',slw_all:'Every day',slw_fds:'Weekends (FDS)',slw_sem:'Weekdays only',mySigned:'Signed in at {t}',mySignedOk:'Signed in.'});
const PPT={ppResp:'RESPONSABLES BÂTISSE',ppPeriod:'Période/Jour:',ppRepart:'RÉPARTITION',ppSoins:'SOINS',ppRegular:'HORAIRE RÉGULIER',ppCont:'CONTINGENCE',ppInternal:'REMPLACEMENT ABSENCE INTERNE',ppMark:'METTRE UN X',ppAgency:'REMPLACEMENT AGENCE',ppReq:'SIGNATURE DU REQUÉRANT',
 ppServices:'Services',ppQuart:'Quart',ppFloor:'Horaire/étage',ppEmp:'NOM EMPLOYÉ',ppSig:'SIGNATURE',ppRepName:'NOM REMPLAÇANT',ppRepSig:'SIGNATURE DU REMPLAÇANT',ppAgP:'AG PLANIFIÉ',ppAgNP:'AG NON PLANIF',ppAgName:'NOM DU REMPLAÇANT AGENCE',ppAgAgency:'NOM DE L’AGENCE',ppAgSig:'SIGNATURE DU REMPLAÇANT AGENCE',
 ppAjouts:'Ajouts temporaires',ppAjName:'NOM PERSONNE EN AJOUT (incluant nom agence)',ppAjNameG:'NOM PERSONNE EN AJOUT (incluant agence)',ppHeures:'Heures',ppChambre:'# chambre -poste - Nom du résident',ppAjPosteH:'POSTE ET HEURE',ppSiAg:'SI AGENCE',ppAjMotifs:'ACCOMPAGNEMENT RI - FORMATION - ORIENTATION - URGENCE(ÉCLOSIONS-BRIS-)',
 ppRhI:'REHAUSSEMENT INTERNE',ppRhA:'REHAUSSEMENT AVEC AGENCE',ppAjAg:'INSCRIRE NOM AGENCE',ppCnesst:'CNESST - ASSIGNATION TEMPORAIRE',ppCnName:'NOM PERSONNE EN ASSIGNATION TEMPORAIRE',ppCnPoste:'POSTE & HEURE',ppNotes:'NOTES EXPLICATIVES',
 pmo_acc_ri:'ACCOMPAGNEMENT RI',pmo_acc_chsld:'ACCOMPAGNEMENT CHSLD',pmo_formation:'FORMATION',pmo_orientation:'ORIENTATION',pmo_urgence:'URGENCE'};
// the printed sheet stays in French, like the paper one, whatever the screen language
Object.assign(D.fr,PPT);Object.assign(D.en,PPT);
Object.assign(D.fr,{av_tsS:'TS ok',rpNobody:'Personne de disponible sans avertissement : voir « Tous ».',rpHowInt:'Remplacement interne',rpStRep:'Remplacé',rpStOk:'Tenu',rpStMgr:'Cadre',rpStFds:'FDS seulement',rpStSem:'Semaine seulement',rpStAbs:'Absence',
 rpNewEmpty:'Nouvelle répartition vide',rpNew:'Nouvelle répartition',rpNewDate:'Date de la feuille',rpNewStart:'Commencer avec',rpNewCopy:'Copie d’une autre journée',rpNewBlank:'Feuille vide',rpNewFrom:'Journée à copier',rpNewFromH:'{n} poste(s) tenus ce jour-là. Chaque personne garde son poste si elle est libre et que toutes les vérifications passent (congés, dossier, formation, heures, repos) ; sinon le poste reste vide.',rpNewResp:'Copier aussi les responsables bâtisse',rpNewBlankH:'Tous les postes partent vides. Tapez un nom dans chaque case ou prenez la personne suggérée.',rpNewCopyBtn:'Créer la feuille',rpNewBlankBtn:'Ouvrir la feuille vide',rpNewHas:'{n} poste(s) déjà remplis à cette date : ils restent tels quels.',rpNewDone:'{n} poste(s) remplis pour le {d}.',rpNewSkip:'{n} poste(s) laissés vides',rpNewSkipH:'Ces postes sont en rouge sur la feuille, avec les personnes à appeler.',rpNewOpen:'Ouvrir la feuille',rpNewBlankOk:'Feuille vide : choisissez une personne par poste.',rpSkip_gone:'N’est plus à la résidence',rpSkip_taken:'Poste déjà rempli',rpSkip_busy:'Déjà au travail ce jour-là',rpSkip_shift_warn:'Avertissement à confirmer',rpSkip_shift_blocked:'Bloqué par une vérification',rpLineIns:'Ajouter une ligne en dessous',rpLineAdd:'Ajouter un poste',rpLineAdded:'Ligne ajoutée',rpNoEmp:'Aucun employé à ce nom.',rpUnfold:'Afficher l’en-tête',rpFold:'Réduire l’en-tête',rpReplace:'Remplacer',rpLeave:'Laisser en contingence',rpPrint:'Imprimer',rpPrintAll:'Imprimer les 4 feuilles',rpHeldN:'{a} postes tenus sur {b}',rpAgNH2:'{n} par agence, dont {np} non planifié(s)',rpToFillH2:'Les personnes proposées sont disponibles selon leur feuille orange et passent les vérifications (congés, dossier, formation, heures, repos).',
 rpState:'État',rpPost:'Poste',rpRepCol:'Remplacement'});
Object.assign(D.en,{av_tsS:'OT ok',rpNobody:'Nobody free without a warning: see “All”.',rpHowInt:'Internal replacement',rpStRep:'Replaced',rpStOk:'Held',rpStMgr:'Manager',rpStFds:'Weekends only',rpStSem:'Weekdays only',rpStAbs:'Absence',
 rpNewEmpty:'New empty répartition',rpNew:'New répartition',rpNewDate:'Date of the sheet',rpNewStart:'Start from',rpNewCopy:'A copy of another day',rpNewBlank:'An empty sheet',rpNewFrom:'Day to copy',rpNewFromH:'{n} post(s) held that day. Each person keeps their post if they are free and every check passes (leave, file, training, hours, rest); otherwise the post stays empty.',rpNewResp:'Also copy the building managers',rpNewBlankH:'Every post starts empty. Type a name in each cell or take the suggested person.',rpNewCopyBtn:'Create the sheet',rpNewBlankBtn:'Open the empty sheet',rpNewHas:'{n} post(s) already filled on that date: they stay as they are.',rpNewDone:'{n} post(s) filled for {d}.',rpNewSkip:'{n} post(s) left empty',rpNewSkipH:'These posts are red on the sheet, with the people to call.',rpNewOpen:'Open the sheet',rpNewBlankOk:'Empty sheet: pick one person per post.',rpSkip_gone:'No longer at the residence',rpSkip_taken:'Post already filled',rpSkip_busy:'Already working that day',rpSkip_shift_warn:'Warning to confirm',rpSkip_shift_blocked:'Blocked by a check',rpLineIns:'Add a line below',rpLineAdd:'Add a post',rpLineAdded:'Line added',rpNoEmp:'No employee by that name.',rpUnfold:'Show the header',rpFold:'Collapse the header',rpReplace:'Replace',rpLeave:'Leave as contingency',rpPrint:'Print',rpPrintAll:'Print the 4 sheets',rpHeldN:'{a} of {b} posts held',rpAgNH2:'{n} by agency, {np} unplanned',rpToFillH2:'The people suggested are available on their feuille orange and pass the checks (leave, hiring file, training, hours, rest).',
 rpState:'Status',rpPost:'Post',rpRepCol:'Replacement'});
Object.assign(D.fr,{hLockT:'Module Horaire : option payante',hLockSub:'L’horaire, les quarts et les poinçons ne sont pas inclus dans votre forfait actuel. Ils peuvent être activés pour votre résidence.',
 hLock1:'Grille d’horaire par semaine, par quart et par poste',hLock2:'Congés approuvés verrouillés, dossier d’embauche et formations vérifiés avant chaque affectation',hLock3:'Alertes de temps supplémentaire (40 h) et de repos minimum',hLock4:'Ratios minimums par quart, cases en rouge et remplaçants proposés',hLock5:'Absences, échanges de quarts appliqués automatiquement et horaire mobile',
 hLockH:'Pour activer ce module, contactez l’administrateur de la plateforme.',hLockEmp:'L’horaire n’est pas encore offert dans Présence+ pour votre résidence.',hLockTrain:'Aller à la formation',featHor:'Module Horaire (payant)',featOn:'Module Horaire activé.',featOff:'Module Horaire désactivé.'});
Object.assign(D.en,{hLockT:'Schedule module: paid option',hLockSub:'The schedule, shifts and punches are not included in your current plan. They can be turned on for your residence.',
 hLock1:'Weekly schedule grid by shift and position',hLock2:'Approved leave locked, hiring file and training checked before each assignment',hLock3:'Overtime (40 h) and minimum rest alerts',hLock4:'Minimum ratios per shift, red slots and suggested replacements',hLock5:'Sick calls, shift swaps applied automatically and a mobile schedule',
 hLockH:'To turn this module on, contact the platform administrator.',hLockEmp:'The schedule is not offered in Présence+ for your residence yet.',hLockTrain:'Go to training',featHor:'Schedule module (paid)',featOn:'Schedule module turned on.',featOff:'Schedule module turned off.'});
Object.assign(D.fr,{horaire:'Horaire',sh_horaire:'Horaire',myShifts:'Mon horaire',training:'Formation',sh_training:'Formation',onbT:'Dossier d’embauche',sh_onboard:'Embauche',
 q_nuit:'Nuit',q_jour:'Jour',q_soir:'Soir',hAll:'Tous',hToday:'Aujourd’hui',hNoData:'Aucune donnée.',viewB:'Voir',employee:'Employé(e)',
 ck_conge:'Congé approuvé du {a} au {b} : ces dates sont verrouillées.',ck_conge_att:'Demande de congé en attente du {a} au {b}.',ck_dossier:'Dossier d’embauche incomplet ({n} sur {of}) : pas encore prêt(e) pour l’horaire.',
 ck_double:'Travaille déjà le quart de {q} le {d} : les heures se chevauchent.',ck_formation:'{w} : capsule obligatoire non visionnée ({c}).',ck_ts:'{h} cette semaine, au-delà de {m} h : {o} payées à taux et demi (1,5×).',
 ck_repos:'Seulement {h} de repos avec le quart de {q} du {d} (minimum {m} h).',ckBlock:'Bloqué :',ckWarn:'Attention :',ckOk:'Aucun problème : congés, dossier, formation, heures et repos sont conformes.',ckWarnS:'Avertissement',ckFree:'Disponible',ckTitle:'Vérifications',
 lock_nuit:'Quart de nuit',lock_meds:'Distribution des médicaments',lock_unite:'Unité spécialisée',lockS_nuit:'Nuit',lockS_meds:'Méd.',lockS_unite:'Unité',
 task_meds:'Distribution des médicaments',task_unite:'Unité spécialisée',task_meds_s:'Méd',task_unite_s:'U',tasks:'Tâches particulières',quart:'Quart',needsCap:'Capsule requise : {c}',
 hRules:'Règles',hShort:'{n} quart(s) sous le ratio minimum',hCovered:'Tous les quarts à venir respectent les ratios',hShortH:'Minimum : {r}',hSick:'Absences signalées ({n})',hOt:'Temps supplémentaire ({n})',hNotReady:'Dossiers d’embauche incomplets ({n})',
 otherJobs:'Autres postes',hFloor:'Plancher',hHours:'Heures',covMiss:'manque {n} {p}',covOk:'Ratio respecté',lvLocked:'Congé approuvé : dates verrouillées. Ouvrir la demande.',lvLockedS:'congé approuvé (verrouillé)',lvConge:'Congé',lv_vac:'Vacances',lv_mal:'Maladie',lv_parental:'Parental',lv_sociaux:'Congé social',lv_remun:'Congé payé',lv_sanssolde:'Sans solde',lv_ferie:'Férié',lv_banque:'Férié',lv_autre:'Congé',lv_paievac:'Vacances',
 lvPend:'Demande',lvPendT:'Demande de congé en attente',hAdd:'Ajouter un quart',bdgFile:'Dossier',bdgTrainT:'Formation manquante pour : {w}',abs_maladie:'Absent(e) : maladie',abs_absence:'Absent(e)',abs_autre:'Absent(e)',forcedT:'Accepté malgré un avertissement : {r}',swappedT:'Échange de quart approuvé',
 fillT:'Combler le quart',thisWeek:'cette semaine',fillNone:'Aucun employé de ce poste dans la résidence.',hEditT:'Modifier le quart',hAddT:'Ajouter un quart',absBackH:'Enregistrez pour remettre la personne au travail.',
 forceL:'Raison pour passer outre',forceH:'Ex. : remplacement de dernière minute, aucune autre personne disponible.',forceNeed:'Écrivez la raison pour passer outre l’avertissement.',markSick:'Absence (maladie)',sickSure:'Confirmer l’absence ?',sickDone:'Absence enregistrée : le quart est à combler.',
 blockedBtn:'Impossible : bloqué',forceBtn:'Enregistrer quand même',hSaved:'Quart modifié. L’employé(e) est avisé(e).',hAdded:'Quart ajouté. L’employé(e) est avisé(e).',
 rRatios:'Ratios minimaux par quart',rRatiosH:'Nombre minimum de personnes par poste. Un quart sous ce nombre est en rouge.',rLimits:'Heures et repos',rMax:'Heures par semaine avant le temps supplémentaire',rMaxH:'Semaine du dimanche au samedi. Au-delà : taux et demi.',rRest:'Repos minimum entre deux quarts (heures)',rRestH:'Un soir suivi d’un jour ne laisse que 8 h.',
 rTrain:'Formation manquante',rTrainH:'Nuit, médicaments, unité spécialisée',rBlock:'Bloquer',rWarn:'Avertir',rAlways:'Toujours bloqués : un congé approuvé, un dossier d’embauche incomplet, deux quarts qui se chevauchent.',rSaved:'Règles enregistrées',
 nextShift:'Prochain quart',changedB:'Modifié',noShift:'Aucun quart à venir pour le moment.',weekOf:'Semaine du {d}',lvMine:'Congé approuvé',lvMinePend:'Congé demandé (en attente)',off:'Repos',notPublished:'L’horaire de cette semaine n’est pas encore publié.',askSwap:'Demander un échange de ce quart',askSwapS:'Échanger',
 myBank:'Banque de congés {y}',swapH:'Un échange se fait avec la feuille mauve : votre collègue l’accepte, puis l’agente aux horaires l’approuve. L’horaire change seulement après son approbation.',
 bank_vac:'Vacances (jours)',bank_mal:'Maladie (jours)',bankLeft:'{u} pris sur {t}',bankPend:'{n} en attente',
 onbBanner:'Dossier d’embauche : {n} sur {of}',onbBannerH:'Complétez-le avant votre premier quart.',onb_urgence:'Personne à joindre en cas d’urgence',onb_impots:'Formulaires d’impôt',onb_confid:'Entente de confidentialité',onb_cheque:'Spécimen de chèque',
 onbH_urgence:'Nom, lien et téléphone',onbH_impots:'TD1 (fédéral) et TP-1015.3-V (Québec)',onbH_confid:'À lire et à signer',onbH_cheque:'Pour le dépôt direct de votre paie',onbDoneAt:'Fait le {d}',onbPaper:'reçu en papier',onbPaperBy:'reçu en papier par {n}',
 onbSign:'Signer l’entente',onbSend:'Envoyer',onbSave:'Enregistrer et continuer',onbSub:'Quatre étapes obligatoires avant votre premier quart.',onbReady:'Dossier complet : vous pouvez être inscrit(e) à l’horaire.',onbNotReady:'Prêt(e) pour l’horaire quand les 4 étapes sont faites.',
 onbNom:'Nom de la personne',onbLien:'Lien avec vous',onbTaxH:'Ces montants servent à calculer l’impôt retenu sur votre paie. Choisissez le montant personnel de base si vous n’avez pas d’autre crédit à déclarer.',onbTax_fed:'Fédéral',onbTax_qc:'Québec',
 onbBase:'Montant personnel de base seulement',onbOther:'J’ai d’autres crédits : montant total',onbAmt:'Montant total des crédits',onbAttest:'Je déclare que ces renseignements sont exacts et complets.',onbNeedAttest:'Cochez la déclaration.',
 onbChequeH:'Photo ou PDF d’un spécimen de chèque (ou du formulaire de dépôt direct de votre banque). Seules l’agente administrative et la direction peuvent l’ouvrir.',onbPick:'Choisir une photo ou un PDF',onbNeedFile:'Choisissez un fichier.',onbSaved:'Enregistré',
 onbReadyS:'Prêt(e) pour l’horaire',onbNotReadyS:'Incomplet',onbMissing:'Manquant',onbPaperBtn:'Reçu en papier',
 e_onb_big:'Le PDF dépasse 600 Ko : prenez plutôt une photo.',e_onb_cheque:'Fichier non valide : photo (JPEG, PNG) ou PDF.',e_onb_urgence:'Écrivez le nom, le lien et un numéro de téléphone.',e_onb_impots:'Indiquez les montants et cochez la déclaration.',
 trainSub:'Capsules par poste, capsules éclair et rappels obligatoires.',regSub:'Chaque capsule visionnée, politique signée et formulaire d’embauche, avec la date et l’heure exactes.',capsT:'Capsules',regT:'Registre',
 seenWho:'Voir qui l’a visionnée',seenOn:'Vue le {d}',seenBefore:'Vue avant le rappel ({d})',seenSince:'depuis le rappel du {d}',seenNo:'Pas encore vue · {n}',seenYes:'Vue · {n}',seenAll:'Tout le monde l’a vue.',seenNone:'Personne n’est visé par cette capsule.',pushesT:'Rappels obligatoires',pushBy:'Par {n}, {d}',seenBy:'Vue par {a} sur {b}',catalogT:'Capsules',requiredFor:'Requise pour : {w}',makeMust:'Rendre obligatoire',mustSure:'Envoyer à tous ?',mustDone:'Rappel obligatoire envoyé',
 capNew:'Nouvelle capsule éclair',capNewH:'Une erreur revient sur le plancher ? Écrivez un rappel de 60 secondes : la vidéo s’ajoutera plus tard.',capTitle:'Titre',capTitleH:'Ex. : Retrait des EPI',capBody:'Résumé (affiché sous la vidéo)',capBodyH:'Ce qui a été observé et la bonne façon de faire.',
 capIcon:'Vignette',capDur:'Durée',capFor:'Pour qui',capMust:'Obligatoire : à voir à la prochaine ouverture de l’application',capNote:'Note aux employés',capNoteH:'Ex. : Erreur observée deux fois cette semaine.',
 capPublishMust:'Publier et rendre obligatoire',capPublish:'Publier la capsule',capPushed:'Capsule publiée : les employés la verront à leur prochaine connexion.',capSaved:'Capsule publiée',e_cap_title:'Écrivez un titre.',capFlash:'Capsule éclair',
 watchedMsg:'Capsule inscrite à votre registre de formation',watchedOn:'Visionnée le {d}',myTrainSub:'Seulement les capsules de votre poste : {s}',kWatched:'visionnées',kTodo:'à voir',mustT:'Obligatoire',mustFrom:'Demandée par {n}, {d}',
 toWatch:'À voir',watchedT:'Visionnées',onlyMine:'Les capsules des autres postes ne vous sont pas présentées.',videoSoon:'Aperçu : la vidéo de cette capsule sera ajoutée prochainement.',watchAgain:'Revoir et inscrire',iWatched:'J’ai visionné la capsule',
 mustGateT:'Capsule obligatoire',mustGateH:'La direction vous demande de voir cette capsule avant de continuer. Elle dure environ une minute.',
 allEmps:'Tous les employés',allTypes:'Tous les types',rk_capsule:'Capsule visionnée',rk_policy:'Politique signée',rk_onboard:'Dossier d’embauche',exportCsv:'Exporter (CSV)',regWhen:'Date et heure',regWhat:'Élément',regBy:'Inscrit par',regSelf:'l’employé(e)',
 regCount:'{n} inscription(s)',regPrintT:'Registre de formation et des politiques signées',regPrinted:'Imprimé le {d}',regNone:'Aucune inscription.',notWatched:'Pas encore vue',
 rcvdAt:'Demande reçue le',samePeriod:'{n} autre(s) demande(s) pour les mêmes jours',rankH:'dans l’ordre de réception :',rankIs:'Cette demande est la {n}e reçue. Appliquez vos règles d’ancienneté.',lvHasShifts:'{n} quart(s) déjà à l’horaire pendant ce congé :',
 swapCheckT:'Vérification de l’horaire',swapCheckH:'Si vous approuvez, les deux quarts changent de personne à l’horaire.',swapNoShift:'(aucun quart de {n} à cette date à l’horaire)',
 e_shift_blocked:'Impossible : une règle bloque ce quart.',e_shift_warn:'Écrivez la raison pour passer outre l’avertissement.',e_shift_emp:'Choisissez un employé de la résidence.',e_shift:'Quart non valide.',
 a_shift_add:'a inscrit {name} à l’horaire : {quart}, {date}',a_shift_update:'a modifié le quart de {name} : {quart}, {date}',a_shift_delete:'a retiré {name} de l’horaire : {quart}, {date}',a_shift_absent:'a signalé l’absence de {name} : {quart}, {date}',
 a_shift_swap:'a appliqué l’échange de quart de {emp} à l’horaire',a_sched_rules:'a modifié les règles de l’horaire',a_cap_new:'a publié la capsule {title}',a_cap_push:'a rendu obligatoire la capsule {title}',a_cap_delete:'a supprimé la capsule {title}',a_onb_done:'a complété le dossier d’embauche de {name}'});
Object.assign(D.en,{horaire:'Schedule',sh_horaire:'Schedule',myShifts:'My schedule',training:'Training',sh_training:'Training',onbT:'Hiring file',sh_onboard:'Hiring',
 q_nuit:'Night',q_jour:'Day',q_soir:'Evening',hAll:'All',hToday:'Today',hNoData:'No data.',viewB:'View',employee:'Employee',
 ck_conge:'Approved leave from {a} to {b}: these dates are locked.',ck_conge_att:'Leave request pending from {a} to {b}.',ck_dossier:'Hiring file incomplete ({n} of {of}): not ready for the schedule yet.',
 ck_double:'Already works the {q} shift on {d}: the hours overlap.',ck_formation:'{w}: mandatory capsule not watched ({c}).',ck_ts:'{h} this week, past {m} h: {o} paid at time and a half (1.5×).',
 ck_repos:'Only {h} of rest with the {q} shift on {d} (minimum {m} h).',ckBlock:'Blocked:',ckWarn:'Warning:',ckOk:'No problem: leave, file, training, hours and rest all check out.',ckWarnS:'Warning',ckFree:'Available',ckTitle:'Checks',
 lock_nuit:'Night shift',lock_meds:'Medication distribution',lock_unite:'Specialized unit',lockS_nuit:'Night',lockS_meds:'Meds',lockS_unite:'Unit',
 task_meds:'Medication distribution',task_unite:'Specialized unit',task_meds_s:'Med',task_unite_s:'U',tasks:'Special duties',quart:'Shift',needsCap:'Capsule required: {c}',
 hRules:'Rules',hShort:'{n} shift(s) below the minimum ratio',hCovered:'Every upcoming shift meets the ratios',hShortH:'Minimum: {r}',hSick:'Absences reported ({n})',hOt:'Overtime ({n})',hNotReady:'Incomplete hiring files ({n})',
 otherJobs:'Other jobs',hFloor:'Floor',hHours:'Hours',covMiss:'{n} {p} missing',covOk:'Ratio met',lvLocked:'Approved leave: dates locked. Open the request.',lvLockedS:'approved leave (locked)',lvConge:'Leave',lv_vac:'Vacation',lv_mal:'Sick',lv_parental:'Parental',lv_sociaux:'Social leave',lv_remun:'Paid leave',lv_sanssolde:'Unpaid',lv_ferie:'Holiday',lv_banque:'Holiday',lv_autre:'Leave',lv_paievac:'Vacation',
 lvPend:'Request',lvPendT:'Leave request pending',hAdd:'Add a shift',bdgFile:'File',bdgTrainT:'Missing training for: {w}',abs_maladie:'Absent: sick',abs_absence:'Absent',abs_autre:'Absent',forcedT:'Accepted despite a warning: {r}',swappedT:'Shift swap approved',
 fillT:'Fill the shift',thisWeek:'this week',fillNone:'No employee with this job in the residence.',hEditT:'Change the shift',hAddT:'Add a shift',absBackH:'Save to put the person back on the shift.',
 forceL:'Reason to override',forceH:'E.g. last-minute replacement, nobody else available.',forceNeed:'Write the reason to override the warning.',markSick:'Absence (sick)',sickSure:'Confirm the absence?',sickDone:'Absence recorded: the shift needs filling.',
 blockedBtn:'Not allowed: blocked',forceBtn:'Save anyway',hSaved:'Shift changed. The employee is notified.',hAdded:'Shift added. The employee is notified.',
 rRatios:'Minimum ratios per shift',rRatiosH:'Minimum headcount per job. A shift below it shows in red.',rLimits:'Hours and rest',rMax:'Hours per week before overtime',rMaxH:'Week from Sunday to Saturday. Beyond it: time and a half.',rRest:'Minimum rest between two shifts (hours)',rRestH:'An evening followed by a day leaves only 8 h.',
 rTrain:'Missing training',rTrainH:'Night, medication, specialized unit',rBlock:'Block',rWarn:'Warn',rAlways:'Always blocked: approved leave, an incomplete hiring file, two overlapping shifts.',rSaved:'Rules saved',
 nextShift:'Next shift',changedB:'Changed',noShift:'No upcoming shifts for now.',weekOf:'Week of {d}',lvMine:'Approved leave',lvMinePend:'Leave requested (pending)',off:'Off',notPublished:'This week’s schedule is not published yet.',askSwap:'Ask to swap this shift',askSwapS:'Swap',
 myBank:'Leave bank {y}',swapH:'Swaps go through the purple form: your colleague accepts it, then the scheduling agent approves it. The schedule changes only once it is approved.',
 bank_vac:'Vacation (days)',bank_mal:'Sick (days)',bankLeft:'{u} taken of {t}',bankPend:'{n} pending',
 onbBanner:'Hiring file: {n} of {of}',onbBannerH:'Complete it before your first shift.',onb_urgence:'Emergency contact',onb_impots:'Tax forms',onb_confid:'Confidentiality agreement',onb_cheque:'Void cheque',
 onbH_urgence:'Name, relationship and phone',onbH_impots:'TD1 (federal) and TP-1015.3-V (Québec)',onbH_confid:'Read and sign',onbH_cheque:'For direct deposit of your pay',onbDoneAt:'Done on {d}',onbPaper:'received on paper',onbPaperBy:'received on paper by {n}',
 onbSign:'Sign the agreement',onbSend:'Send',onbSave:'Save and continue',onbSub:'Four required steps before your first shift.',onbReady:'File complete: you can be put on the schedule.',onbNotReady:'Ready for the schedule once the 4 steps are done.',
 onbNom:'Person’s name',onbLien:'Relationship',onbTaxH:'These amounts set the income tax withheld from your pay. Choose the basic personal amount if you have no other credit to claim.',onbTax_fed:'Federal',onbTax_qc:'Québec',
 onbBase:'Basic personal amount only',onbOther:'I have other credits: total amount',onbAmt:'Total amount of credits',onbAttest:'I declare that this information is accurate and complete.',onbNeedAttest:'Tick the declaration.',
 onbChequeH:'A photo or PDF of a void cheque (or your bank’s direct deposit form). Only the administrative agent and management can open it.',onbPick:'Choose a photo or a PDF',onbNeedFile:'Choose a file.',onbSaved:'Saved',
 onbReadyS:'Ready for the schedule',onbNotReadyS:'Incomplete',onbMissing:'Missing',onbPaperBtn:'Received on paper',
 e_onb_big:'The PDF is over 600 KB: take a photo instead.',e_onb_cheque:'Invalid file: a photo (JPEG, PNG) or a PDF.',e_onb_urgence:'Write the name, relationship and a phone number.',e_onb_impots:'Enter the amounts and tick the declaration.',
 trainSub:'Capsules by job, flash capsules and mandatory refreshers.',regSub:'Every capsule watched, policy signed and hiring form, with the exact date and time.',capsT:'Capsules',regT:'Register',
 seenWho:'See who watched it',seenOn:'Watched {d}',seenBefore:'Watched before the refresher ({d})',seenSince:'since the refresher of {d}',seenNo:'Not watched yet · {n}',seenYes:'Watched · {n}',seenAll:'Everyone has watched it.',seenNone:'Nobody is targeted by this capsule.',pushesT:'Mandatory refreshers',pushBy:'By {n}, {d}',seenBy:'Watched by {a} of {b}',catalogT:'Capsules',requiredFor:'Required for: {w}',makeMust:'Make mandatory',mustSure:'Send to everyone?',mustDone:'Mandatory refresher sent',
 capNew:'New flash capsule',capNewH:'A mistake keeps coming back on the floor? Write a 60-second refresher: the video will be added later.',capTitle:'Title',capTitleH:'E.g. Removing PPE',capBody:'Summary (shown under the video)',capBodyH:'What was observed and the right way to do it.',
 capIcon:'Thumbnail',capDur:'Length',capFor:'For whom',capMust:'Mandatory: watch the next time they open the app',capNote:'Note to employees',capNoteH:'E.g. Mistake seen twice this week.',
 capPublishMust:'Publish and make mandatory',capPublish:'Publish the capsule',capPushed:'Capsule published: employees will see it next time they sign in.',capSaved:'Capsule published',e_cap_title:'Write a title.',capFlash:'Flash capsule',
 watchedMsg:'Capsule added to your training record',watchedOn:'Watched on {d}',myTrainSub:'Only the capsules for your job: {s}',kWatched:'watched',kTodo:'to watch',mustT:'Mandatory',mustFrom:'Requested by {n}, {d}',
 toWatch:'To watch',watchedT:'Watched',onlyMine:'Capsules for other jobs are not shown to you.',videoSoon:'Preview: the video for this capsule is coming soon.',watchAgain:'Watch again and record',iWatched:'I watched the capsule',
 mustGateT:'Mandatory capsule',mustGateH:'Management asks you to watch this capsule before you continue. It takes about a minute.',
 allEmps:'All employees',allTypes:'All types',rk_capsule:'Capsule watched',rk_policy:'Policy signed',rk_onboard:'Hiring file',exportCsv:'Export (CSV)',regWhen:'Date and time',regWhat:'Item',regBy:'Recorded by',regSelf:'the employee',
 regCount:'{n} record(s)',regPrintT:'Training and signed policies register',regPrinted:'Printed on {d}',regNone:'No records.',notWatched:'Not watched yet',
 rcvdAt:'Request received on',samePeriod:'{n} other request(s) for the same days',rankH:'in the order received:',rankIs:'This request was #{n} received. Apply your seniority rules.',lvHasShifts:'{n} shift(s) already on the schedule during this leave:',
 swapCheckT:'Schedule check',swapCheckH:'If you approve, the two shifts change hands on the schedule.',swapNoShift:'(no shift of {n} on that date in the schedule)',
 e_shift_blocked:'Not allowed: a rule blocks this shift.',e_shift_warn:'Write the reason to override the warning.',e_shift_emp:'Choose an employee of the residence.',e_shift:'Invalid shift.',
 a_shift_add:'put {name} on the schedule: {quart}, {date}',a_shift_update:'changed {name}’s shift: {quart}, {date}',a_shift_delete:'took {name} off the schedule: {quart}, {date}',a_shift_absent:'reported {name} absent: {quart}, {date}',
 a_shift_swap:'applied {emp}’s shift swap to the schedule',a_sched_rules:'changed the schedule rules',a_cap_new:'published the capsule {title}',a_cap_push:'made the capsule {title} mandatory',a_cap_delete:'deleted the capsule {title}',a_onb_done:'completed {name}’s hiring file'});

function onData(){S.offline=false;if(S.editing){const bb=$('.top .bell');if(bb)bb.outerHTML=bellBtn();const u=me();if(u){const nav=navFor(u);document.querySelectorAll('.tabs button').forEach((b,i)=>{const n=nav[i];if(!n)return;const s=b.querySelector('.n');const v=n[2]||0;if(s){if(v)s.textContent=v;else s.remove()}else if(v)b.insertAdjacentHTML('beforeend',`<span class="n">${v}</span>`)})}return}render()}
/* ---------- the group and its head office (siège social), and the sections of a residence (user's org chart, 2026-12-18) ----------
   A business owns several residences (a group). Its head office (Directrice RH, Directeur des soins RI-RPA...) pushes the training
   and writes announcements that each residence's director approves before her employees see them.
   In a residence: the director, the scheduling agent and the administrative agent; the chef d'unité leads the care section
   (coordinators, PAB, nurses); the chef de maintenance leads housekeeping and maintenance. */
Object.assign(D.fr,{privT:'Mes renseignements personnels',r_securite:'Analyste sécurité',e_card_data_refused:'Numéro de carte de paiement refusé : Présence+ ne conserve jamais de données de carte.',e_account_disabled:'Ce compte est suspendu. Communiquez avec votre direction.',privacyL:'Confidentialité et protection des renseignements',myData:'Télécharger mes renseignements',myDataH:'Loi 25, art. 27',secNew:'Nouveau compte d’analyste sécurité',secH:'Accès à la console de sécurité seulement : journal, comptes, registre des incidents. Aucun accès aux feuilles ni aux dossiers.',secCreate:'Créer le compte',secCreated:'Compte d’analyste sécurité créé',secNone:'Aucun analyste sécurité',secT:'Sécurité',r_siege:'Direction du siège social',r_chef_unite:'Chef d’unité (soins)',r_chef_maint:'Chef de la maintenance',
 orgaRes:'Nos résidences',orgaResS:'Résidences',orgaMine:'Organigramme',orgaSubHq:'Chaque résidence du groupe : qui la dirige, ses sections et ses équipes.',orgaSubRes:'Qui fait quoi dans la résidence : la direction, la section des soins et la section entretien et maintenance.',
 hqTitle:'Siège social',secAdm:'Direction et administration',secSoins:'Soins',secMaint:'Entretien ménager et maintenance',secOther:'Autres services',toName:'À nommer',orgEmps:'{n} employé(s)',orgCoords:'Coordonnateurs',orgTeam:'Équipe',orgNoSvc:'Sans service au dossier',
 orgPend:'{n} annonce(s) à approuver',orgMust:'Capsules obligatoires vues : {a} sur {b}',orgAddChef:'Créez le compte dans Utilisateurs',
 hrTeamDocs:'Documents de l’équipe',sh_hrTeamDocs:'Documents',myTeam:'Mon équipe',teamOf_chef_unite:'La section des soins : PAB, infirmières, infirmières auxiliaires.',teamOf_chef_maint:'Entretien ménager, maintenance et buanderie.',
 hrSub_chef_unite:'Les feuilles vertes que vous signez et les documents de la section des soins.',hrSub_chef_maint:'Les feuilles vertes que vous signez et les documents de l’entretien ménager et de la maintenance.',
 trainSubHq:'Le siège social publie les capsules et les rend obligatoires pour les résidences du groupe.',trainSubRes:'Les capsules publiées par le siège social, et qui les a visionnées.',trainFromHq:'La formation est publiée par le siège social. Vous suivez ici qui a visionné chaque capsule.',
 fromHq:'Siège social',allRes:'Toutes les résidences',capRes:'Résidences',capResH:'Aucune résidence choisie : toutes les résidences du groupe.',capNewHq:'Une capsule courte pour corriger une erreur qui revient sur le plancher, dans les résidences choisies.',pushTo:'Obligatoire pour : {r}',
 annSubHq:'Écrivez aux employés des résidences du groupe. La direction de chaque résidence approuve l’annonce avant qu’elle soit publiée.',annNewHq:'Elle sera envoyée à la direction de chaque résidence choisie pour approbation.',annCountHq:'Pourra joindre {n} employé(s)',annHqFlow:'La direction de chaque résidence l’approuve avant que ses employés la voient.',
 annSendHq:'Envoyer pour approbation',annSentHq:'Envoyée aux directions pour approbation',annListHq:'Annonces du siège social',annWithdraw:'Retirer',annWithdrawn:'Annonce retirée',
 annToApprove:'Annonces du siège social à approuver',annToApproveH:'Vos employés la verront seulement après votre approbation.',annPendH:'Si vous l’approuvez, elle sera publiée à {n} employé(s) de la résidence.',annApprove:'Approuver et publier',annRefuse:'Refuser',annApproved:'Annonce approuvée et publiée',annRefusedT:'Annonce refusée',
 annWhy:'Raison du refus (le siège social la verra)',annWhyH:'Ex. : déjà annoncé à l’équipe la semaine dernière.',annWhyNeed:'Écrivez la raison du refus.',annRefusedBy:'Refusée par {n} :',annApprovedBy:'Approuvée par {n} · publiée le {d}',annWaitDir:'En attente de {n}',
 annSt_a_approuver:'À approuver',annSt_publiee:'Publiée',annSt_refusee:'Refusée',e_ann_reason:'Écrivez la raison du refus.',e_ann_residences:'Choisissez au moins une résidence du groupe.',e_cap_residences:'Cette capsule ne vise pas ces résidences.',e_org:'Ce compte n’est rattaché à aucun groupe.',e_org_name:'Écrivez le nom du groupe.',
 a_ann_submit:'a envoyé une annonce à approuver : {title}',a_ann_approve:'a approuvé et publié l’annonce {title}',a_ann_refuse:'a refusé l’annonce {title}',a_org_create:'a créé le groupe {name}',a_org_update:'a modifié le groupe {name}',
 orgL:'Groupe',orgNone:'Aucun groupe',orgsT:'Groupes et siège social',orgsH:'Un groupe réunit les résidences d’une même entreprise. Son siège social (direction RH, direction des soins…) publie la formation et les annonces de toutes ses résidences.',
 orgNew:'Nouveau groupe',orgName:'Nom du groupe',orgCreate:'Créer le groupe',orgCreated:'Groupe créé',orgResN:'{n} résidence(s)',hqNew:'Nouveau compte du siège social',hqTitleL:'Titre',hqTitles:['Directrice des ressources humaines','Directeur des soins RI-RPA','Directrice générale','Directeur des opérations'],hqCreate:'Créer le compte',hqCreated:'Compte du siège social créé',hqNone:'Aucun compte du siège social.',orgSaved:'Groupe de la résidence enregistré'});
Object.assign(D.en,{privT:'My personal information',r_securite:'Security analyst',e_card_data_refused:'Payment card number refused: Présence+ never keeps card data.',e_account_disabled:'This account is suspended. Contact your director.',privacyL:'Privacy and personal information',myData:'Download my information',myDataH:'Quebec Law 25, s. 27',secNew:'New security analyst account',secH:'Security console only: journal, accounts, incident register. No access to sheets or files.',secCreate:'Create account',secCreated:'Security analyst account created',secNone:'No security analyst',secT:'Security',r_siege:'Head office director',r_chef_unite:'Unit head (care)',r_chef_maint:'Maintenance head',
 orgaRes:'Our residences',orgaResS:'Residences',orgaMine:'Org chart',orgaSubHq:'Each residence of the group: who runs it, its sections and teams.',orgaSubRes:'Who does what in the residence: management, the care section, and housekeeping and maintenance.',
 hqTitle:'Head office',secAdm:'Management and administration',secSoins:'Care',secMaint:'Housekeeping and maintenance',secOther:'Other services',toName:'To be named',orgEmps:'{n} employee(s)',orgCoords:'Coordinators',orgTeam:'Team',orgNoSvc:'No service on file',
 orgPend:'{n} announcement(s) to approve',orgMust:'Required capsules watched: {a} of {b}',orgAddChef:'Create the account in Users',
 hrTeamDocs:'Team documents',sh_hrTeamDocs:'Documents',myTeam:'My team',teamOf_chef_unite:'The care section: PAB, nurses, nursing assistants.',teamOf_chef_maint:'Housekeeping, maintenance and laundry.',
 hrSub_chef_unite:'The green forms you sign and the care section’s documents.',hrSub_chef_maint:'The green forms you sign and the housekeeping and maintenance documents.',
 trainSubHq:'The head office publishes capsules and makes them required in the group’s residences.',trainSubRes:'The capsules published by the head office, and who watched them.',trainFromHq:'Training is published by the head office. Here you follow who watched each capsule.',
 fromHq:'Head office',allRes:'All residences',capRes:'Residences',capResH:'No residence chosen: every residence of the group.',capNewHq:'A short capsule to fix a mistake that keeps coming back on the floor, in the chosen residences.',pushTo:'Required for: {r}',
 annSubHq:'Write to the employees of the group’s residences. Each residence’s director approves the announcement before it is published.',annNewHq:'It goes to the director of each chosen residence for approval.',annCountHq:'Can reach {n} employee(s)',annHqFlow:'Each residence’s director approves it before their employees see it.',
 annSendHq:'Send for approval',annSentHq:'Sent to the directors for approval',annListHq:'Head office announcements',annWithdraw:'Withdraw',annWithdrawn:'Announcement withdrawn',
 annToApprove:'Head office announcements to approve',annToApproveH:'Your employees see it only after you approve it.',annPendH:'If you approve it, it is published to {n} employee(s) of the residence.',annApprove:'Approve and publish',annRefuse:'Refuse',annApproved:'Announcement approved and published',annRefusedT:'Announcement refused',
 annWhy:'Reason for refusing (the head office will see it)',annWhyH:'E.g. already announced to the team last week.',annWhyNeed:'Write the reason for refusing.',annRefusedBy:'Refused by {n}:',annApprovedBy:'Approved by {n} · published {d}',annWaitDir:'Waiting for {n}',
 annSt_a_approuver:'To approve',annSt_publiee:'Published',annSt_refusee:'Refused',e_ann_reason:'Write the reason for refusing.',e_ann_residences:'Choose at least one residence of the group.',e_cap_residences:'This capsule is not meant for these residences.',e_org:'This account belongs to no group.',e_org_name:'Write the group’s name.',
 a_ann_submit:'sent an announcement for approval: {title}',a_ann_approve:'approved and published the announcement {title}',a_ann_refuse:'refused the announcement {title}',a_org_create:'created the group {name}',a_org_update:'updated the group {name}',
 orgL:'Group',orgNone:'No group',orgsT:'Groups and head office',orgsH:'A group brings together the residences of one business. Its head office (HR, care…) publishes the training and announcements of all its residences.',
 orgNew:'New group',orgName:'Group name',orgCreate:'Create group',orgCreated:'Group created',orgResN:'{n} residence(s)',hqNew:'New head office account',hqTitleL:'Title',hqTitles:['Directrice des ressources humaines','Directeur des soins RI-RPA','Directrice générale','Directeur des opérations'],hqCreate:'Create account',hqCreated:'Head office account created',hqNone:'No head office account.',orgSaved:'Residence group saved'});
Object.assign(IC,{orga:'M10 3h4a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM3 16h4a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1zM10 16h4a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1zM17 16h4a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1zM12 8v8M5 16v-2.5a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1V16'});
const roCls0=roCls;
// the name in the top bar: the residence, or the group for the head office
function brandName(){const u=me();if(S.settings?.name)return S.settings.name;if(u?.role==='siege')return S.data.orgs?.[0]?.name||'';return''}
// who holds a role in a residence ('À nommer' when nobody does yet)
const peopleIn=(rid,role)=>S.data.users.filter(x=>x.residenceId===rid&&x.role===role).sort((a,b)=>a.name.localeCompare(b.name));
const orgInit=n=>String(n||'?').split(/[\s-]+/).filter(Boolean).map(w=>w[0]).join('').slice(0,2).toUpperCase();
function orgPerson(x,role){return`<div class="op"><span class="av ${roCls0(role)}">${esc(orgInit(x.name))}</span><span><b>${esc(x.name)}</b><span class="small mute">${esc(x.role==='siege'&&x.profession?x.profession:t('r_'+role))}</span></span></div>`}
function orgSlot(rid,role,u){const L=peopleIn(rid,role);return L.length?L.map(x=>orgPerson(x,role)).join(''):`<div class="op none"><span class="av">?</span><span><b>${esc(t('toName'))}</b><span class="small mute">${esc(t('r_'+role))}${u.role==='directeur'?' · '+esc(t('orgAddChef')):''}</span></span></div>`}
const countBy=(L,k)=>Object.entries(L.reduce((o,x)=>{const v=k(x)||'—';o[v]=(o[v]||0)+1;return o},{})).sort((a,b)=>b[1]-a[1]);
const countChips=L=>`<div class="ocount">${L.map(([k,n])=>`<span><b>${n}</b> ${esc(k==='—'?t('orgNoSvc'):k)}</span>`).join('')}</div>`;
function orgResCard(r,u){const emps=S.data.users.filter(x=>x.role==='employe'&&x.residenceId===r.id);const soins=emps.filter(x=>HF.inTeam('chef_unite',x.hr)),maint=emps.filter(x=>HF.inTeam('chef_maint',x.hr)&&HF.TEAMS.chef_maint.includes(x.hr?.service)),other=emps.filter(x=>!soins.includes(x)&&!maint.includes(x));
 const hq=u.role==='siege',pend=hq?anns().filter(a=>a.residenceId===r.id&&a.status==='a_approuver').length:0;
 const T=train(),must=hq?(T.pushes||[]).filter(p=>p.residenceId===r.id):[];let seen=0,of=0;
 for(const p of must){const c=capById(p.capId);const to=emps.filter(e=>c&&SC.capFor(c,e.hr)&&(!p.services.length||p.services.includes(e.hr?.service)));of+=to.length;seen+=to.filter(e=>{const w=T.watched?.[e.id]?.[p.capId];return w&&new Date(w)>=new Date(p.at)}).length}
 return`<section class="card orgres"><div class="orgh">${r.logo?`<span class="lgthumb"><img src="${esc(r.logo)}" alt=""></span>`:`<span class="av ro-dir">${esc(orgInit(r.name))}</span>`}<div><h2>${esc(r.name)}</h2><p class="small mute">${esc(r.address||'')}${r.address?' · ':''}${esc(t('orgEmps').replace('{n}',emps.length))}</p></div>
 ${hq?`<span class="orgst">${pend?`<button class="chip hst-a_signer_dir" data-act="go" data-v="annonces">${esc(t('orgPend').replace('{n}',pend))}</button>`:''}${of?`<span class="chip" style="color:${seen<of?'var(--warn)':'var(--ok)'}">${esc(t('orgMust').replace('{a}',seen).replace('{b}',of))}</span>`:''}</span>`:''}</div>
 <div class="orgtree"><div class="orgcol adm"><h3>${esc(t('secAdm'))}</h3>${orgSlot(r.id,'directeur',u)}${orgSlot(r.id,'agent_horaire',u)}${orgSlot(r.id,'agente_admin',u)}</div>
 <div class="orgcol soins"><h3>${esc(t('secSoins'))}</h3>${orgSlot(r.id,'chef_unite',u)}<div class="osub">${peopleIn(r.id,'coordonnateur').map(x=>orgPerson(x,'coordonnateur')).join('')||`<div class="op none"><span class="av">?</span><span><b>${esc(t('toName'))}</b><span class="small mute">${esc(t('r_coordonnateur'))}</span></span></div>`}<div class="oteam"><span class="small mute">${esc(t('orgTeam'))} · ${soins.length}</span>${countChips(countBy(soins,x=>x.hr?.poste||x.poste))}</div></div></div>
 <div class="orgcol maint"><h3>${esc(t('secMaint'))}</h3>${orgSlot(r.id,'chef_maint',u)}<div class="osub"><div class="oteam"><span class="small mute">${esc(t('orgTeam'))} · ${maint.length}</span>${maint.length?countChips(countBy(maint,x=>x.hr?.service)):''}</div></div>
 ${other.length?`<h3 style="margin-top:14px">${esc(t('secOther'))}</h3><div class="oteam">${countChips(countBy(other,x=>x.hr?.service))}</div>`:''}</div></div></section>`}
function vOrga(m,u){const hq=u.role==='siege';const rs=hq?hqRes():S.data.residences.filter(r=>r.id===u.residenceId);const hqPeople=S.data.users.filter(x=>x.role==='siege').sort((a,b)=>a.name.localeCompare(b.name));
 m.innerHTML=`<div class="head"><div><h1>${esc(hq?t('orgaRes'):t('orgaMine'))}</h1><p class="sub">${esc(hq?t('orgaSubHq'):t('orgaSubRes'))}</p></div></div>
 ${hqPeople.length?`<section class="card orghq"><div class="orgh"><span class="av ro-own">${esc(orgInit(S.data.orgs?.[0]?.name))}</span><div><h2>${esc(S.data.orgs?.[0]?.name||'')}</h2><p class="small mute">${esc(t('hqTitle'))}</p></div></div><div class="oprow">${hqPeople.map(x=>orgPerson(x,'siege')).join('')}</div></section>`:''}
 ${rs.map(r=>orgResCard(r,u)).join('')}`}
// the platform admin: groups, which residences are in them, and the head office accounts
function orgAdmin(){const O=S.data.orgs||[];const hqU=S.data.users.filter(x=>x.role==='siege');
 return`<div class="gh">${esc(t('orgsT'))}</div><p class="small mute" style="margin:-4px 16px 10px">${esc(t('orgsH'))}</p>
 <div class="group">${O.map(o=>`<div class="row inline asgrow"><span class="asgm"><b>${esc(o.name)}</b><span class="small mute">${esc(t('orgResN').replace('{n}',S.data.residences.filter(r=>r.orgId===o.id).length))}</span>
 <span class="small">${hqU.filter(x=>x.orgId===o.id).map(x=>`${esc(x.name)} <span class="mute">· ${esc(x.profession||t('r_siege'))} · ${esc(x.username)}</span>`).join('<br>')||`<span class="mute">${esc(t('hqNone'))}</span>`}</span></span></div>`).join('')}</div>
 <div class="split" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr));margin-top:12px"><form class="card stackf" id="fOrg"><h3>${esc(t('orgNew'))}</h3><label>${esc(t('orgName'))}<input name="name" required maxlength="80" placeholder="Groupe…"></label><button class="btn p">${esc(t('orgCreate'))}</button></form>
 ${O.length?`<form class="card stackf" id="fHq"><h3>${esc(t('hqNew'))}</h3><label>${esc(t('orgL'))}<select name="org">${O.map(o=>opt(o.id,o.name,false)).join('')}</select></label><label>${esc(t('name'))}<input name="name" required maxlength="80"></label>
 <label>${esc(t('hqTitleL'))}<input name="title" list="hqTitles" maxlength="80" required><datalist id="hqTitles">${D.fr.hqTitles.map(x=>`<option value="${esc(x)}">`).join('')}</datalist></label>
 <label>${esc(t('username'))}<input name="username" required minlength="3" maxlength="30" autocapitalize="none" autocorrect="off" spellcheck="false"></label><label>${esc(t('password'))}<input name="pw" type="password" required minlength="8" autocomplete="new-password" placeholder="${esc(t('pwMin'))}"></label><button class="btn p">${esc(t('hqCreate'))}</button></form>`:''}
 <form class="card stackf" id="fSecAcc"><h3>${esc(t('secNew'))}</h3><p class="small mute" style="margin:0">${esc(t('secH'))}</p><p class="small">${S.data.users.filter(x=>x.role==='securite').map(x=>`${esc(x.name)} <span class="mute">· ${esc(x.username)}</span>`).join('<br>')||`<span class="mute">${esc(t('secNone'))}</span>`}</p><label>${esc(t('name'))}<input name="name" required maxlength="80"></label>
 <label>${esc(t('username'))}<input name="username" required minlength="3" maxlength="30" autocapitalize="none" autocorrect="off" spellcheck="false"></label><label>${esc(t('password'))}<input name="pw" type="password" required minlength="12" autocomplete="new-password"></label><button class="btn p">${esc(t('secCreate'))}</button></form></div>`}
document.addEventListener('change',async e=>{const c=e.target.closest('[data-resorg]');if(!c)return;await write(()=>api('PUT',`/api/residences/${c.dataset.resorg}/org`,{orgId:c.value}),t('orgSaved'))});
document.addEventListener('submit',async e=>{const f=e.target;if(f.id!=='fOrg'&&f.id!=='fHq'&&f.id!=='fSecAcc')return;e.preventDefault();const fd=new FormData(f);
 if(f.id==='fSecAcc'){await write(()=>api('POST','/api/users',{role:'securite',name:String(fd.get('name')||'').trim(),profession:'Analyste sécurité',username:String(fd.get('username')||'').trim().toLowerCase(),password:fd.get('pw')}),t('secCreated'));return}
 if(f.id==='fOrg'){await write(()=>api('POST','/api/orgs',{name:String(fd.get('name')||'').trim()}),t('orgCreated'));return}
 await write(()=>api('POST','/api/users',{role:'siege',orgId:fd.get('org'),name:String(fd.get('name')||'').trim(),profession:String(fd.get('title')||'').trim(),username:String(fd.get('username')||'').trim().toLowerCase(),password:fd.get('pw')}),t('hqCreated'))});

(async()=>{document.documentElement.lang=L;render();FM=await import('/js/fieldmap.mjs'+V0);HF=await import('/js/hrforms.mjs'+V0);SC=await import('/js/sched.mjs'+V0);TR=await import('/js/tour.mjs'+V0);TX=await import('/js/tour-text.mjs'+V0);IT=await import('/js/invoice-doc.mjs'+V0);await load();
 // refresh every 20 s so everyone sees new sheets; skipped while someone is typing or signing
 setInterval(()=>{if(S.meU&&!S.busy&&document.visibilityState==='visible'&&!S.editing)load()},20000);
 document.addEventListener('visibilitychange',()=>{if(S.meU&&document.visibilityState==='visible')load()})})();
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.ap){S.ap=false;render();$('.appsbtn')?.focus();return}if(e.key==='Escape'&&S.np){S.np=false;render();$('.top .bell')?.focus()}});

/* ---------- renfort: working at a sister residence of the group (user's ask, 2026-12-18) ----------
   The employee offers, in their account, to help at another residence of the group (which quarts, which days).
   The agente aux horaires of that residence sees them in "Qui appeler", under her own employees. */
const rfShort=n=>String(n||'').replace(/^Résidence\s+/,'');
// the home residence of a helper from a sister residence (or '' for our own people)
const rfFrom=uid=>{const e=S.sched?.renforts?.find(x=>x.id===uid);return e?rfShort(e.resName):''};
const rfMini=uid=>{const r=rfFrom(uid);return r?` <span class="xrf" title="${esc(t('rfTagT').replace('{r}',r))}">· ${esc(t('rfMini'))}</span>`:''};
const rfTag=uid=>{const r=rfFrom(uid);return r?` <span class="rftag" title="${esc(t('rfTagT').replace('{r}',r))}">${ic('renfort')}${esc(r)}</span>`:''};
// a shift of mine at another residence: its name
const rfAway=(s,u)=>s.residenceId&&s.residenceId!==u.residenceId?rfShort(sched().resNames?.[s.residenceId]||t('rfOther')):'';
const rfDays=()=>[0,1,2,3,4,5,6].map(i=>pd(SC.addDays('2026-12-20',i)).toLocaleDateString(loc(),{weekday:'short'}).replace('.',''));
// the helpers who offered this quart on this day of the week, ranked like our own people
function rfRecs(sl,D){const L0=(S.sched?.renforts||[]).filter(e=>(e.renfort?.quarts||[]).includes(sl.quart)&&(e.renfort?.days||[]).includes(SC.dow(D.date)));
 const sis=S.sched?.sisters||[];if(!sis.length)return'';
 const r=L0.length?SC.recommend(sl,D.date,L0,shCtx,[]):[];
 return`<div class="gh rfgh">${ic('renfort')}${esc(t('rfRecT').replace('{g}',S.data.orgs?.[0]?.name||t('rfGroup')))}</div>
 ${r.length?`<div class="group">${r.map(x=>`<button class="row inline link fillc${x.b?' off':''}" data-act="${x.b?'hnone':'rppick'}" data-s="${esc(sl.id)}" data-d="${D.date}" data-k="${D.skind}" data-u="${esc(x.e.id)}"><span><b>${esc(x.e.name)}</b> <span class="rftag">${ic('renfort')}${esc(rfShort(x.e.resName))}</span> <span class="small mute">${esc(x.e.hr?.poste||'')} · ${esc(fmtH(SC.weekHours(x.e.id,D.date,shCtx(x.e.id).shifts)))} ${esc(t('thisWeek'))}</span><span class="small rpav av-dispo">${esc(t('rfOffers').replace('{q}',(x.e.renfort.quarts||[]).map(q=>qL(q).toLowerCase()).join(', ')))}${x.e.phone?' · '+esc(x.e.phone):''}</span>${x.e.renfort.note?`<span class="small mute">« ${esc(x.e.renfort.note)} »</span>`:''}${x.ck.length?`<span class="small ck-line ${x.b?'b':'w'}">${esc(x.ck.map(chkTxt).join(' · '))}</span>`:''}</span>${x.b?ic('lock'):x.w?`<span class="chip" style="color:var(--warn)">${esc(t('ckWarnS'))}</span>`:`<span class="chip" style="color:var(--ok)">${esc(t('ckFree'))}</span>`}</button>`).join('')}</div>`
 :`<p class="small mute rfnone">${esc(t('rfNone').replace('{r}',sis.map(x=>rfShort(x.name)).join(', ')).replace('{q}',qL(sl.quart).toLowerCase()).replace('{d}',pd(D.date).toLocaleDateString(loc(),{weekday:'long'})))}</p>`}`}
// the employee's card in their account
function rfDraft(u){if(!S.rf||S.rf.uid!==u.id){const m=S.renfort?.mine||{};S.rf={uid:u.id,res:[...(m.res||[])],quarts:m.quarts?.length?[...m.quarts]:['jour','soir'],days:m.days?.length?[...m.days]:[0,1,2,3,4,5,6],note:m.note||'',dirty:false}}return S.rf}
function rfCard(u){const sis=S.renfort?.sisters||[];if(!sis.length)return'';return`<div id="rfCard">${rfCardHtml(u)}</div>`}
function rfCardHtml(u){const sis=S.renfort?.sisters||[],v=rfDraft(u),on=v.res.length>0,saved=S.renfort?.mine||{},dn=rfDays(),g=S.data.orgs?.[0]?.name||t('rfGroup');
 return`<div class="gh">${esc(t('rfT').replace('{g}',g))}</div>
 <div class="group rfacct"><div class="row"><span class="small mute">${esc(t('rfH'))}</span></div>
 ${sis.map(r=>`<label class="row inline"><span><b>${esc(r.name)}</b>${r.address?`<br><span class="small mute">${esc(r.address)}</span>`:''}</span><input type="checkbox" class="switch" data-act="rfres" data-v="${esc(r.id)}"${v.res.includes(r.id)?' checked':''} aria-label="${esc(t('rfAvail').replace('{r}',r.name))}"></label>`).join('')}
 ${on?`<div class="row"><span class="rv-l">${esc(t('rfQuarts'))}</span><div class="seg wide">${SC.QUARTS.map(q=>`<button type="button" data-act="rfq" data-v="${q}" aria-pressed="${v.quarts.includes(q)}">${esc(qL(q))}<span class="small mute" style="display:block;font-weight:500">${esc(QH[q])}</span></button>`).join('')}</div></div>
 <div class="row"><span class="rv-l">${esc(t('rfDaysL'))}</span><div class="rfdays">${[1,2,3,4,5,6,0].map(d=>`<button type="button" data-act="rfd" data-v="${d}" aria-pressed="${v.days.includes(d)}">${esc(dn[d])}</button>`).join('')}</div></div>
 <div class="row"><label for="rfN" class="rv-l">${esc(t('rfNote'))}</label><input id="rfN" maxlength="200" value="${esc(v.note)}" placeholder="${esc(t('rfNoteH'))}"></div>`:''}
 <div class="row inline rfstat"><span class="small ${saved.res?.length?'okt':'mute'}">${esc(saved.res?.length?t('rfOn').replace('{r}',saved.res.map(id=>rfShort(sis.find(x=>x.id===id)?.name||'')).join(', ')):t('rfOff'))}</span><button type="button" class="btn p s" data-act="rfsave"${v.dirty?'':' disabled'}>${esc(t('save'))}</button></div></div>`}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;if(!/^rf(res|q|d|save)$/.test(a))return;const u=me();const v=rfDraft(u);
 const tog=(arr,x)=>arr.includes(x)?arr.filter(y=>y!==x):[...arr,x];
 const n=$('#rfN');if(n)v.note=n.value;
 if(a==='rfres'){v.res=b.checked?[...new Set([...v.res,b.dataset.v])]:v.res.filter(x=>x!==b.dataset.v);v.dirty=true}
 if(a==='rfq'){v.quarts=tog(v.quarts,b.dataset.v);v.dirty=true}
 if(a==='rfd'){v.days=tog(v.days,+b.dataset.v);v.dirty=true}
 if(a==='rfsave'){if(v.res.length&&(!v.quarts.length||!v.days.length)){toast(t('e_renfort_when'));return}
  const ok=await write(()=>api('PUT','/api/me/renfort',{res:v.res,quarts:v.quarts,days:v.days,note:v.note}),v.res.length?t('rfSaved'):t('rfSavedOff'));if(ok){S.rf=null}}
 const c=$('#rfCard');if(c&&S.view==='account')c.innerHTML=rfCardHtml(u)});
document.addEventListener('input',e=>{if(e.target.id==='rfN'&&S.rf){S.rf.note=e.target.value;if(!S.rf.dirty){S.rf.dirty=true;const bt=$('[data-act="rfsave"]');if(bt)bt.disabled=false}}});
Object.assign(IC,{renfort:'M3 21h7V10L6.5 7 3 10zM14 21h7V10l-3.5-3L14 10zM10 14h4M12 12l2 2-2 2'});
Object.assign(D.fr,{rfT:'Renfort dans une autre résidence {g}',rfGroup:'du groupe',rfH:'Dites aux autres résidences du groupe que vous pouvez venir aider. Leur agente aux horaires vous verra quand il manque quelqu’un, et vous recevrez le quart ici, dans votre horaire.',
 rfAvail:'Disponible pour travailler à {r}',rfQuarts:'Quarts que vous acceptez',rfDaysL:'Jours',rfNote:'Note pour l’agente aux horaires',rfNoteH:'Ex. fins de semaine seulement, j’ai une voiture',
 rfOn:'Visible à : {r}',rfOff:'Vous n’êtes pas offert(e) en renfort.',rfSaved:'Enregistré. L’agente aux horaires de l’autre résidence est avisée.',rfSavedOff:'Enregistré. Vous n’êtes plus offert(e) en renfort.',
 e_renfort_when:'Choisissez au moins un quart et un jour.',e_renfort_res:'Cette résidence ne fait pas partie de votre groupe.',
 rfRecT:'Renfort d’une autre résidence {g}',rfMini:'renfort',rfOffers:'Offre ses quarts : {q}',rfNone:'Personne de {r} ne s’est offert pour un quart de {q} le {d}.',rfTagT:'Renfort : employé(e) de {r}',rfHow:'Renfort · {r}',rfAt:'À {r} (renfort)',rfOther:'une autre résidence',
 a_renfort_set:'s’offre en renfort ici (de {from}) : {quarts}'});
Object.assign(D.en,{rfT:'Help at another {g} residence',rfGroup:'group',rfH:'Let the other residences of the group know you can come and help. Their scheduling agent will see you when someone is missing, and the shift shows up here, in your schedule.',
 rfAvail:'Available to work at {r}',rfQuarts:'Shifts you accept',rfDaysL:'Days',rfNote:'Note for the scheduling agent',rfNoteH:'E.g. weekends only, I have a car',
 rfOn:'Visible to: {r}',rfOff:'You are not offered as a helper.',rfSaved:'Saved. The other residence’s scheduling agent has been told.',rfSavedOff:'Saved. You are no longer offered as a helper.',
 e_renfort_when:'Pick at least one shift and one day.',e_renfort_res:'This residence is not part of your group.',
 rfRecT:'Help from another {g} residence',rfMini:'helper',rfOffers:'Offers: {q}',rfNone:'Nobody from {r} offered a {q} shift on {d}.',rfTagT:'Helper: employee of {r}',rfHow:'Helper · {r}',rfAt:'At {r} (helping)',rfOther:'another residence',
 a_renfort_set:'offers to help here (from {from}): {quarts}'});


/* ---------- punch in / punch out (the residence's tablets) ----------
   The tablet (borne) is at /borne: paired once with a code from here, then each employee types their number and PIN.
   Here: the agente aux horaires sees who is in and who is missing, the agente administrative checks the hours of a pay
   period and fixes forgotten punches (with a reason), the directrice sees all of it and manages the tablets. */
const PC_ROLES=['agent_horaire','agente_admin','directeur'];
const pcHm=v=>{if(!v)return'';const d=new Date(v);return L==='fr'?`${d.getHours()} h ${p2(d.getMinutes())}`:d.toLocaleTimeString('en-CA',{hour:'numeric',minute:'2-digit'})};
const pcH=ms=>ms>0?fh(ms/36e5):'—';
function pcState(){const u=me();if(!S.pc)S.pc={tab:u.role==='agente_admin'?'period':'today',from:SC.addDays(today(),-13),to:today(),q:'',data:null,at:0,loading:false,open:{},dlg:null,code:null};return S.pc}
async function pcLoad(force){const o=pcState();if(o.loading||(!force&&o.data&&Date.now()-o.at<60e3&&o.data.from===o.from&&o.data.to===o.to))return;o.loading=true;
 try{o.data=await api('GET',`/api/punches?from=${o.from}&to=${o.to}`);o.at=Date.now()}catch(e){if(e.status===401){S.meU=null}else toast(errMsg(e))}finally{o.loading=false}if(S.view==='punch'&&!S.pc?.dlg)render()}
// each shift of the period with its punches: in = the first punch in of its window, out = the last punch out
function pcBuild(d){const nowMs=new Date(d.now).getTime()+(Date.now()-S.pc.at);const P=d.punches.filter(p=>!p.voidAt);const used=new Set();
 const byU={};for(const s of d.shifts){if(!s.start)continue;(byU[s.userId]=byU[s.userId]||[]).push(s)}
 const fit=p=>{const at=+new Date(p.at),o=p.kind==='out';let best=null;for(const s of byU[p.userId]||[]){const a=+new Date(s.start),b=+new Date(s.end);if(o?at>a&&at<=b+4*36e5:at>=a-2*36e5&&at<b){const dd=Math.abs(at-(o?b:a));if(!best||dd<best.dd)best={s,dd}}}return best?.s||null};
 const ps={};for(const p of P){const s=fit(p);if(s){(ps[s.id]=ps[s.id]||[]).push(p);used.add(p.id)}}
 const rows=d.shifts.filter(s=>s.start&&s.date>=d.from&&s.date<=d.to).map(s=>{const L0=ps[s.id]||[],a=+new Date(s.start),b=+new Date(s.end);
  const pin=L0.filter(p=>p.kind==='in').sort((x,y)=>x.at.localeCompare(y.at))[0]||null,pout=L0.filter(p=>p.kind==='out').sort((x,y)=>y.at.localeCompare(x.at))[0]||null;
  const ti=pin?+new Date(pin.at):0,to=pout?+new Date(pout.at):0;let st;
  if(s.status==='absent')st='abs';else if(pin&&pout)st='ok';else if(pin&&!pout)st=nowMs<b+4*36e5?'in':'noout';else if(!pin&&pout)st='noin';else st=nowMs<a?'soon':nowMs<b?'late':'miss';
  const late=pin&&ti-a>5*6e4?Math.round((ti-a)/6e4):0,early=pout&&b-to>5*6e4?Math.round((b-to)/6e4):0;
  return{s,uid:s.userId,date:s.date,a,b,pin,pout,st,late,early,worked:pin&&pout?to-ti:0,plan:b-a,all:L0}});
 const extra=P.filter(p=>!used.has(p.id)&&p.at.slice(0,10)>=d.from);
 return{rows,extra,nowMs}}
const pcName=(d,id)=>byId('users',id)?.name||d.names?.[id]?.name||'—';
const PC_BAD=['noout','noin','miss'];
const pcChip=r=>{const c={ok:'var(--ok)',in:'var(--acc)',soon:'var(--mute)',late:'var(--warn)',noout:'var(--danger)',noin:'var(--danger)',miss:'var(--danger)',abs:'var(--mute)'}[r.st];
 const x=r.st==='ok'&&(r.late||r.early)?`<span class="chip" style="color:var(--warn)">${esc(r.late?t('pcLateM').replace('{n}',r.late):t('pcEarlyM').replace('{n}',r.early))}</span>`:r.st==='in'&&r.late?`<span class="chip" style="color:var(--warn)">${esc(t('pcLateM').replace('{n}',r.late))}</span>`:'';
 return`<span class="chip" style="color:${c}">${esc(t('pcs_'+r.st))}</span>${x}`};
function pcCell(p){if(!p)return'<span class="mute">—</span>';return`<span class="pct">${esc(pcHm(p.at))}</span>${p.source==='manuel'?`<span class="pcman" title="${esc(t('pcManT').replace('{b}',p.byName).replace('{r}',p.reason))}">${esc(t('pcMan'))}</span>`:''}`}
function vPunch(m,u){if(hLocked())return vHLocked(m,u);const o=pcState();pcLoad();const d=o.data;
 const tabs=[['today',t('pcToday')],['period',t('pcPeriod')],...(d?.canKiosk!==false&&['directeur','agente_admin'].includes(u.role)?[['bornes',t('pcBornes')]]:[])];
 const head=`<div class="head"><div><h1>${esc(t('punchNav'))}</h1><p class="sub">${esc(t('pcSub'))}</p></div><div class="seg" role="tablist">${tabs.map(([k,l])=>`<button data-act="pctab" data-v="${k}" aria-pressed="${o.tab===k}">${esc(l)}</button>`).join('')}</div></div>`;
 if(!d){m.innerHTML=head+`<p class="mute">${esc(t('loading'))}</p>`;return}
 const B=pcBuild(d),can=d.canFix;
 const fixBtn=(uid,kind,date,time)=>can?`<button class="btn sm" data-act="pcfix" data-u="${esc(uid)}" data-k="${kind}" data-d="${date}" data-t="${time||''}">${esc(t('pcFixBtn'))}</button>`:'';
 const hmIn=ms=>{const x=new Date(ms);return p2(x.getHours())+':'+p2(x.getMinutes())};
 const todo=B.rows.filter(r=>PC_BAD.includes(r.st)).sort((x,y)=>y.a-x.a);
 const todoHtml=todo.length?`<div class="gh">${ic('alert')} ${esc(t('pcTodo'))} <span class="mute">${todo.length}</span></div><div class="card flush pcl">${todo.slice(0,40).map(r=>`<div class="pcrow"><div><b>${esc(pcName(d,r.uid))}</b><span class="mute small">${esc(fdDay(r.date))} · ${esc(qL(r.s.quart))} ${esc(pcHm(r.a))} – ${esc(pcHm(r.b))}</span></div><div class="pcio">${pcCell(r.pin)} <span class="mute">→</span> ${pcCell(r.pout)}</div><div>${pcChip(r)}</div><div class="pcact">${r.st==='noout'?fixBtn(r.uid,'out',ymd(new Date(r.b)),hmIn(r.b)):r.st==='noin'?fixBtn(r.uid,'in',r.date,hmIn(r.a)):fixBtn(r.uid,'in',r.date,hmIn(r.a))}</div></div>`).join('')}</div>`:`<div class="pcok">${ic('check')}<span>${esc(t('pcAllOk'))}</span></div>`;
 let body='';
 if(o.tab==='today'){const td=today(),y=SC.addDays(td,-1);
  const cur=B.rows.filter(r=>r.date===td||(r.date===y&&r.b>B.nowMs-4*36e5)).sort((x,y2)=>x.a-y2.a||pcName(d,x.uid).localeCompare(pcName(d,y2.uid)));
  const n=k=>cur.filter(r=>r.st===k).length;const lateNow=cur.filter(r=>r.st==='late').length,inNow=n('in');
  const kpi=(v,l,c)=>`<div class="kpi${c?' kdot':''}"${c?` style="--fc:${c}"`:''}><b>${v}</b><span>${esc(l)}</span></div>`;
  const groups=['nuit','jour','soir'].map(q=>[q,cur.filter(r=>r.s.quart===q)]).filter(g=>g[1].length).sort((a,b)=>a[1][0].a-b[1][0].a);
  body=`<div class="kpis">${kpi(inNow,t('pcK_in'),'var(--ok)')}${kpi(lateNow,t('pcK_late'),lateNow?'var(--warn)':'')}${kpi(todo.length,t('pcK_todo'),todo.length?'var(--danger)':'')}${kpi(B.extra.filter(p=>p.at.slice(0,10)>=y).length,t('pcK_extra'),'')}</div>
  ${todoHtml}
  ${groups.map(([q,L0])=>{const k='q'+L0[0].date+q,done=L0[0].b<B.nowMs,op=o.open[k]??!done;const cnt=st=>L0.filter(r=>r.st===st).length,lt=L0.filter(r=>r.late).length;
   return`<button class="gh pcgh" data-act="pcq" data-k="${k}" aria-expanded="${op}">${ic(op?'chevd':'chev')}<span class="qn q-${q}">${esc(qL(q))}</span> ${esc(pcHm(L0[0].a))} – ${esc(pcHm(L0[0].b))} <span class="mute">· ${esc(fdDay(L0[0].date))} · ${esc(t('pcGrp').replace('{n}',L0.length).replace('{ok}',cnt('ok')+cnt('in')))}${lt?' · '+esc(t('pcGrpL').replace('{n}',lt)):''}</span></button>
   ${op?`<div class="card flush pcl">${L0.map(r=>`<div class="pcrow"><div><b>${esc(pcName(d,r.uid))}</b><span class="mute small">${esc(byId('users',r.uid)?.poste||'')}</span></div><div class="pcio">${pcCell(r.pin)} <span class="mute">→</span> ${pcCell(r.pout)}</div><div>${pcChip(r)}</div><div class="pcact">${r.st==='late'&&can?fixBtn(r.uid,'in',r.date,hmIn(r.a)):''}</div></div>`).join('')}</div>`:''}`}).join('')||`<p class="empty">${esc(t('pcNoShift'))}</p>`}
  ${B.extra.filter(p=>p.at.slice(0,10)>=y).length?`<div class="gh">${esc(t('pcExtra'))}</div><div class="card flush pcl">${B.extra.filter(p=>p.at.slice(0,10)>=y).map(p=>`<div class="pcrow"><div><b>${esc(pcName(d,p.userId))}</b><span class="mute small">${esc(t('pcNoShiftP'))}</span></div><div class="pcio">${esc(t(p.kind==='in'?'pcIn':'pcOut'))} ${pcCell(p)}</div><div></div><div class="pcact">${can?`<button class="btn sm" data-act="pcvoid" data-id="${esc(p.id)}">${esc(t('pcVoid'))}</button>`:''}</div></div>`).join('')}</div>`:''}`}
 if(o.tab==='period'){const q=o.q.trim().toLowerCase();const by={};for(const r of B.rows){(by[r.uid]=by[r.uid]||[]).push(r)}
  const emps=Object.keys(by).map(id=>({id,name:pcName(d,id),rows:by[id].sort((a,b)=>a.a-b.a)})).filter(e=>!q||e.name.toLowerCase().includes(q)).sort((a,b)=>a.name.localeCompare(b.name));
  const sum=e=>{const R=e.rows.filter(r=>r.st!=='abs');return{plan:R.reduce((s,r)=>s+r.plan,0),work:R.reduce((s,r)=>s+r.worked,0),late:R.filter(r=>r.late).length,bad:R.filter(r=>PC_BAD.includes(r.st)).length,n:R.length,done:R.filter(r=>r.st==='ok').length}};
  const tot=emps.map(sum).reduce((a,x)=>({plan:a.plan+x.plan,work:a.work+x.work,bad:a.bad+x.bad,late:a.late+x.late}),{plan:0,work:0,bad:0,late:0});
  body=`<div class="filters pcf"><label>${esc(t('from'))}<input type="date" data-pc="from" value="${o.from}" max="${today()}"></label><label>${esc(t('to'))}<input type="date" data-pc="to" value="${o.to}" max="${today()}"></label>
  <input type="search" data-pc="q" placeholder="${esc(t('search'))}" value="${esc(o.q)}" aria-label="${esc(t('search'))}"><button class="btn" data-act="pccsv">${ic('dl')}${esc(t('pcCsv'))}</button></div>
  <div class="kpis"><div class="kpi"><b>${esc(fh(tot.work/36e5))}</b><span>${esc(t('pcK_work'))}</span></div><div class="kpi"><b>${esc(fh(tot.plan/36e5))}</b><span>${esc(t('pcK_plan'))}</span></div><div class="kpi"${tot.bad?' style="box-shadow:inset 4px 0 0 var(--danger),var(--shadow)"':''}><b>${tot.bad}</b><span>${esc(t('pcK_todo'))}</span></div><div class="kpi"><b>${tot.late}</b><span>${esc(t('pcK_lates'))}</span></div></div>
  <div class="card flush"><table class="pctab"><thead><tr><th>${esc(t('pcEmp'))}</th><th class="n">${esc(t('pcShifts'))}</th><th class="n">${esc(t('pcPlanH'))}</th><th class="n">${esc(t('pcWorkH'))}</th><th class="n">${esc(t('pcDiff'))}</th><th class="n">${esc(t('pcLates'))}</th><th>${esc(t('pcToFix'))}</th></tr></thead><tbody>
  ${emps.map(e=>{const x=sum(e),op=!!o.open[e.id],df=(x.work-x.plan)/36e5;return`<tr class="pce${op?' pcon':''}" data-act="pcopen" data-u="${esc(e.id)}"><td><button class="plain pcn" aria-expanded="${op}">${ic(op?'chevd':'chev')}<b>${esc(e.name)}</b></button></td><td class="n">${x.done}/${x.n}</td><td class="n">${esc(fh(x.plan/36e5))}</td><td class="n"><b>${esc(fh(x.work/36e5))}</b></td><td class="n ${df<-.25?'neg':df>.25?'pos':''}">${df>0?'+':''}${esc(fh(df))}</td><td class="n">${x.late||''}</td><td>${x.bad?`<span class="chip" style="color:var(--danger)">${x.bad}</span>`:''}</td></tr>
  ${op?`<tr class="pcd"><td colspan="7"><table class="pcdt"><tbody>${e.rows.map(r=>`<tr><td>${esc(fdDay(r.date))}</td><td>${esc(qL(r.s.quart))} <span class="mute">${esc(pcHm(r.a))} – ${esc(pcHm(r.b))}</span></td><td>${pcCell(r.pin)}</td><td>${pcCell(r.pout)}</td><td class="n">${r.worked?esc(pcH(r.worked)):''}</td><td>${pcChip(r)}</td><td class="pcact">${PC_BAD.includes(r.st)?(r.st==='noout'?fixBtn(r.uid,'out',ymd(new Date(r.b)),hmIn(r.b)):fixBtn(r.uid,'in',r.date,hmIn(r.a))):''}${can?r.all.map(p=>`<button class="btn sm plain pcv" data-act="pcvoid" data-id="${esc(p.id)}" title="${esc(t('pcVoidT'))}">${esc(t('pcVoid'))} ${esc(pcHm(p.at))}</button>`).join(''):''}</td></tr>`).join('')}
   ${d.punches.filter(p=>p.userId===e.id&&p.voidAt).map(p=>`<tr class="pcvd"><td colspan="7">${esc(t('pcVoided').replace('{k}',t(p.kind==='in'?'pcIn':'pcOut')).replace('{t}',fdShort(p.at.slice(0,10))+' '+pcHm(p.at)).replace('{b}',p.voidBy).replace('{r}',p.voidReason))}</td></tr>`).join('')}</tbody></table></td></tr>`:''}`}).join('')||`<tr><td colspan="7" class="empty">${esc(t('pcNone'))}</td></tr>`}</tbody></table></div>
  ${can?`<p style="margin-top:14px"><button class="btn" data-act="pcfix" data-u="" data-k="in" data-d="${today()}" data-t="">${ic('plus')}${esc(t('pcAdd'))}</button></p>`:''}`}
 if(o.tab==='bornes'){const K=d.kiosks||[];const emps=S.data.users.filter(x=>x.role==='employe'&&x.residenceId===u.residenceId).sort((a,b)=>a.name.localeCompare(b.name));const pins=d.pins||{};
  const nNo=emps.filter(e=>pins[e.id]!=='ok').length;
  body=`${o.code?`<div class="card pccode"><div><span class="mute">${esc(t('pcCodeFor').replace('{n}',o.code.name))}</span><b>${esc(o.code.code.slice(0,4)+'-'+o.code.code.slice(4))}</b><span class="small mute">${esc(t('pcCodeH'))}</span></div><ol class="small"><li>${t('pcStep1').replace('{u}',`<b>${esc(location.origin)}/borne</b>`)}</li><li>${esc(t('pcStep2'))}</li><li>${esc(t('pcStep3'))}</li></ol><button class="iconbtn" data-act="pccodex" aria-label="${esc(t('close'))}">✕</button></div>`:''}
  <div class="gh">${esc(t('pcBornes'))}</div><div class="card flush pcl">${K.map(k=>`<div class="pcrow"><div><b>${esc(k.name)}</b><span class="mute small">${k.paired?esc(t('pcPaired')+(k.lastSeen?' · '+t('pcSeen').replace('{t}',fdShort(k.lastSeen.slice(0,10))+' '+pcHm(k.lastSeen)):'')):esc(t('pcNotPaired'))}</span></div><div><span class="chip" style="color:${k.paired?'var(--ok)':k.pairExp?'var(--acc)':'var(--mute)'}">${esc(k.paired?t('pcOn'):k.pairExp?t('pcWait'):t('pcOff'))}</span></div><div></div><div class="pcact"><button class="btn sm" data-act="pckcode" data-id="${esc(k.id)}" data-n="${esc(k.name)}">${esc(k.paired?t('pcNewTab'):t('pcGetCode'))}</button><button class="btn sm d" data-act="pckdel" data-id="${esc(k.id)}" data-n="${esc(k.name)}">${esc(t('pcRemove'))}</button></div></div>`).join('')||`<p class="empty" style="padding:14px 18px">${esc(t('pcNoKiosk'))}</p>`}</div>
  <form id="fKiosk" class="pckadd"><input name="name" maxlength="60" required placeholder="${esc(t('pcKName'))}" aria-label="${esc(t('pcKName'))}"><button class="btn p">${ic('plus')}${esc(t('pcKAdd'))}</button></form>
  <div class="pcsec"><div class="gh">${ic('lock')} ${esc(t('pcSecT'))}</div><ul class="small">${['pcSec1','pcSec2','pcSec3','pcSec4','pcSec5'].map(k=>`<li>${esc(t(k))}</li>`).join('')}</ul></div>
  <div class="gh">${esc(t('pcPins'))} <span class="mute">${esc(t('pcPinsN').replace('{n}',nNo))}</span></div><div class="filters" style="margin:0 0 10px"><div class="seg"><button data-act="pcpins" data-v="" aria-pressed="${!o.allPins}">${esc(t('pcPinsTodo'))}</button><button data-act="pcpins" data-v="1" aria-pressed="${!!o.allPins}">${esc(t('pcPinsAll').replace('{n}',emps.length))}</button></div></div>
  <div class="card flush pcl">${emps.filter(e=>o.allPins||pins[e.id]!=='ok').map(e=>{const s=pins[e.id]||'none';return`<div class="pcrow"><div><b>${esc(e.name)}</b><span class="mute small">${esc(t('pcEmpNo'))} ${esc(e.hr?.empNo||'—')}</span></div><div><span class="chip" style="color:${s==='ok'?'var(--ok)':s==='locked'?'var(--danger)':'var(--mute)'}">${esc(t('pcPin_'+s))}</span></div><div></div><div class="pcact">${s!=='none'?`<button class="btn sm" data-act="pcpin" data-id="${esc(e.id)}" data-n="${esc(e.name)}">${esc(s==='locked'?t('pcUnlock'):t('pcPinReset'))}</button>`:''}</div></div>`}).join('')||`<p class="empty" style="padding:14px 18px">${esc(t('pcPinsNone'))}</p>`}</div>`}
 const g=o.dlg;let dl='';
 if(g){S.editing=true;const emps=S.data.users.filter(x=>x.role==='employe').sort((a,b)=>a.name.localeCompare(b.name));
  dl=`<div class="fdlg-back" data-act="pcx"></div><form class="fdlg" id="fPunch" role="dialog" aria-modal="true" aria-labelledby="pcdT"><div class="fdlg-h"><h2 id="pcdT">${esc(g.mode==='void'?t('pcVoidT'):g.mode==='del'?t('pcRemoveT').replace('{n}',g.name):g.mode==='pin'?t('pcPinResetT').replace('{n}',g.name):t('pcAdd'))}</h2><button type="button" class="iconbtn" data-act="pcx" aria-label="${esc(t('close'))}">✕</button></div>
  ${g.mode==='fix'?`<div class="group"><div class="row"><label for="pc_u">${esc(t('pcEmp'))}</label><select id="pc_u" name="userId" required>${opt('',t('pickSup'),!g.u)}${emps.map(e=>opt(e.id,e.name,e.id===g.u)).join('')}</select></div>
  <div class="row"><div class="two"><label>${esc(t('pcKind'))}<select name="kind">${opt('in',t('pcIn'),g.k==='in')}${opt('out',t('pcOut'),g.k==='out')}</select></label><label>${esc(t('date'))}<input type="date" name="date" value="${esc(g.d)}" max="${today()}" required></label></div></div>
  <div class="row"><label for="pc_t">${esc(t('pcTime'))}</label><input id="pc_t" type="time" name="time" value="${esc(g.t)}" required></div>
  <div class="row"><label for="pc_r">${esc(t('pcReason'))}</label><textarea id="pc_r" name="reason" maxlength="300" required rows="2" placeholder="${esc(t('pcReasonH'))}"></textarea></div></div><p class="gf">${esc(t('pcFixH'))}</p>`
  :g.mode==='void'?`<div class="group"><div class="row"><label for="pc_r">${esc(t('pcReason'))}</label><textarea id="pc_r" name="reason" maxlength="300" required rows="2" placeholder="${esc(t('pcVoidH'))}"></textarea></div></div><p class="gf">${esc(t('pcVoidG'))}</p>`
  :`<p>${esc(g.mode==='del'?t('pcRemoveH'):t('pcPinResetH'))}</p>`}
  <div class="filters" style="margin:12px 0 0;justify-content:flex-end"><button type="button" class="btn" data-act="pcx">${esc(t('cancel'))}</button><button class="btn ${g.mode==='fix'?'p':'d'}">${esc(g.mode==='fix'?t('save'):g.mode==='void'?t('pcVoid'):g.mode==='del'?t('pcRemove'):t('pcPinReset'))}</button></div></form>`}
 m.innerHTML=head+body+dl;
 if(g){const f=$('#fPunch [name=reason]')||$('#fPunch select');f?.focus()}}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;if(!/^pc/.test(a))return;const o=pcState();
 if(a==='pctab'){o.tab=b.dataset.v;o.code=null;render()}
 if(a==='pcpins'){o.allPins=!!b.dataset.v;render()}
 if(a==='pcq'){const k=b.dataset.k;o.open[k]=b.getAttribute('aria-expanded')!=='true';render()}
 if(a==='pcopen'){if(e.target.closest('.pcact'))return;const id=b.dataset.u;o.open[id]=!o.open[id];render()}
 if(a==='pcfix'){o.dlg={mode:'fix',u:b.dataset.u,k:b.dataset.k,d:b.dataset.d,t:b.dataset.t};render()}
 if(a==='pcvoid'){e.stopPropagation();o.dlg={mode:'void',id:b.dataset.id};render()}
 if(a==='pckdel'){o.dlg={mode:'del',id:b.dataset.id,name:b.dataset.n};render()}
 if(a==='pcpin'){o.dlg={mode:'pin',id:b.dataset.id,name:b.dataset.n};render()}
 if(a==='pcx'){o.dlg=null;S.editing=false;render()}
 if(a==='pccodex'){o.code=null;render()}
 if(a==='pckcode'){try{const r=await api('POST',`/api/kiosks/${b.dataset.id}/code`);o.code={name:b.dataset.n,code:r.code};await pcLoad(true)}catch(er){toast(errMsg(er))}}
 if(a==='pccsv'){const d=o.data;if(!d)return;const B=pcBuild(d);const q=v=>`"${String(v??'').replace(/"/g,'""')}"`;const tm=v=>v?pcHm(v):'';
  const lines=[[t('pcEmp'),t('pcEmpNo'),t('date'),t('pcQuart'),t('pcPlanned'),t('pcIn'),t('pcOut'),t('pcWorkH'),t('pcState'),t('pcNote')].map(q).join(';')];
  for(const r of B.rows.sort((x,y)=>pcName(d,x.uid).localeCompare(pcName(d,y.uid))||x.a-y.a))lines.push([pcName(d,r.uid),byId('users',r.uid)?.hr?.empNo||'',r.date,qL(r.s.quart),pcHm(r.a)+' – '+pcHm(r.b),tm(r.pin?.at),tm(r.pout?.at),r.worked?(r.worked/36e5).toFixed(2).replace('.',L==='fr'?',':'.'):'',t('pcs_'+r.st),[r.pin,r.pout].filter(p=>p?.source==='manuel').map(p=>t('pcManT').replace('{b}',p.byName).replace('{r}',p.reason)).join(' / ')].map(q).join(';'));
  const blob=new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'});const l=document.createElement('a');l.href=URL.createObjectURL(blob);l.download=`poincons_${d.from}_${d.to}.csv`;document.body.appendChild(l);l.click();setTimeout(()=>{URL.revokeObjectURL(l.href);l.remove()},500)}});
document.addEventListener('change',e=>{const k=e.target.dataset?.pc;if(!k||!S.pc)return;if(k==='from'||k==='to'){if(!e.target.value)return;S.pc[k]=e.target.value;if(S.pc.from>S.pc.to){if(k==='from')S.pc.to=S.pc.from;else S.pc.from=S.pc.to}pcLoad(true)}});
document.addEventListener('input',e=>{if(e.target.dataset?.pc!=='q'||!S.pc)return;S.pc.q=e.target.value;const pos=e.target.selectionStart;render();const i=$('[data-pc=q]');if(i){i.focus();i.setSelectionRange(pos,pos)}});
document.addEventListener('submit',async e=>{const f=e.target;if(!['fPunch','fKiosk','fPin'].includes(f.id))return;e.preventDefault();const fd=new FormData(f),o=pcState();
 if(f.id==='fKiosk'){const name=String(fd.get('name')||'').trim();if(!name)return;try{const r=await api('POST','/api/kiosks',{name});o.code={name,code:r.code};await pcLoad(true)}catch(er){toast(errMsg(er))}return}
 if(f.id==='fPin'){const ok=await write(()=>api('PUT','/api/me/pin',{pin:String(fd.get('pin')||''),password:String(fd.get('password')||'')}),t('pinSaved'));if(ok)f.reset();return}
 const g=o.dlg;if(!g)return;let ok=false;
 try{if(g.mode==='fix')await api('POST','/api/punches',{userId:fd.get('userId'),kind:fd.get('kind'),date:fd.get('date'),time:fd.get('time'),reason:String(fd.get('reason')||'')});
  if(g.mode==='void')await api('POST',`/api/punches/${g.id}/void`,{reason:String(fd.get('reason')||'')});
  if(g.mode==='del')await api('DELETE',`/api/kiosks/${g.id}`);
  if(g.mode==='pin')await api('POST',`/api/users/${g.id}/pin-reset`);ok=true}catch(er){toast(errMsg(er))}
 if(ok){toast(t(g.mode==='fix'?'pcFixed':g.mode==='void'?'pcVoided2':g.mode==='del'?'pcRemoved':'pcPinDone'));o.dlg=null;S.editing=false;await pcLoad(true)}});
// the employee's PIN for the tablet, in their account
function pinCard(u){return`<form id="fPin"><div class="gh">${esc(t('pinT'))}</div><div class="group"><div class="row inline"><span>${esc(t('pinState'))}</span><b style="color:${u.hasPin?'var(--ok)':'var(--warn)'}">${esc(u.hasPin?t('pinYes'):t('pinNo'))}</b></div>
 <div class="row"><label for="pn1">${esc(u.hasPin?t('pinNew2'):t('pinNew'))}</label><input id="pn1" name="pin" type="password" inputmode="numeric" pattern="[0-9]{4,6}" minlength="4" maxlength="6" required autocomplete="off" placeholder="${esc(t('pinFmt'))}"></div>
 ${u.pinPw?`<div class="row"><label for="pn2">${esc(t('curPw'))}</label><input id="pn2" type="password" name="password" required autocomplete="current-password"></div>`:''}</div>
 <p class="gf">${esc(t('pinH').replace('{n}',u.hr?.empNo||'—'))}</p><p style="margin-top:12px"><button class="btn p">${esc(t('save'))}</button></p></form>`}
Object.assign(IC,{punch:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',chevd:'M6 9l6 6 6-6',...(IC.plus?{}:{plus:'M12 5v14M5 12h14'})});
Object.assign(D.fr,{punchNav:'Poinçons',sh_punch:'Poinçons',repartNav:'Répartition',sh_repart:'Répartition',pcSub:'Entrées et sorties faites à la borne de la résidence, comparées à la répartition.',
 pcToday:'Aujourd’hui',pcGrp:'{ok} sur {n} poinçonné(s)',pcGrpL:'{n} retard(s)',pcPeriod:'Période de paie',pcBornes:'Bornes',pcK_in:'au travail maintenant',pcK_late:'pas encore arrivé(e)s',pcK_todo:'poinçons à régler',pcK_extra:'poinçons hors quart',pcK_work:'heures poinçonnées',pcK_plan:'heures prévues',pcK_lates:'retards',
 pcs_ok:'Complet',pcs_in:'Au travail',pcs_soon:'À venir',pcs_late:'Pas arrivé(e)',pcs_noout:'Sortie manquante',pcs_noin:'Entrée manquante',pcs_miss:'Aucun poinçon',pcs_abs:'Absence prévue',
 pcLateM:'+{n} min',pcEarlyM:'parti(e) {n} min plus tôt',pcMan:'corrigé',pcManT:'Ajouté par {b} : {r}',pcTodo:'À régler',pcAllOk:'Aucun poinçon à régler sur la période.',pcNoShift:'Aucun quart aujourd’hui.',pcExtra:'Poinçons sans quart prévu',pcNoShiftP:'aucun quart prévu',
 pcIn:'Entrée',pcOut:'Sortie',pcFixBtn:'Corriger',pcVoid:'Annuler',pcVoidT:'Annuler un poinçon',pcVoided:'{k} du {t} annulée par {b} : {r}',pcAdd:'Ajouter un poinçon',pcEmp:'Employé(e)',pcShifts:'Quarts',pcPlanH:'Prévu',pcWorkH:'Poinçonné',pcDiff:'Écart',pcLates:'Retards',pcToFix:'À régler',pcNone:'Aucun quart sur cette période.',
 pcCsv:'Exporter (CSV)',pcQuart:'Quart',pcPlanned:'Prévu',pcState:'État',pcNote:'Correction',pcEmpNo:'No d’employé',pcKind:'Type',pcTime:'Heure',pcReason:'Raison',pcReasonH:'Ex. oubli de poinçon, feuille verte signée par la coordonnatrice',pcFixH:'Le poinçon ajouté est marqué « corrigé » avec votre nom et la raison. Rien n’est effacé.',
 pcVoidH:'Ex. poinçon en double',pcVoidG:'Le poinçon reste dans le registre, barré, avec votre nom et la raison.',pcFixed:'Poinçon ajouté.',pcVoided2:'Poinçon annulé.',
 pcCodeFor:'Code pour « {n} »',pcCodeH:'Valide 15 minutes, une seule fois.',pcStep1:'Sur la tablette, ouvrez {u}',pcStep2:'Entrez ce code, puis touchez Associer.',pcStep3:'Ajoutez la page à l’écran d’accueil et verrouillez la tablette sur l’application (accès guidé sur iPad, épinglage d’écran sur Android).',
 pcPaired:'Associée',pcSeen:'vue {t}',pcNotPaired:'Pas encore associée à une tablette',pcOn:'Active',pcWait:'Code en attente',pcOff:'Inactive',pcNewTab:'Changer de tablette',pcGetCode:'Obtenir un code',pcRemove:'Retirer',pcRemoveT:'Retirer « {n} »',pcRemoveH:'La tablette ne pourra plus enregistrer de poinçons. Les poinçons déjà faits restent.',pcRemoved:'Borne retirée.',
 pcNoKiosk:'Aucune borne. Ajoutez-en une pour la tablette de l’entrée.',pcKName:'Nom de la borne (ex. Entrée du personnel)',pcKAdd:'Ajouter une borne',
 pcSecT:'Comment c’est sécurisé',pcSec1:'Seule une tablette associée avec un code à usage unique (valide 15 minutes) peut poinçonner. Retirer la borne la coupe aussitôt.',pcSec2:'La tablette ne voit aucune donnée : seulement le prénom de la personne qui vient d’entrer son NIP.',
 pcSec3:'Chaque employé(e) a son NIP personnel (4 à 6 chiffres), choisi dans son compte avec son mot de passe. 5 erreurs bloquent son poinçon 15 minutes et vous avisent.',pcSec4:'L’heure vient du serveur, pas de la tablette. Un double appui en moins de 2 minutes est ignoré.',pcSec5:'Un poinçon n’est jamais modifié : une correction ou une annulation garde le nom de la personne et la raison.',
 pcPins:'NIP des employé(e)s',pcPinsTodo:'Sans NIP ou bloqués',pcPinsAll:'Tout le monde ({n})',pcPinsNone:'Tout le monde a choisi son NIP.',pcPinsN:'{n} sans NIP',pcPin_ok:'NIP choisi',pcPin_none:'Pas de NIP',pcPin_locked:'Bloqué',pcPinReset:'Effacer le NIP',pcUnlock:'Débloquer',pcPinResetT:'Effacer le NIP de {n}',pcPinResetH:'La personne devra choisir un nouveau NIP dans son compte avant de poinçonner.',pcPinDone:'NIP effacé.',
 pinT:'NIP de la borne de poinçon',pinState:'Mon NIP',pinYes:'Choisi',pinNo:'Pas encore choisi',pinNew:'Choisir un NIP',pinNew2:'Nouveau NIP',pinFmt:'4 à 6 chiffres',pinH:'À la borne de l’entrée, entrez votre numéro d’employé ({n}), puis ce NIP. Ne le donnez à personne.',pinSaved:'NIP enregistré.',
 e_pin_format:'Le NIP doit avoir de 4 à 6 chiffres.',e_pin_weak:'NIP trop simple (ex. 1111 ou 1234). Choisissez-en un autre.',e_reason_required:'La raison est obligatoire.',e_punch_future:'Ce poinçon est dans le futur.',e_punch_void:'Ce poinçon est déjà annulé.',
 a_kiosk_add:'a ajouté la borne {name}',a_kiosk_del:'a retiré la borne {name}',a_kiosk_pair:'borne {name} associée à une tablette',a_punch_fix:'a ajouté un poinçon pour {name} : {reason}',a_punch_void:'a annulé un poinçon de {name} : {reason}',a_pin_reset:'a effacé le NIP de {name}',a_pin_lock:'NIP de {name} bloqué après 5 erreurs à la borne {borne}'});
Object.assign(D.en,{punchNav:'Punches',sh_punch:'Punches',repartNav:'Staffing sheet',sh_repart:'Staffing',pcSub:'Ins and outs at the residence’s kiosk, compared with the staffing sheet.',
 pcToday:'Today',pcGrp:'{ok} of {n} punched',pcGrpL:'{n} late',pcPeriod:'Pay period',pcBornes:'Kiosks',pcK_in:'at work now',pcK_late:'not arrived yet',pcK_todo:'punches to fix',pcK_extra:'punches outside a shift',pcK_work:'hours punched',pcK_plan:'hours scheduled',pcK_lates:'late arrivals',
 pcs_ok:'Complete',pcs_in:'At work',pcs_soon:'Upcoming',pcs_late:'Not arrived',pcs_noout:'Missing out',pcs_noin:'Missing in',pcs_miss:'No punch',pcs_abs:'Planned absence',
 pcLateM:'+{n} min',pcEarlyM:'left {n} min early',pcMan:'fixed',pcManT:'Added by {b}: {r}',pcTodo:'To fix',pcAllOk:'No punch to fix in this period.',pcNoShift:'No shift today.',pcExtra:'Punches with no scheduled shift',pcNoShiftP:'no scheduled shift',
 pcIn:'In',pcOut:'Out',pcFixBtn:'Fix',pcVoid:'Cancel',pcVoidT:'Cancel a punch',pcVoided:'{k} of {t} cancelled by {b}: {r}',pcAdd:'Add a punch',pcEmp:'Employee',pcShifts:'Shifts',pcPlanH:'Scheduled',pcWorkH:'Punched',pcDiff:'Gap',pcLates:'Late',pcToFix:'To fix',pcNone:'No shift in this period.',
 pcCsv:'Export (CSV)',pcQuart:'Shift',pcPlanned:'Scheduled',pcState:'Status',pcNote:'Correction',pcEmpNo:'Employee no.',pcKind:'Type',pcTime:'Time',pcReason:'Reason',pcReasonH:'E.g. forgot to punch, green form signed by the coordinator',pcFixH:'The punch you add is marked “fixed” with your name and the reason. Nothing is erased.',
 pcVoidH:'E.g. double punch',pcVoidG:'The punch stays in the record, struck out, with your name and the reason.',pcFixed:'Punch added.',pcVoided2:'Punch cancelled.',
 pcCodeFor:'Code for “{n}”',pcCodeH:'Valid 15 minutes, once.',pcStep1:'On the tablet, open {u}',pcStep2:'Type this code, then tap Pair.',pcStep3:'Add the page to the home screen and lock the tablet to it (Guided Access on iPad, screen pinning on Android).',
 pcPaired:'Paired',pcSeen:'seen {t}',pcNotPaired:'Not paired with a tablet yet',pcOn:'Active',pcWait:'Code waiting',pcOff:'Inactive',pcNewTab:'Change tablet',pcGetCode:'Get a code',pcRemove:'Remove',pcRemoveT:'Remove “{n}”',pcRemoveH:'The tablet will no longer record punches. Punches already made stay.',pcRemoved:'Kiosk removed.',
 pcNoKiosk:'No kiosk yet. Add one for the entrance tablet.',pcKName:'Kiosk name (e.g. Staff entrance)',pcKAdd:'Add a kiosk',
 pcSecT:'How it is secured',pcSec1:'Only a tablet paired with a one-time code (valid 15 minutes) can punch. Removing the kiosk cuts it off at once.',pcSec2:'The tablet sees no data: only the first name of the person who just typed their PIN.',
 pcSec3:'Each employee has a personal PIN (4 to 6 digits), chosen in their account with their password. 5 wrong tries lock their punching for 15 minutes and notify you.',pcSec4:'The time comes from the server, not the tablet. A double tap within 2 minutes is ignored.',pcSec5:'A punch is never edited: a fix or a cancellation keeps the person’s name and the reason.',
 pcPins:'Employee PINs',pcPinsTodo:'No PIN or locked',pcPinsAll:'Everyone ({n})',pcPinsNone:'Everyone has chosen a PIN.',pcPinsN:'{n} without a PIN',pcPin_ok:'PIN set',pcPin_none:'No PIN',pcPin_locked:'Locked',pcPinReset:'Erase PIN',pcUnlock:'Unlock',pcPinResetT:'Erase {n}’s PIN',pcPinResetH:'They will have to choose a new PIN in their account before punching.',pcPinDone:'PIN erased.',
 pinT:'Punch kiosk PIN',pinState:'My PIN',pinYes:'Set',pinNo:'Not set yet',pinNew:'Choose a PIN',pinNew2:'New PIN',pinFmt:'4 to 6 digits',pinH:'At the entrance kiosk, type your employee number ({n}), then this PIN. Never share it.',pinSaved:'PIN saved.',
 e_pin_format:'The PIN must have 4 to 6 digits.',e_pin_weak:'PIN too simple (e.g. 1111 or 1234). Choose another one.',e_reason_required:'The reason is required.',e_punch_future:'This punch is in the future.',e_punch_void:'This punch is already cancelled.',
 a_kiosk_add:'added the kiosk {name}',a_kiosk_del:'removed the kiosk {name}',a_kiosk_pair:'kiosk {name} paired with a tablet',a_punch_fix:'added a punch for {name}: {reason}',a_punch_void:'cancelled a punch of {name}: {reason}',a_pin_reset:'erased {name}’s PIN',a_pin_lock:'{name}’s PIN locked after 5 wrong tries at kiosk {borne}'});

/* ---------- hiring by QR code (agente administrative, directrice) and a new hire's first steps ----------
   The residence's QR code opens /embauche: the new employee creates their account (username: first.last + birth month),
   it waits here for approval; the approved employee then goes through their first steps before the rest of the app. */
const HIRE_ROLES=['agente_admin','directeur'];
function hireState(){return S.hire||(S.hire={data:null,at:0,loading:false,tab:'attente',dlg:null})}
async function hireLoad(force){const o=hireState();if(o.loading||(!force&&o.data&&Date.now()-o.at<30e3))return;o.loading=true;
 try{o.data=await api('GET','/api/hiring');o.at=Date.now()}catch(e){if(e.status===401)S.meU=null;else toast(errMsg(e))}finally{o.loading=false}if(S.view==='hiring'&&!o.dlg)render()}
const hireMonth=n=>new Date(2000,(n||1)-1,1).toLocaleDateString(loc(),{month:'long'});
function vHiring(m,u){const o=hireState();hireLoad();const d=o.data;
 const list=d?d.signups.filter(s=>o.tab==='attente'?s.status==='attente':s.status!=='attente'):[];const nWait=d?d.signups.filter(s=>s.status==='attente').length:0;
 const card=s=>`<div class="card hjc"><div class="hjc-m"><span class="hrav">${esc((s.first[0]||'')+(s.last[0]||'')).toUpperCase()}</span><div><b>${esc(s.first+' '+s.last)}</b>
  <div class="small mute">${esc(t('hjUser'))} <code>${esc(s.username)}</code></div>
  <div class="small mute">${esc(t('hjBorn').replace('{m}',hireMonth(s.month)))} · ${esc(s.phone||'—')}${s.email?' · '+esc(s.email):''}</div>
  <div class="small mute">${esc(t('hjSent').replace('{d}',tsShort(s.createdAt)))}${s.decidedAt?' · '+esc(t(s.status==='approuve'?'hjOkBy':'hjNoBy').replace('{n}',s.decidedBy||'').replace('{d}',tsShort(s.decidedAt))):''}</div>
  ${s.status==='refuse'&&s.reason?`<div class="small" style="margin-top:4px">« ${esc(s.reason)} »</div>`:''}</div></div>
  <div class="hjc-a"><button class="btn s plain d" data-act="hjdel" data-id="${esc(s.id)}" title="${esc(t('hjDelH'))}">${ic('trash')}<span>${esc(t('hjDel'))}</span></button>${s.status==='attente'?`<button class="btn d" data-act="hjno" data-id="${esc(s.id)}">${esc(t('hjRefuse'))}</button><button class="btn ok" data-act="hjok" data-id="${esc(s.id)}">${ic('check')}${esc(t('hjApprove'))}</button>`
  :`<span class="chip ${s.status==='approuve'?'st-approuve':'st-retourne'}">${esc(t(s.status==='approuve'?'hjApproved':'hjRefused'))}</span>${s.status==='approuve'&&s.userId&&byId('users',s.userId)?`<button class="btn s" data-act="go" data-v="dossier" data-id="${esc(s.userId)}">${esc(t('hjFile'))}</button>`:''}`}</div></div>`;
 m.innerHTML=`<div class="head"><div><h1>${esc(t('hjT'))}</h1><p class="sub">${esc(t('hjSub'))}</p></div></div>
 <div class="hjgrid"><section class="card hjqr"><h2>${esc(t('hjQr'))}</h2>${d?`<img src="/api/hiring/qr.svg?k=${encodeURIComponent(d.url.slice(-8))}" alt="${esc(t('hjQrAlt'))}" width="220" height="220">
  <p class="small mute" style="word-break:break-all;margin:8px 0">${esc(d.url)}</p>
  <div class="filters" style="margin:0;justify-content:center"><button class="btn p" data-act="hjprint">${ic('print')}${esc(t('hjPrint'))}</button><button class="btn s" data-act="hjcopy">${esc(t('hjCopy'))}</button></div>
  <p class="small mute" style="margin:12px 0 0">${esc(t('hjQrH'))}</p><button class="btn s plain" data-act="hjnew" style="margin-top:6px">${esc(t('hjNewQr'))}</button>`:`<p class="mute">${esc(t('loading'))}</p>`}</section>
 <section><div class="seg" style="margin-bottom:12px"><button aria-pressed="${o.tab==='attente'}" data-act="hjtab" data-v="attente">${esc(t('hjWait'))}${nWait?` <span class="bdg red">${nWait}</span>`:''}</button><button aria-pressed="${o.tab!=='attente'}" data-act="hjtab" data-v="done">${esc(t('hjDone'))}</button></div>
 ${!d?'':list.length?list.map(card).join(''):`<div class="card"><p class="empty">${esc(t(o.tab==='attente'?'hjNone':'hjNoneDone'))}</p></div>`}</section></div><div id="hjDlg"></div>`;hireDlg()}
function hireDlg(){const w=$('#hjDlg'),o=hireState();if(!w)return;const s=o.dlg&&o.data?.signups.find(x=>x.id===o.dlg.id);if(!s){w.innerHTML='';document.body.classList.remove('dlg');return}document.body.classList.add('dlg');
 const ok=o.dlg.kind==='ok';
 w.innerHTML=`<div class="fdlg-back" data-act="hjx"></div><form class="fdlg hdlg" id="fHire" role="dialog" aria-modal="true" aria-labelledby="hjT" style="--fc:${ok?'var(--ok)':'var(--sRed)'}"><div class="fdlg-h"><h2 id="hjT">${esc(t(ok?'hjApproveT':'hjRefuseT').replace('{n}',s.first+' '+s.last))}</h2><button type="button" class="iconbtn" data-act="hjx" aria-label="${esc(t('close'))}">✕</button></div>
 <div class="stackf">${ok?`<p class="small mute" style="margin:0">${esc(t('hjApproveH'))}</p>
  <label>${esc(t('service'))}<select name="service" required><option value="">—</option>${HF.SERVICES.map(x=>`<option>${esc(x)}</option>`).join('')}</select></label>
  <label>${esc(t('poste'))}<select name="poste"><option value="">—</option>${HF.POSTES.map(x=>`<option>${esc(x)}</option>`).join('')}</select></label>
  <label>${esc(t('secteur'))}<select name="secteur"><option value="">—</option>${HF.SECTEURS.map(x=>`<option value="${esc(x)}">${esc(secteurL(x))}</option>`).join('')}</select></label>
  <label>${esc(t('empNo'))}<input name="empNo" maxlength="30" inputmode="numeric" placeholder="${esc(t('hjEmpAuto'))}"></label>`
  :`<label>${esc(t('hjReason'))}<textarea name="reason" required maxlength="300" rows="3"></textarea></label><p class="small mute" style="margin:0">${esc(t('hjRefuseH'))}</p>`}
 <p id="hjErr" role="alert" style="color:var(--danger);font-weight:600;margin:0"></p></div>
 <div class="fdlg-f"><span style="flex:1"></span><button type="button" class="btn" data-act="hjx">${esc(t('cancel'))}</button><button class="btn ${ok?'ok':'d'}">${esc(t(ok?'hjApprove':'hjRefuse'))}</button></div></form>`;
 w.querySelector('select,textarea')?.focus()}
function hirePrint(){const d=hireState().data;if(!d)return;const r=S.data.residences[0]?.name||S.settings?.name||'';const wn=window.open('','_blank');if(!wn)return toast(t('hjPopup'));
 wn.document.write(`<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>${esc(t('hjQr'))}</title><style>@page{size:letter;margin:18mm}body{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;text-align:center;color:#0e2a4b}h1{font-size:34px;margin:10mm 0 4mm}p{font-size:18px;margin:0 0 3mm}img{width:120mm;height:120mm;margin:10mm 0}ol{display:inline-block;text-align:left;font-size:17px;line-height:1.6}.u{font-size:12px;color:#555;word-break:break-all}</style></head><body>
 <h1>${esc(r)}</h1><p><b>Bienvenue dans l’équipe !</b> Créez votre compte Présence+.</p><img src="/api/hiring/qr.svg" alt="">
 <ol><li>Ouvrez l’appareil photo de votre téléphone et visez le code.</li><li>Créez votre compte (nom, mois de naissance, mot de passe).</li><li>Attendez l’approbation de l’agente administrative.</li><li>Connectez-vous, remplissez votre dossier d’embauche et regardez vos capsules de formation.</li></ol>
 <p class="u">${esc(d.url)}</p></body></html>`);wn.document.close();const img=wn.document.querySelector('img');let done=false;const pr=()=>{if(done)return;done=true;wn.focus();wn.print()};if(img.complete)setTimeout(pr,200);else{img.onload=()=>setTimeout(pr,200);setTimeout(pr,2500)}}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;if(!a.startsWith('hj')&&a!=='fsgo')return;const o=hireState();
 if(a==='fsgo'){return go(b.dataset.v)}
 if(a==='hjtab'){o.tab=b.dataset.v;render();return}
 if(a==='hjok'||a==='hjno'){o.dlg={id:b.dataset.id,kind:a==='hjok'?'ok':'no'};hireDlg();return}
 if(a==='hjx'){o.dlg=null;hireDlg();return}
 if(a==='hjprint'){hirePrint();return}
 if(a==='hjdel'){if(!b.dataset.armed){b.dataset.armed='1';b.querySelector('span').textContent=t('hjDelSure');setTimeout(()=>{if(b.isConnected){delete b.dataset.armed;b.querySelector('span').textContent=t('hjDel')}},4000);return}
  b.disabled=true;try{const r=await api('DELETE','/api/hiring/'+b.dataset.id);toast(t(r.auth0==='blocked'?'hjDelBlocked':r.auth0==='failed'?'hjDelFailed':'hjDelDone'));await hireLoad(true);await load()}catch(x){b.disabled=false;toast(errMsg(x))}return}
 if(a==='hjcopy'){try{await navigator.clipboard.writeText(o.data.url);toast(t('hjCopied'))}catch(x){toast(o.data.url)}return}
 if(a==='hjnew'){if(!b.dataset.armed){b.dataset.armed='1';b.textContent=t('hjNewSure');setTimeout(()=>{if(b.isConnected){delete b.dataset.armed;b.textContent=t('hjNewQr')}},4000);return}
  try{await api('POST','/api/hiring/token');await hireLoad(true);toast(t('hjNewDone'))}catch(x){toast(errMsg(x))}return}});
document.addEventListener('submit',async e=>{const f=e.target;if(f.id!=='fHire')return;e.preventDefault();const o=hireState(),fd=new FormData(f),ok=o.dlg.kind==='ok',btn=f.querySelector('button:not([type])');btn.disabled=true;
 try{if(ok)await api('POST',`/api/hiring/${o.dlg.id}/approve`,{service:fd.get('service'),poste:fd.get('poste'),secteur:fd.get('secteur'),empNo:fd.get('empNo')});else await api('POST',`/api/hiring/${o.dlg.id}/refuse`,{reason:fd.get('reason')});
  o.dlg=null;hireDlg();toast(t(ok?'hjOkDone':'hjNoDone'));await hireLoad(true);await load()}catch(x){$('#hjErr').textContent=errMsg(x);btn.disabled=false}});

// a new hire: nothing else opens until the hiring file is complete, the basic capsules of their job are watched and
// the punch PIN is chosen (last, and kept as simple as possible: user's rule, 2026-12-21)
function firstGate(m,u){if(!SC||!S.train)return false;const T=train(),F=SC.firstSteps(u.hr||{},T.caps||[],T.watched||{},{need:!!S.sched&&!S.sched.locked,has:!!u.hasPin});if(!F.on)return false;
 const step=(n,done,lock,title,sub,body)=>`<div class="fsx${done?' done':''}${lock?' lock':''}"><span class="onbn">${done?ic('check'):n}</span><div><b>${esc(title)}</b><div class="small mute">${esc(sub)}</div>${body||''}</div></div>`;
 const capsOpen=F.fileDone,pinOpen=F.fileDone&&F.capsDone;let n=1;
 const pinBody=pinOpen&&!F.pinDone?`<form id="fFsPin" class="fspin"><div class="fsno"><span>${esc(t('fsHowNo'))}</span><b>${esc(u.hr?.empNo||'—')}</b></div>
  <label>${esc(t('fsPin1'))}<input name="pin" type="text" inputmode="numeric" pattern="[0-9]{4}" minlength="4" maxlength="4" required autocomplete="off" class="fspinin" placeholder="••••"></label>
  <p class="small mute" style="margin:0">${esc(t('fsPinTip'))}</p>
  <p id="fsPinErr" role="alert" class="fserr"></p><div class="filters" style="margin:0"><button class="btn p">${esc(t('fsPinSave'))}</button><button type="button" class="btn s" data-act="fshow">${ic('info')}${esc(t('fsHow'))}</button></div></form>`:'';
 m.innerHTML=`<div style="max-width:620px;margin:0 auto"><div class="mustgate fsgate"><span class="mg-i">${ic('onboard')}</span><h1>${esc(t('fsT').replace('{n}',(u.name||'').split(' ')[0]))}</h1><p class="sub">${esc(t('fsH'))}</p></div>
 <div class="card fsl">${step(n++,F.fileDone,false,t('fs1'),t('fs1H').replace('{n}',F.file).replace('{of}',F.fileOf),F.fileDone?'':`<button class="btn p" data-act="fsgo" data-v="onboard" style="margin-top:10px">${esc(t(F.file?'fsContinue':'fsStart'))}</button>`)}
 ${step(n++,F.capsDone,!capsOpen,t('fs2'),capsOpen?t('fs2H').replace('{n}',F.seen).replace('{of}',F.caps.length):t('fs2Lock'),capsOpen?`<div class="fscaps">${F.caps.map(c=>{const w=T.watched?.[c.id];return`<button class="capc click wide${w?' seen':''}" data-act="cplay" data-id="${esc(c.id)}">${capThumb(c)}<span class="capm"><b>${esc(c.title)}</b><span class="small ${w?'okt':'mute'}">${w?ic('check')+esc(t('fsSeen')):esc(t('fsToWatch'))}</span></span></button>`}).join('')}</div>`:'')}
 ${F.pinNeed?step(n++,F.pinDone,!pinOpen,t('fsPinT'),F.pinDone?t('fsPinDone'):pinOpen?t('fsPinH').replace('{n}',u.hr?.empNo||'—'):t('fsAfterCaps'),pinBody):''}
 ${step(n++,false,!(pinOpen&&F.pinDone),t('fs3'),t('fs3H'))}</div>
 <p class="small mute" style="text-align:center;margin-top:16px">${esc(t('fsHelp'))}</p></div><div id="capDlg"></div><div id="fsDlg"></div>`;capDlg();
 // the punch explainer opens by itself the first time the PIN step is reached
 if(pinOpen&&!F.pinDone&&F.pinNeed&&!S.fsHowSeen){S.fsHowSeen=true;S.fsHow=true}fsHowDlg(u);return true}
function fsHowDlg(u){const w=$('#fsDlg');if(!w)return;if(!S.fsHow){w.innerHTML='';if(!S.cap)document.body.classList.remove('dlg');return}document.body.classList.add('dlg');const no=u.hr?.empNo||'—';
 const st=(i,ti,tx)=>`<li><span class="fshn">${i}</span><div><b>${esc(ti)}</b><div class="small mute">${tx}</div></div></li>`;
 w.innerHTML=`<div class="fdlg-back" data-act="fshx"></div><div class="fdlg hdlg fshow" role="dialog" aria-modal="true" aria-labelledby="fshT" style="--fc:var(--acc)"><div class="fdlg-h"><h2 id="fshT">${esc(t('fsHowT'))}</h2><button type="button" class="iconbtn" data-act="fshx" aria-label="${esc(t('close'))}">✕</button></div>
 <p style="margin:0 0 12px">${esc(t('fsHowI'))}</p>
 <div class="fsno"><span>${esc(t('fsHowNo'))}</span><b>${esc(no)}</b></div>
 <ol class="fshl">${st(1,t('fsHow1'),esc(t('fsHow1H')))}${st(2,t('fsHow2'),esc(t('fsHow2H')).replace('{n}','<b>'+esc(no)+'</b>'))}${st(3,t('fsHow3'),esc(t('fsHow3H')))}${st(4,t('fsHow4'),esc(t('fsHow4H')))}</ol>
 <div class="note small">${esc(t('fsHowR'))}</div>
 <div class="fdlg-f"><span style="flex:1"></span><button class="btn p" data-act="fshx">${esc(t('fsHowOk'))}</button></div></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act="fshow"],[data-act="fshx"]');if(!b)return;S.fsHow=b.dataset.act==='fshow';fsHowDlg(me())});
document.addEventListener('submit',async e=>{const f=e.target;if(f.id!=='fFsPin')return;e.preventDefault();const fd=new FormData(f),p=String(fd.get('pin')||''),err=$('#fsPinErr');err.textContent='';
 if(!/^\d{4}$/.test(p))return err.textContent=t('fsPin4');
 const btn=f.querySelector('.btn.p');btn.disabled=true;try{await api('PUT','/api/me/pin',{pin:p});toast(t('pinSaved'));await load()}catch(x){err.textContent=errMsg(x);btn.disabled=false}});

Object.assign(D.fr,{hjNav:'Embauche',sh_hj:'Embauche',hjT:'Embauche',hjSub:'Les nouveaux employés créent leur compte avec le code QR. Approuvez-les ici.',hjQr:'Code QR d’embauche',hjQrAlt:'Code QR pour créer un compte',
 hjPrint:'Imprimer l’affiche',hjCopy:'Copier le lien',hjCopied:'Lien copié',hjQrH:'Donnez-le au nouvel employé à l’embauche, ou affichez-le à la réception.',hjNewQr:'Remplacer le code QR',hjNewSure:'Sûr ? L’ancien code ne marchera plus',hjNewDone:'Nouveau code QR créé. L’ancien ne fonctionne plus.',
 hjWait:'À approuver',hjDone:'Traitées',hjNone:'Aucune inscription en attente.',hjNoneDone:'Aucune inscription traitée.',hjUser:'Nom d’utilisateur :',hjBorn:'Né(e) en {m}',hjSent:'Inscrit(e) le {d}',hjOkBy:'approuvé par {n} le {d}',hjNoBy:'refusé par {n} le {d}',
 hjApprove:'Approuver',hjRefuse:'Refuser',hjApproved:'Approuvé',hjRefused:'Refusé',hjFile:'Dossier',hjApproveT:'Approuver {n}',hjRefuseT:'Refuser {n}',
 hjApproveH:'Le compte s’ouvre. À sa première connexion, l’employé remplit son dossier d’embauche puis regarde les capsules de son service.',hjReason:'Raison du refus',hjRefuseH:'Le compte reste fermé. Personne ne pourra s’y connecter.',
 hjOkDone:'Compte approuvé',hjEmpAuto:'Automatique si vide',hjDel:'Supprimer',hjDelH:'Supprime l’inscription, le compte de l’employé et son compte Auth0',hjDelSure:'Sûr ? Effacé pour de bon',hjDelDone:'Inscription et compte supprimés',hjDelBlocked:'Supprimé dans Présence+. Le compte Auth0 est bloqué : ajoutez la permission delete:users pour qu’il soit effacé.',hjDelFailed:'Supprimé dans Présence+, mais le compte Auth0 n’a pas pu être effacé. Supprimez-le dans Auth0.',hjPopup:'Autorisez les fenêtres surgissantes pour imprimer.',hjNoDone:'Inscription refusée',a_hire_signup:'s’est inscrit(e) avec le code QR d’embauche',a_hire_ok:'a approuvé le compte de {name}',a_hire_no:'a refusé l’inscription de {name}',
 fsT:'Bienvenue, {n} !',fsH:'Avant de commencer, faites ces étapes dans l’ordre. Le reste de l’application s’ouvre ensuite.',fs1:'Dossier d’embauche',fs1H:'Contact d’urgence, formulaires d’impôt, entente de confidentialité, spécimen de chèque · {n} sur {of}',
 fsStart:'Commencer',fsContinue:'Continuer',fs2:'Capsules de formation obligatoires',fs2H:'{n} sur {of} regardées',fs2Lock:'Après le dossier d’embauche',fs2LockPin:'Après votre NIP de poinçon',fsAfterFile:'Après le dossier d’embauche',fsPinT:'NIP de poinçon',fsPinH:'Dernière étape : 4 chiffres pour poinçonner à la borne de l’entrée. Pas besoin de nom d’utilisateur ni de mot de passe à la borne.',fsPinDone:'NIP choisi',fsPin1:'Choisissez 4 chiffres',fsPin4:'Tapez 4 chiffres.',fsAfterCaps:'En dernier, après les capsules',fsPinTip:'Prenez 4 chiffres faciles à retenir pour vous, mais pas 1234 ni 1111. Vous l’oubliez ? L’agente administrative l’efface et vous en choisissez un autre.',fsPin2:'Confirmez le NIP',fsPinSave:'Enregistrer mon NIP',fsPinSame:'Les deux NIP ne sont pas pareils.',fsHow:'Comment poinçonner ?',fsHowT:'Comment poinçonner',fsHowI:'À chaque quart, vous enregistrez votre arrivée et votre départ sur la tablette (la borne) à l’entrée du personnel. C’est ce qui sert à votre paie.',fsHowNo:'Votre numéro d’employé',fsHow1:'À votre arrivée, allez à la borne',fsHow1H:'La tablette à l’entrée du personnel. Poinçonnez avant d’aller sur votre étage.',fsHow2:'Tapez votre numéro d’employé',fsHow2H:'Votre numéro : {n}. Puis tapez votre NIP.',fsHow3:'Touchez « Entrée » ou « Sortie »',fsHow3H:'Entrée au début du quart, Sortie à la fin. L’heure vient du serveur : elle ne peut pas être changée.',fsHow4:'Vérifiez le message vert',fsHow4H:'« Entrée enregistrée » ou « Sortie enregistrée ». Sinon, recommencez ou avertissez l’agente aux horaires.',fsHowR:'Votre NIP est personnel : ne le donnez à personne et ne poinçonnez jamais pour un collègue. Après 5 NIP erronés, le poinçon est bloqué 15 minutes et l’agente aux horaires est avisée. Un oubli ? Avertissez l’agente aux horaires, elle corrige avec une raison.',fsHowOk:'J’ai compris',e_pin_reauth:'Reconnectez-vous, puis changez votre NIP dans les 15 minutes.',e_hire_empno:'Ce numéro d’employé est déjà pris.',fsSeen:'Regardée',fsToWatch:'À regarder',fs3:'Accès à Présence+',fs3H:'Horaire, documents, formation et annonces',fsHelp:'Une question ? Adressez-vous à l’agente administrative.',
 e_hire_pending:'Votre compte attend l’approbation de l’agente administrative.',e_use_auth0:'Utilisez le bouton « Connexion sécurisée ».',e_hire_service:'Choisissez le service.',e_hire_reason:'Écrivez la raison du refus.',e_hire_done:'Cette inscription a déjà été traitée.',
 a0Btn:'Connexion sécurisée',a0Or:'ou avec le mot de passe de démonstration',a0Sub:'Nom d’utilisateur, mot de passe et code de sécurité sur votre téléphone.',
 a0_pending:'Votre compte attend l’approbation de l’agente administrative.',a0_refused:'Votre inscription a été refusée. Adressez-vous à l’agente administrative.',a0_unknown:'Ce compte n’existe pas dans Présence+. Adressez-vous à l’agente administrative.',a0_disabled:'Ce compte est suspendu.',a0_error:'La connexion n’a pas fonctionné. Réessayez.',a0_expired:'La connexion a pris trop de temps. Réessayez.',a0_denied:'Connexion annulée.'});
Object.assign(D.en,{hjNav:'Hiring',sh_hj:'Hiring',hjT:'Hiring',hjSub:'New employees create their account with the QR code. Approve them here.',hjQr:'Hiring QR code',hjQrAlt:'QR code to create an account',
 hjPrint:'Print the poster',hjCopy:'Copy link',hjCopied:'Link copied',hjQrH:'Give it to the new employee when they are hired, or post it at the front desk.',hjNewQr:'Replace the QR code',hjNewSure:'Sure? The old code will stop working',hjNewDone:'New QR code created. The old one no longer works.',
 hjWait:'To approve',hjDone:'Handled',hjNone:'No sign-up waiting.',hjNoneDone:'No handled sign-up.',hjUser:'Username:',hjBorn:'Born in {m}',hjSent:'Signed up on {d}',hjOkBy:'approved by {n} on {d}',hjNoBy:'refused by {n} on {d}',
 hjApprove:'Approve',hjRefuse:'Refuse',hjApproved:'Approved',hjRefused:'Refused',hjFile:'File',hjApproveT:'Approve {n}',hjRefuseT:'Refuse {n}',
 hjApproveH:'The account opens. At first sign-in, the employee fills in their hiring file, then watches their service’s capsules.',hjReason:'Reason',hjRefuseH:'The account stays closed. Nobody can sign in with it.',
 hjOkDone:'Account approved',hjEmpAuto:'Automatic if empty',hjDel:'Delete',hjDelH:'Deletes the sign-up, the employee account and its Auth0 account',hjDelSure:'Sure? Gone for good',hjDelDone:'Sign-up and account deleted',hjDelBlocked:'Deleted in Présence+. The Auth0 account is blocked: add the delete:users permission so it gets erased.',hjDelFailed:'Deleted in Présence+, but the Auth0 account could not be erased. Delete it in Auth0.',hjPopup:'Allow pop-ups to print.',hjNoDone:'Sign-up refused',a_hire_signup:'signed up with the hiring QR code',a_hire_ok:'approved {name}’s account',a_hire_no:'refused {name}’s sign-up',
 fsT:'Welcome, {n}!',fsH:'Before you start, do these steps in order. The rest of the app opens after.',fs1:'Hiring file',fs1H:'Emergency contact, tax forms, confidentiality agreement, void cheque · {n} of {of}',
 fsStart:'Start',fsContinue:'Continue',fs2:'Required training capsules',fs2H:'{n} of {of} watched',fs2Lock:'After the hiring file',fs2LockPin:'After your punch PIN',fsAfterFile:'After the hiring file',fsPinT:'Punch PIN',fsPinH:'Last step: 4 digits to punch at the entrance kiosk. No username or password needed at the kiosk.',fsPinDone:'PIN chosen',fsPin1:'Choose 4 digits',fsPin4:'Type 4 digits.',fsAfterCaps:'Last, after the capsules',fsPinTip:'Pick 4 digits that are easy for you to remember, but not 1234 or 1111. Forgot it? The administrative agent erases it and you choose a new one.',fsPin2:'Confirm PIN',fsPinSave:'Save my PIN',fsPinSame:'The two PINs are not the same.',fsHow:'How do I punch?',fsHowT:'How to punch',fsHowI:'For every shift, you record your arrival and departure on the tablet (the kiosk) at the staff entrance. This is what your pay is based on.',fsHowNo:'Your employee number',fsHow1:'When you arrive, go to the kiosk',fsHow1H:'The tablet at the staff entrance. Punch before going to your floor.',fsHow2:'Type your employee number',fsHow2H:'Your number: {n}. Then type your PIN.',fsHow3:'Tap “Punch in” or “Punch out”',fsHow3H:'In at the start of the shift, Out at the end. The time comes from the server: it cannot be changed.',fsHow4:'Check the green message',fsHow4H:'“Punch in recorded” or “Punch out recorded”. If not, try again or tell the scheduling agent.',fsHowR:'Your PIN is personal: never share it and never punch for a colleague. After 5 wrong PINs, punching is locked for 15 minutes and the scheduling agent is told. Forgot to punch? Tell the scheduling agent, who fixes it with a reason.',fsHowOk:'Got it',e_pin_reauth:'Sign in again, then change your PIN within 15 minutes.',e_hire_empno:'This employee number is already taken.',fsSeen:'Watched',fsToWatch:'To watch',fs3:'Access to Présence+',fs3H:'Schedule, documents, training and announcements',fsHelp:'A question? Ask the administrative agent.',
 e_hire_pending:'Your account is waiting for the administrative agent’s approval.',e_use_auth0:'Use the “Secure sign-in” button.',e_hire_service:'Choose the service.',e_hire_reason:'Write the reason.',e_hire_done:'This sign-up was already handled.',
 a0Btn:'Secure sign-in',a0Or:'or with the demo password',a0Sub:'Username, password and a security code on your phone.',
 a0_pending:'Your account is waiting for the administrative agent’s approval.',a0_refused:'Your sign-up was refused. Ask the administrative agent.',a0_unknown:'This account does not exist in Présence+. Ask the administrative agent.',a0_disabled:'This account is suspended.',a0_error:'Sign-in did not work. Try again.',a0_expired:'Sign-in took too long. Try again.',a0_denied:'Sign-in cancelled.'});
Object.assign(IC,{hiring:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2M14 18v2M18 18h2v2M7 7h0M17 7h0M7 17h0'});

/* ---------- the app family ----------
   Présence+ is one product made of linked apps, each with a single job. They share the login, the people and the
   data; a person only sees the apps their role uses, and someone with one app (agencies, the platform admin) goes
   straight into it. Every section (navAll) belongs to exactly one app (appOf). */
const APPS=['horaire','documents','formation','annonces','agences','gestion'];
const PHONE=matchMedia('(max-width:760px)');
PHONE.addEventListener('change',()=>{if(S.meU&&!S.editing)render()});
function appOf(v,u){
 if(['horaire','punch','hrdispos'].includes(v))return'horaire';
 if(v==='mydispo')return S.sched?.locked?'documents':'horaire'; // no Horaire app for employees when the module is off
 if(['hrdocs','hrnew','dossiers'].includes(v))return'documents';
 if(v==='formation'||v==='annonces')return v;
 if(['orga','hiring','residences','platformAg'].includes(v))return'gestion';
 if(v==='activity'||v==='users')return u.role==='agence_proprio'?'agences':'gestion';
 return v==='account'?null:'agences'}
const appsFor=u=>{const has=new Set(navAll(u).map(n=>appOf(n[0],u)));return APPS.filter(k=>has.has(k))};
const navId=n=>n[5]?n[0]+':'+n[5]:n[0];
// the sections of one app, main one first
function appNav(u,k){const L=navAll(u).filter(n=>appOf(n[0],u)===k);
 if(k==='formation'&&u.role!=='employe')return[['caps','capsT'],['cal','calT'],['syn','synT'],...(HF.TEAMS[u.role]?[]:[['reg','regT']])].map(([f,l])=>['formation',t(l),0,t(l),undefined,f]);
 if(k==='documents')L.sort((a,b)=>(b[0]==='hrdocs')-(a[0]==='hrdocs'));return L}
// the section to mark in the menu
function tabId(u){const v=tabCur(u);if(v!=='formation'||u.role==='employe')return v;const T=appNav(u,'formation').map(n=>n[5]);return'formation:'+(T.includes(S.ftab)?S.ftab:'caps')}
function curApp(u){const v=S.view==='account'?'account':tabCur(u);const k=v==='account'?S.app:v==='home'?null:appOf(v,u);return appsFor(u).includes(k)?k:null}
const appCount=(u,k)=>navAll(u).filter(n=>appOf(n[0],u)===k).reduce((a,n)=>a+(n[2]||0),0);
/* the menu: the current app's sections (the apps themselves on the home page). Employees keep their phone bar,
   where each tab already is one app. 'w' = computer only, 'n' = phone only. */
function navFor(u){const ap=appsFor(u);if(ap.length<2)return navAll(u);
 const k=curApp(u),home=['home',t('home'),0,t('home')];const L=k?appNav(u,k):ap.map(x=>['app:'+x,t('ap_'+x),appCount(u,x),t('ap_'+x),'w']);
 if(u.role==='employe'){const fl=(n,f)=>[n[0],n[1],n[2],n[3],f,n[5]];return[home,...L].filter(n=>n[4]!=='n').map(n=>fl(n,'w')).concat(hrNav(u).filter(n=>n[4]!=='w').map(n=>fl(n,'n')))}
 if(L.filter(n=>n[4]!=='w').length>4)home[4]='w';return[home,...L]}

/* icons: no tile, one bold silhouette per app in a soft two-tone gradient; details are white, side pieces lighter.
   The gradients and the mask are shared (one hidden svg in the page), so every size draws from the same source. */
const APP_TONE={logo:['#1f6bff','#5a97ff'],horaire:['#1f6bff','#6fa6ff'],documents:['#e8442e','#ff8c66'],formation:['#7a3ff2','#b189ff'],annonces:['#d81b8c','#ff78bd'],agences:['#0a9668','#45c996'],gestion:['#d98200','#ffbe3d']};
const APP_TONE_D={logo:['#ffffff','#bcd6ff'],horaire:['#5b9bff','#b3d1ff'],documents:['#ff7358','#ffb69c'],formation:['#a37bff','#d6c3ff'],annonces:['#ff5fb0','#ffb3da'],agences:['#2fcf95','#a0efcb'],gestion:['#ffb224','#ffdc8c']}; // on navy and in dark mode
const APP_GLYPH={
 horaire:'<g mask="url(#apm-h)"><path d="M8 25v-2a12 12 0 0 1 12-12h24a12 12 0 0 1 12 12v2z"/><path d="M8 30h48v14a12 12 0 0 1-12 12H20A12 12 0 0 1 8 44z" opacity=".62"/></g><rect x="18" y="4" width="7" height="14" rx="3.500"/><rect x="39" y="4" width="7" height="14" rx="3.500"/><circle cx="47" cy="46" r="13"/><path d="M47 39v7.500l5 3" class="w"/>',
 documents:'<path d="M10 17A11 11 0 0 1 21 6h14v9.500a9.500 9.500 0 0 0 9.500 9.500H54v22a11 11 0 0 1-11 11H21a11 11 0 0 1-11-11z"/><path d="M40 8.200c0-1.900 2.300-2.900 3.700-1.500l9.600 9.600c1.400 1.400.4 3.700-1.500 3.700h-7.300a4.500 4.500 0 0 1-4.500-4.500z" opacity=".62"/><path d="M21 31h13" class="w"/><path d="M21 47c3-8 7-8 7-3s4 3 6-.5 4 1.500 9 .5" class="w"/>',
 formation:'<path d="M15 39v6c0 6 7.500 10 17 10s17-4 17-10v-6L34.500 45.700a6 6 0 0 1-5 0z" opacity=".62"/><path d="M29 10.700a7 7 0 0 1 6 0l23 10.700a4 4 0 0 1 0 7.200L35 39.300a7 7 0 0 1-6 0L6 28.600a4 4 0 0 1 0-7.200z"/><path d="M57.500 31v13" class="g"/>',
 annonces:'<path d="M17 47h9.500l2.800 7.600A4 4 0 0 1 25.600 60h-1.800a4.500 4.500 0 0 1-4.300-3.200z" opacity=".62"/><path d="M6 32a10 10 0 0 1 10-10h9L39.400 10.600A4 4 0 0 1 46 13.700v36.600a4 4 0 0 1-6.600 3.100L25 42h-9A10 10 0 0 1 6 32z"/><path d="M53.500 23.500a12 12 0 0 1 0 17" class="g" opacity=".62"/>',
 agences:'<circle cx="46" cy="24" r="8.500" opacity=".62"/><path d="M43.500 37.200c10-1.200 17.500 4.300 17.500 14.300a4.500 4.500 0 0 1-4.500 4.500H49c1-7-1-14-5.500-18.800z" opacity=".62"/><circle cx="24" cy="19" r="11.500"/><path d="M3 51.500C3 41 11.500 35 24 35s21 6 21 16.500a4.500 4.500 0 0 1-4.500 4.500h-33A4.500 4.500 0 0 1 3 51.500z"/>',
 gestion:'<path d="M32 24v9M16 43v-3a7 7 0 0 1 7-7h18a7 7 0 0 1 7 7v3" class="g" opacity=".62"/><circle cx="32" cy="15" r="11"/><rect x="5" y="40" width="23" height="18" rx="7"/><rect x="36" y="40" width="23" height="18" rx="7"/>'};
document.body.insertAdjacentHTML('beforeend',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${[['l',APP_TONE],['d',APP_TONE_D]].flatMap(([m,o])=>Object.entries(o).map(([k,c])=>[m+'-'+k,c])).map(([k,[a,b]])=>`<linearGradient id="apg-${k}" gradientUnits="userSpaceOnUse" x1="20" y1="4" x2="40" y2="60"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join('')}<mask id="apm-h" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64"><path d="M0 0h64v64H0z" fill="#fff"/><circle cx="47" cy="46" r="17.500" fill="#000"/></mask></defs></svg>`);
const appArt=(k,c)=>`<span class="apic ap-${k}${c?' '+c:''}" aria-hidden="true"><svg viewBox="0 0 64 64" style="--gl:url(#apg-l-${k});--gd:url(#apg-d-${k})">${APP_GLYPH[k]}</svg></span>`;

/* ---------- login: the six apps come out of the logo one by one, then turn around it ----------
   One clock drives everything: each icon has a springy distance from the logo (0 = hidden behind it, 1 = on the ring),
   a wobble that dies out, and a shared angle. The turn only starts once all six are out (T1); the glimpse of the app
   fades in after that (delays in styles.css, .lx). It never stops while the page is open.
   Reduced motion (a setting of the computer): no burst and no wobble, the icons are in place and turn slowly.
   Clicking the logo plays the whole thing, in both cases. */
const ORB={t:0,ang:0,calm:false,last:0,seen:-1e9,raf:0};
const RMO=matchMedia('(prefers-reduced-motion:reduce)');
const orbHtml=()=>`<div class="orb">${APPS.map(k=>appArt(k,'orb-i')).join('')}<button type="button" class="orb-logo" data-act="orbplay" aria-label="${esc(t('orbPlay'))}" title="${esc(t('orbPlay'))}"><svg class="orb-sh" viewBox="-60 -60 120 120" aria-hidden="true"><path/></svg>${logo.replace('class="logo"','class="logo orb-mk"')}</button></div>`;
// underdamped spring from 0 to 1, x = seconds since it was released
const orbSpring=(x,z,w)=>{if(x<=0)return 0;const d=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*x)*(Math.cos(d*x)+z*w/d*Math.sin(d*x))};
const orbCookie=a=>{let d='';for(let i=0;i<=108;i++){const h=i/108*Math.PI*2,r=52*(1+a*Math.cos(9*h));d+=(i?'L':'M')+(r*Math.cos(h)).toFixed(2)+' '+(r*Math.sin(h)).toFixed(2)}return d+'z'};
function orbMount(replay){cancelAnimationFrame(ORB.raf);const el=$('.orb');if(!el)return;
 const now=performance.now();if(replay||now-ORB.seen>1500){ORB.calm=RMO.matches&&!replay;ORB.t=ORB.calm?99:0;ORB.ang=0} // same page redrawn (language, wrong password): keep turning
 const its=[...el.querySelectorAll('.orb-i')],btn=el.querySelector('.orb-logo'),sh=el.querySelector('.orb-sh'),path=sh.firstElementChild,mk=el.querySelector('.orb-mk');
 const T0=.7,GAP=.17,T1=T0+6*GAP+.55;let rx,ry,shape=-1;
 const W=()=>el.clientWidth+el.clientHeight*1e4;let sz;
 const size=()=>{sz=W();const h=its[0].offsetWidth/2+6;rx=el.clientWidth/2-h;ry=Math.min(el.clientHeight/2-h,rx*1.05);rx=Math.min(rx,ry*1.65)};size();
 for(const a of $('.lback')?.getAnimations({subtree:true})||[]){a.currentTime=ORB.t*1000;a.play()}
 const draw=()=>{const T=ORB.t;let kick=0;
  its.forEach((n,i)=>{const x=T-T0-i*GAP,r=orbSpring(x,.5,7),a=ORB.ang+i*Math.PI/3-Math.PI/2,dp=Math.sin(a);
   if(x>0)kick+=Math.exp(-7*x)*Math.sin(16*x);
   const X=r*rx*Math.cos(a),Y=r*ry*dp;
   const rot=x>0?(i%2?-1:1)*30*Math.exp(-2*x)*Math.sin(11*x):0,sc=Math.max(0,Math.min(1.12,.25+.75*r))*(x>0)*(.95+.07*dp);
   n.style.transform=`translate(-50%,-50%) translate(${X.toFixed(2)}px,${Y.toFixed(2)}px) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
   const z=x>.6?3:1;if(n._z!==z)n.style.zIndex=n._z=z});
  const am=+(.055*orbSpring(T-T0,.5,9)).toFixed(4);if(am!==shape)path.setAttribute('d',orbCookie(shape=am));
  const s=orbSpring(T,.62,11)*(1+.05*kick);btn.style.transform=`translate(-50%,-50%) scale(${s.toFixed(4)})`;
  sh.style.transform=`rotate(${(-ORB.ang*22).toFixed(2)}deg)`;mk.style.transform=`rotate(${(5*kick).toFixed(2)}deg)`};
 ORB.last=now;const step=ts=>{if(!el.isConnected)return;const dt=Math.min(.05,Math.max(0,(ts-ORB.last)/1000));ORB.last=ORB.seen=ts;
  ORB.t+=dt;
  const x=ORB.t-T1,w=ORB.calm?.16:x<=0?0:(1-Math.exp(-2.2*x))*(.28+1.5*Math.exp(-.6*x));ORB.ang+=w*dt;
  if(sz!==W())size();draw();ORB.raf=requestAnimationFrame(step)};
 draw();ORB.raf=requestAnimationFrame(step)}
Object.assign(IC,{home:'M3.500 11 12 4l8.500 7M6 9.500V20h4.500v-5.500h3V20H18V9.500',f_caps:IC.formation,f_cal:IC.planning,f_syn:'M4 5h16v14H4zM4 10h16M10 10v9',f_reg:IC.list});

/* the app switcher (nine dots) */
const appsBtn=u=>`<button class="iconbtn appsbtn${u.role==='employe'?' only-wide':''}" data-act="apps" aria-haspopup="dialog" aria-expanded="${!!S.ap}" aria-label="${esc(t('apSwitch'))}" title="${esc(t('apSwitch'))}"><svg viewBox="0 0 24 24" aria-hidden="true">${[5,12,19].map(y=>[5,12,19].map(x=>`<circle cx="${x}" cy="${y}" r="2.1"/>`).join('')).join('')}</svg></button>`;
const apN=n=>n?`<span class="n">${n>99?'99+':n}</span>`:'';
function apHtml(u){const k=curApp(u);return`<div class="np-back" data-act="apx"></div><section id="ap" class="ap${S.apAnim?' anim':''}" role="dialog" aria-label="${esc(t('apSwitch'))}">
 <div class="apg">${appsFor(u).map(x=>{const n=appCount(u,x);return`<button class="apt" data-act="go" data-v="app:${x}"${x===k?' aria-current="true"':''}>${appArt(x)}<span>${esc(t('ap_'+x))}</span>${apN(n)}</button>`}).join('')}</div>
 <button class="btn aph" data-act="go" data-v="home">${ic('home')}${esc(t('apHome'))}</button></section>`}
function apPlace(){const b=$('.appsbtn'),p=$('#ap');if(!b||!p)return;const r=b.getBoundingClientRect();
 if(SIDE.matches){const sb=$('.top').getBoundingClientRect();p.style.top=Math.round(Math.max(12,r.top-6))+'px';p.style.left=Math.round(sb.right+12)+'px';p.style.right='auto'}
 else{p.style.left='';p.style.top=Math.round(r.bottom+10)+'px';p.style.right=Math.max(12,Math.round(innerWidth-r.right-8))+'px'}}

/* the home page: the person's apps, then everything waiting for them across those apps */
function homeTodo(u){const pl=(k,n)=>t(k+(n>1?'_n':'_1')).replace('{n}',n);
 const key={horaire:u.role==='employe'?'td_myshift':S.sched?.slots?'td_short':'td_short7',hrdocs:u.role==='employe'?'td_mydoc':'td_doc',hrdispos:'td_dispo',annonces:u.role==='directeur'?'td_annok':'td_ann',formation:'td_cap',queue:u.role==='coordonnateur'?'td_conf':'td_verif',invoices:'td_inv',hiring:'td_hire'};
 return navAll(u).filter(n=>n[2]&&key[n[0]]).map(n=>({v:n[0],k:appOf(n[0],u),label:n[1],text:pl(key[n[0]],n[2])})).sort((a,b)=>APPS.indexOf(a.k)-APPS.indexOf(b.k))}
function vHome(m,u){const T=homeTodo(u);m.className='home';
 m.innerHTML=`<div class="head"><div><h1>${esc(t('homeHi').replace('{n}',u.name.split(' ')[0]))}</h1><p class="sub">${esc(t('homeSub'))}</p></div></div>
 <div class="hm-grid">${appsFor(u).map(k=>{const L=appNav(u,k).filter(n=>n[0]!=='more').map(n=>n[1]);return`<button class="hm-tile" data-act="go" data-v="app:${k}">${appArt(k)}<span class="hm-ht"><span class="hm-hn"><b>${esc(t('ap_'+k))}</b>${apN(appCount(u,k))}</span><span class="hm-hd">${esc(t('apd_'+k))}</span>${L.length>1?`<span class="hm-hs">${esc(L.join(' · '))}</span>`:''}</span></button>`}).join('')}</div>
 <h2 class="hm-hh">${esc(t('homeTodo'))}</h2>
 ${T.length?`<div class="hm-todo">${T.map(x=>`<button data-act="go" data-v="${x.v}">${appArt(x.k)}<b>${esc(x.text)}</b><span>${esc(t('ap_'+x.k)===x.label?x.label:t('ap_'+x.k)+' › '+x.label)}</span>${ic('chev')}</button>`).join('')}</div>`:`<p class="mute">${esc(t('homeNone'))}</p>`}`}
Object.assign(D.fr,{orbPlay:'Rejouer l’animation',home:'Accueil',homeHi:'Bonjour {n}',homeSub:'Vos applications, avec un seul compte.',homeTodo:'À faire',homeNone:'Rien ne vous attend pour le moment.',apSwitch:'Changer d’application',apHome:'Accueil Présence+',
 ap_horaire:'Horaire',ap_documents:'Documents',ap_formation:'Formation',ap_annonces:'Annonces',ap_agences:'Agences',ap_gestion:'Gestion',
 apd_horaire:'Qui travaille, quand, et qui remplace qui.',apd_documents:'Remplir, signer et suivre les formulaires.',apd_formation:'Les formations à faire et celles déjà faites.',apd_annonces:'Les nouvelles de la résidence.',apd_agences:'Le personnel d’agence, ses feuilles et ses factures.',apd_gestion:'Les comptes et l’organisation.',
 td_myshift_1:'1 quart modifié récemment',td_myshift_n:'{n} quarts modifiés récemment',td_short_1:'1 poste à combler aujourd’hui ou demain',td_short_n:'{n} postes à combler aujourd’hui et demain',td_short7_1:'1 quart à combler d’ici 7 jours',td_short7_n:'{n} quarts à combler d’ici 7 jours',
 td_doc_1:'1 document attend votre décision',td_doc_n:'{n} documents attendent votre décision',td_mydoc_1:'1 document attend votre réponse',td_mydoc_n:'{n} documents attendent votre réponse',td_dispo_1:'1 feuille de disponibilités à recevoir',td_dispo_n:'{n} feuilles de disponibilités à recevoir',
 td_annok_1:'1 annonce du siège social à approuver',td_annok_n:'{n} annonces du siège social à approuver',td_ann_1:'1 nouvelle annonce à lire',td_ann_n:'{n} nouvelles annonces à lire',td_cap_1:'1 capsule obligatoire à visionner',td_cap_n:'{n} capsules obligatoires à visionner',
 td_conf_1:'1 feuille d’agence à confirmer',td_conf_n:'{n} feuilles d’agence à confirmer',td_verif_1:'1 feuille d’agence à vérifier',td_verif_n:'{n} feuilles d’agence à vérifier',td_inv_1:'1 facture d’agence à vérifier',td_inv_n:'{n} factures d’agence à vérifier',td_hire_1:'1 inscription à approuver',td_hire_n:'{n} inscriptions à approuver'});
Object.assign(D.en,{orbPlay:'Play the animation again',home:'Home',homeHi:'Hello {n}',homeSub:'Your apps, with a single account.',homeTodo:'To do',homeNone:'Nothing is waiting for you right now.',apSwitch:'Switch app',apHome:'Présence+ home',
 ap_horaire:'Schedule',ap_documents:'Documents',ap_formation:'Training',ap_annonces:'Announcements',ap_agences:'Agencies',ap_gestion:'Management',
 apd_horaire:'Who works, when, and who replaces whom.',apd_documents:'Fill in, sign and follow forms.',apd_formation:'Training to do and training done.',apd_annonces:'News from the residence.',apd_agences:'Agency staff, their sheets and invoices.',apd_gestion:'Accounts and organization.',
 td_myshift_1:'1 shift changed recently',td_myshift_n:'{n} shifts changed recently',td_short_1:'1 position to fill today or tomorrow',td_short_n:'{n} positions to fill today and tomorrow',td_short7_1:'1 shift to fill in the next 7 days',td_short7_n:'{n} shifts to fill in the next 7 days',
 td_doc_1:'1 document needs your decision',td_doc_n:'{n} documents need your decision',td_mydoc_1:'1 document needs your answer',td_mydoc_n:'{n} documents need your answer',td_dispo_1:'1 availability form to receive',td_dispo_n:'{n} availability forms to receive',
 td_annok_1:'1 head-office announcement to approve',td_annok_n:'{n} head-office announcements to approve',td_ann_1:'1 new announcement to read',td_ann_n:'{n} new announcements to read',td_cap_1:'1 required capsule to watch',td_cap_n:'{n} required capsules to watch',
 td_conf_1:'1 agency sheet to confirm',td_conf_n:'{n} agency sheets to confirm',td_verif_1:'1 agency sheet to verify',td_verif_n:'{n} agency sheets to verify',td_inv_1:'1 agency invoice to verify',td_inv_n:'{n} agency invoices to verify',td_hire_1:'1 sign-up to approve',td_hire_n:'{n} sign-ups to approve'});

/* ---------- the first-login tutorial (user's ask, 2026-12-31) ----------
   Opens by itself the first time an account signs in, once per account (users.tour_at), and again from the account page.
   It walks through the person's own menu: one step per app (or per section when there is a single app), the path a document
   follows, and what is waiting for them. A new hire sees it after the first steps, and a required capsule always goes first. */
Object.assign(IC,{tour:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.600 9.500a2.500 2.500 0 1 1 3.600 2.200c-.8.4-1.200 1-1.200 1.900M12 16.800v.01'});
const tx=a=>L==='en'?a?.[1]||'':(a?.[0]||'').replace(/« /g,'«\u00a0').replace(/ ([»:?])/g,'\u00a0$1'); // no line break before French punctuation
const tuKey=u=>'pp-tour-'+u.id;
function tourSync(u,gated){if(!TR||!TX)return;
 if(TR.active()){if(gated||S.tourOf!==u.id)TR.close();else TR.refresh();return}
 if(u.tour||S.tourSeen===u.id||gated||S.view==='onboard'||document.body.classList.contains('dlg'))return;
 let i=0;try{i=+sessionStorage.getItem(tuKey(u))||0}catch(e){}tourOpen(u,i)}
function tourOpen(u,i){S.tourOf=u.id;S.np=false;const s=tourSteps(u);
 TR.open({steps:s,i,labels:tourLabels(),onStep:n=>{try{sessionStorage.setItem(tuKey(u),n)}catch(e){}},
  onAct:(a,v)=>{if(a==='lang'){L=v;LS.set('ft-lang',L);document.documentElement.lang=L;render();TR.setSteps(tourSteps(u),tourLabels())}else if(a==='go'){TR.end('done');go(v)}},
  onEnd:how=>{S.tourSeen=u.id;try{sessionStorage.removeItem(tuKey(u))}catch(e){}if(!u.tour){u.tour=true;api('POST','/api/me/tour').catch(e=>console.error(e))}
   go(appsFor(u).length>1&&!(u.role==='employe'&&PHONE.matches)?'home':navAll(u)[0][0]);if(how==='skip')toast(tx(TX.LABELS.skipped))}})}
const tourLabels=()=>Object.fromEntries(['next','back','skip','of'].map(k=>[k,tx(TX.LABELS[k])]));
// the little pictures beside the three principles, made of the app's own pieces
function tourPic(v,u){const b=(c,x)=>`<i class="tu-pb ${c}">${ic(x)}</i>`;
 return({apps:()=>`<span class="tu-ap">${appsFor(u).slice(0,4).map(k=>appArt(k)).join('')}</span>`,badge:()=>`<span class="tu-bd">${ic('bell')}<b>3</b></span>`,btns:()=>b('no','xm')+b('ok','check'),
  chips:()=>'<i class="tu-dt y"></i><i class="tu-dt g"></i><i class="tu-dt r"></i>',code:()=>'<span class="tu-cd">482 913</span>',back:()=>b('no','back'),pay:()=>b('ok','check')+b('nv','invoices'),sheet:()=>b('nv','forms'),lock:()=>b('nv','lock'),steps:()=>'<span class="tu-st"><b>1</b><b>2</b><b>3</b></span>'}[v]||(()=>''))()}
function tourSteps(u){const X=TX.LABELS,r=u.role,apps=appsFor(u),multi=apps.length>1,emp=r==='employe',ph=PHONE.matches,n1=(u.name||'').split(' ')[0];
 const head=(art,title,lead)=>`<div class="tu-h">${art||''}<div><h2 id="tuT">${esc(title)}</h2>${lead?`<p>${esc(lead)}</p>`:''}</div></div>`;
 const said=(art,title,text)=>head(art,title)+`<p class="tu-say">${esc(text)}</p>`;
 const rows=l=>`<ul class="tu-l">${l.map(([a,b,c])=>`<li>${a?`<span class="tu-i">${a}</span>`:''}<span><b>${esc(b)}</b>${c?`<span>${esc(c)}</span>`:''}</span></li>`).join('')}</ul>`;
 const say=k=>tx(TX.SEC[r+'.'+k]||TX.SEC[k]);
 const nm=n=>ph&&n[4]!=='w'?n[3]:n[1];
 const tab=f=>()=>[...document.querySelectorAll('.top .tabs button')].filter(b=>b.offsetParent&&f(b.dataset.v));
 const path=(p,k,tg)=>({key:'p-'+k,go:tg.go,target:tg.target,html:head('',tx(p.t),tx(p.d))+`<ol class="tu-p">${p.s.map(([w,a,b,c],i)=>{const me1=w.split(' ').includes(r);return`<li${me1?' class="me"':''}><span class="tu-pn">${i+1}</span><span><b>${esc(me1?tx(X.you):tx(a))}</b><span>${esc(tx(me1&&c||b))}</span></span></li>`}).join('')}</ol>${p.n?`<p class="tu-note">${esc(tx(p.n))}</p>`:''}`});
 const at=v=>()=>{if(S.view!==v.split(':')[0]||v.startsWith('app:'))go(v);else window.scrollTo(0,0)};
 const start=multi&&!(emp&&ph)?'home':navAll(u)[0][0];
 const out=[];
 // principles
 out.push({key:'rules',go:at(start),html:head('',tx(X.rules))+`<ul class="tu-r">${TX.RULES[r].map(x=>`<li><span class="tu-v">${tourPic(x.v,u)}</span><span><b>${esc(tx(x.t).replace('{k}',apps.length))}</b><span>${esc(tx(x.d))}</span></span></li>`).join('')}</ul>`});
 if(start==='home')out.push({key:'home',go:at('home'),target:()=>[$(ph?'.hm-tile':'.hm-grid')],html:head('',tx(X.home),tx(X.homeH))+rows([[ic('home'),tx(X.homeApps),tx(X.homeAppsH)],[ic('check'),tx(X.homeTodo),tx(X.homeTodoH)]])});
 // the person's apps, or the sections of the only one
 const PT=TX.PATHS[r]||{};
 if(multi)for(const k of apps){const secs=appNav(u,k).filter(n=>n[0]!=='more');const locked=k==='horaire'&&S.sched?.locked;if(locked)continue; // paid module that is off: nothing to learn yet
  const first=navId(secs[0]),ids=new Set(secs.map(navId));
  const tg=emp&&ph?{go:at(first),target:tab(v=>v===first)}:{go:at('app:'+k),target:tab(v=>ids.has(v)||v==='more')};
  const solo=secs.length===1&&nm(secs[0])===t('ap_'+k)||emp&&ph&&k!=='documents'; // one section, same name as its app: say it once
  const body=solo?'':emp&&k==='documents'?`<p class="tu-note">${esc(tx(TX.FORMS_T))}</p>`+rows(TX.FORMS.map(([c,code,a,b])=>[`<span class="hrsw hr-${c}">${code}</span>`,tx(a),tx(b)]))
   :rows(secs.filter(n=>!(emp&&ph&&n[4]==='w')).map(n=>[secs.length>1?ic(n[5]?'f_'+n[5]:n[0]):'',nm(n),say(navId(n))]));
  out.push({key:k,...tg,html:solo?said(appArt(k),t('ap_'+k),say(first)):head(appArt(k),t('ap_'+k),t('apd_'+k))+body});
  if(PT[k])out.push(path(PT[k],k,tg))}
 else for(const n of navAll(u)){const v=navId(n),tg={go:at(v),target:tab(x=>x===v)};out.push({key:v,...tg,html:said(`<span class="tu-hi">${ic(n[0])}</span>`,n[1],say(v))});if(PT[v])out.push(path(PT[v],v,tg))}
 // account and top buttons
 if(emp){const q=[[ic('mydispo'),tx(X.dispo),tx(X.dispoH)]];if(S.sched&&!S.sched.locked)q.push([ic('punch'),tx(X.pin),tx(X.pinH)]);q.push([ic('account'),tx(X.lang),tx(X.langH)]);
  out.push({key:'acc',go:at('account'),target:()=>ph?tab(v=>v==='account')():[SIDE.matches?$('.top .who'):$('.top .row1 > .iconbtn[data-v=account]')],html:head('',tx(X.empAcc),tx(X.empAccH))+rows(q)})}
 const q=[];if(multi&&!(emp&&ph))q.push([ic('apps9'),tx(X.sw),tx(X.swH)]);q.push([ic('bell'),tx(X.bell),tx(X.bellH)]);if(!emp)q.push([ic('account'),tx(X.acc),tx(SIDE.matches?X.accSide:X.accH)]);
 out.push({key:'top',go:at(start),target:()=>[...document.querySelectorAll('.top .appsbtn,.top .bell,.top .row1 > .iconbtn[data-v=account]')].filter(b=>b.offsetParent&&!(emp&&b.dataset.v==='account')),html:q.length>1?head('',tx(X.top),tx(X.topH))+rows(q):said(`<span class="tu-hi">${q[0][0]}</span>`,q[0][1],q[0][2])});
 // what is waiting for them
 const T=homeTodo(u).slice(0,3);
 out.push({key:'end',go:at(start),next:tx(X.finish),html:head('',tx(X.end).replace('{n}',n1),tx(T.length?X.endTodo:X.endNone))+(T.length?`<div class="tu-go">${T.map(x=>`<button type="button" data-tu="go" data-v="${esc(x.v)}">${appArt(x.k)}<b>${esc(x.text)}</b>${ic('chev')}</button>`).join('')}</div>`:'')+`<p class="tu-note">${esc(tx(X.endFind))}</p>`});
 const orb=multi?apps:[];
 out.unshift({key:'hi',next:tx(X.start),wide:true,go:at(start),html:`<div class="tu-hero" aria-hidden="true">${orb.map((k,i)=>`<span class="tu-o" style="--i:${i};--x:${((i+.5)/orb.length*2-1).toFixed(3)}">${appArt(k)}</span>`).join('')}${logo.replace('class="logo"','class="logo tu-lg"')}</div>
  <h2 id="tuT" class="tu-big">${esc(tx(X.hi).replace('{n}',n1))}</h2><p class="tu-role">${esc(tx(TX.ROLE[r]))}</p><p class="tu-sub">${esc(tx(X.hiH).replace('{k}',out.length))}</p>
  <div class="seg tu-lang"><button type="button" data-tu="lang" data-v="fr" aria-pressed="${L==='fr'}">Français</button><button type="button" data-tu="lang" data-v="en" aria-pressed="${L==='en'}">English</button></div>`});
 return out}
Object.assign(IC,{apps9:[5,12,19].map(y=>[5,12,19].map(x=>`M${x-.8} ${y}h1.600`).join('')).join('')});
document.addEventListener('click',e=>{if(e.target.closest('[data-act="tour"]')&&TR&&S.meU)tourOpen(S.meU,0)});
}
