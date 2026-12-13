await require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-12-02_crm-groups-sharing/scripts/route.js')(ctx,log);
const out={};const T=async(n=900)=>(await text()).replace(/\s+/g,' ').replace(/^.*?Storage Requests /,'').slice(0,n);const clk=async l=>l.first().evaluate(b=>b.click());
await go('/settings/security/groups');await sleep(5000);await page.getByText('QA SR UI Group',{exact:true}).first().click();await sleep(4000);out.gUrl=page.url().replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g,'<id>');
await clk(page.getByRole('button',{name:/^Edit$/}));await sleep(3000);await page.getByLabel(/Group name/i).first().fill('QA SR UI Group edited');
const ms=page.getByText('Mahmoud Samy',{exact:true});if(await ms.count())await ms.first().click();await clk(page.getByRole('button',{name:/^Save$/}));await sleep(4000);out.afterEdit=await T(600);await shot('u7-01-after-edit');
await clk(page.getByRole('button',{name:/^Delete$/}));await sleep(2000);out.delDialog=await T(1200);await shot('u7-02-delete-dialog');
const cf=page.getByRole('dialog').getByRole('button',{name:/Delete/});out.confirmBtns=await cf.count();if(out.confirmBtns){await clk(cf);await sleep(4000);}out.afterDelete=(await T(500));out.afterDelUrl=page.url();
// sharing rule via form on Leads
await go('/settings/security/data-sharing?tab=sharing-rules');await sleep(6000);
const leads=page.getByText(/^Leads$/).first();await leads.scrollIntoViewIfNeeded();
const nb=page.locator('section,div').filter({has:page.getByText(/^Leads$/)}).getByRole('button',{name:/New Sharing Rule/}).first();
out.nb=await nb.count();await clk(nb);await sleep(3000);out.formTitle=(await page.getByRole('dialog').innerText()).slice(0,60).replace(/\s+/g,' ');
await clk(page.getByRole('dialog').getByRole('button',{name:/^Save$/}));await sleep(1500);out.emptyRule=(await page.getByRole('dialog').innerText()).replace(/\s+/g,' ').match(/.{0,40}(Enter|Choose|required|needs).{0,80}/g);await shot('u7-03-rule-empty');
await page.getByRole('dialog').getByLabel(/^Name/).first().fill('QA SR UI Rule');
const combos=page.getByRole('dialog').getByRole('combobox');out.combos=await combos.count();
const pick=async(i,txt)=>{await combos.nth(i).click();await sleep(1200);const o=page.getByRole('option',{name:new RegExp('^'+txt)});const n=await o.count();if(n){await o.first().click();await sleep(800);}return n;};
out.p1=await pick(1,'Sales');out.p3=await pick(3,'HR');await shot('u7-04-rule-filled');
await clk(page.getByRole('dialog').getByRole('button',{name:/^Save$/}));await sleep(5000);out.afterRule=(await T(3000)).match(/.{0,200}QA SR UI Rule.{0,250}/g);await shot('u7-05-after-rule',{fullPage:true});
return out;
