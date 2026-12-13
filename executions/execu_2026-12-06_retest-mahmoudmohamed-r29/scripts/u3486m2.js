page.on('response',async r=>{const u=r.url();if(/reports\/.*\/query|semantic-layer/.test(u)){let b='';try{b=(await r.text()).slice(0,300)}catch(e){};log('resp',r.status(),u.replace(H,'').slice(0,100),b);}});
await page.goto(H+'/reports/view/03d7cdc2-2dda-4d7e-aa38-a1b9fdd65211');await sleep(30000);
const t=await text('main').catch(()=>'');log(t.slice(0,400).replace(/\n+/g,' ⏎ '));await shot('3486-M-report-open');
