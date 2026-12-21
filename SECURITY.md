# Sécurité et conformité de Présence+

Ce document résume ce que l’application fait pour la **Loi 25 du Québec**, la **LPRPDE (PIPEDA)** et la norme **PCI-DSS 4.0**, et ce qui reste à faire hors du code. L’authentification sera confiée à Auth0 plus tard ; ce qui la concerne est noté à part.

## Ce qui est en place

| Mesure | Où | Exigences |
|---|---|---|
| **Journal de sécurité inaltérable** (`security_events`) : chaque événement est signé HMAC-SHA256 avec l’empreinte du précédent ; des déclencheurs PostgreSQL refusent `UPDATE`, `TRUNCATE` et tout `DELETE` avant la fin de la conservation (365 jours minimum). Une vérification signale toute ligne modifiée, retirée ou insérée. L’empreinte la plus récente est écrite chaque jour dans les journaux de l’hébergeur (« ancre »). | `server/security.js` | PCI 10.2, 10.3, 10.5.1 · Loi 25 art. 10 · LPRPDE 4.7 |
| Événements consignés : connexions réussies et échouées (nom essayé, jamais le mot de passe), blocages, sessions falsifiées, accès refusés (403), comptes créés, modifiés, supprimés, changements de rôle, réinitialisations de mot de passe et de NIP, NIP bloqués, bornes, ouverture et dépôt des documents du dossier d’embauche, copies de renseignements, refus de numéros de carte, erreurs serveur, actions de l’analyste sécurité. Adresse IP et navigateur pour chacun. | `server/security.js`, `server/activity.js` | PCI 10.2.1.1 à 10.2.2 |
| **Rôle « Analyste sécurité »** (`securite`) et sa console `/securite` : vue d’ensemble, journal filtrable et exportable (CSV), vérification d’intégrité, revue des comptes (dernière connexion, échecs, refus, comptes inactifs), suspension immédiate d’un compte, registre des incidents, responsable de la protection. L’analyste ne voit aucune feuille, aucun formulaire RH ni dossier : moindre privilège. Seul l’administrateur crée ces comptes (mot de passe de 12 caractères minimum). | `server/security-routes.js`, `public/securite.html` | PCI 7.2, 7.2.4, 10.4 · Loi 25 art. 3.1 |
| **Registre des incidents de confidentialité** : type, renseignements visés, nombre de personnes, évaluation du risque de préjudice sérieux et ses motifs, dates d’avis à la CAI et aux personnes, mesures. Impossible de fermer un incident sérieux sans les deux avis. Aucun incident ne peut être effacé. | console `/securite` | Loi 25 art. 3.5 à 3.8 · LPRPDE 10.1 et 10.3 |
| **Chiffrement au repos** (AES-256-GCM) des spécimens de chèque et formulaires d’impôt ; les anciens documents sont chiffrés au démarrage ; rotation de clé prise en charge. | `server/security.js`, `server/training.js` | Loi 25 art. 10 · LPRPDE 4.7.3 |
| **Aucune donnée de carte** : toute requête qui contient un numéro de carte valide (Luhn + préfixes des réseaux) est refusée et consignée. Présence+ reste hors du périmètre des données de titulaires de carte. | `cardGuard` | PCI 3.2, 3.3, 3.4 |
| En-têtes : Content-Security-Policy stricte (aucun script externe ni en ligne), HSTS en production, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, anti-iframe, `Cache-Control: no-store` sur l’API. | `headers` | PCI 6.4, 4.2 |
| Connexion à PostgreSQL en TLS avec **vérification du certificat** (`DATABASE_SSL=true`, `DATABASE_SSL_CA`). L’ancienne option désactivait la vérification. | `server/db.js` | PCI 4.2.1 |
| **Politique de confidentialité publique** (`/confidentialite`) : responsable de la protection, droits, mesures, inventaire des renseignements et durées de conservation. | `public/confidentialite.html` | Loi 25 art. 3.2, 8 · LPRPDE 4.8 |
| **Copie de ses renseignements** : « Compte > Télécharger mes renseignements » (JSON structuré). | `GET /api/me/export` | Loi 25 art. 27 (portabilité) · LPRPDE 4.9 |
| Compte suspendu : coupé à la requête suivante, même avec une session valide. | `auth` | PCI 8.2.6 |

Tests : `npm test` (dont `test/security.test.mjs` : refus des modifications, détection d’une ligne altérée ou retirée, numéros de carte, chiffrement).

## À faire avant d’y mettre de vraies données

1. **Désactiver le mode démo** : tous les comptes de démonstration ont le mot de passe `demo1234`.
2. **Clés** : définir `JWT_SECRET`, `DATA_ENCRYPTION_KEY` et `SECURITY_LOG_KEY` (32 octets aléatoires chacune) comme secrets de l’hébergeur. Sans elles, des clés dérivées de `JWT_SECRET` sont utilisées et la console le signale.
3. **Base de données** : passer de PGlite (fichier sur un volume, convient à une démo) à un **PostgreSQL géré au Canada** avec chiffrement au repos, sauvegardes chiffrées et TLS (par ex. AWS RDS ou Aurora `ca-central-1`, Azure Database for PostgreSQL Canada Central, Google Cloud SQL `northamerica-northeast1` à Montréal). Le code fonctionne déjà avec `DATABASE_URL`. Donner à l’application un utilisateur SQL qui n’est **pas propriétaire** des tables, pour qu’il ne puisse pas désactiver les déclencheurs du journal.
4. **Hébergement au Canada** : l’application tourne actuellement à `iad` (Virginie). La Loi 25 (art. 17) exige une évaluation des facteurs relatifs à la vie privée (EFVP) avant de communiquer des renseignements hors du Québec. Héberger au Canada (ex. Fly `yyz`, AWS `ca-central-1`) et régler `DATA_REGION`.
5. **Responsable de la protection** : le désigner dans la console (onglet Confidentialité) pour publier ses coordonnées.
6. **Journaux de l’hébergeur** : les conserver au moins 12 mois (l’« ancre » quotidienne du journal y est écrite).

## Auth0 (connexion) et embauche par code QR

- Activé par les secrets `AUTH0_DOMAIN`, `AUTH0_CLIENT_ID`, `AUTH0_CLIENT_SECRET` (code : `server/auth0.js`). Sans eux, la connexion par mot de passe de l’application reste (démo).
- Connexion : bouton « Connexion sécurisée » → Auth0 (nom d’utilisateur, mot de passe, code MFA) → `/auth/callback` vérifie le jeton (RS256, émetteur, audience, nonce) puis ouvre la session de l’application. La déconnexion ferme aussi la session Auth0.
- Migration douce : quand Auth0 est actif, la première connexion par mot de passe crée le même compte dans Auth0 (désactivable avec `AUTH0_MIGRATE=false`). Ensuite `AUTH0_ONLY=true` ferme la connexion par mot de passe (sauf `admin`, porte de secours).
- Embauche (`server/hiring.js`, page publique `/embauche`) : un code QR secret par résidence (remplaçable). Nom d’utilisateur = prénom.nom + mois de naissance (`baseUsername`). Le mot de passe part directement à Auth0, l’application ne le garde pas. Le compte attend l’approbation de l’agente administrative ou de la directrice ; un refus bloque le compte Auth0. 20 inscriptions par heure et par adresse au maximum. Consentement exigé (Loi 25).
- Premier accès : l’employé embauché voit seulement ses premiers pas (dossier d’embauche, puis capsules `HIRE_CAPS` de son service, `public/js/sched.mjs`) jusqu’à ce qu’ils soient faits.
- Réglages Auth0 requis : base « Username-Password-Authentication » avec le nom d’utilisateur comme identifiant, courriel facultatif, longueur max du nom d’utilisateur ≥ 30, inscriptions publiques désactivées (seule l’application crée les comptes), MFA « Always ».

## Encore à faire avec Auth0

- Authentification multifacteur pour les comptes à privilèges et l’accès à la console de sécurité (PCI 8.4).
- Mots de passe de 12 caractères minimum, verrouillage par compte, délai d’inactivité de 15 minutes (PCI 8.3, 8.2.8).
- Révocation des sessions côté serveur.
- Transmettre à `security_events` les connexions et échecs Auth0 (Log Streams).

## Hors du code (documents et processus)

EFVP pour chaque nouveau système ou transfert hors Québec · politique de gouvernance des renseignements personnels publiée · calendrier de conservation et de destruction · formation du personnel · entente de confidentialité avec les fournisseurs (hébergeur, Auth0) · test d’intrusion annuel et balayage de vulnérabilités trimestriel si un jour des cartes de paiement entrent dans le périmètre.
