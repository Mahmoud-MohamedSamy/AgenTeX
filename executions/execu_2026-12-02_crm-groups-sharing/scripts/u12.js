await require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-12-02_crm-groups-sharing/scripts/route.js')(ctx,log);const out={};const clk=async l=>l.first().evaluate(b=>b.click());
const ST=JSON.parse(require('fs').readFileSync('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-12-02_crm-groups-sharing/out/state2.json'));const L='841043e1-c078-41f9-8d6e-dfd61bee45c3';const id=ST.leads['QA SR UI Share'];
await go('/modules/'+L+'/records/'+id);await sleep(8000);await clk(page.getByRole('button',{name:/^Share$/}));await sleep(3000);const D=page.getByRole('dialog');
out.notifyChecked=await D.getByRole('checkbox').first().isChecked().catch(()=>null);
await clk(D.getByRole('button',{name:/^Add$/}));await sleep(1500);await clk(D.getByText(/^Choose a user$/));await sleep(1500);const o=page.getByRole('option',{name:/mahmoud.mahamed1515/});out.opt=await o.count();if(out.opt)await o.first().click();await sleep(800);
const req=page.waitForRequest(r=>/\/shares$/.test(r.url())&&r.method()==='PUT',{timeout:90000}).then(r=>r.postData()).catch(()=> 'none');
await clk(D.getByRole('button',{name:/^Save$/}));out.body=String(await req).replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g,'<id>');await sleep(3000);
return out;
