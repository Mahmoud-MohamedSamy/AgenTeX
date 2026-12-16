// READ-ONLY: fetch the BATONYA agency record (by agency code AGN24875) and print the fields the lookup auto-fill maps.
const BASE = 'https://ndc-crm.anyware.software/api/v1';
const c = JSON.parse(require('fs').readFileSync('C:/Users/Dell/AppData/Local/Temp/claude/s/313762531880/scratchpad/android/creds.json', 'utf8')).ndc;
let tok, tenant; const H = () => { const h = { 'content-type': 'application/json', 'x-app-key': 'crm' }; if (tenant) h['x-tenant-id'] = tenant; if (tok) h.authorization = 'Bearer ' + tok; return h; };
const get = async p => (await fetch(BASE + p, { headers: H(), signal: AbortSignal.timeout(120000) })).json();
const dec = v => !v ? '' : v.kind === 'object' ? (v.properties ? Object.fromEntries(Object.entries(v.properties).map(([k, x]) => [k, dec(x)])) : '') : v.kind === 'array' ? (v.items || []).map(dec).join(', ') : (v.value ?? '');
(async () => {
  const l = await fetch(BASE + '/iam/auth/login', { method: 'POST', headers: H(), body: JSON.stringify({ email: c.email, password: c.password, device_label: 'qa-readonly', remember_me: false }) });
  const d = (await l.json()).data; tok = d.access_token; tenant = (d.tenant && d.tenant.id) || d.tenant_id || (d.user && d.user.tenant_id);
  const mods = (await get('/modules')).data;
  const agency = mods.find(m => /agency/i.test(m.apiName || m.moduleKey || '') && !/ndc/i.test(m.apiName || ''));
  console.log('agency module', agency && (agency.apiName || agency.moduleKey), agency && agency.id);
  const r = await get(`/modules/${agency.id}/records?limit=100`);
  const hit = (r.data || []).find(x => (x.data || []).some(f => f.field === 'agency_code' && String(dec(f.value)) === 'AGN24875'));
  if (!hit) { console.log('BATONYA not found in first 100'); return; }
  const flat = {}; for (const f of hit.data) flat[f.field] = dec(f.value);
  for (const k of ['name', 'agency_code', 'agency_country', 'phone_number', 'contact_person_name', 'state', 'agency_type', 'address']) console.log(k + ':', JSON.stringify(flat[k]).slice(0, 120));
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
