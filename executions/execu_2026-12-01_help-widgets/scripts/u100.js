const r={};const E='gt/';const fr=()=>page.frames().find(f=>f.url().includes('embed/help/app'));
const T=async()=>(await fr().evaluate(()=>document.body.innerText)).split('\n').filter(Boolean).join(' | ');
const click=async(name,exact=true)=>{const l=fr().getByText(name,{exact});if(!(await l.count()))return 'MISSING '+name;await l.first().click();await sleep(2500);return 'ok'};
const aria=async()=>fr().evaluate(()=>[...document.querySelectorAll('button[aria-label],a[aria-label]')].map(b=>b.getAttribute('aria-label')));
await go('/qa-host-gt.html?guest=1');await sleep(8000);await page.evaluate(()=>window.AnywareHelp.open());await sleep(5000);
await click('QA Tickets');await click('QA Merge or close a ticket');r.aria=await aria();
// open article and come back
await click('Merge duplicate tickets',false);r.article=(await T()).slice(0,200);r.ariaArticle=await aria();
const back=fr().locator('button[aria-label*="Back" i]');r.backCount=await back.count();if(r.backCount){await back.first().click();await sleep(2500);r.afterBack=(await T()).slice(0,200)}
// still need help
r.need=await click('I still need help');r.handoff=(await T()).slice(0,400);await shot(E+'p3-still-need-help');
// back to start
if(await back.count()){await back.first().click();await sleep(2000);r.back2=(await T()).slice(0,200)}
// home then dead end
await page.evaluate(()=>window.AnywareHelp.routeTo('home'));await sleep(3000);r.homeAgain=(await T()).slice(0,200);
r.dead=await click('QA None of these');r.deadEnd=(await T()).slice(0,400);await shot(E+'p4-dead-end');
return r;
