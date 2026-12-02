const r={};const E=RUN+'/evidence/g6';await go('/qa-host-g6.html');await sleep(8000);
const fr=()=>page.frames().find(f=>f.url().includes('embed/help/app'));const T=async()=>(await fr().evaluate(()=>document.body.innerText)).replace(/\n+/g,' | ');
await page.evaluate(()=>window.AnywareHelp.open());await sleep(4000);
r.login=await page.evaluate(()=>window.AnywareHelp.login(()=>fetch('/token?sub=qa-g6-empty&email=qa.hw.g6empty@example.com&name=QA%20G6%20Empty&org=11111111-2222-4333-8444-5555555556e1&orgName=QA%20HW%20G6%20Empty%20Org&admin=1').then(x=>x.text())).then(()=>'ok',e=>'fail'));await sleep(5000);
await fr().getByText('Tickets',{exact:true}).last().click();await sleep(4000);await fr().getByText('Company',{exact:true}).first().click();await sleep(4000);r.emptyCompany=(await T()).slice(0,300);await page.screenshot({path:E+'/g6-empty-company.png'});
await page.evaluate(()=>window.AnywareHelp.logout());return r;
