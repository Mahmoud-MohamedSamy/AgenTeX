const r={};await go('/?x=2');await sleep(4000);
r.login=await page.evaluate(()=>window.AnywareHelp.login(()=>fetch('/token?sub=qa-user-1').then(x=>x.text())).then(()=>'ok',e=>'fail '+JSON.stringify(e)));
await page.evaluate(()=>window.AnywareHelp.open());await sleep(8000);r.modules=await page.evaluate(()=>window.AnywareHelp.modules?Promise.resolve(window.AnywareHelp.modules()).then(x=>JSON.stringify(x)):'n/a');
r.tickets=await page.evaluate(()=>window.AnywareHelp.routeTo('tickets').then(()=>'ok',e=>'refused '+JSON.stringify(e)));await sleep(3000);
r.form=await page.evaluate(()=>window.AnywareHelp.routeTo('ticket.form').then(()=>'ok',e=>'refused '+JSON.stringify(e)));await sleep(3000);
const fr=page.frames().find(f=>/embed\/help\/app/.test(f.url()));r.view=(await fr.evaluate(()=>document.body.innerText)).slice(0,300);await shot('ui/z11-routeto-after-login');
await page.reload();await sleep(6000);r.afterReload=await page.evaluate(()=>window.AnywareHelp.routeTo('tickets').then(()=>'ok',e=>'refused '+JSON.stringify(e)));
return r;
