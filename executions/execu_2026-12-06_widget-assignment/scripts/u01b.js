const U=fs.readFileSync(RUN+'/out/t1516-url.txt','utf8').trim();const r={};
const T=async(p)=>{p=p||page;let s='';for(const f of p.frames()){s+=' || '+(await f.evaluate(()=>document.body?document.body.innerText:'').catch(()=>''))}return s.replace(/\s+/g,' ').replace(/[\w.+-]+@[\w.-]+/g,'<e>')};
const C=async(t,ex)=>{for(const f of page.frames()){const l=f.getByText(t,{exact:!!ex});const n=await l.count().catch(()=>0);for(let i=0;i<n;i++){if(await l.nth(i).isVisible().catch(()=>false)){await l.nth(i).click({timeout:8000});return true}}}return false};
await page.goto(U,{waitUntil:'domcontentloaded'});await sleep(20000);await shot('T01/6-home');r.home=(await T()).slice(0,700);
r.tab=await C('Tickets',true);await sleep(5000);r.tk=(await T()).slice(0,300);
let filled=false;for(const f of page.frames()){if(await f.locator('input[name="subject"]').count().catch(()=>0)){r.hasEmailField=await f.locator('input[name="email"]').count();await f.locator('input[name="subject"]').fill('QA HWA DIR T01 signed-in visitor');await f.locator('textarea[name="description"]').fill('QA HWA T-01 signed-in Help Center visitor, will be deleted.').catch(()=>{});await shot('T01/7-filled');await f.getByRole('button',{name:/^Submit$/}).click();filled=true;break}}
if(!filled){const b=await C('New ticket')||await C('Submit a ticket');await sleep(4000);for(const f of page.frames()){if(await f.locator('input[name="subject"]').count().catch(()=>0)){await f.locator('input[name="subject"]').fill('QA HWA DIR T01 signed-in visitor');await f.getByRole('button',{name:/^Submit$/}).click();filled=true;break}}}
r.filled=filled;for(let k=0;k<30;k++){await sleep(2000);if(!/Submitting/.test(await T()))break}await sleep(3000);await shot('T01/8-sent');r.sent=(await T()).slice(0,300);
if(filled)fs.appendFileSync(RUN+'/ledger.md',`- ${new Date().toISOString().slice(0,19)} T01/T16: ticket "QA HWA DIR T01 signed-in visitor" via WT widget UI (test user 1 signed in) — DELETE\n`);
return r;
