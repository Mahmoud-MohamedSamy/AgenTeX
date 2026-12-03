await go('/qa-host-c5.html');await sleep(8000);return await page.evaluate(()=>window.AnywareHelp.logout().then(()=>'ok',e=>'x '+JSON.stringify(e)));
