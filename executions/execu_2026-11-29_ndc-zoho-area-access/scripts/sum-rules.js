const j = require('../out/rules.json'); const s = require('../out/settings.json');
let g = {}; try { g = require('../out/groups.json'); } catch {}
const names = {}; s['/crm/v2/settings/roles'].roles.forEach(r => names[r.id] = r.name);
const G = (g['/crm/v3/settings/user_groups'] || {}).user_groups || []; G.forEach(x => names[x.id] = 'group "' + x.name + '"');
console.log('counts', JSON.stringify(j['/crm/v3/Agency/actions/count']), JSON.stringify(j['/crm/v3/Tasks/actions/count']));
const nm = x => x && ((x.type === 'groups' ? 'group ' : '') + (x.name || names[x.id] || x.id) + (x.subordinates ? ' (+subordinates)' : ''));
for (const m of ['Agency', 'Tasks']) {
  const R = j['/crm/v2.2/settings/data_sharing/rules?module=' + m].sharing_rules;
  console.log('==', m, R.length, 'rules');
  for (const r of R) console.log('-', (r.name || '(no name)') + ':', nm(r.shared_from), ' ==>', nm(r.shared_to), '|', r.permission_type, '|', r.status, r.superiors_allowed ? '' : '| superiors NOT allowed');
}
if (G.length) console.log('GROUPS', G.map(x => x.name).join(' | '));

