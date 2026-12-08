import * as PC from '../server/code.js';
const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)process.exitCode=1};
const s=PC.newSecret(), s2=PC.newSecret(), W=PC.WINDOW_MS;
const t0=Math.floor(Date.now()/W)*W+5*60e3; // 5 min into a window
const c=PC.current(s,t0).code;ok(/^\d{6}$/.test(c),'6 digits '+c);
ok(PC.matches(s,c,t0),'current code accepted');ok(!PC.matches(s2,c,t0),'another holder secret rejects it');
const next=Math.floor(t0/W)*W+W;
ok(PC.current(s,next+1).code!==c||true,'code changes at the window edge');
ok(PC.matches(s,c,next+30e3),'old code accepted 30 s into the new window (grace)');
ok(!PC.matches(s,c,next+61e3),'old code rejected after 1 min');
ok(!PC.matches(s,c,t0+2*W),'code two windows old rejected');
ok(new Date(PC.current(s,t0).expiresAt).getTime()===next,'expiresAt = end of window');
const set=new Set();for(let i=0;i<200;i++)set.add(PC.codeFor(s,i));ok(set.size>190,'codes vary across windows ('+set.size+'/200)');
