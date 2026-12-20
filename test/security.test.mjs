// Security journal: append-only, tamper-evident; card number guard; encryption at rest.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) process.exitCode = 1; };
process.env.PGLITE_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'pp-sec-'));
delete process.env.DATABASE_URL;
const { initDb, query } = await import('../server/db.js');
const SEC = await import('../server/security.js');
await initDb(); await SEC.migrateSecurity();
for (let i = 0; i < 5; i++) await SEC.secLog('login_fail', { meta: { username: 'u' + i } });
ok((await SEC.verifyChain()).ok, 'a fresh chain verifies');
for (const q of ["update security_events set actor_name = 'x' where id = 2", 'delete from security_events where id = 2', 'truncate security_events']) {
  let refused = false; try { await query(q); } catch (e) { refused = true; } ok(refused, 'refused: ' + q);
}
await query('alter table security_events disable trigger security_events_no_change');
await query(`update security_events set meta = '{"username":"x"}' where id = 2`);
await query('delete from security_events where id = 4');
await query('alter table security_events enable trigger security_events_no_change');
const v = await SEC.verifyChain();
ok(!v.ok && v.problems.some(p => p.id === '2' && p.problem === 'row_altered'), 'an altered row is detected');
ok(v.problems.some(p => p.id === '5' && p.problem === 'chain_broken'), 'a removed row is detected');
ok(SEC.findPan('carte 4111 1111 1111 1111'), 'a Visa test number is found');
ok(SEC.findPan('5555-5555-5555-4444'), 'a Mastercard test number is found');
ok(!SEC.findPan('514-555-1234 poste 2201'), 'a phone number is not a card');
ok(!SEC.findPan('M10 20 L30 40 L50 60 L70 80 L90 100'), 'a signature path is not a card');
ok(!SEC.findPan('4111 1111 1111 1112'), 'a number failing Luhn is not a card');
const e = SEC.encB64(Buffer.from('chèque').toString('base64'));
ok(SEC.isEnc(e) && SEC.decData(e).toString() === 'chèque', 'encryption round trip');
let tampered = false; try { SEC.decData(e.slice(0, -4) + 'AAAA'); } catch (er) { tampered = true; } ok(tampered, 'a modified ciphertext is refused (GCM tag)');
process.exit();
