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
console.log(`Données de démo ajoutées. Connexion : camille (directrice des soins RI-RPA) et stephanie (directrice RH) au bureau chef, josee (directrice générale, Bellagio), gwladys (horaires), esther (chef d’unité de soins), johanne (agente administrative), valerie (coordonnatrice), mohamed (employé), robert (chef de la maintenance), carma (agence Carma Santé), simon (employé d’agence), admin (plateforme). Mot de passe : ${DEMO_PASSWORD}`);
process.exit(0);
