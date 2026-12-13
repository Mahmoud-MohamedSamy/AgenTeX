// READ-ONLY: GET one prod task that has a check-in location, print only the value SHAPES (kinds/keys), no content.
const fs = require('fs'); const BASE = 'https://ndc-crm.anyware.software/api/v1';
const c = JSON.parse(fs.readFileSync('C:/Users/Dell/AppData/Local/Temp/claude/s/313762531880/scratchpad/android/creds.json', 'utf8')).ndc;
let tok, tenant; const H = () => { const h = { 'content-type': 'application/json', 'x-app-key': 'crm' }; if (tenant) h['x-tenant-id'] = tenant; if (tok) h.authorization = 'Bearer ' + tok; return h; };
const get = async p => (await fetch(BASE + p, { headers: H() })).json();
const shape = v => !v ? v : v.kind === 'object' ? { kind: 'object', keys: Object.keys(v.properties || {}) } : v.kind === 'array' ? { kind: 'array', first: shape((v.items || [])[0]) } : { kind: v.kind };
(async () => {
  const l = await fetch(BASE + '/iam/auth/login', { method: 'POST', headers: H(), body: JSON.stringify({ email: c.email, password: c.password, device_label: 'qa-readonly', remember_me: false }) });
  const d = (await l.json()).data; tok = d.access_token; tenant = (d.tenant && d.tenant.id) || d.tenant_id || (d.user && d.user.tenant_id);
  for (let pg = 1; pg <= 6; pg++) { const r = await get(`/modules/aba3d8b1-3e99-48d3-bfb5-687f1e9f947d/records?limit=100&page=${pg}`);
    const hit = (r.data || []).find(x => (x.data || []).some(f => f.field === 'check_in_location' && f.value && f.value.kind !== 'null'));
    if (hit) { for (const f of hit.data) if (['related_to','agency','related_record_id'].includes(f.field)) console.log(f.field, JSON.stringify(shape(f.value))); return; } }
  console.log('none with location in first 600');
})();
