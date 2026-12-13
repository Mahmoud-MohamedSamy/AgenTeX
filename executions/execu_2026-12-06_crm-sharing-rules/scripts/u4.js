await require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-12-06_crm-sharing-rules/scripts/route.js')(ctx,log);const out={};const clk=async l=>l.first().evaluate(b=>b.click());
const ST=JSON.parse(require('fs').readFileSync('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-12-06_crm-sharing-rules/out/state.json'));const L='841043e1-c078-41f9-8d6e-dfd61bee45c3';const id=ST.recs['QA SR E1 Share'];
const wr=(m,re)=>page.waitForResponse(r=>re.test(r.url())&&r.request().method()===m,{timeout:90000}).then(async r=>r.status()+' '+(await r.text()).slice(0,200)).catch(()=> 'none');
await go('/modules/'+L+'/records/'+id);await page.getByRole('button',{name:/^Share$/}).first().waitFor({timeout:240000});await sleep(2000);
await clk(page.getByRole('button',{name:/^Share$/}));await sleep(3000);const D=page.getByRole('dialog');
const cb=D.getByRole('checkbox').first();out.notifyBefore=await cb.isChecked().catch(()=>null);if(out.notifyBefore)await cb.click();out.notifyAfter=await cb.isChecked().catch(()=>null);
await clk(D.getByRole('button',{name:/^Add$/}));await sleep(1500);
await clk(D.getByText(/^Choose a user$/));await sleep(1500);
const s=page.locator('input[placeholder*=earch]:visible').last();if(await s.count()){await s.fill('Customer Experience Specialists 1');await sleep(2000);}
const o=page.getByRole('option',{name:/Customer Experience Specialists 1/});out.offered=await o.count();await shot('e1-01-picker');
if(out.offered){await o.first().click();await sleep(800);await shot('e1-02-chosen');
 const p=wr('PUT',/\/shares$/);await clk(D.getByRole('button',{name:/^Save$/}));await sleep(1200);await shot('e1-03-saved-toast');out.save=await p;await sleep(4000);
 await clk(page.getByRole('button',{name:/^Share$|Manage Sharing/}));await sleep(3000);out.reopened=(await page.getByRole('dialog').innerText()).replace(/\s+/g,' ').slice(0,400);await shot('e1-04-manage-sharing');}
return out;
