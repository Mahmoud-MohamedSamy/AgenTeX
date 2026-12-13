await require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-12-02_crm-groups-sharing/scripts/route.js')(ctx,log);const out={};const clk=async l=>l.first().evaluate(b=>b.click());
const ST=JSON.parse(require('fs').readFileSync('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-12-02_crm-groups-sharing/out/state2.json'));const L='841043e1-c078-41f9-8d6e-dfd61bee45c3';const id=ST.leads['QA SR UI Share'];
const wr=(m,re)=>page.waitForResponse(r=>re.test(r.url())&&r.request().method()===m,{timeout:90000}).then(async r=>r.status()+' '+(await r.text()).slice(0,150)).catch(()=> 'none');
await go('/modules/'+L+'/records/'+id);await sleep(8000);
await clk(page.getByRole('button',{name:/^Share$/}));await sleep(3000);const D=page.getByRole('dialog');
await clk(D.getByRole('button',{name:/^Add$/}));await sleep(2000);out.addPanel=(await D.innerText()).replace(/\s+/g,' ').slice(0,700);await shot('u11-01-add');
out.kinds=await D.getByRole('combobox').allInnerTexts().catch(()=>[]);out.radios=await D.getByRole('radio').allInnerTexts().catch(()=>[]);

const opts=async()=>{await sleep(1200);const o=await page.getByRole('option').allInnerTexts();return o.map(s=>s.replace(/\s+/g,' ').slice(0,40));};
await clk(D.getByText(/^User$/));out.kindOptions=await opts();await page.keyboard.press('Escape');await sleep(500);
await clk(D.getByText(/^Read only$/));out.accessOptions=await opts();await page.keyboard.press('Escape');await sleep(500);
await clk(D.getByText(/^Choose a user$/));await sleep(1500);const o=page.getByRole('option',{name:/mahmoud\.mahamed1515/});out.userOpt=await o.count();if(out.userOpt)await o.first().click();await sleep(800);
let p=wr('PUT',/\/shares$/);await clk(D.getByRole('button',{name:/^Save$/}));out.save=await p;await sleep(4000);
await clk(page.getByRole('button',{name:/^Share$|Manage Sharing/}));await sleep(3000);const D2=page.getByRole('dialog');out.reopened=(await D2.innerText()).replace(/\s+/g,' ').slice(0,300);await shot('u11-02-reopened');
const del=D2.getByRole('button',{name:/Remove|Delete/i});out.removeBtns=await del.count();if(out.removeBtns){await clk(del);await sleep(800);p=wr('PUT',/\/shares$/);const p2=wr('DELETE',/\/shares/);await clk(D2.getByRole('button',{name:/^Save$/}));out.remove=await Promise.race([p,p2]);await sleep(3000);}
return out;
