const r={dialogs:[]};page.on('dialog',async d=>{r.dialogs.push(d.message());await d.dismiss()});
await go('/settings/self-service/help-widgets');await sleep(3000);
// A1 row menu
const rows=page.locator('tr',{hasText:'Tavi support (staging apps)'});const menuBtn=rows.locator('button').last();await menuBtn.click().catch(e=>r.menuErr=e.message);await sleep(800);await shot('ui/a1-row-menu');
const mi=await page.locator('[role=menuitem]').allInnerTexts().catch(()=>[]);r.menuItems=mi;
if(mi.length){const box=await page.locator('[role=menu]').first().boundingBox().catch(()=>null);const tb=await page.locator('table').first().boundingBox().catch(()=>null);r.menuBox=box;r.tableBox=tb}
await page.keyboard.press('Escape');await sleep(500);
await page.getByText('QA Help Widget',{exact:true}).first().click();await sleep(4000);r.url=page.url();
const tabs=await page.locator('[role=tab]').allInnerTexts();r.tabs=tabs;r.tabText={};
for(const t of tabs){await page.locator('[role=tab]',{hasText:t}).first().click();await sleep(2500);r.tabText[t]=(await text()).split('\n').filter(x=>x.trim()).slice(20,140).join(' | ').slice(0,2200);await shot('ui/qa-tab-'+t.replace(/\W+/g,'_'),{fullPage:true})}
return r;
