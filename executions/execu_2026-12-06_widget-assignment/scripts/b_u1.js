const r={};r.login=await signIn();await sleep(6000);r.url=page.url();r.text=(await text()).slice(0,700).replace(/\n+/g,' | ');await shot('u1-console-'+label.replace(/\W/g,''));return r;
