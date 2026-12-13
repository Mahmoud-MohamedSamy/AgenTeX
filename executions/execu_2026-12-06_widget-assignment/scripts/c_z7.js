const hideModal=async()=>page.evaluate(()=>{let n=0;for(const e of document.querySelectorAll('body *')){const s=getComputedStyle(e);if((s.position==='fixed'||s.position==='absolute')&&/decade of customer happiness|What's New/i.test(e.innerText||'')&&e.getBoundingClientRect().width<1400){e.style.display='none';n++}}return n});
await page.goto('https://desk.zoho.com/agent/qaanywarehw/qa-anyware-hw/setup',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await sleep(14000);await hideModal();
await page.getByText('ASAP',{exact:true}).first().click();await sleep(9000);await hideModal();
const o={};await page.mouse.click(357,644);await sleep(9000);await hideModal();
o.frames=page.frames().map(f=>f.url().slice(0,90));
await page.mouse.click(544,291);await page.keyboard.type('QA HWA ASAP',{delay:30});await sleep(800);
for(let i=1;i<=6;i++){await page.mouse.move(640,600);await page.mouse.wheel(0,550);await sleep(1500);await shot('z7-form-'+i)}
return o;
