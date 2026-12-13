// shared: open the in-app widget, return frame
await go('/hq');await sleep(6000);await page.getByRole('button',{name:/^help$/i}).last().click();
let F;for(let i=0;i<12;i++){await sleep(3000);F=page.frames().find(x=>/embed\/help\/app/.test(x.url()));const t=F?await F.evaluate(()=>document.body.innerText):'';if(/Home\s*\n?Articles/.test(t)&&!/Loading…/.test(t))break}
await F.getByText('Tickets',{exact:true}).last().click();
for(let i=0;i<10;i++){await sleep(3000);const t=await F.evaluate(()=>document.body.innerText);if(!/Loading…/.test(t))break}
await F.getByRole('button',{name:'Submit a ticket'}).first().click();
for(let i=0;i<10;i++){await sleep(3000);const t=await F.evaluate(()=>document.body.innerText);if(!/Loading…/.test(t))break}
const out={};let sub=null;page.on('response',async r=>{if(/submissions/.test(r.url())&&r.request().method()==='POST'){try{sub={s:r.status(),b:(await r.text()).slice(0,600)}}catch(e){}}});
await F.locator('input[name=subject]').fill('QA HWA X-01 ticket from NDC-Staging app');
await F.locator('textarea[name=description]').fill('QA help widget assignment run (Lane C, X-01). Submitted from the NDC-Staging Desk app widget. Will be deleted.');
await F.getByRole('button',{name:/^submit$/i}).click();await sleep(9000);
await shot('X/x1-05-ticket-submitted');out.after=(await F.evaluate(()=>document.body.innerText)).slice(0,800);out.sub=sub;
fs.appendFileSync(RUN+'/ledger.md',`- ${new Date().toISOString().slice(0,19)} LANE C TP: ticket via NDC-Staging app widget (mahmoud.mahamed1515) "QA HWA X-01 ticket from NDC-Staging app" — DELETE+PURGE on desk.taviportal.com. resp ${sub&&sub.s}\n`);
return out;
