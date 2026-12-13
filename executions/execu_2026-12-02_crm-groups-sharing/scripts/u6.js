await require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-12-02_crm-groups-sharing/scripts/route.js')(ctx,log);
const out={};const T=async(n=900)=>(await text()).replace(/\s+/g,' ').replace(/^.*?Storage Requests /,'').slice(0,n);
await go('/settings/security/groups/new');await sleep(5000);
// empty save
const save=page.getByRole('button',{name:/^(Save|Create|Create group|Save group)$/i});out.saveBtns=await save.count();
if(out.saveBtns){out.saveDisabledWhenEmpty=await save.first().isDisabled();await save.first().evaluate(b=>b.click());await sleep(1500);out.emptySave=await T(700);await shot('u6-01-empty-save');}
await page.getByLabel(/Group name/i).first().fill('QA SR UI Group #');await sleep(800);out.badChar=(await T(1200)).match(/.{0,80}(not allowed|Not allowed|can.t use|character).{0,120}/g);
await page.getByLabel(/Group name/i).first().fill('QA SR UI Group');
const d=page.getByLabel(/Description/i);if(await d.count())await d.first().fill('made through the form');
const u=page.getByText('mahmoud.mahamed1515',{exact:true});out.userRows=await u.count();if(out.userRows){await u.first().click({force:true});await sleep(800);}
await shot('u6-02-filled');await save.first().evaluate(b=>b.click());await sleep(5000);out.afterCreateUrl=page.url().replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g,'<id>');out.afterCreate=await T(900);await shot('u6-03-after-create');
// duplicate name
await go('/settings/security/groups/new');await sleep(4000);await page.getByLabel(/Group name/i).first().fill('qa sr ui group');const u2=page.getByText('mahmoud.mahamed1515',{exact:true});if(await u2.count())await u2.first().click({force:true});
await page.getByRole('button',{name:/^(Save|Create|Create group|Save group)$/i}).first().evaluate(b=>b.click());await sleep(3000);out.dupMsg=(await T(1500)).match(/.{0,60}(already|exists|in use|taken).{0,100}/gi);await shot('u6-04-dup');
out.disabledEmpty=null;return out;
