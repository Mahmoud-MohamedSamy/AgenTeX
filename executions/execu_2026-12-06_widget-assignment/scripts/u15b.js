const U=fs.readFileSync(RUN+'/out/t1516-url.txt','utf8').trim();const r={};
const T=async()=>{let s='';for(const f of page.frames()){s+=' || '+(await f.evaluate(()=>document.body?document.body.innerText:'').catch(()=>''))}return s.replace(/\s+/g,' ')};
const C=async(t)=>{for(const f of page.frames()){const l=f.getByText(t,{exact:false});const n=await l.count().catch(()=>0);for(let i=0;i<n;i++){if(await l.nth(i).isVisible().catch(()=>false)){await l.nth(i).click({timeout:8000});return true}}}return false};
await page.goto(U,{waitUntil:'domcontentloaded'});await sleep(9000);
await C('QA HWA GT Booking');await sleep(3000);await C('QA HWA GT Something else');await sleep(3000);await C('Submit a ticket');await sleep(6000);await shot('T15/4-form');r.f=(await T()).slice(0,900);
const inputs=[];for(const f of page.frames()){const x=await f.evaluate(()=>[...document.querySelectorAll('input,textarea,select')].filter(e=>e.offsetParent).map(e=>(e.name||e.id||e.type)+'='+(e.value||'').slice(0,80)+(e.required?'*':''))).catch(()=>[]);inputs.push(...x)}r.inputs=inputs;

for(const f of page.frames()){if(await f.locator('input[name="email"]').count().catch(()=>0)){await f.locator('input[name="contact.last_name"]').fill('QA HWA Guest');await f.locator('input[name="email"]').fill('qa.hwa.guest@example.com');await f.locator('textarea[name="description"]').fill('QA HWA T-15 guided dead-end ticket, will be deleted.').catch(()=>{});await shot('T15/5-filled');await f.getByRole('button',{name:/^Submit$/}).click();break}}
await sleep(8000);await shot('T15/6-sent');r.sent=(await T()).slice(0,400);fs.appendFileSync(RUN+'/ledger.md',`- ${new Date().toISOString().slice(0,19)} T15/T16: ticket "QA HWA GT Booking › QA HWA GT Something else" via WT widget UI (guest qa.hwa.guest@example.com) — DELETE\n`);
return r;
