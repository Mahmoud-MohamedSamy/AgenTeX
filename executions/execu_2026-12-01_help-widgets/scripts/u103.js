const r={};const E='gt/';const fr=()=>page.frames().find(f=>f.url().includes('embed/help/app'));
const T=async()=>(await fr().evaluate(()=>document.body.innerText)).split('\n').filter(Boolean).join(' | ');
const click=async(name,exact=true)=>{const l=fr().getByText(name,{exact});if(!(await l.count()))return 'MISSING '+name;await l.first().click();await sleep(2500);return 'ok'};
const calls=[];page.on('response',async s=>{const u=s.url();const m=s.request().method();if(/public/.test(u)&&m!=='OPTIONS'&&!/kb\//.test(u))calls.push(m+' '+u.split('/public/')[1]?.replace(/^[^/]+\//,'').slice(0,80)+' '+s.status())});
await go('/qa-host-gt.html?guest=1');for(let i=0;i<30;i++){await sleep(1000);if(await page.evaluate(()=>typeof window.AnywareHelp?.login==='function'))break}await sleep(2000);
r.login=await page.evaluate(()=>window.AnywareHelp.login(()=>fetch('/token?sub=qa-gt-1&email=qa.gt.user1@example.com&name=QA%20GT%20User%201&org=11111111-2222-4333-8444-5555555555b2&orgName=QA%20GT%20Org').then(x=>x.text())).then(()=>'ok',e=>JSON.stringify(e)));await sleep(5000);
await page.evaluate(()=>window.AnywareHelp.open());await sleep(4000);r.s0=(await T()).slice(0,160);
r.c1=await click('QA Tickets');r.s1=(await T()).slice(0,160);
r.c2=await click('QA Something else');r.s2=(await T()).slice(0,250);
r.c3=await click('Submit a ticket');for(let i=0;i<12;i++){await sleep(1500);if(!(await T()).includes('Loading'))break}
r.s3=(await T()).slice(0,500);await shot(E+'p5-ticket-form');
return {...r,calls};
