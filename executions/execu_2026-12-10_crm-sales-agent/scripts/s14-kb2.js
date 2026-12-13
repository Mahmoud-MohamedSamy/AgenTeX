const path=require('path');const F=path.resolve(process.cwd(),'../out/files');const out={};const net=[];
page.on('requestfinished',async q=>{const u=q.url();if(/\/api\/v1\/(files|agents\/kb)|blob|storage|s3|upload/i.test(u)&&!/\.js$/.test(u)){const r=await q.response();net.push(q.method()+' '+u.replace(/^https?:\/\/[^/]+/,'').replace(/\?.*$/,'?…').slice(0,90)+' '+(r&&r.status()));}});
page.on('requestfailed',q=>{const u=q.url();if(!/\.js$/.test(u))net.push('FAILED '+q.method()+' '+u.replace(/\?.*$/,'?…').slice(0,120)+' '+(q.failure()&&q.failure().errorText));});
await go('/sales-agent?tab=settings'); await page.getByRole('button',{name:'Edit settings'}).waitFor({timeout:150000}); await sleep(2000);
await page.getByRole('button',{name:'Edit settings'}).evaluate(b=>b.click()); const dlg=page.locator('[role=dialog]').last(); await dlg.waitFor({timeout:150000}); await sleep(2500);
await dlg.getByRole('button',{name:/^Knowledge Base$/}).evaluate(b=>b.click()); await sleep(2500);
await dlg.locator('input[type=file]').first().setInputFiles(path.join(F,'qa-sa-kb.txt'));
for(let i=1;i<=9;i++){await sleep(10000); const t=await dlg.innerText(); out['t'+i*10]=/Uploading/.test(t)?'uploading':t.split('\n').filter(l=>/qa-sa|ready|fail|error|process/i.test(l)).slice(0,4).join(' / '); if(!/Uploading/.test(t))break;}
await shot('b18-kb-after-wait');
await dlg.getByRole('button',{name:'Cancel'}).evaluate(b=>b.click()); await sleep(2500);
if(await page.locator('[role=dialog]').count()){out.cancelDlg=(await page.locator('[role=dialog]').last().innerText()).slice(0,300);const d=page.locator('[role=dialog]').last().getByRole('button',{name:/Discard|Leave|Close without|Yes/});if(await d.count())await d.first().evaluate(b=>b.click());}
out.net=net; require('fs').writeFileSync(path.resolve(process.cwd(),'../out/s14.json'),JSON.stringify(out,null,1)); return {saved:1};
