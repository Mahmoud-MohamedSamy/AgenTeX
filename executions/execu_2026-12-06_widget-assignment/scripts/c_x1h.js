// shared: open the in-app widget, return frame
await go('/hq');await sleep(6000);await page.getByRole('button',{name:/^help$/i}).last().click();
let F;for(let i=0;i<12;i++){await sleep(3000);F=page.frames().find(x=>/embed\/help\/app/.test(x.url()));const t=F?await F.evaluate(()=>document.body.innerText):'';if(/Home\s*\n?Articles/.test(t)&&!/Loading…/.test(t))break}
await F.getByText('Chat',{exact:true}).last().click();
let C;for(let i=0;i<15;i++){await sleep(3000);C=page.frames().find(x=>/omnichannel\.taviportal\.com\/widget/.test(x.url()));const t=C?await C.evaluate(()=>document.body.innerText).catch(()=>''):'';if(C&&t&&!/Connecting/.test(t)&&t.trim().length>5)break}
const out={net:[]};page.on('response',r=>{if(/omnichannel|salesiq/.test(r.url())&&r.request().method()!=='GET')out.net.push(r.status()+' '+r.request().method()+' '+r.url().slice(0,130))});
await C.locator('textarea').fill('QA HWA X-01 chat');await C.getByRole('button',{name:'Send'}).click();await sleep(8000);
await shot('X/x1-08-chat-sent');out.t1=(await C.evaluate(()=>document.body.innerText)).slice(0,1200);
const cw=C.getByRole('button',{name:'Connect with operator'});if(await cw.count()){await cw.first().click();await sleep(10000);await shot('X/x1-09-chat-connect-operator');out.t2=(await C.evaluate(()=>document.body.innerText)).slice(0,1500)}
fs.appendFileSync(RUN+'/ledger.md',`- ${new Date().toISOString().slice(0,19)} LANE C TP: chat via NDC-Staging app widget "QA HWA X-01 chat" — close+DELETE+PURGE on desk.taviportal.com Omnichannel\n`);
out.net=out.net.slice(0,15);return out;
