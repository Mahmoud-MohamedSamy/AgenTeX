// Find every QA RT9 item (CRM + Desk) and report where 3324 contact/account went. MODE=del deletes them.
const o = {}; const DEL = process.env.MODE === 'del';
const mods = {}; for (const app of ['crm', 'desk']) { const L = arr((await api('GET', `/modules?app_key=${app}&limit=200`)).j?.data); for (const k of ['leads', 'contacts', 'accounts', 'tickets']) { const m = L.find(x => x.apiName === k); if (m) mods[app + ':' + k] = m.id; } }
const fields = { leads: 'first_name', contacts: 'last_name', accounts: 'name', tickets: 'subject' };
for (const [k, id] of Object.entries(mods)) { const f = fields[k.split(':')[1]]; for (const fld of [f, 'name']) { const r = await api('GET', `/modules/${id}/records?page=1&per_page=50&filters=${encodeURIComponent(JSON.stringify([{ field: fld, operator: 'contains', value: 'QA RT9' }]))}`); const L = arr(r.j?.data); if (!L.length) continue; o[k] = (o[k] || []).concat(L.map(x => x.id)); }
  o[k] = [...new Set(o[k] || [])]; if (DEL) { o[k + '_del'] = []; for (const rid of o[k]) o[k + '_del'].push((await api('DELETE', `/modules/${id}/records/${rid}`)).s); } }
const F = arr((await api('GET', `/modules/${M.leads}/fields`)).j?.data).filter(f => /QA RT9/i.test(f.label || f.name || f.displayName || '')); o.fields = F.map(f => [f.id, f.label || f.name, f.apiName]);
if (DEL) for (const f of F) o['fdel_' + f.apiName] = (await api('DELETE', `/modules/${M.leads}/fields/${f.id}`)).s;
const wf = arr((await api('GET', '/workflow/rules?limit=200&app_key=' + (process.env.APP))).j?.data).filter(r => /QA RT9/i.test(r.name)); o.wf = wf.map(r => r.name);
return o;
