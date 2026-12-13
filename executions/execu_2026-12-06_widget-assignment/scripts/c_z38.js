const hideModal=async()=>page.evaluate(()=>{let n=0;for(const e of document.querySelectorAll('body *')){const s=getComputedStyle(e);const r=e.getBoundingClientRect();if(s.position==='fixed'||s.position==='absolute'){if(/decade of customer happiness|NEW RELEASE/i.test(e.innerText||'')&&r.width<1420&&r.width>300){e.style.display='none';n++}else if(s.position==='fixed'&&r.width>=1400&&r.height>=850&&!(e.innerText||'').trim()&&parseFloat(s.opacity||1)>0&&s.backgroundColor!=='rgba(0, 0, 0, 0)'){e.style.display='none';n++}}}for(const f of document.querySelectorAll("iframe")){if(/tipengine/.test(f.src)){let p=f;for(let k=0;k<4&&p&&p!==document.body;k++){const s=getComputedStyle(p);if(s.position==="fixed"||s.position==="absolute"){p.style.display="none";n++;break}p=p.parentElement}f.style.display="none"}}for(const w of document.querySelectorAll("[class*=tipsonboardingcontainer-wrapper]")){let p=w;const wt=(w.innerText||"").trim();while(p.parentElement&&p.parentElement!==document.body&&(p.parentElement.innerText||"").trim()===wt)p=p.parentElement;p.style.display="none";n++}return n});
const settle=async(ms)=>{for(let i=0;i<Math.ceil(ms/2000);i++){await sleep(2000);await hideModal()}};
const o={};
await page.goto('https://desk.zoho.com/agent/qaanywarehw/qa-anyware-hw/setup',{waitUntil:'domcontentloaded'}).catch(()=>{});await settle(16000);
await page.getByText('Chat',{exact:true}).first().click({timeout:15000});await settle(12000);
const FL=page.frameLocator('iframe.zd_v2-olddeskiframe-deskIframe');
await page.mouse.click(401,74);await sleep(4000);await shot('z38-disable-confirm');
o.dlg=(await FL.locator('body').innerText()).match(/.{0,200}(disable|Are you sure).{0,200}/i)?.[0]?.slice(0,300);
for(const b of ['Disable','Yes','OK','Confirm']){const x=FL.getByText(b,{exact:true});if(await x.count()&&await x.first().isVisible()){await x.first().click();o.clicked=b;break}}
await sleep(8000);await shot('z38-chat-after');o.after=(await FL.locator('body').innerText()).replace(/^[\s\S]*?Sign Out/,'').replace(/Welcome to Zoho Desk - ASAP[\s\S]*$/,'').slice(0,400);
ledger('Desk Setup > Chat disabled: '+(o.clicked||'toggle only'));return o;
