const r={};const E='gt/';const fr=()=>page.frames().find(f=>f.url().includes('embed/help/app'));
const T=async()=>(await fr().evaluate(()=>document.body.innerText)).split('\n').filter(Boolean).join(' | ');
await go('/qa-host-gt.html?guest=1');await sleep(8000);
r.api=await page.evaluate(()=>Object.keys(window.AnywareHelp||{}).join(','));
r.startGuided=await page.evaluate(()=>typeof window.AnywareHelp.startGuided==='function'?window.AnywareHelp.startGuided().then(()=>'ok',e=>'refused '+JSON.stringify(e)):'no startGuided');await sleep(6000);
if(fr()){r.after=(await T()).slice(0,500);await shot(E+'g2-startGuided')}
r.startGuidedDesk=await page.evaluate(()=>window.AnywareHelp.startGuided?window.AnywareHelp.startGuided({app:'desk'}).then(()=>'ok',e=>'refused '+JSON.stringify(e)):'-');await sleep(4000);
if(fr())r.after2=(await T()).slice(0,500);
return r;
