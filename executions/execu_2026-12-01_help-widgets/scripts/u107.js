const r={};const E='gt/';const fr=()=>page.frames().find(f=>f.url().includes('embed/help/app'));
const T=async()=>(await fr().evaluate(()=>document.body.innerText)).split('\n').filter(Boolean).join(' | ');
const click=async(name,exact=true)=>{const l=fr().getByText(name,{exact});if(!(await l.count()))return 'MISSING '+name;await l.first().click();await sleep(2500);return 'ok'};
await go('/qa-host-gt.html?guest=1');for(let i=0;i<30;i++){await sleep(1000);if(await page.evaluate(()=>typeof window.AnywareHelp?.open==='function'))break}await sleep(2000);
await page.evaluate(()=>window.AnywareHelp.open());for(let i=0;i<15;i++){await sleep(1500);if(fr()&&(await T()).includes('QA:'))break}
r.home=(await T()).slice(0,300);r.dead=await click('QA None of these');r.deadEnd=(await T()).slice(0,300);await shot(E+'r1-chat-off-dead-end');
r.sg=await page.evaluate(()=>window.AnywareHelp.startGuided({app:'desk',mode:'person'}).then(()=>'ok',e=>'refused '+JSON.stringify(e)));
return r;
