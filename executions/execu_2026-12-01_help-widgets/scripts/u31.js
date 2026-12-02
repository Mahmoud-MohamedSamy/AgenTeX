const r={errs:[]};page.on('pageerror',e=>r.errs.push(e.message.slice(0,150)));page.on('console',m=>{if(m.type()==='error'||m.type()==='warning')r.errs.push(m.text().slice(0,150))});
await go('/qa-host-two.html');await sleep(10000);
r.bodyKids=await page.evaluate(()=>[...document.body.children].map(e=>e.tagName+(e.id?'#'+e.id:'')));
r.api=await page.evaluate(()=>window.AnywareHelp?Object.keys(window.AnywareHelp).length:0);
r.open=await page.evaluate(()=>window.AnywareHelp.open().then(()=>'ok',e=>'refused '+JSON.stringify(e)));await sleep(5000);
r.frames=page.frames().filter(f=>/embed\/help\/app/.test(f.url())).map(f=>f.url().split('?')[0].split('/')[2]);
const frs=page.frames().filter(f=>/embed\/help\/app/.test(f.url()));r.frameTexts=[];for(const f of frs)r.frameTexts.push((await f.evaluate(()=>document.body.innerText)).slice(0,120));
r.launchers=await page.evaluate(()=>[...document.body.children].filter(e=>e.shadowRoot!==undefined&&!['H1','SCRIPT'].includes(e.tagName)).length);
await page.screenshot({path:RUN+'/evidence/r2/j6-two-widgets.png'});return r;
