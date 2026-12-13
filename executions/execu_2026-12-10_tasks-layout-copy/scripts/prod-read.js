// READ-ONLY on NDC production: GET only (plus login). Saves the Tasks module setup to ../prod/*.json.
const fs = require('fs'), path = require('path'); const BASE = 'https://ndc-crm.anyware.software/api/v1';
const OUT = path.resolve(__dirname, '../prod');
const c = JSON.parse(fs.readFileSync('C:/Users/Dell/AppData/Local/Temp/claude/s/313762531880/scratchpad/android/creds.json', 'utf8')).ndc;
let tok, tenant; const H = () => { const h = { 'content-type': 'application/json', 'x-app-key': 'crm' }; if (tenant) h['x-tenant-id'] = tenant; if (tok) h.authorization = 'Bearer ' + tok; return h; };
const get = async p => { const r = await fetch(BASE + p, { headers: H(), signal: AbortSignal.timeout(120000) }); const t = await r.text(); let j = null; try { j = JSON.parse(t); } catch {} return { s: r.status, j, t }; };
(async () => {
  const l = await fetch(BASE + '/iam/auth/login', { method: 'POST', headers: H(), body: JSON.stringify({ email: c.email, password: c.password, device_label: 'qa-readonly', remember_me: false }) });
  console.log('login', l.status); const d = (await l.json()).data; tok = d.access_token; tenant = (d.tenant && d.tenant.id) || d.tenant_id || (d.user && d.user.tenant_id);
  const mods = [].concat((await get('/modules')).j.data || []);
  const t = mods.find(m => /^tasks$/i.test(m.apiName || m.moduleKey || '') || /^tasks$/i.test(m.pluralLabel || m.label || ''));
  console.log('tasks module', t && t.id, t && (t.apiName || t.moduleKey));
  fs.writeFileSync(path.join(OUT, 'modules.json'), JSON.stringify(mods.map(m => ({ id: m.id, api: m.apiName || m.moduleKey, label: m.pluralLabel || m.label })), null, 1));
  for (const k of ['', '/fields', '/layouts', '/layout-rules', '/validation-rules', '/dependency-maps', '/field-permissions']) {
    const r = await get(`/modules/${t.id}${k}`); const n = Array.isArray(r.j && r.j.data) ? r.j.data.length : (r.j && r.j.data ? 'obj' : '-');
    console.log((k || '/module').padEnd(20), r.s, n);
    fs.writeFileSync(path.join(OUT, 'tasks' + (k.replace('/', '-') || '-module') + '.json'), r.t);
  }
  const lays = [].concat((await get(`/modules/${t.id}/layouts`)).j.data || []);
  for (const L of lays) { const r = await get(`/modules/${t.id}/layouts/${L.id}`); console.log('layout', L.name, L.status, L.isDefault, r.s); fs.writeFileSync(path.join(OUT, `layout-${L.id}.json`), r.t); }
})();
