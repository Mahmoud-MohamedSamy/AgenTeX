await require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-12-02_crm-groups-sharing/scripts/route.js')(ctx,log);const out={};
await go('/settings/security/data-sharing?tab=sharing-rules&module=campaigns');await sleep(9000);
const cell=page.getByText('QA SR UI Rule',{exact:true});out.cell=await cell.count();
if(out.cell){await cell.first().scrollIntoViewIfNeeded();await shot('u10-01-row');
 const row=page.locator('tr,[role=row]').filter({hasText:'QA SR UI Rule'}).first();out.row=await row.count();
 const b=row.locator('button,[role=switch],input[type=checkbox]');out.n=await b.count();out.ctrls=[];for(let i=0;i<out.n;i++){const e=b.nth(i);out.ctrls.push(await e.evaluate(x=>x.tagName+'|'+(x.getAttribute('role')||'')+'|'+(x.getAttribute('aria-label')||'')+'|'+(x.getAttribute('aria-checked')||x.checked||'')+'|'+x.innerText.slice(0,30)));}}

const row=page.locator('tr,[role=row]').filter({hasText:'QA SR UI Rule'}).first();const clk=async l=>l.first().evaluate(b=>b.click());
const wr=(m,re)=>page.waitForResponse(r=>re.test(r.url())&&r.request().method()===m,{timeout:90000}).then(async r=>r.status()).catch(()=> 'none');
let p=wr('PATCH',/sharing-rules\/[^/]+\/active/);await clk(row.getByRole('switch'));out.offStatus=await p;await sleep(3000);out.afterOff=await row.getByRole('switch').getAttribute('aria-checked');
p=wr('PATCH',/sharing-rules\/[^/]+\/active/);await clk(row.getByRole('switch'));out.onStatus=await p;await sleep(3000);out.afterOn=await row.getByRole('switch').getAttribute('aria-checked');
await clk(row.getByRole('button',{name:/Actions for/}));await sleep(1500);out.menuItems=await page.getByRole('menuitem').allInnerTexts();await shot('u10-02-menu');
const ed=page.getByRole('menuitem',{name:/Edit/i});if(await ed.count()){await ed.first().click();await sleep(2500);const D=page.getByRole('dialog');await D.getByLabel(/^Description/).first().fill('edited in UI');p=wr('PUT',/sharing-rules\/[^/]+$/);await clk(D.getByRole('button',{name:/^Save$/}));out.editStatus=await p;await D.waitFor({state:'detached',timeout:60000}).catch(()=>{});await sleep(2000);}
await clk(row.getByRole('button',{name:/Actions for/}));await sleep(1500);const cl=page.getByRole('menuitem',{name:/Clone|Copy|Duplicate/i});out.clone=await cl.count();
if(out.clone){await cl.first().click();await sleep(2500);const D=page.getByRole('dialog');out.cloneName=await D.getByLabel(/^Name/).first().inputValue().catch(()=>null);p=wr('POST',/sharing-rules$/);await clk(D.getByRole('button',{name:/^Save$/}));out.cloneStatus=await p;await D.waitFor({state:'detached',timeout:60000}).catch(()=>{});await sleep(3000);}
for(const nm of ['QA SR UI Rule',out.cloneName].filter(Boolean)){const r=page.locator('tr,[role=row]').filter({hasText:nm}).first();if(!(await r.count()))continue;await clk(r.getByRole('button',{name:/Actions for/}));await sleep(1500);const dl=page.getByRole('menuitem',{name:/Delete/i});if(await dl.count()){await dl.first().click();await sleep(1500);out['delDlg '+nm]=(await page.locator('[role=alertdialog],[role=dialog]').first().innerText()).replace(/\s+/g,' ').slice(0,200);p=wr('DELETE',/sharing-rules\//);await clk(page.locator('[role=alertdialog],[role=dialog]').getByRole('button',{name:/^Delete$/}));out['del '+nm]=await p;await sleep(4000);}}
return out;
