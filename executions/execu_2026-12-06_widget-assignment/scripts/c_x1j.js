const out={};await go('/hq');await sleep(5000);
await page.getByRole('button',{name:/search or jump/i}).first().click().catch(async()=>{await page.keyboard.press('Control+k')});await sleep(1500);
await page.keyboard.type('QA HWA X-01 ticket',{delay:40});for(let i=0;i<10;i++){await sleep(3000);if(!(await page.getByText("Searching…").count()))break}await shot("X/x1-12a-search");
const r=page.getByText('QA HWA X-01 ticket from NDC-Staging app').first();out.found=await r.count();if(out.found){await r.click();await sleep(9000)}
await shot('X/x1-12-taviportal-ticket98');out.url=page.url();out.t=(await text()).slice(0,900).replace(/[\w.+-]+@[\w.-]+/g,'<email>');
return out;
