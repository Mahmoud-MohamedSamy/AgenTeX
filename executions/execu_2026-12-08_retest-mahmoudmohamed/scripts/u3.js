const {open,SS}=require('./uihelp');
const apps=process.argv.slice(2);
(async()=>{const {b,ctx,p,net,errs}=await open('ndc-staging-owner');const out={};
for(const app of apps){const o=out[app]={};try{net.length=0;const host=`https://staging-${app}.taviportal.com`;
 try{await p.goto(host+'/',{waitUntil:'domcontentloaded',timeout:90000});await p.waitForTimeout(15000)}catch(e){o.nav=e.message.slice(0,80)}
 await p.waitForTimeout(3000);for(let k=0;k<3;k++){const t=p.locator("[data-product-tour] button").filter({hasText:/skip|close|later|got it|not now|dismiss/i});if(await t.count()){o.tour=(o.tour||"")+(await t.first().innerText())+";";await t.first().click().catch(()=>{});await p.waitForTimeout(800)}else if(await p.locator("[data-product-tour]").count()){await p.keyboard.press("Escape");await p.waitForTimeout(800)}else break}o.url=p.url().slice(0,80);o.signedIn=!(await p.$('input[type=password]'));
 if(!o.signedIn){await p.screenshot({path:SS+`3195-stg-${app}-login.png`});continue}
 const btns=await p.$$eval('button',e=>e.map(x=>(x.getAttribute('aria-label')||'').trim()).filter(a=>/help/i.test(a)));o.helpButtons=btns;
 const h=p.locator('button[aria-label*="help" i]').first();if(!(await h.count())){o.help='none';await p.screenshot({path:SS+`3195-stg-${app}-nohelp.png`});continue}
 await h.click({timeout:10000});await p.waitForTimeout(900);
 o.menu=(await p.locator('[role=menu]').allInnerTexts()).map(t=>t.replace(/\s+/g,' | '));
 await p.screenshot({path:SS+`3195-stg-${app}-click.png`});
 const gi=p.getByRole('menuitem',{name:/get help/i});if(await gi.count()){o.getHelpDisabled=await gi.first().evaluate(e=>e.getAttribute('aria-disabled')||e.disabled||null);o.getHelpText=(await gi.first().innerText()).replace(/\s+/g,' ');await gi.first().click().catch(()=>{});await p.waitForTimeout(800);await p.screenshot({path:SS+`3195-stg-${app}-spinner.png`})}
 await p.waitForTimeout(8000);const f=p.frames().find(x=>x.url().includes('/embed/help/app'));
 o.widget=f?(await f.locator('body').innerText()).replace(/\s+/g,' ').slice(0,160):'no widget';
 if(f){await f.getByText(/^Tickets$/).first().click().catch(()=>{});await p.waitForTimeout(2500);o.ticketsTab=(await f.locator('body').innerText()).replace(/\s+/g,' ').slice(0,200);await f.getByText(/^Home$/).first().click().catch(()=>{});await p.waitForTimeout(800)}
 await p.screenshot({path:SS+`3195-stg-${app}-widget.png`});
 o.token=net.filter(n=>/widget-token/.test(n.u)).map(n=>n.m+' '+n.s);o.loader=net.filter(n=>/embed\/help\/hw1/.test(n.u)).length;
}catch(e){o.err=e.message.split(String.fromCharCode(10))[0].slice(0,150);await p.screenshot({path:SS+`3195-stg-${app}-err.png`}).catch(()=>{})}}
out.errs=errs.slice(0,10);console.log(JSON.stringify(out,null,1));await b.close()})().catch(e=>{console.error('ERR',e.message);process.exit(1)});
