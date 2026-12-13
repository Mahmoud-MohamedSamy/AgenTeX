const {open,helpButton,widgetFrame,SS,red}=require('./uihelp');
(async()=>{const {b,p,net,errs}=await open('ndc-staging-owner');const o={};
await p.goto('https://staging-desk.taviportal.com/hq',{waitUntil:'networkidle',timeout:90000});await p.waitForTimeout(2000);
o.headerButtons=await p.$$eval('header button, [role=banner] button',e=>e.map(x=>(x.getAttribute('aria-label')||x.innerText||'').trim().slice(0,30)).filter(Boolean));
const h=await helpButton(p);o.help=!!h;if(h){await h.click();await p.waitForTimeout(1200);o.menu=await p.$$eval('[role=menu] [role=menuitem], [role=menu] button, [role=menu] a',e=>e.map(x=>x.innerText.trim().replace(/\s+/g,' ')));await p.screenshot({path:SS+'3195-stg-desk-menu.png'});
 const g=p.getByRole('menuitem',{name:/get help/i}).or(p.getByText(/^Get help$/));const t0=Date.now();if(await g.count()){await g.first().click();
  for(let i=0;i<20;i++){await p.waitForTimeout(500);if(i==1)await p.screenshot({path:SS+'3195-stg-desk-loading.png'});if(widgetFrame(p))break}
  await p.waitForTimeout(5000);const f=widgetFrame(p);o.frame=f?f.url().replace(/[?#].*/,''):'none';o.openMs=Date.now()-t0;
  if(f)o.widgetText=(await f.locator('body').innerText()).replace(/\s+/g,' ').slice(0,400);
  o.launcherVisible=await p.evaluate(()=>[...document.querySelectorAll('iframe,div,button')].filter(e=>/launcher/i.test(e.className+e.id+(e.title||''))&&e.offsetParent!==null).map(e=>e.tagName+' '+(e.id||e.className).toString().slice(0,40)));
  await p.screenshot({path:SS+'3195-stg-desk-widget.png'});}}
o.net=net.map(n=>n.m+' '+n.s+' '+n.u);o.errs=errs.slice(0,8);console.log(JSON.stringify(o,null,1));await b.close()})().catch(e=>{console.error('ERR',e.message);process.exit(1)});
