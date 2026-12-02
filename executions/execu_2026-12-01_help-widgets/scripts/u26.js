const r={};await go('/qa-host-2.html');await sleep(8000);r.api=await page.evaluate(()=>!!window.AnywareHelp);
r.open=await page.evaluate(()=>window.AnywareHelp?window.AnywareHelp.open().then(()=>'ok',e=>'refused '+JSON.stringify(e)):'no api');await sleep(4000);
r.frames=page.frames().filter(f=>/embed\/help\/app/.test(f.url())).length;await page.screenshot({path:RUN+'/evidence/r2/a16-disabled.png'});return r;
