const r={};const W=JSON.parse(fs.readFileSync(RUN+'/out/r2-setup.json','utf8')).W;
await go('/settings/self-service/help-widgets/'+W);await sleep(6000);await page.locator('[role=tab]',{hasText:'Access'}).first().click();await sleep(3000);
await page.getByText('QA HW Org 1',{exact:true}).first().click();await sleep(3000);
const sel=page.locator('select').filter({has:page.locator('option')});r.selects=await sel.count();
r.options=await page.evaluate(()=>[...document.querySelectorAll('select')].map(s=>[...s.options].map(o=>o.textContent.trim())));
await page.screenshot({path:RUN+'/evidence/r2/b6-workspace-dept-picker.png'});await page.keyboard.press('Escape');return r;
