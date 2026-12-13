const o={};await go('/modules/88e8ea44-1658-4df3-9930-d0902b91073d/records/new');for(let i=0;i<15;i++){await sleep(2000);if(!/Loading layouts/.test(await text()))break}await sleep(3000);
const b=page.locator('label').filter({hasText:/^Department$/}).first().locator('xpath=ancestor::*[.//*[@role="combobox"]][1]').getByRole('combobox').first();o.btnText=await b.innerText().catch(e=>'ERR '+e.message.slice(0,60));
await b.click();await sleep(2000);await shot('RT8/d14-6-deptopen');o.opts1=await page.getByRole('option').allInnerTexts();
await page.keyboard.type('QA HWA',{delay:50});await sleep(3000);await shot('RT8/d14-7-depttyped');o.opts2=await page.getByRole('option').allInnerTexts();
return o;
