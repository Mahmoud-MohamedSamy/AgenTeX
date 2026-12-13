const U=fs.readFileSync(RUN+'/out/t1516-url.txt','utf8').trim();const r={net:[]};const DIR='C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/upl/';
const L=fs.readFileSync('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/docs/Credentials/ZOHO Accounts 12-6-2026.txt','utf8').split(/\r?\n/);const EM=L[2].replace(/^[^:]*:\s*/,'').trim().split(/\s+/)[0];const PW=process.env.HCPW;
const m=s=>String(s).split(EM).join('<user1>').split(PW).join('<pw>').replace(/"upload_url":"[^"]*"/g,'"upload_url":"…"');
const T=async(p)=>{p=p||page;let s='';for(const f of p.frames()){s+=' || '+(await f.evaluate(()=>document.body?document.body.innerText:'').catch(()=>''))}return m(s.replace(/\s+/g,' '))};
const C=async(t,p,ex)=>{p=p||page;for(const f of p.frames()){const l=f.getByText(t,{exact:!!ex});const n=await l.count().catch(()=>0);for(let i=0;i<n;i++){if(await l.nth(i).isVisible().catch(()=>false)){try{await l.nth(i).click({timeout:8000})}catch{await l.nth(i).click({timeout:8000,force:true})}return true}}}return false};
page.on('request',q=>{const u=q.url();if(/help-center\/public|\/s3\//.test(u)&&q.method()!=='GET'){r.net.push(`${new Date().toISOString().slice(11,19)} REQ ${q.method()} ${u.replace(/^.*\/(forms\/[^/]+\/)?/,'').replace(/\?.*/,'')} body=${m((q.postData()||'').slice(0,500))}`)}});
page.on('response',async res=>{const u=res.url();if(/help-center\/public|\/s3\//.test(u)&&res.request().method()!=='GET'){let b='';try{b=(await res.text()).slice(0,300)}catch{}r.net.push(`${new Date().toISOString().slice(11,19)} RES ${res.status()} ${u.replace(/^.*\//,'').replace(/\?.*/,'')} ${m(b)}`)}});
const formFrame=async()=>{for(const f of page.frames()){if(await f.locator('input[name="subject"]').count().catch(()=>0))return f}return null};
const btns=async f=>f.evaluate(()=>[...document.querySelectorAll('button')].filter(b=>/screenshot|page errors|Attach files/i.test(b.innerText)).map(b=>b.innerText.trim().slice(0,40)+':'+(b.disabled?'disabled':'enabled')+(b.getAttribute('aria-pressed')?' pressed='+b.getAttribute('aria-pressed'):'')));
await page.goto(U,{waitUntil:'domcontentloaded'});await sleep(9000);await C('Tickets',page,true);await sleep(4000);
const pp=ctx.waitForEvent('page',{timeout:20000}).catch(()=>null);await C('Sign in',page,true);const pop=await pp;await sleep(6000);
if(!pop){r.err='no popup';return r}await pop.locator('input[type=email]').fill(EM);await pop.locator('input[type=password]').fill(PW);await pop.getByRole('button',{name:/^Sign in$/}).click();for(let k=0;k<20;k++){await sleep(1500);if(pop.isClosed())break}await sleep(5000);
let f=await formFrame();if(!f){await C('Tickets',page,true);await sleep(3000);(await C('New ticket',page))||(await C('Submit a ticket',page));for(let k=0;k<12&&!f;k++){await sleep(1500);f=await formFrame()}}
if(!f){r.err='no form';return r}
const S='QA HWA SHOT screenshot test '+(process.env.NF||4);await f.locator('input[name="subject"]').fill(S);
// 4 files first
const inp=f.locator('input[type=file]').first();const NF=+(process.env.NF||4);for(let i=1;i<=NF;i++){await inp.setInputFiles(DIR+`qa-hwa-up${i}.txt`);await sleep(8000)}
r.b0=await btns(f);r.list0=(await T()).match(/(qa-hwa-up\d\.txt|[Ss]creenshot[^|]{0,40})[^q|]{0,25}/g);await shot('SHOT/0-four-files');
// click Add a screenshot
const n0=r.net.length;const sb=f.getByRole('button',{name:/Add a screenshot/i}).first();r.sbCount=await sb.count();await sb.click();await sleep(6000);
r.reqOnClick=r.net.slice(n0);r.b1=await btns(f);r.text1=(await T()).match(/(qa-hwa-up\d\.txt|[Ss]creenshot[^|]{0,60})[^q|]{0,25}/g);await shot('SHOT/1-after-click');
// try a 5th file
const n1=r.net.length;if(!process.env.SKIP5)await inp.setInputFiles(DIR+'qa-hwa-up5.txt').catch(e=>r.inp5err=e.message.slice(0,80));await sleep(9000);r.fifth=r.net.slice(n1).filter(x=>/uploads/.test(x));r.b2=await btns(f);r.text2=(await T()).match(/(qa-hwa-up\d\.txt|Upload failed|[Ss]creenshot[^|]{0,60})[^q|]{0,25}/g);await shot('SHOT/2-fifth-file');
// remove 5th if failed, then submit after 20 s
await sleep(15000);const n2=r.net.length;const sbt=f.getByRole('button',{name:/^Submit$/}).first();r.submitBtn=await sbt.evaluate(b=>({disabled:b.disabled,type:b.type})).catch(e=>'ERR');await sbt.scrollIntoViewIfNeeded();await sbt.click();await sleep(1000);r.clickedText=(await T()).match(/(Submitting[^|]{0,30}|Taking a screenshot[^|]{0,40}|screenshot[^|]{0,60})/gi);for(let k=0;k<60&&!r.net.slice(n2).some(x=>/RES \d+ submissions/.test(x));k++)await sleep(1000);await sleep(3000);
r.submit=r.net.slice(n2);r.after=(await T()).match(/(We got your ticket[^|]{0,60}|went wrong[^|]{0,60}|at most[^|]{0,80}|Checking your files[^|]{0,60})/g);await shot('SHOT/3-submitted');
if(r.net.some(x=>/RES 20[01] submissions/.test(x)))fs.appendFileSync(RUN+'/ledger.md',`- ${new Date().toISOString().slice(0,19)} 8 Dec screenshot test: ticket "${S}" via WT widget (test user 1) — DELETE\n`);
return r;
