const hideModal=async()=>page.evaluate(()=>{let n=0;for(const e of document.querySelectorAll('body *')){const s=getComputedStyle(e);if((s.position==='fixed'||s.position==='absolute')&&/decade of customer happiness|What's New/i.test(e.innerText||'')&&e.getBoundingClientRect().width<1400){e.style.display='none';n++}}return n});
await page.goto('https://desk.zoho.com/agent/qaanywarehw/qa-anyware-hw/setup',{waitUntil:'domcontentloaded'}).catch(()=>{});await sleep(15000);await hideModal();
const reqs=[];page.on('request',r=>{if(/supportapi.*(roundRobin|assign|skill)/i.test(r.url()))reqs.push(r.method()+' '+r.url().replace(/^.*api\/v1\//,'').slice(0,120)+' '+(r.postData()||'').slice(0,300))});
await page.getByText('Assignment Rules',{exact:true}).first().click();await sleep(12000);await hideModal();await shot('z15-assign');
const t1=(await page.innerText('body')).replace(/^[\s\S]*?Need Help/,'');
const rr=page.getByText(/Round Robin/i).first();if(await rr.count()){await rr.click().catch(()=>{});await sleep(9000);await shot('z15-rr')}
return {t1:t1.slice(0,800),url:page.url().replace(/^.*#/,''),t2:(await page.innerText('body')).replace(/^[\s\S]*?Need Help/,'').slice(0,1200),reqs};
