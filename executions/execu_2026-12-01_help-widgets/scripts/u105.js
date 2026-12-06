const r={};const E='gt/';const fr=()=>page.frames().find(f=>f.url().includes('embed/help/app'));
const T=async()=>(await fr().evaluate(()=>document.body.innerText)).split('\n').filter(Boolean).join(' | ');
await go('/qa-host-gt.html?guest=1');for(let i=0;i<30;i++){await sleep(1000);if(await page.evaluate(()=>typeof window.AnywareHelp?.open==='function'))break}await sleep(2000);
r.ctx=await page.evaluate(()=>window.AnywareHelp.setContext({app:'desk'}).then(()=>'ok',e=>JSON.stringify(e)));await sleep(1500);
await page.evaluate(()=>window.AnywareHelp.open());await sleep(6000);r.desk=(await T()).slice(0,260);await shot(E+'q1-app-desk-xss');
r.xssRan=await page.evaluate(()=>window.__qaXss===1);r.frameXss=await fr().evaluate(()=>!!document.querySelector('img[src="x"]'));
r.ctxVault=await page.evaluate(()=>window.AnywareHelp.setContext({app:'vault'}).then(()=>'ok',e=>JSON.stringify(e)));await sleep(4000);r.vault=(await T()).slice(0,260);
r.ar=await page.evaluate(()=>window.AnywareHelp.setPreferences?window.AnywareHelp.setPreferences({language:'ar'}).then(()=>'ok',e=>JSON.stringify(e)):'-');await sleep(5000);r.arText=(await T()).slice(0,260);await shot(E+'q2-arabic');
return r;
