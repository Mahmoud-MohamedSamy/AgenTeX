const r={};const E='gt/';const fr=()=>page.frames().find(f=>f.url().includes('embed/help/app'));
const T=async()=>(await fr().evaluate(()=>document.body.innerText)).split('\n').filter(Boolean).join(' | ');
await go('/qa-host-gt.html?guest=1');for(let i=0;i<30;i++){await sleep(1000);if(await page.evaluate(()=>typeof window.AnywareHelp?.open==='function'))break}await sleep(2000);
await page.evaluate(()=>window.AnywareHelp.setContext({app:'desk'}));await page.evaluate(()=>window.AnywareHelp.open());
for(let i=0;i<15;i++){await sleep(1500);if(fr()&&(await T()).includes('QA:'))break}r.desk=(await T()).slice(0,300);await shot(E+'q1-app-desk');
return r;
