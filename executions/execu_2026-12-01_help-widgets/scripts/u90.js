const r={};const E='gt/';const fr=()=>page.frames().find(f=>f.url().includes('embed/help/app'));
const T=async()=>(await fr().evaluate(()=>document.body.innerText)).split('\n').filter(Boolean).join(' | ');
await go('/qa-host-gt.html?guest=1');await sleep(8000);r.status=await page.locator('#st').innerText();
r.open=await page.evaluate(()=>window.AnywareHelp.open().then(()=>'ok',e=>'refused '+JSON.stringify(e)));await sleep(5000);if(!fr())return r;
r.home=(await T()).slice(0,500);await shot(E+'g1-home');
return r;
