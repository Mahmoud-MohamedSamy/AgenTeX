const net=[];page.on('request',q=>{const u=q.url();if(/\/api\/v1\/(iam|modules|metadata|teamspaces|folders|access)/.test(u))net.push(q.method()+' '+u.replace(/^.*\/api\/v1/,'').slice(0,140)+(q.method()!=='GET'?' '+(q.postData()||'').slice(0,300):''));});
await go('/sales-agent?tab=settings'); await page.getByRole('button',{name:'Give read access'}).waitFor({timeout:150000}); await sleep(3000);
const card=page.getByText('What the AI Sales Agent can read').first(); await card.scrollIntoViewIfNeeded(); await sleep(1000); await shot('j09-card-before');
const t=await text(); const i=t.indexOf('What the AI Sales Agent can read'); log('CARD '+t.slice(i,i+1400));
log('GETS '+JSON.stringify(net.filter(n=>n.startsWith('GET')).slice(0,30)));net.length=0;
await page.getByRole('button',{name:'Give read access'}).evaluate(b=>b.click()); await sleep(3000);
const dlg=page.locator('[role=dialog]').last(); const has=await dlg.count(); log('dialog '+has); if(has){await shot('j09-give-dialog'); log('DLG '+(await dlg.innerText()).slice(0,1500)); const btns=await dlg.locator('button').evaluateAll(a=>a.map(b=>b.innerText.trim())); log('btns '+JSON.stringify(btns));
 const ok=dlg.getByRole('button',{name:/^Give read access$/}).last(); if(await ok.count()){await ok.evaluate(b=>b.click()); await sleep(9000);}}
else {await sleep(9000);}
await shot('j09-card-after',{fullPage:true}); const t2=await text(); const k=t2.indexOf('What the AI Sales Agent can read'); log('AFTER '+t2.slice(k,k+1200)); log('CALLS '+JSON.stringify(net));
