await go('http://localhost:8790/qa-host-hwa.html?sub=qa-hwa-v1');await sleep(10000);
return await page.evaluate(()=>({keys:Object.keys(window.AnywareHelp||{}),types:Object.fromEntries(Object.entries(window.AnywareHelp||{}).map(([k,v])=>[k,typeof v])),globals:Object.keys(window).filter(k=>/help|anyware|tavi/i.test(k))}));
