const U=fs.readFileSync(RUN+'/out/t1516-url.txt','utf8').trim();const r={};
const L=fs.readFileSync('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/docs/Credentials/ZOHO Accounts 12-6-2026.txt','utf8').split(/\r?\n/);const EM=L[2].replace(/^[^:]*:\s*/,'').trim().split(/\s+/)[0];const PW=process.env.HCPW;
const m=s=>String(s).split(EM).join('<user1>');
const T=async(p)=>{p=p||page;let s='';for(const f of p.frames()){s+=' || '+(await f.evaluate(()=>document.body?document.body.innerText:'').catch(()=>''))}return m(s.replace(/\s+/g,' '))};
const C=async(t,p,ex)=>{p=p||page;for(const f of p.frames()){const l=f.getByText(t,{exact:!!ex});const n=await l.count().catch(()=>0);for(let i=0;i<n;i++){if(await l.nth(i).isVisible().catch(()=>false)){await l.nth(i).click({timeout:8000});return true}}}return false};
await page.goto(U,{waitUntil:'domcontentloaded'});await sleep(9000);
r.tab=await C('Tickets',page,true);await sleep(4000);await shot('T16/1-tickets');r.t1=(await T()).slice(0,400);
const pp=ctx.waitForEvent('page',{timeout:20000}).catch(()=>null);r.signin=await C('Sign in',page,true);const pop=await pp;await sleep(6000);
if(pop){r.popUrl=pop.url().split('?')[0];await pop.screenshot({path:RUN+'/evidence/T16/2-popup.png'});r.pop=(await T(pop)).slice(0,500);
 const ins=await pop.evaluate(()=>[...document.querySelectorAll('input')].filter(e=>e.offsetParent).map(e=>(e.type)+':'+(e.name||e.id))).catch(()=>[]);r.popInputs=ins}
else{await shot('T16/2-nopopup');r.after=(await T()).slice(0,400)}

if(pop){await pop.locator('input[type=email]').fill(EM);await pop.locator('input[type=password]').fill(PW);await pop.getByRole('button',{name:/^Sign in$/}).click();
 for(let k=0;k<20;k++){await sleep(1500);if(pop.isClosed())break}r.popClosed=pop.isClosed();if(!pop.isClosed()){await pop.screenshot({path:RUN+'/evidence/T16/3-popup-after.png'});r.popAfter=(await T(pop)).slice(0,300)}}
await sleep(5000);await shot('T16/4-widget-signed-in');r.w=(await T()).slice(0,500);
await C('Home',page,true);await sleep(20000);await shot('T16/1-home');r.home=(await T()).slice(0,900);
const btns=[];for(const f of page.frames()){const x=await f.evaluate(()=>[...document.querySelectorAll('button,a,[role=button]')].filter(e=>e.offsetParent).map(e=>(e.innerText||e.getAttribute('aria-label')||'').trim()).filter(Boolean).slice(0,40)).catch(()=>[]);btns.push(...x)}r.btns=btns;
const btn=async()=>{const b=[];for(const f of page.frames()){const x=await f.evaluate(()=>[...document.querySelectorAll('button,a,[role=button]')].filter(e=>e.offsetParent).map(e=>(e.innerText||e.getAttribute('aria-label')||'').trim().replace(/\s+/g,' ').slice(0,50)).filter(Boolean)).catch(()=>[]);b.push(...x)}return b};
r.c1=await C('QA HWA AI Booking',page);await sleep(3000);r.c2=await C('QA HWA AI Something else',page);await sleep(5000);await shot('T16/5-deadend-ai');r.dead=(await T()).slice(0,600);r.deadBtns=await btn();
const ask=r.deadBtns.find(b=>/assistant|ask|ai/i.test(b)&&!/QA HWA/.test(b));r.ask=ask;
if(ask){r.cA=await C(ask,page);await sleep(40000);await shot('T16/6-assistant-open');r.aiPane=(await T()).slice(0,1500);r.aiBtns=await btn();
 r.frames=page.frames().map(f=>f.url().split('?')[0].slice(0,90))}
return r;
