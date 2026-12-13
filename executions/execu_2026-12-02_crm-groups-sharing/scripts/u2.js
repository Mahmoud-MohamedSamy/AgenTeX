await require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-12-02_crm-groups-sharing/scripts/route.js')(ctx,log);
const out={};const G=JSON.parse(require('fs').readFileSync('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-12-02_crm-groups-sharing/out/groups.json','utf8'));const R=JSON.parse(require('fs').readFileSync('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-12-02_crm-groups-sharing/out/recs.json','utf8'));
const MID='ff3cfdfb-d6a5-4598-9574-44673d07e619';
const t=async(k,n=1500)=>{out[k]=(await text()).replace(/\s+/g,' ').slice(0,n);};
await go('/settings/security/groups');await sleep(5000);await t('groups');await shot('u2-01-groups-list');
await go('/settings/security/groups/new');await sleep(4000);await t('newGroup');await shot('u2-02-group-new');
await go('/settings/security/groups/'+G.gMix);await sleep(5000);await t('groupDetail');await shot('u2-03-group-detail');
for(const tab of ['Members','Used in']){const x=page.getByRole('tab',{name:tab});if(await x.count()){await x.first().click();await sleep(2500);await t('groupTab '+tab,800);await shot('u2-04-group-'+tab.replace(/ /g,''));}}
await go('/settings/security/data-sharing');await sleep(6000);await t('dsDefault',2500);await shot('u2-05-ds-default',{fullPage:true});
const rt=page.getByRole('tab',{name:/Sharing Rules/i});if(await rt.count()){await rt.first().click();await sleep(5000);await t('dsRules',2500);await shot('u2-06-ds-rules',{fullPage:true});}
const nb=page.getByRole('button',{name:/New Sharing Rule/i});out.newRuleButtons=await nb.count();if(out.newRuleButtons){await nb.first().click();await sleep(3000);await t('ruleForm',1500);await shot('u2-07-rule-form');await page.keyboard.press('Escape');}
await go('/modules/'+MID+'/records/'+R.RA);await sleep(6000);await t('record',800);
const sb=page.getByRole('button',{name:/^Share$|Manage Sharing/});out.shareButtons=await sb.count();await shot('u2-08-record');
if(out.shareButtons){await sb.first().click();await sleep(3000);await t('shareDialog',1500);await shot('u2-09-share-dialog');await page.keyboard.press('Escape');}
await go('/modules/'+MID+'/records');await sleep(6000);await t('list',600);
const vb=page.getByText(/Shared to Me/i);out.sharedToMeEntries=await vb.count();
return out;
