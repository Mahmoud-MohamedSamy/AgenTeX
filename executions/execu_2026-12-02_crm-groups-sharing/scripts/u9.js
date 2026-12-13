await require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-12-02_crm-groups-sharing/scripts/route.js')(ctx,log);
const out={};const T=async(n=900)=>(await text()).replace(/\s+/g,' ').replace(/^.*?Storage Requests /,'').slice(0,n);const clk=async l=>l.first().evaluate(b=>b.click());
await go('/settings/security/data-sharing?tab=sharing-rules');await sleep(7000);
const row=page.locator('tr').filter({hasText:'QA SR UI Rule'}).first();out.row=await row.count();
const btns=row.getByRole('button');out.rowButtons=await btns.count();out.rowBtnLabels=[];for(let i=0;i<out.rowButtons;i++)out.rowBtnLabels.push((await btns.nth(i).getAttribute('aria-label'))||(await btns.nth(i).innerText()));
const sw=row.getByRole('switch');out.switch=await sw.count();
if(out.switch){out.swBefore=await sw.first().getAttribute('aria-checked');await sw.first().click();await sleep(6000);out.swAfter=await sw.first().getAttribute('aria-checked');}
const menu=row.getByRole('button',{name:/more|actions|⋯|menu/i});out.menu=await menu.count();
if(out.menu){await menu.first().click();await sleep(1500);out.menuItems=(await page.getByRole('menuitem').allInnerTexts());await shot('u9-01-row-menu');
 const cl=page.getByRole('menuitem',{name:/Clone|Copy|Duplicate/i});out.clone=await cl.count();if(out.clone){await cl.first().click();await sleep(2500);out.cloneName=await page.getByRole('dialog').getByLabel(/^Name/).first().inputValue().catch(()=>null);await page.keyboard.press('Escape');await sleep(1000);}
 await menu.first().click();await sleep(1200);const dl=page.getByRole('menuitem',{name:/Delete/i});if(await dl.count()){await dl.first().click();await sleep(1500);out.delDialog=(await page.locator('[role=alertdialog],[role=dialog]').first().innerText()).replace(/\s+/g,' ').slice(0,250);await shot('u9-02-delete-dialog');
  const cf=page.locator('[role=alertdialog],[role=dialog]').getByRole('button',{name:/^Delete$/});const resp=page.waitForResponse(r=>/sharing-rules\//.test(r.url())&&r.request().method()==='DELETE',{timeout:90000}).then(r=>r.status()).catch(e=>'none');await clk(cf);out.delStatus=await resp;}}
// search + filters on the list
const s=page.getByPlaceholder(/Search rules/i);if(await s.count()){await s.first().fill('zzz no such');await sleep(2500);out.searchEmpty=(await T(2500)).match(/.{0,80}(No rules|No sharing rules|match).{0,80}/g);}
out.filterControls=(await page.getByRole('combobox').allInnerTexts()).slice(0,8);
return out;
