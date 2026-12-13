const hideModal=async()=>page.evaluate(()=>{let n=0;for(const e of document.querySelectorAll('body *')){const s=getComputedStyle(e);if((s.position==='fixed'||s.position==='absolute')&&/decade of customer happiness|What's New/i.test(e.innerText||'')&&e.getBoundingClientRect().width<1400){e.style.display='none';n++}}return n});
await page.goto('https://desk.zoho.com/agent/qaanywarehw/qa-anyware-hw/setup',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await sleep(15000);const o={};o.hid=await hideModal();
await shot('z4-setup-home');const t=await page.innerText('body');o.hasASAP=/ASAP/.test(t);o.snip=t.slice(t.indexOf('SELF')>0?t.indexOf('SELF'):0).slice(0,400);
const a=page.getByText('ASAP',{exact:true}).first();if(await a.count()){await a.click().catch(e=>o.clickErr=e.message.slice(0,100));await sleep(10000);await hideModal();await shot('z4-asap');o.url=page.url().replace(/^.*setup/,'');o.asap=(await page.innerText('body')).slice(0,1500)}
return o;
