const r={};const E=RUN+'/evidence/g6';fs.mkdirSync(E,{recursive:true});await go('/qa-host-g6.html');await sleep(8000);
const login=async q=>page.evaluate(q=>window.AnywareHelp.login(()=>fetch('/token?'+q).then(x=>x.text())).then(()=>'ok',e=>'fail '+JSON.stringify(e)),q);
const fr=()=>page.frames().find(f=>f.url().includes('embed/help/app'));const T=async()=>(await fr().evaluate(()=>document.body.innerText)).replace(/\n+/g,' | ');
await page.evaluate(()=>window.AnywareHelp.open());await sleep(4000);
r.adminLogin=await login('sub=qa-g6-admin&email=qa.hw.g6admin@example.com&name=QA%20G6%20Admin&org=11111111-2222-4333-8444-5555555556c8&orgName=QA%20HW%20G6%20Org&admin=1');await sleep(5000);
await fr().getByText('Tickets',{exact:true}).last().click();await sleep(4000);r.adminTickets=(await T()).slice(0,300);await page.screenshot({path:E+'/g6-admin-tabs.png'});
const tabs=await fr().locator('[role=tab],button').allInnerTexts();r.tabButtons=tabs.filter(t=>t&&t.length<40).slice(0,15);
const comp=fr().getByRole('tab',{name:/compan|colleag|team|organi/i}).first();if(await comp.count()){await comp.click()}else{const b=fr().getByText(/compan|colleag/i).first();if(await b.count())await b.click()}await sleep(3000);
r.companyTab=(await T()).slice(0,300);await page.screenshot({path:E+'/g6-admin-company.png'});
const row=fr().getByText('QA HW G6 colleague ticket').first();if(await row.count()){await row.click();await sleep(4000);r.ticketView=(await T()).slice(0,400);r.replyBox=await fr().locator('textarea,[contenteditable=true]').count();await page.screenshot({path:E+'/g6-admin-ticket.png'})}
await page.evaluate(()=>window.AnywareHelp.logout());await sleep(3000);
r.userLogin=await login('sub=qa-g6-user&email=qa.hw.g6user@example.com&name=QA%20G6%20User&org=11111111-2222-4333-8444-5555555556c8&orgName=QA%20HW%20G6%20Org');await sleep(5000);
await fr().getByText('Tickets',{exact:true}).last().click();await sleep(4000);r.userTickets=(await T()).slice(0,300);r.userTabs=(await fr().locator('[role=tab]').allInnerTexts());await page.screenshot({path:E+'/g6-user-tickets.png'});
await page.evaluate(()=>window.AnywareHelp.logout());await sleep(3000);
r.emptyLogin=await login('sub=qa-g6-empty&email=qa.hw.g6empty@example.com&name=QA%20G6%20Empty&org=11111111-2222-4333-8444-5555555556e1&orgName=QA%20HW%20G6%20Empty%20Org&admin=1');await sleep(5000);
await fr().getByText('Tickets',{exact:true}).last().click();await sleep(4000);const comp2=fr().getByRole('tab',{name:/compan|colleag|team|organi/i}).first();if(await comp2.count())await comp2.click();await sleep(3000);r.emptyCompany=(await T()).slice(0,300);await page.screenshot({path:E+'/g6-empty-company.png'});
await page.evaluate(()=>window.AnywareHelp.logout());return r;
