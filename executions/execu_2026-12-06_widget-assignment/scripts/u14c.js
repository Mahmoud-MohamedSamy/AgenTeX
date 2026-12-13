const o={};const S='QA HWA RT8d D14 desk-screen ticket';await go('/modules/88e8ea44-1658-4df3-9930-d0902b91073d/records/new');for(let i=0;i<15;i++){await sleep(2000);if(!/Loading layouts/.test(await text()))break}await sleep(3000);
const box=lab=>page.locator('label').filter({hasText:lab}).first().locator('xpath=ancestor::*[.//*[@role="combobox"]][1]').getByRole('combobox').first();
const pick=async(lab,q,opt)=>{await box(lab).click({timeout:10000});await sleep(1200);if(q){await page.keyboard.type(q,{delay:40});await sleep(2500)}const op=page.getByRole('option',{name:opt}).first();const n=await op.count();if(n){await op.click();await sleep(800);return 'ok'}const t=page.getByText(opt,{exact:false}).last();if(await t.count()){await t.click();await sleep(800);return 'text'}await page.keyboard.press('Escape');return 'none'};
{const b=page.locator('[data-rule-field="department"] button').first();o.deptBox=await b.count();await b.click();await sleep(1500);await page.keyboard.type('QA HWA RT8d',{delay:50});await sleep(2500);await shot('RT8/d14-8-deptlist');const op=page.getByRole('option',{name:/QA HWA RT8d Dept/}).first();if(await op.count()){await op.click();o.dept='ok'}else{const t=page.getByText('QA HWA RT8d Dept',{exact:true}).last();if(await t.count()){await t.click();o.dept='text'}else{o.dept='none';o.opts=(await page.getByRole('option').allInnerTexts()).slice(0,20);await page.keyboard.press('Escape');return o}}await sleep(1000);o.deptNow=await page.locator('[data-rule-field="department"] button').first().innerText()}
await page.getByPlaceholder('name@example.com').first().fill('qa.hwa.guest@example.com');
await page.getByPlaceholder('Type or pick a subject').first().fill(S);await page.keyboard.press('Escape');
o.status=await pick(/Status$/,null,/^Open$/);
await shot('RT8/d14-4-filled');
await page.getByRole('button',{name:/^Save$/}).first().click();for(let i=0;i<10;i++){await sleep(2000);if(!/records\/new/.test(page.url()))break}
await sleep(3000);o.url=page.url();await shot('RT8/d14-5-saved');o.err=(await text()).match(/(required|error|failed)[^\n]{0,120}/i)?.[0];
const m=o.url.match(/records\/([0-9a-f-]{36})/);o.id=m?.[1];if(o.id)fs.appendFileSync(RUN+'/ledger.md',`- ${new Date().toISOString().slice(0,19)} 8 Dec D14 retest: ticket "${S}" ${o.id} via Desk screen — DELETE\n`);
return o;
