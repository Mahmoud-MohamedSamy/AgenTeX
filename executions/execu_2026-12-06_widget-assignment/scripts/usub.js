const U=fs.readFileSync(RUN+'/out/t1516-url.txt','utf8').trim();const r={net:[]};const DIR='C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/upl/';
const L=fs.readFileSync('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/docs/Credentials/ZOHO Accounts 12-6-2026.txt','utf8').split(/\r?\n/);const EM=L[2].replace(/^[^:]*:\s*/,'').trim().split(/\s+/)[0];const PW=process.env.HCPW;
const m=s=>String(s).split(EM).join('<user1>').split(PW).join('<pw>').replace(/"upload_url":"[^"]*"/g,'"upload_url":"…"');
const T=async(p)=>{p=p||page;let s='';for(const f of p.frames()){s+=' || '+(await f.evaluate(()=>document.body?document.body.innerText:'').catch(()=>''))}return m(s.replace(/\s+/g,' '))};
const C=async(t,p,ex)=>{p=p||page;for(const f of p.frames()){const l=f.getByText(t,{exact:!!ex});const n=await l.count().catch(()=>0);for(let i=0;i<n;i++){if(await l.nth(i).isVisible().catch(()=>false)){try{await l.nth(i).click({timeout:8000})}catch{await l.nth(i).click({timeout:8000,force:true})}return true}}}return false};
page.on('response',async res=>{const u=res.url();if(/\/uploads|\/submissions/.test(u)){let b='';try{b=(await res.text()).slice(0,600)}catch{}r.net.push(`${new Date().toISOString().slice(11,19)} ${res.request().method()} ${u.replace(/^.*\/forms\/[^/]+\//,'')} → ${res.status()} (${res.timing?'':''}) ${m(b)}`)}});
const formFrame=async()=>{for(const f of page.frames()){if(await f.locator('input[name="subject"]').count().catch(()=>0))return f}return null};
await page.goto(U,{waitUntil:'domcontentloaded'});await sleep(9000);await C('Tickets',page,true);await sleep(4000);
const pp=ctx.waitForEvent('page',{timeout:20000}).catch(()=>null);await C('Sign in',page,true);const pop=await pp;await sleep(6000);
if(!pop){r.err='no popup';return r}await pop.locator('input[type=email]').fill(EM);await pop.locator('input[type=password]').fill(PW);await pop.getByRole('button',{name:/^Sign in$/}).click();for(let k=0;k<20;k++){await sleep(1500);if(pop.isClosed())break}await sleep(5000);
let f=await formFrame();if(!f){await C('Tickets',page,true);await sleep(3000);(await C('New ticket',page))||(await C('Submit a ticket',page));for(let k=0;k<12&&!f;k++){await sleep(1500);f=await formFrame()}}
if(!f){r.err='no form';return r}
const S='QA HWA SUB attachment test fast';await f.locator('input[name="subject"]').fill(S);
const inp=f.locator('input[type=file]').first();
for(let k=0;k<3;k++){await inp.setInputFiles(DIR+'qa-hwa-up1.txt');for(let w=0;w<20&&!r.net.some(x=>/uploads/.test(x));w++)await sleep(300);await sleep(800);if(r.net.some(x=>/uploads → 200/.test(x)))break;const row=f.getByText('Upload failed').first().locator('xpath=ancestor::*[.//button][1]');if(await row.count())await row.locator('button').last().click();await sleep(1500)}
r.uploaded=r.net.some(x=>/uploads → 200/.test(x));
const submit=async tag=>{const n=r.net.length;const t0=Date.now();await f.getByRole('button',{name:/^Submit$/}).click();for(let k=0;k<40&&!r.net.slice(n).some(x=>/submissions/.test(x));k++)await sleep(1000);r[tag]={ms:Date.now()-t0,res:r.net.slice(n).filter(x=>/submissions/.test(x))};await sleep(2000);r[tag].screen=(await T()).match(/(Checking your files[^|]{0,80}|We got your ticket[^|]{0,60}|not available[^|]{0,80}|went wrong[^|]{0,80})/g);await shot('JAM/sub-'+tag)};
await submit('first');
if(!/→ 200/.test(JSON.stringify(r.first.res))){await sleep(30000);await submit('after30s')}
if(r.net.some(x=>/submissions → 20[01]/.test(x)))fs.appendFileSync(RUN+'/ledger.md',`- ${new Date().toISOString().slice(0,19)} 8 Dec Jam 9e370df9 repro: ticket "${S}" with 1 attachment via WT widget (test user 1) — DELETE\n`);
return r;
