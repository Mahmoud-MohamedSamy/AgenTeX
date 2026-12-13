const hideModal=async()=>page.evaluate(()=>{let n=0;for(const e of document.querySelectorAll('body *')){const s=getComputedStyle(e);if((s.position==='fixed'||s.position==='absolute')&&/decade of customer happiness|What's New/i.test(e.innerText||'')&&e.getBoundingClientRect().width<1400){e.style.display='none';n++}}return n});
await page.goto('https://desk.zoho.com/agent/qaanywarehw/qa-anyware-hw/setup',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await sleep(14000);await hideModal();
await page.getByText('ASAP',{exact:true}).first().click();await sleep(9000);await hideModal();
const o={};await page.mouse.click(357,644);await sleep(9000);await hideModal();await shot('z6-create-widget');
o.t=(await page.innerText('body')).replace(/^[\s\S]*?Time Tracking/,'').slice(0,1500);
o.inputs=await page.evaluate(()=>[...document.querySelectorAll('input,textarea,button,[role=switch],[role=radio]')].filter(e=>e.getBoundingClientRect().x>230&&e.offsetParent).map(e=>e.tagName+'|'+(e.name||e.id||e.getAttribute('data-id')||'')+'|'+(e.placeholder||e.innerText||e.value||e.getAttribute('aria-label')||'').slice(0,30)+'|'+e.type).slice(0,40));
return o;
