// shared: open the in-app widget, return frame
await go('/hq');await sleep(6000);await page.getByRole('button',{name:/^help$/i}).last().click();
let F;for(let i=0;i<12;i++){await sleep(3000);F=page.frames().find(x=>/embed\/help\/app/.test(x.url()));const t=F?await F.evaluate(()=>document.body.innerText):'';if(/Home\s*\n?Articles/.test(t)&&!/Loading…/.test(t))break}
const out={net:[]};page.on('response',r=>{if(/salesiq|chat|conversation/i.test(r.url())&&r.request().method()!=='GET')out.net.push(r.status()+' '+r.request().method()+' '+r.url().replace(/hw1\.[\w.-]+/,'<key>').slice(0,140))});
await F.getByText('Chat',{exact:true}).last().click();
for(let i=0;i<10;i++){await sleep(3000);const t=await F.evaluate(()=>document.body.innerText);if(!/Loading…/.test(t))break}
await shot('X/x1-06-chat-tab');out.t=(await F.evaluate(()=>document.body.innerText)).slice(0,1200);
out.fields=await F.evaluate(()=>[...document.querySelectorAll('input,textarea,[contenteditable=true],button')].map(e=>e.tagName+'|'+(e.name||e.id)+'|'+(e.getAttribute('aria-label')||e.placeholder||e.innerText||'').slice(0,40)));
out.innerFrames=page.frames().map(f=>f.url().slice(0,90));
return out;
