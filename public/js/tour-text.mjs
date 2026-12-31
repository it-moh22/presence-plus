// What the tutorial says. Every text is [français, English].
// The section NAMES are never written here: they come from the person's real menu, so the tutorial always matches the screen.
// A line is looked up as 'role.section' first, then 'section'.
export const LABELS = {
  next: ['Suivant', 'Next'], back: ['Retour', 'Back'], skip: ['Passer', 'Skip'], of: ['{i} sur {n}', '{i} of {n}'],
  start: ['Commencer', 'Start'], finish: ['Terminer', 'Finish'], you: ['Vous', 'You'],
  replay: ['Revoir le tutoriel', 'Replay the tutorial'], replayH: ['Comment fonctionnent vos applications', 'How your apps work'],
  skipped: ['Tutoriel fermé. Vous le retrouverez dans votre compte.', 'Tutorial closed. You will find it in your account.'],
  hi: ['Bienvenue, {n}', 'Welcome, {n}'],
  hiH: ['{k} étapes courtes pour comprendre l’essentiel. Vous pourrez les revoir quand vous voulez dans votre compte.', '{k} short steps to learn the essentials. You can replay them anytime from your account.'],
  rules: ['Trois choses à retenir', 'Three things to remember'],
  home: ['Votre page d’accueil', 'Your home page'], homeH: ['Tout part d’ici.', 'Everything starts here.'],
  homeApps: ['Vos applications', 'Your apps'], homeAppsH: ['Ouvrez une carte pour entrer dans l’application.', 'Open a card to enter the app.'],
  homeTodo: ['À faire', 'To do'], homeTodoH: ['Tout ce qui vous attend, réuni dans une seule liste. Commencez votre journée ici.', 'Everything waiting for you, in one list. Start your day here.'],
  top: ['Toujours à portée de main', 'Always within reach'], topH: ['Ces boutons sont là sur toutes les pages.', 'These buttons are on every page.'],
  sw: ['Changer d’application', 'Switch app'], swH: ['Les neuf points ouvrent la liste de vos applications.', 'The nine dots open the list of your apps.'],
  bell: ['Notifications', 'Notifications'], bellH: ['La cloche vous prévient quand il y a du nouveau. Touchez une ligne pour ouvrir la page concernée.', 'The bell tells you when something is new. Tap a line to open its page.'],
  acc: ['Votre compte', 'Your account'], accH: ['Langue, mot de passe et ce tutoriel.', 'Language, password and this tutorial.'], accSide: ['Votre nom, en bas du menu : langue, mot de passe et ce tutoriel.', 'Your name, at the bottom of the menu: language, password and this tutorial.'],
  empAcc: ['Compte', 'Account'], empAccH: ['Vos réglages personnels.', 'Your personal settings.'],
  dispo: ['Mes disponibilités', 'My availability'], dispoH: ['La feuille orange : dites quand vous pouvez travailler.', 'The orange form: say when you can work.'],
  pin: ['NIP de poinçon', 'Punch PIN'], pinH: ['Les chiffres à taper sur la tablette à l’arrivée et au départ. Ne les partagez jamais.', 'The digits you type on the tablet when you arrive and leave. Never share them.'],
  lang: ['Langue et mot de passe', 'Language and password'], langH: ['Vous y retrouvez aussi ce tutoriel.', 'You will also find this tutorial there.'],
  end: ['C’est à vous, {n}', 'Over to you, {n}'], endTodo: ['Voici ce qui vous attend. Touchez une ligne pour commencer.', 'Here is what is waiting for you. Tap a line to begin.'],
  endNone: ['Rien ne vous attend pour le moment.', 'Nothing is waiting for you right now.'], endFind: ['Un doute plus tard ? Ouvrez votre compte, puis « Revoir le tutoriel ».', 'Not sure later? Open your account, then “Replay the tutorial”.'],
};

// one sentence: what this person does in Présence+
export const ROLE = {
  directeur: ['Vous dirigez la résidence : vous voyez tout et vous donnez l’accord final.', 'You run the residence: you see everything and give the final approval.'],
  agent_horaire: ['Vous bâtissez l’horaire et vous répondez aux demandes des employés.', 'You build the schedule and answer the employees’ requests.'],
  agente_admin: ['Vous gérez les dossiers des employés, de l’embauche au classement.', 'You manage the employees’ files, from hiring to filing.'],
  coordonnateur: ['Vous confirmez les heures du personnel d’agence et vous signez les feuilles vertes.', 'You confirm the agency staff’s hours and sign the green forms.'],
  chef_unite: ['Vous suivez votre équipe de soins : ses documents, sa formation et son horaire.', 'You follow your care team: its documents, training and schedule.'],
  chef_maint: ['Vous suivez votre équipe : ses documents, sa formation et son horaire.', 'You follow your team: its documents, training and schedule.'],
  siege: ['Vous envoyez les formations et les annonces à toutes les résidences du groupe.', 'You send training and announcements to every residence of the group.'],
  employe: ['Vos demandes, vos formations et les nouvelles de la résidence, au même endroit.', 'Your requests, your training and the residence’s news, in one place.'],
  agence_proprio: ['Vous gérez vos employés, vous validez leurs feuilles et vous facturez les résidences.', 'You manage your employees, validate their sheets and invoice the residences.'],
  agence_employe: ['Vous remplissez ici la feuille de chacun de vos quarts. Plus de papier.', 'You fill in the sheet for each of your shifts here. No more paper.'],
  admin: ['Vous ouvrez les résidences et les agences sur la plateforme.', 'You open the residences and agencies on the platform.'],
  securite: ['Vous surveillez les accès et la protection des renseignements.', 'You watch over access and the protection of information.'],
};

// the three principles. `v` is the little picture beside the text (drawn in app.js)
const R = {
  apps: { v: 'apps', t: ['Un compte, {k} applications', 'One account, {k} apps'], d: ['Chaque application a un seul travail. Vous voyez seulement celles dont vous avez besoin.', 'Each app has a single job. You only see the ones you need.'] },
  red: { v: 'badge', t: ['Un chiffre rouge vous attend', 'A red number is waiting for you'], d: ['Il compte ce que vous avez à lire ou à traiter. Commencez toujours par là.', 'It counts what you have to read or handle. Always start there.'] },
  decide: { v: 'btns', t: ['Vert accepte, rouge refuse', 'Green accepts, red refuses'], d: ['Le rouge est toujours à gauche, le vert à droite. Quand vous refusez ou retournez, écrivez pourquoi.', 'Red is always on the left, green on the right. When you refuse or return something, write why.'] },
  answer: { v: 'chips', t: ['Suivez vos demandes par leur couleur', 'Follow your requests by colour'], d: ['Jaune : en attente. Vert : acceptée. Rouge : refusée ou à corriger, avec la raison.', 'Yellow: waiting. Green: accepted. Red: refused or to fix, with the reason.'] },
  one: { v: 'sheet', t: ['Un quart, une feuille', 'One shift, one sheet'], d: ['Remplissez-la à la fin du quart, avant de quitter la résidence.', 'Fill it in at the end of the shift, before you leave the residence.'] },
  back: { v: 'back', t: ['Rouge : à corriger', 'Red: to fix'], d: ['Une feuille retournée revient avec un commentaire. Corrigez-la, puis renvoyez-la.', 'A returned sheet comes back with a comment. Fix it, then send it again.'] },
  proof: { v: 'code', t: ['Le code prouve votre présence', 'The code proves you were there'], d: ['Le coordonnateur vous montre un code à 6 chiffres. Entrez-le avant d’envoyer.', 'The coordinator shows you a 6-digit code. Enter it before you send.'] },
  sees: { v: 'lock', t: ['Chacun voit seulement ce qui le concerne', 'People only see what concerns them'], d: ['Le rôle choisi à la création du compte décide des pages visibles.', 'The role chosen when the account is created decides which pages are visible.'] },
  order: { v: 'steps', t: ['L’ordre compte', 'Order matters'], d: ['D’abord la résidence ou l’agence, puis la personne qui la dirige. Elle crée ensuite les autres comptes.', 'First the residence or agency, then the person who runs it. They then create the other accounts.'] },
  paid: { v: 'pay', t: ['Validée, puis facturée', 'Validated, then invoiced'], d: ['Seules les feuilles que vous avez validées peuvent aller sur une facture.', 'Only the sheets you have validated can go on an invoice.'] },
  agree: { v: 'steps', t: ['La résidence garde le dernier mot', 'The residence has the last word'], d: ['Vos annonces passent par la direction de chaque résidence avant d’arriver aux employés.', 'Your announcements go through each residence’s director before reaching the employees.'] },
  signs: { v: 'sheet', t: ['Tout est signé et daté', 'Everything is signed and dated'], d: ['Chaque étape garde le nom, la date et l’heure. Rien ne se perd entre deux bureaux.', 'Each step keeps the name, date and time. Nothing gets lost between two offices.'] },
};
export const RULES = {
  directeur: [R.apps, R.red, R.decide], agent_horaire: [R.apps, R.red, R.decide], agente_admin: [R.apps, R.red, R.decide], coordonnateur: [R.apps, R.red, R.decide], chef_unite: [R.apps, R.red, R.decide], chef_maint: [R.apps, R.red, R.decide],
  siege: [R.apps, R.sees, R.agree], employe: [R.apps, R.red, R.answer], agence_proprio: [R.red, R.paid, R.decide], agence_employe: [R.one, R.proof, R.back], admin: [R.order, R.sees, R.signs],
};

const RO = ['La feuille de répartition du jour, comme sur papier : qui travaille, à quel poste. Seul l’agent aux horaires peut la modifier.', 'The day’s assignment sheet, as on paper: who works, in which position. Only the scheduling agent can change it.'];
export const SEC = {
  horaire: RO,
  'agent_horaire.horaire': ['Bâtissez la journée poste par poste. Un poste vide vous propose qui peut le prendre, et l’application vous arrête en cas de congé ou de quart en double.', 'Build the day position by position. An empty position suggests who can take it, and the app stops you if there is a leave or a double shift.'],
  'employe.horaire': ['Vos prochains quarts. Touchez « Répartition » pour voir toute l’équipe du jour.', 'Your next shifts. Tap “Assignment” to see the whole team for the day.'],
  punch: ['Les entrées et sorties faites sur la tablette. Un oubli se corrige ici, avec une raison.', 'Punches made on the tablet. A missed one is fixed here, with a reason.'],
  'directeur.punch': ['Les entrées et sorties faites sur la tablette. C’est aussi ici que vous installez la tablette.', 'Punches made on the tablet. This is also where you set the tablet up.'],
  hrdispos: ['Qui est disponible, jour par jour, selon les feuilles orange des employés.', 'Who is available, day by day, from the employees’ orange forms.'],
  mydispo: ['La feuille orange : dites quand vous pouvez travailler.', 'The orange form: say when you can work.'],
  hrdocs: ['Les demandes des employés. Celles qui attendent votre signature sont en premier.', 'The employees’ requests. Those waiting for your signature come first.'],
  'agent_horaire.hrdocs': ['Congés, paie, échanges de quart : acceptez ou refusez chaque demande. Inscrivez les feuilles vertes dans Info Punch.', 'Leaves, pay, shift swaps: accept or refuse each request. Record the green forms in Info Punch.'],
  'agente_admin.hrdocs': ['Quand la direction a signé un congé, avisez l’employé, puis classez la feuille.', 'Once the director has signed a leave, tell the employee, then file the form.'],
  'coordonnateur.hrdocs': ['Les feuilles vertes des employés qui vous ont choisi comme superviseur. Vérifiez, puis signez.', 'Green forms from employees who picked you as their supervisor. Check, then sign.'],
  'chef_unite.hrdocs': ['Les documents de votre équipe. Signez les feuilles vertes qui vous sont adressées.', 'Your team’s documents. Sign the green forms addressed to you.'],
  'chef_maint.hrdocs': ['Les documents de votre équipe. Signez les feuilles vertes qui vous sont adressées.', 'Your team’s documents. Sign the green forms addressed to you.'],
  dossiers: ['Le dossier de chaque employé : coordonnées, documents d’embauche et formations.', 'Each employee’s file: contact details, hiring documents and training.'],
  'chef_unite.dossiers': ['Les personnes de votre équipe et leur dossier.', 'The people on your team and their files.'], 'chef_maint.dossiers': ['Les personnes de votre équipe et leur dossier.', 'The people on your team and their files.'],
  'formation:caps': ['Les courtes capsules à visionner, et qui les a vues.', 'The short capsules to watch, and who has seen them.'],
  'siege.formation:caps': ['Créez une capsule et envoyez-la aux résidences de votre choix. Vous pouvez la rendre obligatoire.', 'Create a capsule and send it to the residences you choose. You can make it mandatory.'],
  'formation:cal': ['Planifiez une séance, invitez les employés, puis notez les présences.', 'Plan a session, invite employees, then record attendance.'],
  'chef_unite.formation:cal': ['Les séances de formation prévues.', 'The planned training sessions.'], 'chef_maint.formation:cal': ['Les séances de formation prévues.', 'The planned training sessions.'],
  'formation:syn': ['D’un coup d’œil : qui est à jour, qui expire bientôt, qui est en retard.', 'At a glance: who is up to date, who expires soon, who is late.'],
  'formation:reg': ['La preuve datée de chaque formation, à imprimer ou à exporter.', 'The dated proof of every training, to print or export.'],
  'employe.formation': ['Les capsules de votre métier. Regardez-les, puis confirmez. Une capsule obligatoire passe avant tout le reste.', 'The capsules for your job. Watch them, then confirm. A mandatory capsule comes before everything else.'],
  annonces: ['Les messages de la direction, présentés comme une lettre. Le chiffre rouge compte celles que vous n’avez pas lues.', 'Messages from management, shown like a letter. The red number counts the ones you have not read.'],
  'directeur.annonces': ['Écrivez, signez et publiez vos annonces. Celles du siège social attendent ici votre accord.', 'Write, sign and publish your announcements. Those from the head office wait here for your approval.'],
  'siege.annonces': ['Écrivez une annonce, signez-la et choisissez les résidences qui la recevront.', 'Write an announcement, sign it and choose the residences that will get it.'],
  dash: ['Les heures d’agence en chiffres : par jour, par agence, par profession.', 'Agency hours in numbers: by day, by agency, by job.'],
  'agence_proprio.dash': ['Vos heures approuvées et vos heures en attente, en un coup d’œil.', 'Your approved and pending hours, at a glance.'],
  queue: ['Les feuilles déjà confirmées par la coordination. Approuvez et signez, ou retournez.', 'Sheets already confirmed by the coordinator. Approve and sign, or return.'],
  'coordonnateur.queue': ['Vérifiez les heures, puis signez. La feuille part ensuite à la direction.', 'Check the hours, then sign. The sheet then goes to the director.'],
  'agence_proprio.queue': ['Les feuilles approuvées par la résidence. Comparez-les à vos registres, puis validez-les.', 'Sheets approved by the residence. Compare them with your records, then validate them.'],
  invoices: ['Chaque ligne est comparée aux feuilles approuvées. Approuvez la facture ou retournez-la.', 'Each line is compared with the approved sheets. Approve the invoice or return it.'],
  'agence_proprio.invoices': ['Choisissez une période : la facture se remplit seule avec vos feuilles validées. Envoyez-la ensuite à la direction. Le bouton Modèle de facture change son apparence.', 'Choose a period: the invoice fills itself with your validated sheets. Then send it to the director. The Invoice template button changes how it looks.'],
  list: ['Tous les quarts faits par le personnel d’agence, avec leur statut.', 'Every shift worked by agency staff, with its status.'],
  'agence_proprio.list': ['Tous les quarts de vos employés, avec leur statut.', 'All your employees’ shifts, with their status.'],
  'agence_employe.list': ['Vos feuilles et où elles sont rendues. Si l’une est retournée, ouvrez-la pour lire le commentaire.', 'Your sheets and where they stand. If one is returned, open it to read the comment.'],
  'agence_employe.new': ['À la fin du quart : inscrivez vos heures, signez avec le doigt, entrez le code du coordonnateur, puis envoyez.', 'At the end of the shift: enter your hours, sign with your finger, enter the coordinator’s code, then send.'],
  'agence_employe.myavail': ['Touchez les quarts où vous êtes libre. Votre agence sait alors quand vous appeler.', 'Tap the shifts when you are free. Your agency then knows when to call you.'],
  forms: ['La feuille que l’employé d’agence remplit. Importez votre PDF et placez-y les champs.', 'The sheet agency employees fill in. Import your PDF and place the fields on it.'],
  agencies: ['Comparez les agences et leurs tarifs, puis ajoutez celles qui travaillent chez vous.', 'Compare agencies and their rates, then add the ones that work with you.'],
  code: ['Votre code à 6 chiffres. Montrez-le à l’employé d’agence à la fin de son quart : il prouve sa présence.', 'Your 6-digit code. Show it to the agency employee at the end of their shift: it proves they were there.'],
  planning: ['Qui les agences envoient, jour par jour.', 'Who the agencies are sending, day by day.'],
  orga: ['Qui fait quoi dans la résidence.', 'Who does what in the residence.'], 'siege.orga': ['Chaque résidence du groupe : sa direction, ses sections et ses équipes.', 'Each residence of the group: its management, sections and teams.'],
  hiring: ['Le nouvel employé scanne le code QR et crée son compte. Vous l’approuvez ici.', 'The new employee scans the QR code and creates an account. You approve it here.'],
  users: ['Créez et gérez les comptes de la résidence.', 'Create and manage the residence’s accounts.'], 'agente_admin.users': ['Créez et gérez les comptes des employés.', 'Create and manage the employees’ accounts.'],
  'agence_proprio.users': ['Créez le compte de chaque employé, puis affectez-le à une résidence. Sans affectation, il ne peut pas remplir de feuille.', 'Create each employee’s account, then assign them to a residence. Without an assignment, they cannot fill in a sheet.'],
  avail: ['Qui est libre, quel jour et à quel quart. Appelez ou affectez directement.', 'Who is free, on which day and shift. Call or assign directly.'],
  agprofile: ['Votre logo, vos services et vos tarifs, tels que les résidences les voient.', 'Your logo, services and rates, as the residences see them.'],
  activity: ['Le journal : qui a fait quoi, et à quelle heure.', 'The log: who did what, and at what time.'],
  residences: ['Créez une résidence avec le compte de sa direction. Réglez aussi son logo, son groupe et le module Horaire.', 'Create a residence with its director’s account. Also set its logo, group and the Schedule module.'],
  platformAg: ['Créez une agence avec le compte de son propriétaire. Les directions l’ajoutent ensuite à leur résidence.', 'Create an agency with its owner’s account. Directors then add it to their residence.'],
};

// the employee's coloured forms, inside Documents
export const FORMS = [
  ['jaune', 'F1', ['Un congé ou une absence', 'A leave or an absence'], ['Feuille jaune', 'Yellow form']],
  ['mauve', 'F1B', ['Échanger un quart avec un collègue', 'Swap a shift with a colleague'], ['Feuille mauve', 'Mauve form']],
  ['verte', 'F5', ['Un poinçon oublié ou inexact', 'A missed or wrong punch'], ['Feuille verte', 'Green form']],
  ['bleue', 'F4', ['Une erreur sur la paie', 'A pay error'], ['Feuille bleue', 'Blue form']],
];
export const FORMS_T = ['Choisissez la feuille selon votre besoin. Remplissez, signez avec le doigt, envoyez.', 'Pick the form you need. Fill it in, sign with your finger, send.'];

// who does what, in order: [the role(s) of the step, who, what they do, the same said to the reader when it is their own step]
const P = {
  sheet: { t: ['Le trajet d’une feuille d’agence', 'The path of an agency sheet'], d: ['Elle passe d’une personne à l’autre, toujours dans cet ordre.', 'It goes from one person to the next, always in this order.'],
    s: [['agence_employe', ['Employé d’agence', 'Agency employee'], ['Remplit la feuille et signe', 'Fills in the sheet and signs'], ['Remplissez la feuille et signez', 'Fill in the sheet and sign']], ['coordonnateur', ['Coordination', 'Coordinator'], ['Confirme les heures et signe', 'Confirms the hours and signs'], ['Confirmez les heures et signez', 'Confirm the hours and sign']], ['directeur', ['Direction', 'Director'], ['Approuve et signe', 'Approves and signs'], ['Approuvez et signez', 'Approve and sign']], ['agence_proprio', ['Agence', 'Agency'], ['Valide, puis facture la résidence', 'Validates, then invoices the residence'], ['Validez, puis facturez la résidence', 'Validate, then invoice the residence']]],
    n: ['Une erreur ? La feuille est retournée avec un commentaire, l’employé la corrige et la renvoie.', 'A mistake? The sheet is returned with a comment, the employee fixes it and sends it again.'] },
  leave: { t: ['Le trajet d’un congé', 'The path of a leave request'], d: ['La feuille jaune passe d’une personne à l’autre, toujours dans cet ordre.', 'The yellow form goes from one person to the next, always in this order.'],
    s: [['employe', ['Employé', 'Employee'], ['Remplit la feuille jaune et signe', 'Fills in the yellow form and signs'], ['Remplissez la feuille jaune et signez', 'Fill in the yellow form and sign']], ['agent_horaire', ['Agent aux horaires', 'Scheduling agent'], ['Accepte ou refuse', 'Accepts or refuses'], ['Acceptez ou refusez', 'Accept or refuse']], ['directeur', ['Direction', 'Director'], ['Confirme et signe', 'Confirms and signs'], ['Confirmez et signez', 'Confirm and sign']], ['agente_admin', ['Agente administrative', 'Administrative agent'], ['Avise l’employé et classe', 'Tells the employee and files it'], ['Avisez l’employé et classez', 'Tell the employee and file it']]],
    n: ['Un refus vient toujours avec une raison.', 'A refusal always comes with a reason.'] },
  green: { t: ['Le trajet d’une feuille verte', 'The path of a green form'], d: ['Quand un poinçon manque, l’employé vous demande de confirmer.', 'When a punch is missing, the employee asks you to confirm.'],
    s: [['employe', ['Employé', 'Employee'], ['Explique le poinçon et signe', 'Explains the punch and signs']], ['coordonnateur chef_unite chef_maint', ['Superviseur', 'Supervisor'], ['Vérifie et signe', 'Checks and signs'], ['Vérifiez et signez', 'Check and sign']], ['agent_horaire', ['Agent aux horaires', 'Scheduling agent'], ['Inscrit la correction dans Info Punch', 'Records the correction in Info Punch']]] },
  hire: { t: ['Le trajet d’une embauche', 'The path of a new hire'], d: ['Du code QR au premier quart.', 'From the QR code to the first shift.'],
    s: [['', ['Nouvel employé', 'New employee'], ['Scanne le code QR et crée son compte', 'Scans the QR code and creates an account']], ['agente_admin', ['Agente administrative', 'Administrative agent'], ['Approuve et choisit le service', 'Approves and picks the service'], ['Approuvez et choisissez le service', 'Approve and pick the service']], ['', ['Nouvel employé', 'New employee'], ['Remplit son dossier et regarde ses capsules', 'Fills in their file and watches their capsules']], ['', ['Présence+', 'Présence+'], ['Ouvre toutes ses applications', 'Opens all their apps']]] },
  news: { t: ['Le trajet d’une annonce', 'The path of an announcement'], d: ['La direction de chaque résidence décide pour la sienne.', 'Each residence’s director decides for their own.'],
    s: [['siege', ['Siège social', 'Head office'], ['Écrit et signe l’annonce', 'Writes and signs the announcement'], ['Écrivez et signez l’annonce', 'Write and sign the announcement']], ['directeur', ['Direction de la résidence', 'Residence director'], ['Approuve, ou refuse avec une raison', 'Approves, or refuses with a reason']], ['employe', ['Employés', 'Employees'], ['Reçoivent l’annonce', 'Receive the announcement']]] },
  open: { t: ['Ouvrir une résidence', 'Opening a residence'], d: ['Vous faites la première étape, la direction fait le reste.', 'You do the first step, the director does the rest.'],
    s: [['admin', ['Plateforme', 'Platform'], ['Crée la résidence et le compte de sa direction', 'Creates the residence and its director’s account'], ['Créez la résidence et le compte de sa direction', 'Create the residence and its director’s account']], ['directeur', ['Direction', 'Director'], ['Crée les comptes de son personnel', 'Creates their staff’s accounts']], ['', ['Embauche', 'Hiring'], ['Les employés créent leur compte avec le code QR', 'Employees create their account with the QR code']]] },
};
// after which app (or section, for the one-app accounts) each path is told
export const PATHS = {
  directeur: { documents: P.leave, agences: P.sheet }, agent_horaire: { documents: P.leave }, agente_admin: { documents: P.leave, gestion: P.hire }, coordonnateur: { documents: P.green, agences: P.sheet },
  chef_unite: { documents: P.green }, chef_maint: { documents: P.green }, siege: { annonces: P.news }, employe: { documents: P.leave }, agence_proprio: { queue: P.sheet }, agence_employe: { new: P.sheet }, admin: { residences: P.open },
};

// the security console (French only, like the console itself)
export const SECURITY = {
  rules: [['Rien de personnel ici', 'Vous ne voyez ni feuille de temps, ni formulaire, ni dossier d’employé.'], ['Votre consultation est notée', 'Chaque ouverture de cette console s’inscrit aussi au journal.'], ['Le journal ne s’efface pas', 'Chaque ligne est liée à la précédente. Une ligne changée ou retirée se voit à la vérification.']],
  tabs: { apercu: 'Commencez ici : les connexions, les échecs et les refus des dernières 24 heures, puis les points à corriger.', journal: 'Tout ce qui touche la sécurité, ligne par ligne. Filtrez par famille, par gravité ou par date.', comptes: 'Tous les comptes et leur dernière connexion. Vous pouvez en suspendre un, avec une raison : il est déconnecté aussitôt.', incidents: 'Inscrivez ici tout incident touchant des renseignements personnels, évaluez le risque, puis suivez les avis à envoyer.', confid: 'La personne responsable de la protection des renseignements et ses coordonnées, publiées pour tous.' },
};
