const r={};const E='gt/';const fr=()=>page.frames().find(f=>f.url().includes('embed/help/app'));
const T=async()=>(await fr().evaluate(()=>document.body.innerText)).split('\n').filter(Boolean).join(' | ');
await go('/qa-host-gt.html?guest=1');await sleep(8000);
r.modsBefore=await page.evaluate(()=>window.AnywareHelp.modules());
r.login=await page.evaluate(()=>window.AnywareHelp.login(()=>fetch('/token?sub=qa-gt-1&email=qa.gt.user1@example.com&name=QA%20GT%20User%201&org=11111111-2222-4333-8444-5555555555b2&orgName=QA%20GT%20Org').then(x=>x.text())).then(()=>'ok',e=>'refused '+JSON.stringify(e)));await sleep(5000);
r.modsAfter=await page.evaluate(()=>window.AnywareHelp.modules());
r.sg=await page.evaluate(()=>window.AnywareHelp.startGuided({app:'desk',mode:'person'}).then(()=>'ok',e=>'refused '+JSON.stringify(e)));await sleep(6000);
if(!fr())return r;r.step1=(await T()).slice(0,600);await shot(E+'g5-signed-startGuided');
return r;
