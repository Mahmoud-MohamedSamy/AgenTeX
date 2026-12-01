// READ-ONLY client for NDC TAVI CRM PRODUCTION (ndc-crm.anyware.software).
// Only POST /iam/auth/login and /iam/auth/refresh are ever sent; every other call must be GET (anything else throws).
// Signs in once, keeps tokens in the scratchpad (never printed). Usage: node prod-ro.js <script.js>
// The script body gets get(path), arr(x), fs, log(...), save(name, obj) -> ../out/prod/<name>.json
const fs = require('fs'), path = require('path');
const SD = process.env.QA_TOKEN_DIR || 'C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/406cfba7-7485-4484-bbb5-32cc31cf8fbc/scratchpad';
const CRED = path.join(SD, 'prod-cred.json'), store = path.join(SD, 'prod-tok.json');
const BASE = 'https://ndc-crm.anyware.software/api/v1';
const OUT = path.join(__dirname, '../out/prod'); fs.mkdirSync(OUT, { recursive: true });
let tok = fs.existsSync(store) ? JSON.parse(fs.readFileSync(store, 'utf8')) : {};
const H = () => { const h = { 'content-type': 'application/json', 'x-app-key': 'crm' }; if (tok.tenant) h['x-tenant-id'] = tok.tenant; return h; };
const redact = t => String(t).replace(/((?:token|secret|password|api_key)[A-Za-z_]*\\*"\s*:\s*\\*")[^"\\]+/gi, '$1<masked>').replace(/eyJ[A-Za-z0-9._-]{20,}/g, '<jwt>');
const log = (...a) => console.log(redact(a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' ')));
async function login() {
  const c = JSON.parse(fs.readFileSync(CRED, 'utf8'));
  const res = await fetch(BASE + '/iam/auth/login', { method: 'POST', headers: H(), body: JSON.stringify({ email: c.email, password: c.password, device_label: 'qa-readonly', remember_me: true }) });
  if (res.status === 429) throw new Error('RATE_LIMITED');
  const t = await res.text(); let j = {}; try { j = JSON.parse(t); } catch {}
  if (!j.data || !j.data.access_token) throw new Error('sign-in failed ' + res.status + ' ' + redact(t.slice(0, 600)));
  const d = j.data; tok = { a: d.access_token, r: d.refresh_token, at: Date.now(), tenant: tok.tenant || (d.tenant && d.tenant.id) || d.tenant_id || (d.user && d.user.tenant_id), logins: (tok.logins || 0) + 1, keys: Object.keys(d) };
  fs.writeFileSync(store, JSON.stringify(tok));
}
async function refresh() {
  if (!tok.r) return login();
  const res = await fetch(BASE + '/iam/auth/refresh', { method: 'POST', headers: H(), body: JSON.stringify({ refresh_token: tok.r }) });
  const j = await res.json().catch(() => ({}));
  if (res.status === 200 && j.data && j.data.access_token) tok = { ...tok, a: j.data.access_token, r: j.data.refresh_token || tok.r, at: Date.now() }; else await login();
  fs.writeFileSync(store, JSON.stringify(tok));
}
const get = async (p) => {
  if (!tok.a || Date.now() - (tok.at || 0) > 4 * 60000) await refresh();
  for (let i = 0; i < 6; i++) {
    let r; try { r = await fetch(BASE + p, { method: 'GET', headers: { ...H(), authorization: 'Bearer ' + tok.a }, signal: AbortSignal.timeout(120000) }); }
    catch (e) { if (i === 5) throw e; await new Promise(z => setTimeout(z, 3000 * (i + 1))); continue; }
    if (r.status === 429) throw new Error('RATE_LIMITED on ' + p);
    if (r.status === 401 && i === 0) { await refresh(); continue; }
    const t = await r.text(); let j = null; try { j = JSON.parse(t); } catch {}
    return { s: r.status, j, t: t.slice(0, 1500) };
  }
};
const arr = x => Array.isArray(x) ? x : (x && (x.items || x.data || x.results || x.records)) || [];
const save = (n, o) => fs.writeFileSync(path.join(OUT, n + '.json'), JSON.stringify(o, null, 1));
(async () => {
  const AF = Object.getPrototypeOf(async function () {}).constructor;
  const out = await new AF('get', 'arr', 'fs', 'log', 'save', 'tok', fs.readFileSync(process.argv[2], 'utf8'))(get, arr, fs, log, save, tok);
  fs.writeFileSync(store, JSON.stringify(tok));
  if (out !== undefined) console.log(redact(JSON.stringify(out, null, 1)).slice(0, 20000));
})().catch(e => { console.error('ERR', redact(e.message)); process.exit(1); });

