const r={};await go('/');await sleep(30000);await page.locator('button[aria-label="Get help"]').click();await sleep(10000);
const fr=page.frames().find(f=>/embed\/help\/app/.test(f.url()));await fr.getByText('Chat',{exact:true}).last().click();await sleep(40000);
const cf=page.frames().find(f=>/omnichannel/.test(f.url()));r.view=(await cf.evaluate(()=>document.body.innerText)).slice(0,900);await shot('ui/h3-reply-seen');
const end=cf.getByText('End chat');if(await end.count()){await end.first().click();await sleep(3000);const conf=cf.getByRole('button',{name:/end/i});if(await conf.count()>0){await conf.last().click().catch(()=>{})}await sleep(6000);r.afterEnd=(await cf.evaluate(()=>document.body.innerText)).slice(0,900);await shot('ui/h5-after-end')}
return r;
