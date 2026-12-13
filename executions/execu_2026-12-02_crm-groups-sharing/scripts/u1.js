await require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-12-02_crm-groups-sharing/scripts/route.js')(ctx,log);
const out={};
await go('/settings/security/groups');await sleep(4000);out.groups=(await text()).slice(0,1500);await shot('u1-groups-list');
await go('/settings/security/groups/new');await sleep(3000);out.newg=(await text()).slice(0,1200);await shot('u1-group-new');
await go('/settings/security/data-sharing');await sleep(4000);out.ds=(await text()).slice(0,2500);await shot('u1-ds-default',{fullPage:true});
const t=page.getByRole('tab',{name:/Sharing Rules/i});if(await t.count()){await t.first().click();await sleep(4000);out.rules=(await text()).slice(0,2500);await shot('u1-ds-rules',{fullPage:true});}
return out;
