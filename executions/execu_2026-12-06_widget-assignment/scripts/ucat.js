const U=fs.readFileSync(RUN+'/out/t1516-url.txt','utf8').trim();const r={runs:[]};
const L=fs.readFileSync('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/docs/Credentials/ZOHO Accounts 12-6-2026.txt','utf8').split(/\r?\n/);const EM=L[2].replace(/^[^:]*:\s*/,'').trim().split(/\s+/)[0];const PW=process.env.HCPW;
const m=s=>String(s).split(EM).join('<user1>').split(PW).join('<pw>');
const T=async(p)=>{p=p||page;let s='';for(const f of p.frames()){s+=' || '+(await f.evaluate(()=>document.body?document.body.innerText:'').catch(()=>''))}return m(s.replace(/\s+/g,' '))};
const C=async(t,p,ex)=>{p=p||page;for(const f of p.frames()){const l=f.getByText(t,{exact:!!ex});const n=await l.count().catch(()=>0);for(let i=0;i<n;i++){if(await l.nth(i).isVisible().catch(()=>false)){try{await l.nth(i).click({timeout:8000})}catch{await l.nth(i).click({timeout:8000,force:true})}return true}}}return false};
const formFrame=async()=>{for(const f of page.frames()){if(await f.locator('input[name="subject"]').count().catch(()=>0))return f}return null};
await page.goto(U,{waitUntil:'domcontentloaded'});await sleep(9000);
await C('Tickets',page,true);await sleep(4000);
const pp=ctx.waitForEvent('page',{timeout:20000}).catch(()=>null);r.signin=await C('Sign in',page,true);const pop=await pp;await sleep(6000);
if(!pop){await shot('CAT/0-nopopup');r.err='no sign-in popup';return r}
await pop.locator('input[type=email]').fill(EM);await pop.locator('input[type=password]').fill(PW);await pop.getByRole('button',{name:/^Sign in$/}).click();
for(let k=0;k<20;k++){await sleep(1500);if(pop.isClosed())break}r.popClosed=pop.isClosed();if(!pop.isClosed()){r.popAfter=(await T(pop)).slice(0,300);await pop.screenshot({path:RUN+'/evidence/CAT/1-popup-after.png'});return r}
await sleep(5000);await shot('CAT/1-signed-in');
const open=async()=>{let f=await formFrame();if(f)return f;await C('Tickets',page,true);await sleep(3000);f=await formFrame();if(f)return f;(await C('New ticket',page))||(await C('Submit a ticket',page));for(let k=0;k<12;k++){await sleep(1500);f=await formFrame();if(f)return f}for(let t=0;t<2;t++){await page.reload({waitUntil:"domcontentloaded"});await sleep(9000);await C("Tickets",page,true);await sleep(4000);(await C("New ticket",page))||(await C("Submit a ticket",page));for(let k=0;k<12;k++){await sleep(1500);f=await formFrame();if(f)return f}}return null};
for(let i=+(process.env.START||1);i<=12;i++){const withCat=i%2===1;const s=`QA HWA CAT ${i} ${withCat?'with':'without'}`;const x={i,s,withCat};r.runs.push(x);
 const f=await open();if(!f){x.err='no form';await shot('CAT/noform-'+i);r.text=(await T()).slice(0,400);break}
 if(i===+(process.env.START||1)){r.controls=await f.evaluate(()=>[...document.querySelectorAll('input,select,textarea')].filter(e=>e.offsetParent).map(e=>e.tagName+':'+(e.name||e.id)+(e.tagName==='SELECT'?'['+[...e.options].map(o=>o.value).join('|')+']':'')))}
 await f.locator('input[name="subject"]').fill(s);await f.locator('textarea[name="description"]').fill('QA HWA D11 category test, will be deleted.').catch(()=>{});
 if(withCat){x.cat=await f.locator('select[name="category"]').selectOption('general').then(()=>'ok').catch(e=>'ERR '+e.message.slice(0,80));x.pri=await f.locator('select[name="priority"]').selectOption('low').then(()=>'ok').catch(e=>'ERR '+e.message.slice(0,80))}
 if(i<=2)await shot('CAT/filled-'+i);
 await f.getByRole('button',{name:/^Submit$/}).click();x.at=new Date().toISOString();
 fs.appendFileSync(RUN+'/ledger.md',`- ${x.at.slice(0,19)} 8 Dec D11 category test: ticket "${s}" via WT widget UI (test user 1 signed in) — DELETE\n`);
 for(let k=0;k<30;k++){await sleep(2000);if(!/Submitting/.test(await T()))break}x.after=(await T()).slice(0,160);
 fs.writeFileSync(RUN+'/out/ucat.json',JSON.stringify(r,null,1));await sleep(15000)}
fs.writeFileSync(RUN+'/out/ucat.json',JSON.stringify(r,null,1));return r;
