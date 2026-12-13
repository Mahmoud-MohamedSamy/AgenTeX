const r={};r.login=await signIn();await go(OMNI+'/my-chats');await sleep(8000);r.url=page.url();r.text=(await text()).slice(0,600).replace(/\n+/g,' | ');await shot('u2-mm');return r;
