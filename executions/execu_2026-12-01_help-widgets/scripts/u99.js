const r={};const E='gt/';const fr=()=>page.frames().find(f=>f.url().includes('embed/help/app'));
const T=async()=>(await fr().evaluate(()=>document.body.innerText)).split('\n').filter(Boolean).join(' | ');
const click=async(name,exact=true)=>{const l=fr().getByText(name,{exact});if(!(await l.count()))return 'MISSING '+name;await l.first().click();await sleep(2500);return 'ok'};
const btns=async()=>fr().evaluate(()=>[...document.querySelectorAll('button,a')].map(b=>b.innerText.trim()).filter(Boolean).slice(0,30));
await go('/qa-host-gt.html?guest=1');await sleep(8000);await page.evaluate(()=>window.AnywareHelp.open());await sleep(5000);
r.c1=await click('QA Tickets');r.p1=(await T()).slice(0,400);r.b1=await btns();await shot(E+'p1-tickets-question');
r.c2=await click('QA Merge or close a ticket');r.p2=(await T()).slice(0,500);r.b2=await btns();await shot(E+'p2-articles');
return r;
