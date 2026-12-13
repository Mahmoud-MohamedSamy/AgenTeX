const RNAME='QA HWA RR seq';
const hideModal=async()=>page.evaluate(()=>{let n=0;for(const e of document.querySelectorAll('body *')){const s=getComputedStyle(e);const r=e.getBoundingClientRect();if(s.position==='fixed'||s.position==='absolute'){if(/decade of customer happiness|NEW RELEASE/i.test(e.innerText||'')&&r.width<1420&&r.width>300){e.style.display='none';n++}else if(s.position==='fixed'&&r.width>=1400&&r.height>=850&&!(e.innerText||'').trim()&&parseFloat(s.opacity||1)>0&&s.backgroundColor!=='rgba(0, 0, 0, 0)'){e.style.display='none';n++}}}for(const f of document.querySelectorAll("iframe")){if(/tipengine/.test(f.src)){let p=f;for(let k=0;k<4&&p&&p!==document.body;k++){const s=getComputedStyle(p);if(s.position==="fixed"||s.position==="absolute"){p.style.display="none";n++;break}p=p.parentElement}f.style.display="none"}}for(const w of document.querySelectorAll("[class*=tipsonboardingcontainer-wrapper]")){let p=w;const wt=(w.innerText||"").trim();while(p.parentElement&&p.parentElement!==document.body&&(p.parentElement.innerText||"").trim()===wt)p=p.parentElement;p.style.display="none";n++}return n});
const settle=async(ms)=>{for(let i=0;i<Math.ceil(ms/2000);i++){await sleep(2000);await hideModal()}};
await page.goto('https://desk.zoho.com/agent/qaanywarehwa/anyware-qa/tickets/list/all-cases',{waitUntil:'domcontentloaded'}).catch(()=>{});await settle(16000);
await page.mouse.click(1385,94);await sleep(1000);
await page.mouse.click(1301,23);await settle(14000);await shot('zz8-gear');
const ar=page.getByText('Assignment Rules',{exact:true});const n=await ar.count();
if(n){await ar.first().click({timeout:15000});await settle(10000);await shot('zz8-ar');await page.getByText('Round Robin',{exact:true}).first().click({timeout:15000}).catch(()=>{});await settle(10000);await shot('zz8-rr')}
const t=(await page.innerText('body').catch(()=>'')).replace(/\n+/g,' | ').slice(0,700);
const fr=page.frames().find(f=>/ShowHomePage/.test(f.url()));const ft=fr?(await fr.evaluate(()=>document.body.innerText).catch(()=>'')).replace(/\n+/g,' | ').slice(0,700):'';
return {url:page.url().replace(/\?.*/,''),n,t,ft};
