const U=fs.readFileSync(RUN+'/out/t1516-url.txt','utf8').trim();const r={};
const L=fs.readFileSync('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/docs/Credentials/ZOHO Accounts 12-6-2026.txt','utf8').split(/\r?\n/);const EM=L[2].replace(/^[^:]*:\s*/,'').trim().split(/\s+/)[0];const PW=process.env.HCPW;
const m=s=>String(s).split(EM).join('<user1>');
const T=async(p)=>{p=p||page;let s='';for(const f of p.frames()){s+=' || '+(await f.evaluate(()=>document.body?document.body.innerText:'').catch(()=>''))}return m(s.replace(/\s+/g,' '))};
const C=async(t,p,ex)=>{p=p||page;for(const f of p.frames()){const l=f.getByText(t,{exact:!!ex});const n=await l.count().catch(()=>0);for(let i=0;i<n;i++){if(await l.nth(i).isVisible().catch(()=>false)){try{await l.nth(i).click({timeout:8000})}catch{await l.nth(i).click({timeout:8000,force:true})}return true}}}return false};
await page.goto(U,{waitUntil:'domcontentloaded'});await sleep(9000);
r.tab=await C('Tickets',page,true);await sleep(4000);await shot('T16/ctl-1-tickets');r.t1=(await T()).slice(0,400);
const pp=ctx.waitForEvent('page',{timeout:20000}).catch(()=>null);r.signin=await C('Sign in',page,true);const pop=await pp;await sleep(6000);
if(pop){r.popUrl=pop.url().split('?')[0];await pop.screenshot({path:RUN+'/evidence/T16/ctl-2-popup.png'});r.pop=(await T(pop)).slice(0,500);
 const ins=await pop.evaluate(()=>[...document.querySelectorAll('input')].filter(e=>e.offsetParent).map(e=>(e.type)+':'+(e.name||e.id))).catch(()=>[]);r.popInputs=ins}
else{await shot('T16/ctl-2-nopopup');r.after=(await T()).slice(0,400)}

if(pop){await pop.locator('input[type=email]').fill(EM);await pop.locator('input[type=password]').fill(PW);await pop.getByRole('button',{name:/^Sign in$/}).click();
 for(let k=0;k<20;k++){await sleep(1500);if(pop.isClosed())break}r.popClosed=pop.isClosed();if(!pop.isClosed()){await pop.screenshot({path:RUN+'/evidence/T16/ctl-3-popup-after.png'});r.popAfter=(await T(pop)).slice(0,300)}}
await sleep(5000);await shot('T16/ctl-4-widget-signed-in');r.w=(await T()).slice(0,500);

await C('Home',page,true);await sleep(15000);await shot('T16/ctl-6-home');r.home=(await T()).slice(0,700);
r.tab=await C('Tickets',page,true);await sleep(5000);r.tk=(await T()).slice(0,300);
let filled=false;for(const f of page.frames()){if(await f.locator('input[name="subject"]').count().catch(()=>0)){r.hasEmailField=await f.locator('input[name="email"]').count();await f.locator('input[name="subject"]').fill((process.env.SUBJ||'QA HWA DIR T01 signed-in visitor'));await f.locator('textarea[name="description"]').fill('QA HWA T-01 signed-in Help Center visitor, will be deleted.').catch(()=>{});await shot('T16/ctl-7-filled');await f.getByRole('button',{name:/^Submit$/}).click();filled=true;break}}
if(!filled){const b=await C('New ticket',page)||await C('Submit a ticket',page);for(let k=0;k<10&&!(await Promise.all(page.frames().map(f=>f.locator('input[name="subject"]').count().catch(()=>0)))).some(Boolean);k++)await sleep(1500);await sleep(1000);for(const f of page.frames()){if(await f.locator('input[name="subject"]').count().catch(()=>0)){await f.locator('input[name="subject"]').fill((process.env.SUBJ||'QA HWA DIR T01 signed-in visitor'));await f.getByRole('button',{name:/^Submit$/}).click();filled=true;break}}}
r.filled=filled;for(let k=0;k<30;k++){await sleep(2000);if(!/Submitting/.test(await T()))break}await sleep(3000);await shot('T16/ctl-8-sent');r.sent=(await T()).slice(0,300);
if(filled)fs.appendFileSync(RUN+'/ledger.md',`- ${new Date().toISOString().slice(0,19)} T16/ctl-T16: ticket "'+(process.env.SUBJ||'')+'" via WT widget UI (test user 1 signed in) — DELETE\n`);
return r;
