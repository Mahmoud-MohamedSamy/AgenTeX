const r={};const E='gt/';const fr=()=>page.frames().find(f=>f.url().includes('embed/help/app'));
const T=async()=>(await fr().evaluate(()=>document.body.innerText)).split('\n').filter(Boolean).join(' | ');
await go('/qa-host-gt.html?guest=1');await sleep(8000);
r.sg=await page.evaluate(()=>window.AnywareHelp.startGuided({app:'desk',mode:'person'}).then(()=>'ok',e=>'refused '+JSON.stringify(e)));await sleep(6000);
if(fr()){r.guided=(await T()).slice(0,600);await shot(E+'g3-guest-startGuided')}
await page.evaluate(()=>window.AnywareHelp.open({tab:'chat'}).catch(()=>{}));await sleep(4000);if(fr()){r.chatTab=(await T()).slice(0,400);await shot(E+'g4-guest-chat')}
return r;
