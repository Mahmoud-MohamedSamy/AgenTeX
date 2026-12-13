const hideModal=async()=>page.evaluate(()=>{let n=0;for(const e of document.querySelectorAll('body *')){const s=getComputedStyle(e);if((s.position==='fixed'||s.position==='absolute')&&/decade of customer happiness|What's New/i.test(e.innerText||'')&&e.getBoundingClientRect().width<1400){e.style.display='none';n++}}return n});
await page.goto('https://desk.zoho.com/agent/qaanywarehw/qa-anyware-hw/setup',{waitUntil:'domcontentloaded'}).catch(()=>{});await sleep(15000);await hideModal();
await page.getByText('Assignment Rules',{exact:true}).first().click({timeout:15000}).catch(()=>{});await sleep(10000);await hideModal();
await page.getByText('Round Robin',{exact:true}).first().click().catch(()=>{});await sleep(8000);
const x=page.locator('text=×').first();await page.mouse.click(1367,392);await sleep(1000);
await page.mouse.click(1243,73);await sleep(9000);await hideModal();await shot('z16-rr-form');
const t=(await page.innerText('body')).replace(/^[\s\S]*?Need Help/,'').slice(0,1500);
const hits=await page.evaluate(async()=>{const srcs=[...document.scripts].map(s=>s.src).filter(Boolean);const hits=new Set();for(const s of srcs){try{const t=await (await fetch(s)).text();for(const re of [/.{0,140}assignmentType.{0,200}/g,/.{0,60}(SKILL_BASED|LOAD_BASED|SEQUENTIAL)[^]{0,80}/g]){let m;let n=0;while((m=re.exec(t))&&n<6){hits.add(m[0].slice(0,300));n++}}}catch(e){}}return [...hits].slice(0,20)});
return {t,hits};
