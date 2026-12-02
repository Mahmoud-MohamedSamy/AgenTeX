const r={net:[]};page.on('response',x=>{const u=x.url();if(/chat-identity|omnichannel|salesiq/.test(u))r.net.push(x.status()+' '+x.request().method()+' '+u.replace(/hw\w?1\.[\w.-]+/g,'<k>').slice(0,120))});
await go('/');await sleep(30000);await page.locator('button[aria-label="Get help"]').click();await sleep(12000);
const fr=page.frames().find(f=>/embed\/help\/app/.test(f.url()));
await fr.getByText('Community',{exact:true}).last().click().catch(e=>r.cErr=e.message);await sleep(4000);r.community=(await fr.evaluate(()=>document.body.innerText)).slice(0,400);await shot('ui/e-community-tab');
await fr.getByText('Chat',{exact:true}).last().click();await sleep(15000);
r.chat=(await fr.evaluate(()=>document.body.innerText)).slice(0,600);r.frames=page.frames().map(f=>f.url().replace(/hw\w?1\.[\w.-]+/g,'<k>').slice(0,100));await shot('ui/h1-chat-tab');
const cf=page.frames().find(f=>/omnichannel/.test(f.url()));r.chatFrame=!!cf;
if(cf){r.chatText=(await cf.evaluate(()=>document.body.innerText).catch(()=>'')).slice(0,600);
 const box=cf.locator('textarea,[contenteditable=true],input[type=text]').first();if(await box.count()){await box.fill('QA HW chat test from Wonder Travel — please ignore');await box.press('Enter');await sleep(6000);r.sent=true;r.after=(await cf.evaluate(()=>document.body.innerText)).slice(0,600)}}
await shot('ui/h2-chat-sent');return r;
