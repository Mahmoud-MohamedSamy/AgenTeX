page.on('response',r=>{const u=r.url();if(/api\/v1\/reporting\/(reports|semantic)/.test(u))log('resp',r.status(),r.request().method(),u.replace(H,'').replace(/\?.*/,'').slice(0,120));});
await page.goto(H+'/reports/view/03d7cdc2-2dda-4d7e-aa38-a1b9fdd65211');await sleep(12000);
const t=await text('main').catch(()=>'');log(t.slice(0,500).replace(/\n+/g,' ⏎ '));await shot('3486-owner-report-open');
