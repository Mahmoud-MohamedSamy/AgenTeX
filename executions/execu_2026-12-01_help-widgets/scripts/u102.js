const r={};const E='gt/';const fr=()=>page.frames().find(f=>f.url().includes('embed/help/app'));
const T=async()=>(await fr().evaluate(()=>document.body.innerText)).split('\n').filter(Boolean).join(' | ');
const click=async(name,exact=true)=>{const l=fr().getByText(name,{exact});if(!(await l.count()))return 'MISSING '+name;await l.first().click();await sleep(2500);return 'ok'};
const calls=[];page.on('response',async s=>{const u=s.url();const m=s.request().method();if(/guided\/|\/tickets/.test(u)&&m!=='GET'&&m!=='OPTIONS')calls.push(m+' '+u.split('/public/')[1]?.replace(/^[^/]+\//,'')+' '+s.status()+' '+(s.request().postData()||'').slice(0,500)+' => '+(await s.text().catch(()=>'')).slice(0,200))});
await go('/qa-host-gt.html?guest=1');await sleep(8000);
await page.evaluate(()=>window.AnywareHelp.login(()=>fetch('/token?sub=qa-gt-1&email=qa.gt.user1@example.com&name=QA%20GT%20User%201&org=11111111-2222-4333-8444-5555555555b2&orgName=QA%20GT%20Org').then(x=>x.text())));await sleep(5000);
await page.evaluate(()=>window.AnywareHelp.open());await sleep(4000);
await click('QA Tickets');await click('QA Something else');await click('Submit a ticket');
for(let i=0;i<15;i++){await sleep(1500);if(!(await T()).includes('Loading'))break}
r.form=(await T()).slice(0,700);await shot(E+'p5-ticket-form');
r.inputs=await fr().evaluate(()=>[...document.querySelectorAll('input,textarea,select')].map(i=>(i.name||i.id||i.getAttribute('aria-label')||i.type)+'='+(i.value||'').slice(0,80)));
return {...r,calls};
