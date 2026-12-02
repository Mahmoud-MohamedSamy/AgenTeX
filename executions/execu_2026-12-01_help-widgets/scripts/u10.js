const r={};await go('/');await sleep(30000);await page.locator('button[aria-label="Get help"]').click();await sleep(10000);
const fr=page.frames().find(f=>/embed\/help\/app/.test(f.url()));await fr.getByText('Chat',{exact:true}).last().click();await sleep(40000);
const cf=page.frames().find(f=>/omnichannel/.test(f.url()));
const btn=cf.getByText('Connect with operator');if(await btn.count()){await btn.click();await sleep(3000)}
r.inputs=await cf.locator('textarea,input,[contenteditable=true]').evaluateAll(e=>e.map(x=>x.tagName+':'+(x.placeholder||x.getAttribute('aria-label')||'')));
const box=cf.locator('textarea,[contenteditable=true],input[type=text]').first();
if(await box.count()){await box.fill('QA HW chat test from Wonder Travel - please ignore');await box.press('Enter');await sleep(15000)}
r.after=(await cf.evaluate(()=>document.body.innerText)).slice(0,700);await shot('ui/h2-chat-sent');return r;
