const net=[];page.on('request',q=>{const u=q.url();if(/\/api\/v1\/agents/.test(u)&&q.method()!=='GET'){let b=q.postData()||'';net.push('REQ '+q.method()+' '+u.replace(/^.*\/api\/v1/,'')+' '+b.slice(0,1800));}});
page.on('response',r=>{const u=r.url();if(/\/api\/v1\/agents/.test(u)&&r.request().method()!=='GET')r.text().then(t=>net.push('RES '+r.status()+' '+u.replace(/^.*\/api\/v1/,'')+' '+t.slice(0,700))).catch(()=>{});});
await go('/sales-agent?tab=settings'); await sleep(4000);
await page.getByRole('button',{name:'Create Sales Agent'}).last().click();
const dlg=page.locator('[role=dialog]').last(); await dlg.waitFor({timeout:180000}); await sleep(2500);
// B2 defaults
const name=dlg.locator('input').first(); log('B2 default name='+await name.inputValue()); const ta=dlg.locator('textarea'); log('B2 textareas='+await ta.count()); log('B2 default instr='+(await ta.last().inputValue()).slice(0,300));
// B3 required
const instr0=await ta.last().inputValue(); await name.fill(''); await ta.last().fill('');
await dlg.getByRole('button',{name:/^Continue/}).click(); await sleep(1500); await shot('b03-required'); log('B3 '+(await dlg.innerText()).slice(0,700));
await name.fill('QA SA Sales Agent'); await ta.last().fill(instr0);
await dlg.getByRole('button',{name:/^Continue/}).click(); await sleep(2000);
await dlg.getByRole('button',{name:/^Continue/}).click(); await sleep(2500);
// Sales step: record defaults of inputs
const ins=await dlg.locator('input').evaluateAll(a=>a.map(i=>(i.getAttribute('aria-label')||i.name||i.id||i.placeholder||'?')+'['+i.type+']='+(i.type==='checkbox'||i.type==='radio'?i.checked:i.value)));
log('B2 sales inputs '+JSON.stringify(ins)); await shot('b02-sales-step',{fullPage:true});
await dlg.getByRole('button',{name:/^Create$/}).click(); await sleep(8000); await shot('b06-after-create'); log('B6 page '+(await text()).slice(0,1500));
log(net);
