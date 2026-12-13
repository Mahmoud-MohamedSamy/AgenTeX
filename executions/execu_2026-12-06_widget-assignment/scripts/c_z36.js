const o={};await page.goto('https://salesiq.zoho.com/qaanywarehw/settings/chatrouting',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});for(let i=0;i<20;i++){await sleep(4000);const t=await page.innerText('body').catch(()=>'');if(/Routing rules/.test(t))break}
await page.getByText('Add',{exact:true}).first().click();await sleep(6000);
await page.getByText('All available operators',{exact:true}).first().click();await sleep(2000);await page.mouse.move(700,500);await page.mouse.wheel(0,1500);await sleep(1500);
const before=await page.innerText('body');const sel=page.getByText('Select',{exact:true});await sel.last().click();await sleep(2500);
const after=await page.innerText('body');o.newText=mask(after.replace(before,'').slice(0,600));
o.opts=await page.evaluate(()=>[...document.querySelectorAll('li,[role=option]')].filter(e=>e.offsetParent).map(e=>(e.innerText||'').trim()).filter(Boolean).slice(0,15));
await page.screenshot({path:RUN+'/evidence/Z/z36-routing-type.png',timeout:60000}).catch(()=>{});return o;
