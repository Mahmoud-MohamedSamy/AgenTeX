const r={msgs:[]};
await page.addInitScript(()=>{window.__qaMsgs=[];window.addEventListener('message',e=>{try{window.__qaMsgs.push(JSON.stringify(e.data).slice(0,400))}catch{}})});
r.login=await signIn();await go('/');await sleep(30000);await page.locator('button[aria-label="Get help"]').click();await sleep(10000);
const fr=page.frames().find(f=>/embed\/help\/app/.test(f.url()));await fr.getByText('Chat',{exact:true}).last().click();await sleep(40000);
const cf=page.frames().find(f=>/omnichannel/.test(f.url()));const btn=cf.getByText('Connect with operator');if(await btn.count()){await btn.click();await sleep(3000)}
const box=cf.locator('textarea').first();await box.fill('QA HW R2 I4 chat 1 ('+process.argv[2]+')');await box.press('Enter');await sleep(15000);
r.chat=(await cf.evaluate(()=>document.body.innerText)).slice(-300);
const msgs=await page.evaluate(()=>window.__qaMsgs);r.msgCount=msgs.length;r.hashInMessages=msgs.filter(m=>/hash/i.test(m)).map(m=>m.slice(0,200));
r.hostGlobalsWithHash=await page.evaluate(()=>Object.keys(window).filter(k=>{try{return /user_hash|userHash/.test(JSON.stringify(window[k])||'')}catch{return false}}).slice(0,10));
r.storage=await page.evaluate(()=>{const s=JSON.stringify(localStorage)+JSON.stringify(sessionStorage);return /user_hash|userHash/i.test(s)});
await page.screenshot({path:RUN+'/evidence/r2/i4-chat1.png'});return r;
