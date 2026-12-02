const r={csp:[]};page.on('console',m=>{if(/Content Security Policy|CSP|Refused/i.test(m.text()))r.csp.push(m.text().slice(0,180))});
await go('/qa-host-csp.html');await sleep(9000);r.status=await page.locator('#st').innerText();
r.open=await page.evaluate(()=>window.AnywareHelp.open().then(()=>'ok',e=>'fail '+JSON.stringify(e)));await sleep(5000);
const fr=page.frames().find(f=>/embed\/help\/app/.test(f.url()));r.frame=fr?(await fr.evaluate(()=>document.body.innerText)).slice(0,100):'none';await page.screenshot({path:RUN+'/evidence/r2/a9-strict-csp.png'});
return r;
