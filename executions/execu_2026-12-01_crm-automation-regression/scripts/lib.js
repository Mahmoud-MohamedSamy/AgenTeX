// CRM automation regression helpers (prepended by run.js). Everything made here starts with "QA REG ".
const ST = fs.existsSync(RUN + '/out/state.json') ? JSON.parse(fs.readFileSync(RUN + '/out/state.json', 'utf8')) : {};
const saveState = () => fs.writeFileSync(RUN + '/out/state.json', JSON.stringify(ST, null, 1));
const api = as('ndc-staging-owner');
const DESK = { 'x-app-key': 'desk' };
const errOf = r => r.s >= 300 ? ((r.j && r.j.error && (r.j.error.code + ' ' + r.j.error.message + ' ' + JSON.stringify(r.j.error.details || ''))) || r.t).slice(0, 400) : undefined;
const E = r => r.s + (r.s >= 300 ? ' ' + errOf(r) : '');
const short = (o, n = 300) => String(JSON.stringify(o)).slice(0, n);
const vals = o => Object.entries(o).filter(([k, x]) => x !== undefined).map(([field, x]) => ({ field, value: enc(x) }));
const flat = d => { const o = {}; for (const x of (d || [])) o[x.field] = dec(x.value); return o; };
const credRows = () => fs.readFileSync(RUN + '/../../docs/Credentials/TAVI Desk Credentials.csv', 'utf8').split(/\r?\n/).slice(1).filter(Boolean).map(l => l.split(','));
async function waitFor(fn, sec = 40, every = 2500) { const end = Date.now() + sec * 1000; let last; while (Date.now() < end) { last = await fn(); if (last) return last; await sleep(every); } return null; }
