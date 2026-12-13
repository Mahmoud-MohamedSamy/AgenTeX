const net=[];page.on('request',q=>{const u=q.url();if(/\/api\/v1\/(iam|modules)/.test(u)&&q.method()!=='GET')net.push(q.method()+' '+u.replace(/^.*\/api\/v1/,'')+' '+(q.postData()||'').slice(0,200));});
await go('/sales-agent?tab=settings'); await page.getByRole('button',{name:'Remove read access'}).waitFor({timeout:150000}); await sleep(3000);
await page.getByRole('button',{name:'Remove read access'}).first().evaluate(b=>b.click()); await sleep(3000);
const dlg=page.locator('[role=dialog]').last(); await shot('j09-remove-dialog'); log('DLG '+(await dlg.innerText()).slice(0,1600));
await dlg.getByText("All of the agent's read access").first().click({force:true}); await sleep(1500); await shot('j09-remove-everything'); log('DLG2 '+(await dlg.innerText()).slice(0,1600));
await dlg.getByRole('button',{name:/^Remove read access$/}).last().evaluate(b=>b.click()); await sleep(9000);
await shot('j09-after-remove',{fullPage:true}); const t=await text(); const k=t.indexOf('What the AI Sales Agent can read'); log('AFTER '+t.slice(k,k+500)); log('CALLS '+JSON.stringify(net));
