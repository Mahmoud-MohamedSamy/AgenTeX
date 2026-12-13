// env: SUB EMAIL NAME MSG KEEP(ms) TAG
const E=process.env;const r={tag:E.TAG};const q=new URLSearchParams({sub:E.SUB||'qa-hwa-v1',email:E.EMAIL||'qa.hwa.v1@example.com',name:E.NAME||'QA HWA Visitor 1',org:'a7a7a7a7-0000-0000-0000-000000000099',orgName:'QA Outside Co'});
if(E.GUEST)q.set('guest','1');await go('http://localhost:8790/qa-host-hwa.html?'+q.toString());
await sleep(7000);if(!E.GUEST)r.host=await page.evaluate(u=>window.AnywareHelp.login(()=>fetch(u).then(x=>x.text())).then(()=>'ok',e=>'fail '+JSON.stringify(e)),'/token?'+q.toString()).catch(e=>'err '+String(e).slice(0,100));
await page.evaluate(()=>window.AnywareHelp.open()).catch(e=>r.openErr=String(e));await sleep(6000);
const fr=page.frames().find(f=>/embed\/help\/app/.test(f.url()));if(!fr)return {...r,err:'no widget frame'};r.home=(await fr.evaluate(()=>document.body.innerText)).slice(0,200).replace(/\n+/g,' | ');
const chatTab=fr.getByText('Chat',{exact:true});if(!(await chatTab.count()))return {...r,noChatTab:true};await chatTab.last().click();await sleep(25000);
let cf=page.frames().find(f=>/omnichannel/.test(f.url()));for(let i=0;i<10&&!cf;i++){await sleep(3000);cf=page.frames().find(f=>/omnichannel/.test(f.url()))}
if(!cf)return {...r,err:'no chat frame',widget:(await fr.evaluate(()=>document.body.innerText)).slice(0,300)};
r.prechat=[];for(let i=0;i<6;i++){if(await cf.locator('textarea:not([disabled])').count())break;const sk=cf.getByText('Skip',{exact:true});const inp=cf.locator('input:not([type=hidden])').first();r.prechat.push((await cf.evaluate(()=>document.body.innerText)).split('\n').filter(Boolean).slice(-3).join(' / ').slice(0,120));if(await sk.count())await sk.first().click();else if(await inp.count()){await inp.fill('QA');await cf.getByRole('button',{name:'Send'}).first().click().catch(()=>{})}await sleep(2500)}
const b=cf.getByText('Connect with operator');if(await b.count()){await b.click();await sleep(3000)}
const box=cf.locator('textarea').first();await box.fill(E.MSG||'QA HWA chat');await box.press('Enter');r.sentAt=new Date().toISOString();
await sleep(20000);r.after=(await cf.evaluate(()=>document.body.innerText)).slice(-300).replace(/\n+/g,' | ');
const keep=+(E.KEEP||0);if(keep){const end=Date.now()+keep;while(Date.now()<end){await sleep(15000);if(fs.existsSync(RUN+'/out/b-visit-stop-'+E.TAG))break}r.final=(await cf.evaluate(()=>document.body.innerText)).slice(-300).replace(/\n+/g,' | ')}
if(E.SHOT)await shot('visit-'+E.TAG);return r;
