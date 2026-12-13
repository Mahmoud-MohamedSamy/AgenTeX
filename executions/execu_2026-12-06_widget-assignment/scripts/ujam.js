await sleep(+(process.env.PREWAIT||0));const U=fs.readFileSync(RUN+'/out/t1516-url.txt','utf8').trim();const r={net:[]};const DIR='C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/upl/';
const L=fs.readFileSync('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/docs/Credentials/ZOHO Accounts 12-6-2026.txt','utf8').split(/\r?\n/);const EM=L[2].replace(/^[^:]*:\s*/,'').trim().split(/\s+/)[0];const PW=process.env.HCPW;
const m=s=>String(s).split(EM).join('<user1>').split(PW).join('<pw>');
const T=async(p)=>{p=p||page;let s='';for(const f of p.frames()){s+=' || '+(await f.evaluate(()=>document.body?document.body.innerText:'').catch(()=>''))}return m(s.replace(/\s+/g,' '))};
const C=async(t,p,ex)=>{p=p||page;for(const f of p.frames()){const l=f.getByText(t,{exact:!!ex});const n=await l.count().catch(()=>0);for(let i=0;i<n;i++){if(await l.nth(i).isVisible().catch(()=>false)){try{await l.nth(i).click({timeout:8000})}catch{await l.nth(i).click({timeout:8000,force:true})}return true}}}return false};
page.on('response',async res=>{const u=res.url();const meth=res.request().method();if(/\/uploads|\/attachments|\/submissions/.test(u)||(meth==='DELETE'&&/help-center/.test(u))){let b='';try{b=(await res.text()).slice(0,400)}catch{}r.net.push(`${new Date().toISOString().slice(11,19)} ${meth} ${u.replace(/^.*\/forms\//,'forms/').replace(/hc1\.[^/]+/,'hc1')} → ${res.status()} ${m(b.replace(/"url":"[^"]*"/g,'"url":"…"').replace(/X-Amz-[^"&]*/g,''))}`)}});
const formFrame=async()=>{for(const f of page.frames()){if(await f.locator('input[name="subject"]').count().catch(()=>0))return f}return null};
await page.goto(U,{waitUntil:'domcontentloaded'});await sleep(9000);await C('Tickets',page,true);await sleep(4000);
const pp=ctx.waitForEvent('page',{timeout:20000}).catch(()=>null);await C('Sign in',page,true);const pop=await pp;await sleep(6000);
if(!pop){r.err='no popup';return r}await pop.locator('input[type=email]').fill(EM);await pop.locator('input[type=password]').fill(PW);await pop.getByRole('button',{name:/^Sign in$/}).click();for(let k=0;k<20;k++){await sleep(1500);if(pop.isClosed())break}await sleep(5000);
let f=await formFrame();if(!f){await C('Tickets',page,true);await sleep(3000);(await C('New ticket',page))||(await C('Submit a ticket',page));for(let k=0;k<12&&!f;k++){await sleep(1500);f=await formFrame()}}
if(!f){r.err='no form';await shot('JAM/noform');return r}
const inp=f.locator('input[type=file]').first();r.fileInputs=await f.locator('input[type=file]').count();
const list=async()=>(await T()).match(/qa-hwa-up\d\.txt[^|]{0,25}/g)||[];
const ok=()=>r.net.filter(x=>/uploads → 200/.test(x)).length;
// warm-up: first upload may hit the D1 503; remove failed rows and retry until 5 uploads succeed
await inp.setInputFiles(DIR+'qa-hwa-up1.txt');await sleep(5000);
for(let k=0;k<3&&ok()<1;k++){const row=f.getByText('Upload failed').first().locator('xpath=ancestor::*[.//button][1]');if(await row.count()){await row.locator('button').last().click();await sleep(1500)}await inp.setInputFiles(DIR+'qa-hwa-up1.txt');await sleep(6000)}
for(let i=2;i<=5;i++){await inp.setInputFiles(DIR+`qa-hwa-up${i}.txt`);await sleep(12000)}
r.ok5=ok();r.after5=await list();r.btnState=await f.evaluate(()=>[...document.querySelectorAll('button')].filter(b=>/screenshot|page errors/i.test(b.innerText)).map(b=>b.innerText.trim().slice(0,25)+':'+(b.disabled?'disabled':'enabled')));await shot('JAM/1-five-files');
const nBefore=r.net.length;
const row2=f.getByText('qa-hwa-up2.txt',{exact:true}).first().locator('xpath=ancestor::*[.//button][1]');await row2.locator('button').last().click();await sleep(4000);
r.requestsOnRemove=r.net.slice(nBefore);r.afterRemove=await list();await shot('JAM/2-removed-one');
const n6=r.net.length;await inp.setInputFiles(DIR+'qa-hwa-up6.txt');for(let k=0;k<30&&r.net.length===n6;k++)await sleep(1500);await sleep(2000);r.sixth=r.net.slice(n6);r.after6=await list();r.failText=(await T()).match(/Upload failed/g)?.length||0;await shot('JAM/3-sixth-file');
return r;
