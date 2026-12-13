await page.goto('https://desk.zoho.com/agent/qaanywarehw/qa-anyware-hw/setup',{waitUntil:'domcontentloaded'}).catch(()=>{});await settle(16000);
await page.getByText('Assignment Rules',{exact:true}).first().click({timeout:15000});await settle(10000);
await page.getByText('Round Robin',{exact:true}).first().click({timeout:15000}).catch(()=>{});await settle(8000);
const cx=page.locator('[aria-label*=close i],[data-id*=close i]');for(let i=0;i<await cx.count();i++){const b=await cx.nth(i).boundingBox();if(b&&b.x>1300&&b.y>350&&b.y<420)await cx.nth(i).click().catch(()=>{})}
const ub=await page.evaluate(()=>{const e=document.elementFromPoint(1243,73);return e.tagName+'.'+String(e.className).slice(0,50)+' '+(e.innerText||'').slice(0,30)});console.log('under button:',ub);const OF=page.frameLocator('iframe.zd_v2-olddeskiframe-deskIframe');await OF.getByText('New Round Robin Assignment').first().click({timeout:20000});await settle(10000);
