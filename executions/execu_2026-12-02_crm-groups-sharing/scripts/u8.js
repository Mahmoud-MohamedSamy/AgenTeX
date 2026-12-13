await require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-12-02_crm-groups-sharing/scripts/route.js')(ctx,log);
const out={};const T=async(n=900)=>(await text()).replace(/\s+/g,' ').replace(/^.*?Storage Requests /,'').slice(0,n);const clk=async l=>l.first().evaluate(b=>b.click());
await go('/settings/security/groups');await sleep(5000);const g=page.getByText('QA SR UI Group edited',{exact:true});out.gExists=await g.count();
if(out.gExists){await g.first().click();await sleep(4000);await clk(page.getByRole('button',{name:/^Delete$/}));await sleep(1500);
 const cf=page.locator('[role=alertdialog],[role=dialog]').getByRole('button',{name:/^Delete$/});out.cf=await cf.count();await clk(cf);await sleep(4000);out.afterDelete=(await T(400));out.afterDelUrl=page.url().replace(H,'');}
await go('/settings/security/data-sharing?tab=sharing-rules');await sleep(6000);
await clk(page.getByRole('button',{name:/New Sharing Rule/}));await sleep(2500);const D=page.getByRole('dialog');
await D.getByLabel(/^Name/).first().fill('QA SR UI Rule');
const pickers=D.getByText(/^Choose an org unit$/);out.pickers=await pickers.count();
const choose=async(i,txt)=>{await D.getByText(/^Choose an org unit$/).nth(i).click();await sleep(1500);const o=page.getByRole('option',{name:new RegExp('^'+txt+'\b')});let n=await o.count();if(n){await o.first().click();}else{const t=page.getByText(new RegExp('^'+txt+'$')).last();n=await t.count();if(n)await t.click();}await sleep(800);return n;};
out.src=await choose(0,'Sales');out.tgt=await choose(0,'HR');await shot('u8-01-rule-filled');
const resp=page.waitForResponse(r=>/sharing-rules$/.test(r.url().split('?')[0])&&r.request().method()==='POST',{timeout:120000}).then(async r=>({s:r.status(),t:(await r.text()).slice(0,300)})).catch(e=>({err:String(e).slice(0,100)}));await clk(D.getByRole('button',{name:/^Save$/}));out.post=await resp;await D.waitFor({state:'detached',timeout:60000}).catch(()=>{});out.dialogOpen=await D.count();await sleep(3000);out.after=(await T(4000)).match(/.{0,120}QA SR UI Rule.{0,200}/g);await shot('u8-02-after-save',{fullPage:true});
return out;
