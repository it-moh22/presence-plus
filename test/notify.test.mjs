// Who gets notified at each step. Runs on a throwaway embedded database with the demo data.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pp-notif-'));
process.env.PGLITE_DIR = dir; delete process.env.DATABASE_URL;
const { initDb, query } = await import('../server/db.js');
const { seedDemo } = await import('../server/seed-data.js');
const { logAct, recipients } = await import('../server/activity.js');
const log = console.log; console.log = () => {};
await initDb(); await seedDemo();
console.log = log;

let fails = 0;
const check = (name, ok) => { console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`); if (!ok) fails++; };
const U = Object.fromEntries((await query('select * from users')).rows.map(u => [u.username, u]));
const same = (a, b) => JSON.stringify([...new Set(a)].sort()) === JSON.stringify([...b].sort());
const ids = (...names) => names.map(n => U[n].id);
const inv = { type: 'invoice', id: 'x', agencyId: 'ag-relais', residenceId: 'res-bellagio' };

check('invoice sent → the residence director only', same(await recipients(U.luc, 'inv_send', inv), ids('sylvie')));
check('invoice returned → the agency owner', same(await recipients(U.sylvie, 'inv_return', inv), ids('luc')));
check('invoice paid → the agency owner', same(await recipients(U.sylvie, 'inv_paid', inv), ids('luc')));
check('message from director → owner', same(await recipients(U.sylvie, 'inv_message', inv), ids('luc')));
check('message from owner → director', same(await recipients(U.luc, 'inv_message', inv), ids('sylvie')));

const sh = (await query(`select * from sheets where residence_id = 'res-bellagio' and agency_id = 'ag-soins' limit 1`)).rows[0];
const st = { type: 'sheet', id: sh.id, agencyId: sh.agency_id, residenceId: sh.residence_id };
const coords = (await query(`select id from users where residence_id = 'res-bellagio' and role = 'coordonnateur'`)).rows.map(r => r.id);
check('sheet sent → the residence coordinators', same(await recipients(U.fatou, 'sheet_submit', st), coords));
check('sheet confirmed → the director', same(await recipients(U.karine, 'sheet_confirm', st), ids('sylvie')));
check('sheet approved → the agency owner', same(await recipients(U.sylvie, 'sheet_approve', st), ids('nadia')));
check('sheet returned by owner → employee + director', same(await recipients(U.nadia, 'sheet_agreturn', st), [sh.employee_id, U.sylvie.id]));
check('sheet returned by director → employee + owner', same(await recipients(U.sylvie, 'sheet_return', st), [sh.employee_id, U.nadia.id]));

// end to end: one event creates one unread notification for each recipient, never for the actor or another residence
const before = async u => (await query('select count(*)::int as n from notifications where user_id = $1 and read_at is null', [U[u].id])).rows[0].n;
const [l0, s0, i0] = [await before('luc'), await before('sylvie'), await before('isabelle')];
await logAct(U.sylvie, 'inv_return', { ...inv, meta: { number: '2026-999', note: 'test' } });
check('owner gets one new unread notification', await before('luc') === l0 + 1);
check('the actor is not notified', await before('sylvie') === s0);
check('another residence’s director is not notified', await before('isabelle') === i0);

fs.rmSync(dir, { recursive: true, force: true });
console.log(fails ? `${fails} failed` : 'all passed');
process.exit(fails ? 1 : 0);
