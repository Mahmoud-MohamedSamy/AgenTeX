// shared: open the in-app widget, return frame
await go('/hq');await sleep(6000);await page.getByRole('button',{name:/^help$/i}).last().click();
let F;for(let i=0;i<12;i++){await sleep(3000);F=page.frames().find(x=>/embed\/help\/app/.test(x.url()));const t=F?await F.evaluate(()=>document.body.innerText):'';if(/Home\s*\n?Articles/.test(t)&&!/Loading…/.test(t))break}
await F.getByText('Chat',{exact:true}).last().click();
let C;for(let i=0;i<15;i++){await sleep(3000);C=page.frames().find(x=>/omnichannel\.taviportal\.com\/widget/.test(x.url()));const t=C?await C.evaluate(()=>document.body.innerText).catch(()=>''):'';if(C&&t&&!/Connecting/.test(t)&&t.trim().length>5)break}
const out={};await shot('X/x1-07-chat-connected');out.t=C?(await C.evaluate(()=>document.body.innerText)).slice(0,1200):'no frame';
out.fields=C?await C.evaluate(()=>[...document.querySelectorAll('input,textarea,[contenteditable=true],button')].map(e=>e.tagName+'|'+(e.name||e.id)+'|'+(e.getAttribute('aria-label')||e.placeholder||e.innerText||'').slice(0,40))):[];
return out;
