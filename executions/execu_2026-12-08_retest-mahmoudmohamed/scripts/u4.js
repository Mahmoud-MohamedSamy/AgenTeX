const {open,openHelp,SS}=require('./uihelp');
(async()=>{const {b,p,net,errs}=await open('ndc-staging-owner');const o={};
const f=await openHelp(p,'https://staging-crm.taviportal.com');o.f=!!f;
await f.getByText(/^Tickets$/).first().click();await p.waitForTimeout(2000);await f.getByText(/Submit a ticket/i).first().click();await p.waitForTimeout(3000);
o.form1=(await f.locator('body').innerText()).replace(/\s+/g,' ').slice(0,700);
o.controls=await f.$$eval('input,textarea,select,button,[role=combobox]',e=>e.map(x=>[x.tagName,x.name||'',x.type||'',(x.getAttribute('aria-label')||x.innerText||x.placeholder||'').trim().slice(0,30)]).slice(0,40));
await p.screenshot({path:SS+'3197-stg-crm-form.png'});
console.log(JSON.stringify(o,null,1));await b.close()})().catch(e=>{console.error('ERR',e.message);process.exit(1)});
