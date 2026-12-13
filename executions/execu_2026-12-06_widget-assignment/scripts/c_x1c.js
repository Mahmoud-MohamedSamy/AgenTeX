// shared: open the in-app widget, return frame
await go('/hq');await sleep(6000);await page.getByRole('button',{name:/^help$/i}).last().click();
let F;for(let i=0;i<12;i++){await sleep(3000);F=page.frames().find(x=>/embed\/help\/app/.test(x.url()));const t=F?await F.evaluate(()=>document.body.innerText):'';if(/Home\s*\n?Articles/.test(t)&&!/Loading…/.test(t))break}
const out={};await F.getByText('Tickets',{exact:true}).last().click();
for(let i=0;i<10;i++){await sleep(3000);const t=await F.evaluate(()=>document.body.innerText);if(!/Loading…/.test(t))break}
await shot('X/x1-03-tickets-tab');out.t1=(await F.evaluate(()=>document.body.innerText)).slice(0,1000);
out.buttons=await F.evaluate(()=>[...document.querySelectorAll('button,a')].map(e=>(e.innerText||e.getAttribute('aria-label')||'').trim()).filter(Boolean).slice(0,30));
return out;
