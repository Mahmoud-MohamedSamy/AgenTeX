const r={};await go('/qa-host-wt.html');await sleep(8000);r.api=await page.evaluate(()=>!!window.AnywareHelp);
await page.evaluate(()=>window.AnywareHelp.open());await sleep(6000);const fr=page.frames().find(f=>/embed\/help\/app/.test(f.url()));
r.home=(await fr.evaluate(()=>document.body.innerText)).slice(0,500);await shot('ui/j1-wt-widget-home');
await fr.getByText('Chat',{exact:true}).last().click().catch(e=>r.err=e.message);await sleep(5000);r.chat=(await fr.evaluate(()=>document.body.innerText)).slice(0,400);await shot('ui/j4-wt-chat-guest');
return r;
