// Summarise saved production reads (no personal names printed except role/profile/org-unit names).
const L = n => { const j = require('../out/prod/' + n + '.json'); return j && j.data !== undefined ? j.data : j; };
const hier = L('hier'); console.log('HIERARCHY PREFERENCE', hier.value_json, 'v' + hier.version);
const P = L('profiles'); const pn = {}; L('profilesAll').forEach(p => pn[p.id || p.profile_id] = p);
console.log('\nCRM PROFILES (name | rank | parent | tenantWide)');
P.sort((a, b) => (a.rank || 0) - (b.rank || 0)).forEach(p => console.log(' ', p.name, '|', p.rank, '|', p.parent_profile_id ? (pn[p.parent_profile_id] || {}).name : '-', '|', p.is_tenant_wide));
const O = L('orgunitsAll'); const on = {}; O.forEach(o => on[o.id] = o); const kids = {}; O.forEach(o => (kids[o.parent_id || 'root'] = kids[o.parent_id || 'root'] || []).push(o));
const U = L('users'); const uo = {}; U.forEach(u => uo[u.org_unit_id] = (uo[u.org_unit_id] || 0) + 1);
console.log('\nORG UNITS (users)'); const pr = (id, d) => (kids[id] || []).forEach(o => { console.log('  '.repeat(d + 1) + o.name + (o.app_key ? ' [' + o.app_key + ']' : '') + (uo[o.id] ? ' (' + uo[o.id] + ')' : '')); pr(o.id, d + 1); }); pr('root', 0);
console.log('\nUSERS', U.length, 'keys', Object.keys(U[0]).join(','));
const byP = {}; U.forEach(u => { const ps = (u.profiles_by_app && u.profiles_by_app.crm) || u.profiles || []; const names = (Array.isArray(ps) ? ps : [ps]).map(x => typeof x === 'string' ? x : (x.name || x.profile_name || (pn[x.profile_id] || {}).name)).join('+') || '(none)'; byP[names] = (byP[names] || 0) + 1; });
console.log('users by CRM profile:', JSON.stringify(byP));
const F = L('agencyFields'); console.log('\nAGENCY FIELDS (branch/area/owner/code):');
F.filter(f => /branch|area|geo|owner|code|region/i.test((f.apiName || f.api_name || '') + ' ' + JSON.stringify(f.labels || f.label || ''))).forEach(f => console.log(' ', f.apiName || f.api_name, '|', JSON.stringify(f.labels || f.label).slice(0, 60), '|', f.dataType || f.data_type || f.type, '|', JSON.stringify(f.lookup || f.lookupConfig || f.options || f.picklistValues || '').slice(0, 300)));
const T = L('tasksFields'); console.log('\nTASKS FIELDS (branch/area/owner/related):');
T.filter(f => /branch|area|geo|owner|related|what|who|agency/i.test((f.apiName || f.api_name || '') + ' ' + JSON.stringify(f.labels || ''))).forEach(f => console.log(' ', f.apiName || f.api_name, '|', JSON.stringify(f.labels).slice(0, 60), '|', f.dataType || f.type, '|', JSON.stringify(f.lookup || f.lookupConfig || f.options || '').slice(0, 200)));
for (const m of ['agencyViews', 'tasksViews']) { const v = L(m); console.log('\n' + m, (v.views || v).map(x => x.name + (x.visibility ? ' [' + x.visibility + ']' : '')).join(' | ')); }
