const path=require('path');const F=path.resolve(process.cwd(),'../out/files');const out={};const net=[];
page.on('request',q=>{const u=q.url();if(/\/api\/v1\/(files|agents\/kb|agents\/[^/]+\/draft)/.test(u))net.push(q.method()+' '+u.replace(/^.*\/api\/v1/,'').slice(0,90));});
await go('/sales-agent?tab=settings'); await page.getByRole('button',{name:'Edit settings'}).waitFor({timeout:150000}); await sleep(3000);
// A5 who can use
const s=page.getByPlaceholder('Name or email'); await s.scrollIntoViewIfNeeded(); await s.fill('fathy'); await sleep(4000); await shot('a05-search-fathy'); let t=await text(); let i=t.indexOf('Who can use the Sales Agent'); out.A5_search=t.slice(i,i+900);
const rows=await page.getByText(/Owner — always everything|You — can't change your own access/).count(); out.A5_lockedRows=rows;
await s.fill('zzzzqq'); await sleep(3000); t=await text(); out.A5_empty=/No one matches/.test(t); await s.fill(''); await sleep(3000); t=await text(); out.A5_paging=(t.match(/Page \d+ of \d+/)||[''])[0]; out.A5_owner=(t.match(/Owner — always everything|You — can't change your own access/g)||[]).join('|');
try{ // C8
const before=net.length; const ca=page.getByRole('button',{name:/Check again/}).first(); out.C8_btn=await ca.count(); if(out.C8_btn) await ca.evaluate(b=>b.click()); await sleep(4000); out.C8=(await text()).includes('Ready to send?');
}catch(e){out.err=(out.err||[]).concat(String(e.message).slice(0,120));}
try{ // N3 a11y basics
out.N3=await page.evaluate(()=>{const tl=document.querySelector('[role=tablist]');const tabs=[...document.querySelectorAll('[role=tab]')];const sw=[...document.querySelectorAll('[role=switch]')];const unl=[...document.querySelectorAll('button')].filter(b=>!(b.innerText.trim()||b.getAttribute('aria-label')||b.getAttribute('title'))).length;const inputs=[...document.querySelectorAll('input,textarea,select')].filter(e=>e.type!=='hidden'&&!(e.labels&&e.labels.length)&&!e.getAttribute('aria-label')&&!e.getAttribute('aria-labelledby')).length;return {tablist:tl?tl.getAttribute('aria-label'):null,tabs:tabs.length,selected:tabs.filter(x=>x.getAttribute('aria-selected')==='true').map(x=>x.innerText).filter(x=>x!=='Default').slice(0,3),switchesNoLabel:sw.filter(x=>!(x.getAttribute('aria-label')||x.getAttribute('aria-labelledby'))).length,buttonsNoName:unl,inputsNoLabel:inputs};});
await page.locator('[role=tab]').first().focus(); await page.keyboard.press('ArrowRight'); await sleep(500); out.N3_arrow=await page.evaluate(()=>document.activeElement&&document.activeElement.innerText);
}catch(e){out.err=(out.err||[]).concat(String(e.message).slice(0,120));}
try{ // B4 limits in wizard
await go('/sales-agent?tab=settings'); await page.getByRole('button',{name:'Edit settings'}).waitFor({timeout:150000}); await sleep(2000);
await page.getByRole('button',{name:'Edit settings'}).evaluate(b=>b.click()); const dlg=page.locator('[role=dialog]').last(); await dlg.waitFor({timeout:150000}); await sleep(2500);
const ins=dlg.locator('input'); const tas=dlg.locator('textarea');
await tas.first().fill('d'.repeat(1001)); await tas.last().fill('i'.repeat(8001)); const roleIn=dlg.locator('input').nth(1); await roleIn.fill('r'.repeat(201)); await sleep(800);
out.B4_counts=(await dlg.innerText()).match(/\d+\/(1000|200|8000)/g); out.B4_values=[(await tas.first().inputValue()).length,(await roleIn.inputValue()).length,(await tas.last().inputValue()).length];
await dlg.getByRole('button',{name:'Save Draft'}).evaluate(b=>b.click()); await sleep(2500); await shot('b04-limits'); out.B4_after=(await dlg.innerText().catch(()=>'dialog closed')).slice(0,700);
}catch(e){out.err=(out.err||[]).concat(String(e.message).slice(0,120));}
try{ // B18 KB upload on Knowledge step
await dlg.getByRole('button',{name:/^Knowledge Base$/}).evaluate(b=>b.click()).catch(()=>{}); await sleep(2000);
const fi=dlg.locator('input[type=file]'); out.B18_fileInputs=await fi.count(); out.B18_accept=await fi.first().getAttribute('accept').catch(()=>null);
for(const f of ['qa-sa-bad.exe','qa-sa-big.txt','qa-sa-kb.txt']){await fi.first().setInputFiles(path.join(F,f)).catch(e=>out['B18_'+f]='setFiles err '+e.message.slice(0,80)); await sleep(f==='qa-sa-big.txt'?15000:8000); out['B18_'+f]=(out['B18_'+f]||'')+' | '+(await dlg.innerText().catch(()=>'')).split('\n').filter(l=>/qa-sa|MB|type|large|support|upload|ready|fail|error|PDF/i.test(l)).slice(0,6).join(' / ');}
await shot('b18-kb'); 
await dlg.getByRole('button',{name:'Cancel'}).evaluate(b=>b.click()); await sleep(2000); out.discardDlg=(await page.locator('[role=dialog]').count())?(await page.locator('[role=dialog]').last().innerText()).slice(0,300):'closed';
const disc=page.locator('[role=dialog]').last().getByRole('button',{name:/Discard|Leave|Yes/}); if(await disc.count())await disc.first().evaluate(b=>b.click());
}catch(e){out.err=(out.err||[]).concat(String(e.message).slice(0,120));}
try{ // L2 filtered empty
await go('/sales-agent?tab=activity'); await sleep(8000); const cb=page.getByText('All activity',{exact:true}).first(); out.L2_cb=await cb.count(); await cb.click({force:true}); await sleep(1500); const op=page.getByRole('option',{name:'Email sent'}).first(); out.L2_opts=await page.getByRole('option').count(); if(await op.count()){await op.click({force:true});} else {await page.getByText('Email sent',{exact:true}).first().click({force:true});} await sleep(5000); t=await text(); out.L2=/Nothing matches these filters/.test(t)?'empty-filtered shown':t.slice(t.indexOf('Activity'),t.indexOf('Activity')+300); await shot('l02-filtered');
}catch(e){out.err=(out.err||[]).concat(String(e.message).slice(0,120));}
out.net=net; require("fs").writeFileSync(require("path").resolve(process.cwd(),"../out/s12.json"),JSON.stringify(out,null,1)); return {saved:1};
