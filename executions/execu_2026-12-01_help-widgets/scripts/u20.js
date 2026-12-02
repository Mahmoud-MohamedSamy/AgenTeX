const r={boxes:{}};const E=RUN+'/evidence/ann';fs.mkdirSync(E,{recursive:true});
const box=async(loc,frameOff)=>{const b=await loc.boundingBox().catch(()=>null);return b?{x:Math.round(b.x),y:Math.round(b.y),w:Math.round(b.width),h:Math.round(b.height)}:null};
await signIn();await go('/');await sleep(30000);await page.locator('button[aria-label="Get help"]').click();await sleep(10000);
const fr=page.frames().find(f=>/embed\/help\/app/.test(f.url()));
// API state on host page
r.modules=await page.evaluate(()=>window.AnywareHelp&&window.AnywareHelp.modules?Promise.resolve(window.AnywareHelp.modules()).then(x=>JSON.stringify(x)):'no AnywareHelp on page');
r.routeTickets=await page.evaluate(()=>window.AnywareHelp?window.AnywareHelp.routeTo('tickets').then(()=>'ok',e=>'refused '+JSON.stringify(e)):'n/a');
r.routeForm=await page.evaluate(()=>window.AnywareHelp?window.AnywareHelp.routeTo('ticket.form').then(()=>'ok',e=>'refused '+JSON.stringify(e)):'n/a');
r.boxes.tabsBar=await box(fr.locator('nav').last());r.boxes.ticketsTab=await box(fr.getByText('Tickets',{exact:true}).last());
await page.screenshot({path:E+'/raw-b2-widget-tabs.png'});
// community tab
await fr.getByText('Community',{exact:true}).last().click();await sleep(4000);r.boxes.communityMsg=await box(fr.getByText(/This is not available/).first());r.boxes.communityTab=await box(fr.getByText('Community',{exact:true}).last());await page.screenshot({path:E+'/raw-b4-community.png'});
// ticket form + add screenshot
await fr.getByText('Tickets',{exact:true}).last().click();await sleep(4000);
const nb=fr.getByText(/Submit a ticket/i).first();if(await nb.count()){await nb.click();await sleep(6000)}
const add=fr.getByRole('button',{name:/screenshot/i}).first();r.addCount=await add.count();
if(r.addCount){await add.scrollIntoViewIfNeeded();await sleep(800);r.boxes.addBtn=await box(add);await page.screenshot({path:E+'/raw-3407-before.png'});
 r.policy=await fr.evaluate(()=>document.permissionsPolicy?document.permissionsPolicy.allowsFeature('display-capture'):'n/a');
 r.gdm=await fr.evaluate(()=>navigator.mediaDevices.getDisplayMedia({video:true}).then(()=>'granted',e=>e.name+': '+e.message));
 await add.click();await sleep(4000);r.afterClickText=(await fr.evaluate(()=>document.body.innerText)).slice(0,500);r.boxes.addBtnAfter=await box(add);await page.screenshot({path:E+'/raw-3407-after.png'})}
r.frameBox=await box(page.locator('iframe').filter({has:page.locator('xpath=.')}).first());
r.iframes=await page.evaluate(()=>[...document.querySelectorAll('iframe')].map(f=>{const b=f.getBoundingClientRect();return {allow:f.getAttribute('allow'),x:b.x,y:b.y,w:b.width,h:b.height,src:(f.src||'').slice(0,40)}}));
fs.writeFileSync(E+'/boxes.json',JSON.stringify(r,null,1));return r;
