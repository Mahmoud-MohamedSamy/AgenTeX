const {open,openHelp,SS,saveState}=require('./uihelp');
(async()=>{const o={};
// Arabic
{const {b,p}=await open('ndc-staging-owner');globalThis.PG=p;await p.goto('https://staging-crm.taviportal.com/',{waitUntil:'domcontentloaded'});for(let i=0;i<45;i++){await p.waitForTimeout(1000);if(await p.locator('button[aria-label="Help"]').count())break}
 const lang=p.getByRole('button',{name:/^EN$/}).or(p.locator('button:has-text("EN")')).first();await lang.click();await p.waitForTimeout(800);o.langOptions=(await p.locator('[role=menu],[role=listbox]').allInnerTexts()).join('|').replace(/\s+/g,' ');
 await p.getByText(/العربية|Arabic/).first().click();await p.waitForTimeout(4000);o.appDir=await p.evaluate(()=>document.documentElement.dir);
 const h=p.locator('button[aria-haspopup="menu"]').filter({has:p.locator('svg')});const hb=p.locator('button[aria-haspopup="menu"][title]');o.helpTitles=await p.$$eval('button[aria-haspopup="menu"]',e=>e.map(x=>x.getAttribute('aria-label')||x.title));
 const help=p.locator('button[aria-haspopup="menu"]').filter({hasNot:p.locator('text=AR')});
 const cand=await p.$$('button[aria-haspopup="menu"]');let opened=false;for(const c of cand){const a=await c.getAttribute('aria-label');if(a&&/مساعدة|help/i.test(a)){await c.click();opened=true;break}}
 await p.waitForTimeout(800);o.menuAr=(await p.locator('[role=menu]').allInnerTexts()).join('|').replace(/\s+/g,' ');await p.getByRole('menuitem').first().click();
 let f=null;for(let i=0;i<30;i++){await p.waitForTimeout(500);f=p.frames().find(x=>x.url().includes('/embed/help/app'));if(f)break}await p.waitForTimeout(5000);
 if(f){o.widgetDir=await f.evaluate(()=>document.documentElement.dir+' lang='+document.documentElement.lang);o.widgetHeader=(await f.locator('body').innerText()).replace(/\s+/g,' ').slice(0,160)}
 await p.screenshot({path:SS+'3195-09-stg-crm-ar.png'});
 // back to EN
 await p.keyboard.press('Escape');const l2=p.locator('button:has-text("AR")').first();if(await l2.count()){await l2.click();await p.waitForTimeout(600);await p.getByText(/^English$|^EN$/).first().click().catch(()=>{});await p.waitForTimeout(2500)}o.dirAfter=await p.evaluate(()=>document.documentElement.dir||'ltr');
 await saveState(p.context());await b.close()}
// 360 px
for(const app of ['crm','desk']){const {b,p}=await open('ndc-staging-owner',{width:360,height:780});const r=o['w360_'+app]={};
 await p.goto(`https://staging-${app}.taviportal.com/`,{waitUntil:'domcontentloaded'});for(let i=0;i<45;i++){await p.waitForTimeout(1000);if(await p.locator('button[aria-label="Help"],button[aria-label="Get help"]').count())break}await p.waitForTimeout(1500);
 r.hscroll=await p.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+1);
 r.helpVisible=await p.evaluate(()=>{const b=[...document.querySelectorAll('button[aria-label="Help"],button[aria-label="Get help"]')].find(x=>x.offsetParent!==null);if(!b)return 'not visible';const rc=b.getBoundingClientRect();const top=document.elementFromPoint(rc.x+rc.width/2,rc.y+rc.height/2);return (b.contains(top)?'tappable':'covered by '+top?.tagName)+' at '+Math.round(rc.x)+','+Math.round(rc.y)});
 await p.screenshot({path:SS+`3195-10-stg-${app}-360.png`});
 const hb=p.locator('button[aria-label="Help"][aria-haspopup="menu"]:visible,button[aria-label="Get help"]:visible').first();if(await hb.count()){await hb.click();await p.waitForTimeout(800);r.menu=(await p.locator('[role=menu]').allInnerTexts()).join('|').replace(/\s+/g,' ');
  const gi=p.getByRole('menuitem',{name:/get help/i});if(await gi.count())await gi.first().click();let f=null;for(let i=0;i<30;i++){await p.waitForTimeout(500);f=p.frames().find(x=>x.url().includes('/embed/help/app'));if(f)break}await p.waitForTimeout(5000);
  r.widget=!!f;r.hscrollWithWidget=await p.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+1);await p.screenshot({path:SS+`3195-10-stg-${app}-360-widget.png`});
  if(f){await f.getByText(/^Tickets$/).first().click();await p.waitForTimeout(2000);await f.getByText(/Submit a ticket/i).first().click();await p.waitForTimeout(2500);await f.locator('input[name=subject]').pressSequentially('reset password',{delay:40});await p.waitForTimeout(3500);
   r.rows=(await f.$$eval('[class*=suggestions__row]',e=>e.length));r.widgetHscroll=await f.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+1);await p.screenshot({path:SS+`3189-10-live-widget-${app}-360.png`})}}
 await saveState(p.context());await b.close()}
console.log(JSON.stringify(o,null,1))})().catch(async e=>{await globalThis.PG?.screenshot({path:SS+'u9-err.png'}).catch(()=>{});console.error('ERR',e.message.split('\n').slice(0,3).join(' | '));process.exit(1)});
