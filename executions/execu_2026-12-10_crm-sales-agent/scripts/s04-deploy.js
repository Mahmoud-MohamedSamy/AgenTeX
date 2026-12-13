const net=[];page.on('request',q=>{const u=q.url();if(/\/api\/v1\/agents/.test(u)&&q.method()!=='GET'){net.push('REQ '+q.method()+' '+u.replace(/^.*\/api\/v1/,'')+' '+(q.postData()||'').slice(0,200));}});
page.on('response',r=>{const u=r.url();if(/\/api\/v1\/agents/.test(u)&&r.request().method()!=='GET')r.text().then(t=>net.push('RES '+r.status()+' '+u.replace(/^.*\/api\/v1/,'')+' '+t.slice(0,400))).catch(()=>{});});
await go('/sales-agent?tab=settings'); await page.getByRole('button',{name:'Edit settings'}).waitFor({timeout:150000}); await sleep(2000); await shot('b06-reload-settings',{fullPage:true});
const t1=await text(); log('B6 reload '+t1.slice(t1.indexOf('Sales Agent\n',300),t1.indexOf('Sales Agent\n',300)+1600));
const eb=page.getByRole('button',{name:/Edit settings/}); log('edit btns '+await eb.count()); await eb.first().evaluate(b=>b.click());
const dlg=page.locator('[role=dialog]').last(); await dlg.waitFor({timeout:180000}); await sleep(2000);
for(let i=0;i<2;i++){await dlg.getByRole('button',{name:/^Continue/}).evaluate(b=>b.click()); await sleep(1500);}
const sw=dlg.getByRole('switch').first(); log('switch label '+(await sw.getAttribute('aria-label'))+' checked='+(await sw.getAttribute('aria-checked')));
await sw.evaluate(b=>b.click()); await sleep(800); log('after click checked='+(await sw.getAttribute('aria-checked')));
const save=dlg.getByRole('button',{name:/^(Save|Save changes|Update)/}).first(); log('save btn '+(await save.innerText().catch(()=>'none')));
await save.evaluate(b=>b.click()); await sleep(6000); await shot('b09-after-edit'); const t2=await text(); log('B9 '+t2.slice(t2.indexOf('Sales Agent\n',300),t2.indexOf('Sales Agent\n',300)+600));
const dep=page.getByRole('button',{name:/^Deploy$/}).first(); log('deploy visible '+(await dep.count()));
if(await dep.count()){await dep.evaluate(b=>b.click()); await sleep(8000); await shot('b07-after-deploy',{fullPage:true}); const t3=await text(); log('B7 '+t3.slice(t3.indexOf('Sales Agent\n',300),t3.indexOf('Sales Agent\n',300)+2000));}
log(net);
