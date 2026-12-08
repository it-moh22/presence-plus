// npm run make-admin -- <username> <password> "<Full name>"
// Creates the platform administrator (or resets that account's password). The admin is the only one who creates residences and agencies.
import 'dotenv/config';
import bcrypt from 'bcryptjs';
import crypto from 'node:crypto';
import { initDb, query, migrate } from './db.js';

const [username0, password, ...nameParts] = process.argv.slice(2);
const username = String(username0 || '').trim().toLowerCase(), name = nameParts.join(' ').trim() || 'Administrateur';
if (!/^[a-z0-9._-]{3,30}$/.test(username) || typeof password !== 'string' || password.length < 8) {
  console.log('Utilisation : npm run make-admin -- <nom_utilisateur> <mot_de_passe (8 caractères minimum)> "<Nom complet>"');
  process.exit(1);
}
await initDb();
await migrate();
const hash = await bcrypt.hash(password, 10);
const cur = (await query('select id, role from users where username = $1', [username])).rows[0];
if (cur && cur.role !== 'admin') { console.log(`« ${username} » est déjà utilisé par un autre compte. Choisissez un autre nom d’utilisateur.`); process.exit(1); }
if (cur) await query('update users set password_hash = $1, name = $2 where id = $3', [hash, name, cur.id]);
else await query('insert into users (id,username,name,role,password_hash) values ($1,$2,$3,$4,$5)', [crypto.randomUUID(), username, name, 'admin', hash]);
console.log(cur ? `Mot de passe de l’administrateur « ${username} » changé.` : `Compte administrateur « ${username} » créé.`);
process.exit(0);
