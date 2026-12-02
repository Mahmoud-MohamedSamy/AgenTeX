const r={};const A=RUN+'/evidence/r2';
await go('/qa-host-2.html');await sleep(7000);
r.launcherEls=await page.evaluate(()=>[...document.body.children].filter(e=>!['H1','P','SCRIPT','BUTTON'].includes(e.tagName)).map(e=>e.tagName+':'+(e.getBoundingClientRect().width|0)+'x'+(e.getBoundingClientRect().height|0)));
await page.screenshot({path:A+'/a6-launcher-off.png'});
await page.evaluate(()=>window.AnywareHelp.login(()=>fetch('/token?sub=qa2-user-1&email=qa2.user1@example.com').then(x=>x.text())));
r.open=await page.evaluate(()=>window.AnywareHelp.open().then(()=>'ok',e=>'fail '+JSON.stringify(e)));await sleep(6000);
let fr=page.frames().find(f=>/embed\/help\/app/.test(f.url()));r.openText=fr?(await fr.evaluate(()=>document.body.innerText)).slice(0,120):'no frame';await page.screenshot({path:A+'/a6-open-via-api.png'});
await fr.getByText('Tickets',{exact:true}).last().click();await sleep(3000);const nb=fr.getByText(/Submit a ticket/i).first();if(await nb.count()){await nb.click();await sleep(5000)}
r.C12_form=(await fr.evaluate(()=>document.body.innerText)).match(/Add a screenshot|Include page errors|Attach files[^\n]*/g);await page.screenshot({path:A+'/c12-screenshots-off.png'});
// F6 article
await fr.getByText('Articles',{exact:true}).last().click();await sleep(2500);await fr.getByText('QA HW Category').first().click();await sleep(2500);await fr.getByText('QA HW article all users').first().click();await sleep(4000);
r.F6=(await fr.evaluate(()=>document.body.innerText)).slice(0,600);await page.screenshot({path:A+'/f6-article.png'});
// A12 arabic greeting
await page.evaluate(()=>window.AnywareHelp.setPreferences({language:'ar'}));await sleep(2000);await fr.getByText(/الرئيسية/).last().click().catch(()=>{});await sleep(2500);r.A12=(await fr.evaluate(()=>document.body.innerText+' dir='+document.documentElement.dir)).slice(0,200);await page.screenshot({path:A+'/a12-ar-greeting.png'});
return r;
