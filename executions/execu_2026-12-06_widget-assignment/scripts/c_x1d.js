// shared: open the in-app widget, return frame
await go('/hq');await sleep(6000);await page.getByRole('button',{name:/^help$/i}).last().click();
let F;for(let i=0;i<12;i++){await sleep(3000);F=page.frames().find(x=>/embed\/help\/app/.test(x.url()));const t=F?await F.evaluate(()=>document.body.innerText):'';if(/Home\s*\n?Articles/.test(t)&&!/Loading…/.test(t))break}
await F.getByText('Tickets',{exact:true}).last().click();
for(let i=0;i<10;i++){await sleep(3000);const t=await F.evaluate(()=>document.body.innerText);if(!/Loading…/.test(t))break}
await F.getByRole('button',{name:'Submit a ticket'}).first().click();
for(let i=0;i<10;i++){await sleep(3000);const t=await F.evaluate(()=>document.body.innerText);if(!/Loading…/.test(t))break}
const out={};await shot('X/x1-04-ticket-form');out.t=(await F.evaluate(()=>document.body.innerText)).slice(0,1500);
out.fields=await F.evaluate(()=>[...document.querySelectorAll('input,textarea,select,[contenteditable=true]')].map(e=>e.tagName+'|'+(e.name||e.id)+'|'+(e.getAttribute('aria-label')||e.placeholder||'')+'|'+(e.required?'req':'')+'|'+e.type));
return out;
