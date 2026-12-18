// npm run seed        -> adds demo data if the database has no users yet
// npm run seed:reset  -> DELETES ALL DATA, then adds demo data
import 'dotenv/config';
import { initDb, query, dropAll, migrate } from './db.js';
import { seedDemo, DEMO_PASSWORD } from './seed-data.js';

await initDb();
if (process.argv.includes('--reset')) {
  console.log('Suppression de toutes les données…');
  await dropAll();
  await migrate();
}
const r = await query('select count(*)::int as n from users');
if (r.rows[0].n > 0) {
  console.log('La base contient déjà des utilisateurs. Rien n’a été ajouté. Utilisez "npm run seed:reset" pour tout effacer et recommencer.');
  process.exit(0);
}
await seedDemo();
console.log(`Données de démo ajoutées. Connexion : admin (plateforme), sylvie (direction, Bellagio), isabelle (direction, Jardins du Fleuve), karine (coordination), julie (horaires), manon (agente administrative), diane et francois (siège social), stephanie (chef d’unité), robert (chef de la maintenance), lina (employée de la résidence), fatou (employée), nadia (agence). Mot de passe : ${DEMO_PASSWORD}`);
process.exit(0);
