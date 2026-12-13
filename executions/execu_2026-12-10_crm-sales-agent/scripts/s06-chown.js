const st=JSON.parse(require('fs').readFileSync(require('path').resolve(process.cwd(),'../out/state.json'),'utf8'));const id=st.leads[1];
const net=[];page.on('request',q=>{const u=q.url();if(/\/api\/v1\/(modules|agents)/.test(u)&&q.method()!=='GET')net.push('REQ '+q.method()+' '+u.replace(/^.*\/api\/v1/,'')+' '+(q.postData()||'').slice(0,200));});
await go('/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3/records/'+id); await page.getByText('Change Owner').first().waitFor({timeout:150000}); await sleep(3000);
await page.getByText('Change Owner').first().evaluate(b=>b.click()); await sleep(3000);
const dlg=page.locator('[role=dialog]').last(); await dlg.locator('input').first().fill('QA SA'); await sleep(3000);
await dlg.getByText('QA SA Sales Agent',{exact:true}).first().click({force:true}); await sleep(3000); await shot('d08-picked');
log('PICKED '+(await dlg.innerText().catch(()=>'closed')).slice(0,400));
const btns=await dlg.locator('button').evaluateAll(a=>a.map(b=>b.innerText.trim()).filter(Boolean)).catch(()=>[]); log('btns '+JSON.stringify(btns));
const sv=dlg.getByRole('button',{name:/^(Save|Change|Change Owner|Update|Confirm|Transfer|Apply)$/}).first(); if(await sv.count()){await sv.evaluate(b=>b.click());}
await sleep(8000); await shot('d08-after-change'); const t=await text(); log('AFTER '+(t.match(/Lead Owner[\s\S]{0,80}/)||[''])[0]); log('banner '+/AI Sales Agent is handling/.test(t)); log(net);
