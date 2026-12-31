# Présence+

Feuilles de temps du personnel d'agence pour les résidences.

Application web qui remplace la « feuille rose » papier que le personnel d'agence remplit à chaque quart dans une résidence.

- **Administration de la plateforme** : seul compte qui crée les résidences (avec le compte de leur direction) et les agences (avec le compte de leur propriétaire).
- **Agent(e) aux horaires** (résidence) : voit le planning de la semaine (qui les agences envoient chaque jour, et si la feuille du quart est envoyée), appelle les agences et consulte les feuilles, sans les signer.
- **Employé(e) d'agence** : remplit le formulaire (profession, date, début, fin, pause, champs personnalisés) et signe au doigt ou à la souris.
- **Coordonnateur(trice)** : confirme et signe, ou retourne la feuille avec un commentaire.
- **Directeur(trice)** : approuve et signe ; crée les formulaires et les comptes de sa résidence (coordination et agent·e·s aux horaires) ; choisit les agences partenaires dans le marché ; consulte le tableau de bord (heures approuvées et en attente, par jour, agence, profession, employé ; copie CSV).
- **Propriétaire d'agence** : voit les heures de son agence, gère ses employé(e)s et les **affecte aux résidences** où ils travaillent.

**Documents internes de la résidence (feuilles verte, jaune et orange)**
- L'application est une **famille d'applications liées**, avec un seul compte et les mêmes données : **Horaire** (répartition, poinçons, disponibilités), **Documents** (formulaires internes, dossiers des employé·e·s), **Formation**, **Annonces**, **Agences** (feuilles roses, factures, agences) et **Gestion** (comptes, embauche, organigramme, activité, résidences). Chaque personne voit seulement les applications de son rôle. La page **Accueil** les présente avec tout ce qui est à faire, et le bouton à neuf points passe de l'une à l'autre. Une personne qui n'a qu'une application (agences, `admin`) y arrive directement. Sur téléphone, les employé·e·s gardent leur barre du bas : chaque onglet est une application. Le classement des sections se trouve dans `appOf()` (`public/js/app.js`).
- À la **première connexion**, chaque compte voit un **tutoriel** adapté à son rôle : trois principes, une étape par application (avec les vrais menus mis en lumière), le trajet d'un document et ce qui l'attend. Il s'ouvre une seule fois par compte (`users.tour_at`), après les premiers pas d'une nouvelle embauche et après les capsules obligatoires ; on le rouvre dans Compte › Revoir le tutoriel. Lecteur : `public/js/tour.mjs` ; textes français et anglais : `public/js/tour-text.mjs`.
- Deux nouveaux rôles, créés par la direction : **agente administrative** (dossiers des employé·e·s, comptes des employé·e·s) et **employé·e de la résidence** (remplit et signe ses formulaires sur son téléphone).
- **Feuille verte (F5, non-conformité de pointage)** : l'employé·e la remplit, signe et choisit son cadre de service ; le cadre signe ; l'agent·e aux horaires la traite (inscrite dans Info Punch).
- **Feuille jaune (F1, demande d'absence autorisée)** : l'employé·e la remplit et signe ; l'agent·e aux horaires accepte ou refuse (raisons obligatoires en cas de refus) et peut cocher « Inscrit à l'horaire » ; la direction confirme la décision et signe ; l'agente administrative confirme que l'employé·e est informé·e et la classe au dossier.
- **Feuille bleue (F4, demande d'ajustement de paie)** : l'employé·e coche la prime, les vacances ou le temps supplémentaire non payés, inscrit le nombre d'heures et ses initiales, puis signe ; l'agent·e aux horaires valide ou refuse (raisons obligatoires) ; la direction autorise et signe. Une demande refusée peut être modifiée et renvoyée.
- **Feuille mauve (F1B, demande d'échange de quart)** : l'employé·e choisit un·e collègue **du même poste** (un PAB est remplacé par un PAB) ; le ou la collègue accepte et signe, ou refuse avec une raison (la demande retourne au demandeur) ; l'agent·e aux horaires approuve ou refuse (raisons obligatoires), signe « Approuvé par » et l'inscrit. Un échange refusé peut être modifié et renvoyé.
- **Feuilles orange (F9, disponibilités RPA-RI et CHSLD)** : dans *Compte et disponibilités*, l'employé·e remplit les mêmes champs que le papier (poste, service, fins de semaine, grille de deux semaines, sur appel, temps supplémentaire) ; l'agent·e aux horaires la reçoit (initiales et date). La page *Disponibilités* montre les grilles de tout le monde.
- À chaque étape : signature au doigt, retour à l'employé·e avec commentaire, notifications, journal d'activité, et PDF rempli et signé (ouvrir ou télécharger).
- Les PDF sont dessinés par l'application (`server/hr-pdf.js`) sur le modèle des formulaires papier, avec le nom de la résidence ; le circuit et les champs sont dans `public/js/hrforms.mjs`, les routes dans `server/hr.js`.
- Démo (Bellagio, mot de passe demo1234) : `johanne` (agente administrative), `mohamed`, `eric`, `sarah`, `yves` (employé·e·s). Une base de démo existante reçoit ces comptes au prochain démarrage.

**Validation par l'agence avant la facturation**
- Après l'approbation de la direction, la feuille arrive dans l'onglet *À valider* du ou de la propriétaire de l'agence de l'employé·e. Il ou elle la valide (commentaire facultatif) ou la retourne à l'employé·e avec un commentaire obligatoire ; la feuille repasse alors par tout le circuit.
- Seules les feuilles validées par l'agence peuvent être facturées. L'étape apparaît dans les signatures de la feuille et dans le journal d'activité.
- Mise à jour d'une base existante : les feuilles déjà approuvées sont considérées comme validées par l'agence, pour ne pas bloquer la facturation en cours.

**Modèles de facture**
- La ou le propriétaire de l'agence choisit l'apparence de ses factures dans *Factures › Modèle de facture* : Classique, Moderne, Papier à lettres, Par employé(e) (sous-total par personne) ou Compact, avec une couleur parmi sept et un aperçu de la vraie page. Ce choix sert aux prochaines factures ; un brouillon ou une facture à corriger peut avoir le sien.
- À l'envoi, le modèle est gardé avec la facture (`invoices.style`) : la direction voit et imprime toujours la même page, même si l'agence change ensuite de modèle. Les factures envoyées avant cette fonction restent en Classique.
- Pages : `public/js/invoice-doc.mjs` ; styles `.it-*` dans `public/css/styles.css`.

**Code de présence en fin de quart**
- Chaque coordonnateur·trice a, dans l'onglet *Code*, un code personnel à 6 chiffres qui change toutes les 15 minutes (compte à rebours). L'ancien code reste valide 1 minute.
- Avant d'envoyer sa feuille, l'employé·e d'agence va voir la coordination et saisit ce code. La feuille et le journal d'activité indiquent avec quel code (donc par qui) la présence a été validée. Ensuite, le circuit habituel continue (à confirmer → à vérifier → approuvée).
- Après 5 codes erronés, l'employé·e est bloqué·e 10 minutes. Une feuille retournée pour correction se renvoie sans nouveau code. Une résidence sans coordination ne demande pas de code.
- Pour que la direction ou les agent·e·s aux horaires affichent aussi un code : ajoutez leur rôle à `CODE_ROLES` dans `server/code.js`.

**Notifications dans l'application**
- Une cloche dans la barre du haut (ordinateur et téléphone) affiche le nombre de notifications non lues. Elle se met à jour avec le rafraîchissement automatique (toutes les 20 s), et un court message annonce les nouvelles.
- Toucher une notification la marque comme lue et ouvre la feuille ou la facture concernée. *Tout marquer comme lu* vide le compteur. L'état actuel de la feuille ou de la facture (À corriger, Payée…) est affiché.
- Qui est averti : direction ↔ propriétaire d'agence pour les factures (envoyée, retournée à corriger avec commentaire, renvoyée, approuvée, payée, messages) et les feuilles retournées par l'agence ; coordination pour les feuilles à confirmer ; direction pour les feuilles à vérifier ; propriétaire pour les feuilles à valider ; employé·e pour une feuille retournée ou validée ; employé·e, coordination et agent·e·s aux horaires pour les affectations. Chacun ne reçoit que ce qui concerne sa résidence ou son agence, jamais ses propres actions.
- Les règles sont dans `recipients()` de `server/activity.js` : chaque événement du journal d'activité crée les notifications.

**Plusieurs résidences**
- Chaque résidence a sa propre direction, sa coordination, ses formulaires (sa feuille PDF), ses agences partenaires et leurs taux convenus, son journal d'activité et ses factures. Une direction ne voit que sa résidence.
- Une agence peut travailler avec plusieurs résidences (partenariat créé par chaque direction depuis son marché).
- Le ou la propriétaire d'agence affecte un·e employé·e à une résidence, avec une date de début et, au besoin, une date de fin (*Employés > Affectations*). L'employé·e voit *Mes affectations* et ne peut remplir que la feuille des résidences où il ou elle est affecté·e, aux dates prévues ; le serveur refuse les autres (`not_assigned`).
- **Disponibilités** : sur son téléphone, l'employé·e indique sa semaine type (Jour, Soir, Nuit), change un jour précis (indisponible, autres quarts ou heures précises), choisit ses résidences préférées et laisse son numéro. Le ou la propriétaire d'agence voit une grille de la semaine (filtres par quart et par profession), la liste des disponibles pour un jour, un bouton *Appeler* et un bouton *Affecter* qui prépare l'affectation pour ce jour.
- Les factures se font par résidence : l'agence choisit la résidence à facturer.
- L'administration de la plateforme a les pages *Résidences* et *Agences* pour les créer. Une nouvelle résidence reçoit un formulaire de départ ; une nouvelle agence apparaît dans le marché de toutes les résidences.
- Qui crée quels comptes : l'administration crée les directions et les propriétaires d'agence ; la direction crée la coordination et les agent·e·s aux horaires ; le ou la propriétaire d'agence crée ses employé·e·s.
- Mise à jour d'une ancienne base : au démarrage, les données existantes sont rattachées automatiquement à une première résidence (le nom de la configuration actuelle) ; chaque employé·e d'agence y reçoit une affectation sans date de fin.

**Votre propre feuille en PDF**
- Dans *Formulaires > Importer un PDF*, la direction téléverse la feuille papier de la résidence (6 pages au maximum), puis place les champs dessus à la souris : données du quart (profession, date, heures, nom, agence…), cases cochées automatiquement (ex. profession = PAB, quart = Nuit, entouré ou coché), signatures (employé·e, coordination, direction) et champs à remplir par l'employé·e, la coordination ou la direction.
- Sur son téléphone, l'employé·e remplit un formulaire simple (pas un PDF minuscule) et peut voir sa feuille telle qu'elle sera imprimée.
- Chaque feuille peut être ouverte ou téléchargée en PDF rempli et signé, pour l'impression et l'archivage.
- Profession, date, début, fin et pause restent toujours demandés : le calcul des heures, le tableau de bord et la facturation ne changent pas.

**Agences : une place de marché**
- Chaque agence a une fiche : logo, présentation, régions desservies, disponibilité 24/7, préavis et **ses propres tarifs horaires** par poste. Le propriétaire d'agence la tient à jour dans *Profil de l'agence*.
- La direction parcourt les agences (*Mes agences* / *Découvrir*), les trie par tarif pour un poste (ex. PAB), compare tous les tarifs dans un tableau (le plus bas en vert), puis **ajoute une agence à sa résidence** ou l'en retire. Une agence retirée ne peut plus envoyer de nouvelles feuilles.
- *Ajouter une agence* crée sa fiche, avec au besoin le compte de son propriétaire.

**Journal d'activité (direction)**
- *Activité* : qui a fait quoi et quand dans la résidence (signatures des employé·e·s, confirmations de la coordination, approbations, retours, factures, formulaires, comptes, agences, connexions), groupé par jour, avec filtres par période, personne, rôle, agence et type, et export CSV.
- Sur chaque feuille, les étapes de signature montrent qui a signé et à quelle heure.

**Facturation (agences → résidence)**
- Les factures utilisent le tarif affiché par l'agence, ou le **taux convenu** que la direction peut fixer pour chaque poste sur la fiche de l'agence (il a priorité).
- Le propriétaire d'agence crée une facture pour une période : les **quarts approuvés** non encore facturés sont ajoutés automatiquement, au taux convenu (TPS 5 % et TVQ 9,975 % calculées). Il peut ajouter des lignes (prime, frais).
- **Vérification automatique** de chaque ligne : feuille non approuvée, heures différentes de la feuille approuvée, taux différent du taux convenu, quart déjà facturé, quart approuvé oublié.
- Flux : *Brouillon → Envoyée → À corriger* (commentaires de la direction, général ou par ligne) *→ Envoyée → Approuvée → Payée*, avec un fil de messages et une version imprimable / PDF.

**Horaire interne et garde-fous (agente aux horaires)**
- **Feuille de répartition** (vue par défaut de *Horaire*) : la même feuille que le fichier Excel des agentes aux horaires, un onglet par feuille (Soins jour, soir, nuit, puis la feuille générale en orange). Une ligne par poste (service, quart, horaire/étage) avec le nom de l'employé·e, *Contingence*, *Remplacement absence interne*, *AG planifié / non planifié*, *Remplacement agence* (remplaçant, agence). En bas : *Ajouts temporaires* (accompagnement RI/CHSLD, formation, orientation, urgence, rehaussement interne ou avec agence), *CNESST – assignation temporaire* et *Notes explicatives*. En haut : *Responsables bâtisse* (jour, soir, nuit). Les lignes FDS (fin de semaine) sont en rouge comme sur papier.
- À l'écran, la feuille commence par *À régler* : les postes vides ou en absence, avec les personnes à appeler. Le tableau dessous donne l'état de chaque poste (Tenu, Remplacé, Absence, À combler, Contingence…). À droite : responsables bâtisse, ajouts, CNESST et notes.
- **Qui fait quoi** : seule l'agente aux horaires crée, modifie et imprime la répartition (et l'horaire). Sur ordinateur, elle travaille dans une grille qui reprend les colonnes de sa feuille Excel (numéros de ligne, cases à cocher, personne suggérée dans chaque case vide). L'en-tête se replie pour laisser la place à la feuille. Le reste du personnel de la résidence la consulte en lecture seule ; les employé·e·s la voient dans *Horaire > Répartition* (hier à deux semaines), sans motif d'absence ni CNESST.
- **Nouvelle répartition** : l'agente choisit une date et part d'une feuille vide ou d'une copie d'une autre journée (`POST /api/repart/:date/copy`). Chaque personne garde son poste seulement si elle est libre et que toutes les vérifications passent ; les autres postes restent vides, en rouge, avec la raison. Dans la grille, elle tape un nom directement dans une case vide (vérifications avant d'enregistrer), ajoute une ligne sous n'importe quelle ligne (« + » au numéro de ligne) ou un poste en bas de la feuille, et un ajout temporaire ou une CNESST depuis le haut de chaque section.
- **Impression** : *Imprimer* (la feuille ouverte) ou *Imprimer les 4 feuilles* sort la copie papier, format légal paysage, une feuille par page, mise en page identique à la feuille Excel. Les signatures (employé·e, remplaçant·e, agence, requérant) se font à la main sur la feuille imprimée : l'application n'en demande aucune.
- Chaque poste vide ou absence est en rouge, avec les deux meilleures personnes à appeler directement sur la ligne : disponibilités de la feuille orange (disponible, sur appel, temps supplémentaire accepté), congés, dossier d'embauche, formations, heures de la semaine et repos. *Tous…* montre la liste complète avec les raisons ; *+ Agence* propose le personnel d'agence affecté à la résidence ce jour-là. Les lignes de chaque feuille se modifient dans *Règles* (`PUT /api/sched/slots`). Données : `shifts.slot / kind / repl_of`, table `repart` (une fiche par jour, `PUT /api/repart/:date`).
- **Module payant.** L'horaire et ses garde-fous sont une option activée par résidence. Seul le compte `admin` l'active : page *Résidences*, case « Module Horaire (payant) » (`PUT /api/residences/:id/features`, colonne `residences.features`). Désactivé par défaut : l'onglet *Horaire* montre alors un écran « option payante », l'onglet *Mon horaire* des employé·e·s est masqué, les routes `/api/shifts*` et `/api/sched/*` répondent 402 `feature_locked`, et un échange de quarts accepté ne déplace aucun quart. La formation, le registre, le dossier d'embauche et les formulaires restent ouverts.
- *Horaire* : grille de la semaine des employé·e·s de la résidence (Nuit 23 h–7 h, Jour 7 h–15 h, Soir 15 h–23 h), avec en haut la couverture de chaque quart. Un quart sous le **ratio minimum** (ex. 2 PAB + 1 infirmière auxiliaire la nuit, réglable dans *Règles*) est en rouge ; un clic propose les personnes qui peuvent le combler, classées selon les vérifications.
- Chaque affectation est vérifiée (dans le navigateur et par le serveur, `public/js/sched.mjs`) :
  - **bloquée** : congé approuvé (feuille jaune signée par la direction, dates verrouillées), dossier d'embauche incomplet, deux quarts qui se chevauchent, capsule obligatoire non visionnée pour un quart de nuit, la distribution des médicaments ou une unité spécialisée (ou simple avertissement, au choix) ;
  - **avertissement avec raison obligatoire** : plus de 40 h dans la semaine (taux et demi), repos plus court que le minimum entre deux quarts (12 h par défaut : un soir suivi d'un jour est signalé), congé encore en attente.
- Absence (maladie) : le quart reste visible, barré, et la case de couverture passe au rouge tout de suite.
- Un échange de quart (feuille mauve) approuvé par l'agente aux horaires déplace les deux quarts à l'horaire ; avant d'approuver, elle voit les vérifications pour les deux personnes.
- Les demandes de congé montrent l'heure exacte de réception et l'ordre des autres demandes pour les mêmes jours (ancienneté), ainsi que la banque de congés (vacances et maladie) de l'employé·e.

**Employé·e de la résidence**
- *Mon horaire* sur le téléphone : prochain quart, trois semaines, quarts *Modifié* mis en évidence (et une notification à chaque changement), bouton pour demander un échange, banque de congés.
- *Dossier d'embauche* obligatoire avant le premier quart : personne à joindre en cas d'urgence, formulaires d'impôt (TD1 et TP-1015.3), entente de confidentialité signée, spécimen de chèque (photo ou PDF, ouvert seulement par l'agente administrative et la direction). L'agente administrative peut aussi inscrire un document reçu en papier.
- *Formation* : seulement les capsules de son service et de son poste (la cuisine voit l'hygiène alimentaire et les allergies, pas les soins). Les vidéos sont représentées par des vignettes pour l'instant ; l'employé·e confirme l'avoir visionnée.
- Une capsule rendue **obligatoire** s'affiche avant tout le reste à la prochaine ouverture de l'application.

**Formation et registre (direction, agente administrative)**
- *Formation > Capsules* : catalogue par poste, « Vue par a sur b », bouton *Rendre obligatoire*, et *Nouvelle capsule éclair* (titre, résumé, vignette, durée, services visés) quand une erreur revient sur le plancher.
- *Formation > Registre* : chaque capsule visionnée, politique signée et étape du dossier d'embauche, avec le nom, le poste et la date et l'heure exactes ; export CSV et impression pour la certification des RPA.

Interface en français, avec bouton English.

**Technologies :** Node.js (Express), PostgreSQL, JavaScript côté navigateur (sans framework ni étape de compilation). Connexion par nom d'utilisateur et mot de passe (mots de passe chiffrés avec bcrypt, session dans un cookie sécurisé). Les droits de chaque rôle sont vérifiés par le serveur.

---

## 1. Lancer l'application sur votre ordinateur

### Ce qu'il faut
- **Node.js 20 ou plus récent** : https://nodejs.org (prenez la version « LTS »). Vérifiez dans un terminal : `node -v`
- **VS Code** (conseillé)

Vous n'avez **pas besoin d'installer PostgreSQL** : en local, l'application utilise une base PostgreSQL intégrée (PGlite), enregistrée dans le dossier `.data/`.

### Étapes
1. Décompressez le dossier et ouvrez-le dans VS Code (*File > Open Folder*).
2. Ouvrez un terminal dans VS Code (*Terminal > New Terminal*).
3. Installez les dépendances :
   ```bash
   npm install
   ```
4. Créez votre fichier de configuration :
   ```bash
   cp .env.example .env
   ```
   (Sous Windows PowerShell : `copy .env.example .env`)
5. Ajoutez les données de démonstration :
   ```bash
   npm run seed
   ```
6. Démarrez :
   ```bash
   npm run dev
   ```
7. Ouvrez **http://localhost:3000**

### Comptes de démo (mot de passe pour tous : `demo1234`)

| Rôle | Nom d'utilisateur | Emplacement |
|---|---|---|
| Directrice des soins RI-RPA | `camille` | Bureau chef (siège social du groupe Excelsoins) |
| Directrice RH | `stephanie` | Bureau chef |
| Directrice générale | `josee` | Résidence Bellagio |
| Agente aux horaires | `gwladys` | Résidence Bellagio |
| Chef d'unité de soins | `esther` | Résidence Bellagio |
| Agente administrative | `johanne` | Résidence Bellagio |
| Coordonnatrice | `valerie` (aussi `marc`) | Résidence Bellagio |
| Employé | `mohamed` | Résidence Bellagio |
| Chef de la maintenance | `robert` | Résidence Bellagio |
| Agence de placement | `carma` (Carma Santé) | — |
| Employé d'agence | `simon` (Carma Santé) | — |
| Résidence Les Écluses Saint-Lambert | `isabelle` (directrice), `hugo`, `genevieve` (agente aux horaires), employés `sandrine`, `patrick`, `aminata`, `nicolas` | Groupe Excelsoins |
| Autres résidences | `chantal` (Manoir Saint-Laurent) | |
| Autres agences | `luc` (Relais Santé), `sophie` (Aide Pro) et leurs employé(e)s `rosa`, `kevin`, `amira`, `olivier` | |
| Administration de la plateforme | `admin` | |

Une base de démo déjà en ligne (Fly) prend ces noms au prochain démarrage : les anciens comptes (sylvie, julie, manon, karine, lina, diane, francois, nadia, fatou) sont renommés, avec leurs formulaires et leur historique. RI et RPA forment une seule section : les postes de la feuille de répartition se lisent « PAB RI-RPA (étage) ».

Les noms d'utilisateur ont de 3 à 30 caractères : lettres minuscules, chiffres, point, tiret ou trait de soulignement (ex. `marie.tremblay`). Les majuscules sont converties en minuscules.

**Structure d'un groupe** : un groupe (créé par `admin`) possède plusieurs résidences. Son siège social (`stephanie`, `camille`) publie la formation (capsules obligatoires) pour les résidences choisies et écrit des annonces ; chaque directrice de résidence approuve (ou refuse, avec une raison) l'annonce avant que ses employés la voient. Dans une résidence : la directrice, l'agente aux horaires et l'agente administrative ; le ou la chef d'unité dirige la section des soins (coordonnateurs, PAB, infirmières) et le ou la chef de la maintenance dirige l'entretien ménager, la maintenance et la buanderie. Les chefs voient les documents et la formation de leur équipe et signent les feuilles vertes de leurs employés.

**simon** est affecté à Bellagio et aux Écluses Saint-Lambert : il choisit la résidence en créant sa feuille. **carma** gère les affectations de Carma Santé.

**Renfort entre résidences du groupe** : un employé d'une résidence Excelsoins s'offre, dans **Compte**, pour travailler dans une autre résidence du groupe (quels quarts, quels jours, une note). L'agente aux horaires de cette résidence en est avisée et le voit dans « Qui appeler » de la feuille de répartition, avec sa résidence d'origine, son téléphone et les vérifications habituelles (chevauchement, heures de la semaine et repos comptent aussi les quarts faits chez lui). Le quart s'affiche dans « Mon horaire » de l'employé avec le nom de la résidence, et son agente aux horaires est avisée. Démo : `sandrine`, `patrick` et `aminata` (Écluses) s'offrent à Bellagio ; `mohamed` et `amelie` (Bellagio) s'offrent aux Écluses. Essayez avec **gwladys** : un poste à combler, puis « Qui appeler ».

Pour tester le flux complet : connectez-vous comme **simon**, créez une feuille et signez → déconnectez-vous, connectez-vous comme **valerie** et confirmez → puis **josee** pour approuver et voir le tableau de bord.

### Commandes utiles
| Commande | Effet |
|---|---|
| `npm run dev` | démarre et redémarre automatiquement quand vous modifiez le code serveur |
| `npm start` | démarre (mode production) |
| `npm run seed` | ajoute les données de démo si la base est vide |
| `npm run seed:reset` | **efface toutes les données** puis remet les données de démo |

Pour démarrer **sans données de démo** : supprimez le dossier `.data/`, puis lancez `npm run dev`. L'application affiche l'écran de première configuration : il crée le compte administrateur de la plateforme, qui ajoute ensuite les résidences et les agences.

Une base existante sans administrateur (version précédente) : arrêtez le serveur, puis lancez `npm run make-admin -- <nom_utilisateur> <mot_de_passe> "<Nom complet>"`. La même commande change le mot de passe d'un administrateur existant.

---

## 2. Mettre le code sur GitHub

1. Créez un dépôt vide nommé `presence-plus` sur https://github.com/new (privé conseillé), sans README.
2. Dans le terminal de VS Code, dans le dossier du projet :
   ```bash
   git init
   git add .
   git commit -m "Présence+ : première version"
   git branch -M main
   git remote add origin https://github.com/it-moh22/presence-plus.git
   git push -u origin main
   ```
Le fichier `.gitignore` empêche d'envoyer `node_modules/`, `.env` (vos secrets) et `.data/` (votre base locale).

---

## 3. Mettre en ligne pour que plusieurs personnes testent (Render, gratuit)

[Render](https://render.com) héberge l'application **et** la base PostgreSQL. Le fichier `render.yaml` configure tout automatiquement.

1. Créez un compte sur https://render.com (connectez-vous avec GitHub).
2. Cliquez sur **New +** → **Blueprint**.
3. Choisissez votre dépôt `presence-plus`, puis **Apply**.
4. Render crée la base de données et l'application (3 à 5 minutes). Un secret de session est généré tout seul.
5. Ouvrez l'adresse affichée (ex. `https://presence-plus.onrender.com`). Les comptes de démo sont déjà là, car `SEED_DEMO` vaut `true` dans `render.yaml`.
6. Envoyez l'adresse à vos testeurs. Chacun se connecte avec son propre compte.

**À savoir sur l'offre gratuite de Render :**
- L'application « s'endort » après 15 minutes sans visite ; la première visite suivante prend environ 1 minute.
- La base PostgreSQL gratuite de Render est temporaire (elle expire après une période limitée, voir leur page de prix). Pour garder les données, passez à une offre payante ou utilisez une base gratuite permanente comme [Neon](https://neon.tech) (voir ci-dessous).

### Variante : base de données Neon (gratuite, permanente)
1. Créez un projet sur https://neon.tech et copiez la *connection string* (elle finit par `?sslmode=require`).
2. Sur Render, créez plutôt un **Web Service** depuis votre dépôt : Build `npm install`, Start `npm start`.
3. Dans *Environment*, ajoutez :
   - `DATABASE_URL` = la connection string Neon
   - `JWT_SECRET` = une longue chaîne aléatoire (`node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)
   - `NODE_ENV` = `production`
   - `SEED_DEMO` = `true` (pour les tests)

La même configuration fonctionne sur Railway, Fly.io, un VPS, etc. : il faut Node 20+, une variable `DATABASE_URL` vers PostgreSQL et `JWT_SECRET`.

### Avant une vraie utilisation
- Mettez `SEED_DEMO` à `false`, puis repartez d'une base vide (l'écran de première configuration apparaît quand il n'y a aucun utilisateur) ou supprimez les comptes de démo depuis l'onglet *Utilisateurs*.
- Changez le mot de passe de chaque compte (menu *Mon compte*).
- **Ne jamais** lancer l'app en ligne sans `DATABASE_URL` : la base intégrée serait effacée à chaque redéploiement.

---

## 4. Organisation du code

```
server/
  index.js        API Express : connexion, rôles, flux de travail, fichiers statiques
  db.js           connexion PostgreSQL (ou PGlite en local) et création des tables
  seed-data.js    données de démo (dates relatives à aujourd'hui)
  seed.js         commandes npm run seed / seed:reset
public/
  index.html      page
  css/styles.css  styles
  js/app.js       interface : vues, formulaires, signature, tableau de bord, FR/EN
render.yaml       déploiement Render en un clic
docker-compose.yml  (optionnel) PostgreSQL local avec Docker
```

Les tables sont créées automatiquement au démarrage (`server/db.js`).

### API (résumé)
| Méthode | Route | Qui |
|---|---|---|
| POST | `/api/login`, `/api/logout`, `/api/setup` (première config) | tous |
| GET | `/api/data` : données visibles selon le rôle | connecté |
| POST | `/api/me/password` | connecté |
| POST | `/api/notifs/read` : `{ids:[...]}` ou `{all:true}` | connecté |
| POST/PUT | `/api/sheets`, `/api/sheets/:id` : créer / corriger et renvoyer | employé(e) (ses feuilles) |
| POST | `/api/sheets/:id/confirm` | coordonnateur |
| POST | `/api/sheets/:id/approve` | directeur |
| POST | `/api/sheets/:id/agency/validate`, `/api/sheets/:id/agency/return` (commentaire obligatoire) | propriétaire de l’agence |
| POST | `/api/sheets/:id/return` (commentaire obligatoire) | coordonnateur ou directeur, selon l'étape |
| CRUD | `/api/templates`, `/api/settings` | directeur |
| POST | `/api/agencies/:id/partner` : ajouter à la résidence / retirer | directeur |
| PUT | `/api/agencies/:id/profile` : fiche et tarifs affichés | propriétaire de l'agence (ou directeur) |
| PUT | `/api/agencies/:id/rates` : taux convenus | directeur |
| GET | `/api/activity` : journal (filtres `cat`, `actor`, `role`, `agency`, `target`, `from`, `to`, `before`) | directeur |
| CRUD | `/api/users` | directeur ; propriétaire d'agence pour ses employé(e)s |
| GET/POST | `/api/residences` : lister / créer une résidence et sa direction | administration |
| POST/DELETE | `/api/agencies` : créer une agence (et son propriétaire) / supprimer | administration |
| PUT | `/api/me/availability` : disponibilités et téléphone | employé(e) d'agence |
| POST/PUT/DELETE | `/api/assignments` : affecter un·e employé·e à une résidence | propriétaire d'agence |
| POST/PUT/DELETE | `/api/shifts` : horaire interne (vérifié ; `force` + `reason` pour passer outre un avertissement) ; `POST /api/shifts/check` | agente aux horaires, directeur |
| PUT | `/api/sched/rules` : ratios minimaux, heures par semaine, repos, formation | agente aux horaires, directeur |
| POST/DELETE | `/api/capsules`, `/api/capsules/:id/push` : capsules éclair et rappels obligatoires | directeur, agente administrative |
| POST | `/api/capsules/:id/watch` | employé(e) de la résidence |
| GET | `/api/training/log` (`?format=csv`) : registre de formation | directeur, agente administrative |
| PUT | `/api/onboard/:step` (`urgence`, `impots`, `confid`, `cheque`) ; `POST /api/onboard/:uid/:step/paper` ; `PUT /api/hr/bank/:uid` | employé(e) ; directeur, agente administrative |

Statuts d'une feuille : `a_confirmer` → `a_verifier` → `approuve` (direction) → `valide` (propriétaire de l'agence, facturable), ou `retourne` (l'employé corrige et renvoie).

### Sécurité en place
- Mots de passe chiffrés (bcrypt), session signée (JWT) dans un cookie `httpOnly`, `secure` en production.
- Chaque action est vérifiée côté serveur selon le rôle et l'étape de la feuille.
- Les employé(e)s ne voient que leurs feuilles ; les agences ne voient que les leurs.
- Limite de 10 essais de connexion ratés par 15 minutes par adresse IP.

### Pistes pour la suite
- Courriel facultatif par utilisateur, pour réinitialiser son mot de passe soi-même (aujourd'hui, la direction peut donner un nouveau mot de passe depuis *Utilisateurs*)
- Export Excel/PDF des feuilles approuvées, par période de paie
- Notifications (courriel) quand une feuille attend une signature

## Borne de poinçon (tablette)

- La directrice ou l’agente administrative ouvre **Poinçons > Bornes**, ajoute une borne et obtient un code de 8 caractères (valide 15 minutes, une seule fois).
- Sur la tablette, ouvrir `https://<votre-domaine>/borne`, entrer le code, puis ajouter la page à l’écran d’accueil et verrouiller la tablette sur l’application (accès guidé sur iPad, épinglage d’écran sur Android).
- Chaque employé(e) choisit son NIP (4 à 6 chiffres) dans **Compte**, avec son mot de passe. À la borne : numéro d’employé, NIP, puis Entrée ou Sortie. 5 erreurs bloquent son poinçon 15 minutes.
- La tablette ne voit aucune donnée. L’heure est celle du serveur. Les corrections et annulations gardent le nom de la personne et la raison.
- Le module fait partie de l’option payante Horaire (`residences.features.horaire`). Démo : NIP 2468 pour les employés de Bellagio.

## Sécurité, Loi 25, LPRPDE et PCI-DSS

Voir [SECURITY.md](SECURITY.md). En bref : journal de sécurité inaltérable et chaîné, console `/securite` pour le rôle **Analyste sécurité** (démo : `securite` / `demo1234` ; l’administrateur crée ces comptes dans Résidences), registre des incidents de confidentialité, chiffrement des documents du dossier d’embauche, refus automatique des numéros de carte, politique publique à `/confidentialite`, copie de ses renseignements dans « Compte ».
Secrets à ajouter en production : `DATA_ENCRYPTION_KEY` et `SECURITY_LOG_KEY` (32 octets aléatoires chacun), en plus de `JWT_SECRET`.
