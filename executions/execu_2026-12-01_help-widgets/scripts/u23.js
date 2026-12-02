const r={};const A=RUN+'/evidence/r2';fs.mkdirSync(A,{recursive:true});
await go('/qa-host-2.html');await sleep(6000);
r.login=await page.evaluate(()=>window.AnywareHelp.login(()=>fetch('/token?sub=qa2-user-1&email=qa2.user1@example.com&name=QA2%20User').then(x=>x.text())).then(()=>'ok',e=>'fail '+JSON.stringify(e)));
await page.click('#throw');await sleep(800);
await page.evaluate(()=>window.AnywareHelp.open());await sleep(6000);let fr=page.frames().find(f=>/embed\/help\/app/.test(f.url()));
r.home=(await fr.evaluate(()=>document.body.innerText)).slice(0,500);await page.screenshot({path:A+'/a8-home-guided.png'});
// F6 open article
await fr.getByText('Articles',{exact:true}).last().click();await sleep(3000);await fr.getByText('QA HW article all users').first().click().catch(e=>r.artErr=e.message);await sleep(4000);
r.article=(await fr.evaluate(()=>document.body.innerText)).slice(0,700);r.F6_helpful=/helpful|useful|yes|no/i.test(r.article);await page.screenshot({path:A+'/f6-article.png'});
// G4 ticket form with page errors
await fr.getByText('Tickets',{exact:true}).last().click();await sleep(3000);const nb=fr.getByText(/Submit a ticket/i).first();if(await nb.count()){await nb.click();await sleep(5000)}
r.form=(await fr.evaluate(()=>document.body.innerText)).slice(0,900);
const inc=fr.getByRole('button',{name:/page errors/i}).first();r.incCount=await inc.count();
if(r.incCount){await inc.click();await sleep(3000);r.afterInclude=(await fr.evaluate(()=>document.body.innerText)).match(/[^\n]*(error|Error)[^\n]*/g)?.slice(0,8);await page.screenshot({path:A+'/g4-page-errors-included.png'})}
const subj=fr.locator('input').filter({hasNot:fr.locator('[type=hidden]')});
await fr.getByLabel(/Subject/i).first().fill('QA HW R2 G4 with page errors').catch(e=>r.subjErr=e.message);
await fr.getByRole('button',{name:/^Submit$/}).first().click().catch(e=>r.subErr=e.message);await sleep(6000);r.sent=(await fr.evaluate(()=>document.body.innerText)).slice(0,300);await page.screenshot({path:A+'/g4-sent.png'});
// F7 Arabic
r.ar=await page.evaluate(()=>window.AnywareHelp.setPreferences({language:'ar'}).then(()=>'ok',e=>JSON.stringify(e)));await sleep(3000);fr=page.frames().find(f=>/embed\/help\/app/.test(f.url()));
r.arText=(await fr.evaluate(()=>document.body.innerText+' | dir='+document.documentElement.dir+' lang='+document.documentElement.lang)).slice(-400);await page.screenshot({path:A+'/f7-arabic.png'});
await page.evaluate(()=>window.AnywareHelp.setPreferences({language:'en'}));
// A11 phone width
await page.setViewportSize({width:360,height:740});await sleep(2500);const fb=await page.evaluate(()=>{const f=[...document.querySelectorAll('*')].map(e=>e.shadowRoot).filter(Boolean);return innerWidth});r.vw=fb;await page.screenshot({path:A+'/a11-phone-360.png'});
return r;
