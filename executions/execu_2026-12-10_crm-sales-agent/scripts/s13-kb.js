const path=require('path');const F=path.resolve(process.cwd(),'../out/files');const out={};const net=[];
page.on('response',r=>{const u=r.url();if(/\/api\/v1\/(files|agents\/kb)/.test(u))net.push(r.request().method()+' '+u.replace(/^.*\/api\/v1/,'').slice(0,100)+' '+r.status());});
await go('/sales-agent?tab=settings'); await page.getByRole('button',{name:'Edit settings'}).waitFor({timeout:150000}); await sleep(2000);
await page.getByRole('button',{name:'Edit settings'}).evaluate(b=>b.click()); const dlg=page.locator('[role=dialog]').last(); await dlg.waitFor({timeout:150000}); await sleep(2500);
await dlg.getByRole('button',{name:/^Knowledge Base$/}).evaluate(b=>b.click()); await sleep(2500);
const fi=dlg.locator('input[type=file]'); out.inputs=await fi.count(); out.accept=await fi.first().getAttribute('accept').catch(()=>null);
const grab=async()=>(await dlg.innerText().catch(()=>'')).split('\n').filter(l=>/qa-sa|MB|type|large|support|ready|fail|error|only|process|index/i.test(l)).slice(0,8).join(' / ');
for(const f of ['qa-sa-bad.exe','qa-sa-big.txt','qa-sa-kb.txt']){try{await fi.first().setInputFiles(path.join(F,f));}catch(e){out[f+'_err']=e.message.slice(0,80);} await sleep(f==='qa-sa-big.txt'?20000:10000); out[f]=await grab(); await shot('b18-'+f.replace(/\W/g,'-'));}
await dlg.getByRole('button',{name:'Cancel'}).evaluate(b=>b.click()); await sleep(2500);
if(await page.locator('[role=dialog]').count()){out.cancelDlg=(await page.locator('[role=dialog]').last().innerText()).slice(0,300);const d=page.locator('[role=dialog]').last().getByRole('button',{name:/Discard|Leave|Close without|Yes/});if(await d.count())await d.first().evaluate(b=>b.click());await sleep(1500);}
out.net=net; require('fs').writeFileSync(path.resolve(process.cwd(),'../out/s13.json'),JSON.stringify(out,null,1)); return {saved:1};
