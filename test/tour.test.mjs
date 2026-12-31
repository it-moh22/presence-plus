// The first-login tutorial: every role and every menu section has its text, in both languages.
import fs from 'node:fs';
import * as TX from '../public/js/tour-text.mjs';
let fails = 0;
const check = (name, ok) => { console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`); if (!ok) fails++; };
const ROLES = ['admin', 'siege', 'directeur', 'coordonnateur', 'agent_horaire', 'agente_admin', 'chef_unite', 'chef_maint', 'employe', 'agence_proprio', 'agence_employe'];
const pair = a => Array.isArray(a) && a.length === 2 && a.every(s => typeof s === 'string' && s.trim());
check('every role has its welcome sentence', [...ROLES, 'securite'].every(r => pair(TX.ROLE[r])));
check('every role has three principles, in both languages', ROLES.every(r => TX.RULES[r]?.length === 3 && TX.RULES[r].every(x => pair(x.t) && pair(x.d))));
check('every role sees the path of a document, with one step of its own', ROLES.every(r => { const p = Object.values(TX.PATHS[r] || {}); return p.length && p.every(x => x.s.filter(s => s[0].split(' ').includes(r)).length === 1 && x.s.find(s => s[0].split(' ').includes(r)).length === 4); }));
check('labels and sections are in both languages', [TX.LABELS, TX.SEC].every(o => Object.values(o).every(pair)));
// the sections named in the menu (hrNav, agNav, navFor0 in app.js)
const app = fs.readFileSync(new URL('../public/js/app.js', import.meta.url), 'utf8');
const nav = app.slice(app.indexOf('function navFor0(u)'), app.indexOf('/* period */')) + app.slice(app.indexOf('function hrNav(u)'), app.indexOf('// the tab badges'));
const secs = [...new Set([...nav.matchAll(/\['(\w+)',t\('/g)].map(m => m[1]))].filter(k => !['more', 'account', 'formation'].includes(k));
const missing = secs.filter(k => !TX.SEC[k] && !Object.keys(TX.SEC).some(x => x.endsWith('.' + k)) && k !== 'hrnew');
check(`every menu section is explained (${secs.length})${missing.length ? ' missing: ' + missing : ''}`, secs.length > 15 && !missing.length);
process.exit(fails ? 1 : 0);
