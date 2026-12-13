const {open,openHelp,SS,red,saveState}=require('./uihelp');const fs=require('fs'),path=require('path');
const L=s=>fs.appendFileSync(path.resolve(__dirname,'../ledger.md'),`- ${new Date().toISOString().slice(0,19)} ${s}\n`);
(async()=>{const {b,p}=await open('ndc-staging-owner');globalThis.PG=p;globalThis.PG=p;const o={};let seen=null;const resps=[];
p.on('response',async r=>{if(/submissions/.test(r.url())){let t='';try{t=(await r.text()).slice(0,200)}catch{}resps.push(r.status()+' '+t)}});
await p.route(/\/submissions\?/,async r=>{const b=JSON.parse(r.request().postData()||'{}');seen=JSON.parse(JSON.stringify(b.host_reported||null));
 b.host_reported={...(b.host_reported||{}),tenant_id:'a7a7a7a7-0000-0000-0000-0000000000ff',workspace:{id:'a7a7a7a7-0000-0000-0000-0000000000ff',name:'QA RT Fake Co'},company:'QA RT Fake Co',org:{id:'fake',name:'QA RT Fake Co'},user:{email:'fake@example.com'},app:'vault',page_path:'/qa-rt-fake'};
 await r.continue({postData:JSON.stringify(b)})});
const f=await openHelp(p,'https://staging-crm.taviportal.com',{path:'/?q=secret123#partX'});
await f.getByText(/^Tickets$/).first().click();await p.waitForTimeout(2000);await f.getByText(/Submit a ticket/i).first().click();await p.waitForTimeout(2500);
// 3189-06 in the widget form
await f.locator('input[name=subject]').pressSequentially('reset password',{delay:50});await f.locator('textarea[name=description]').fill('QA RT 3189-06 keep me');await f.locator('select[name=priority]').selectOption({index:2});await p.waitForTimeout(4000);
o.rows=await f.$$eval('[class*=suggestions__row]',e=>e.map(x=>x.innerText.split('\n')[0]));await p.screenshot({path:SS+'3189-06-live-widget-crm-rows.png'});
const before=await f.$$eval('input[name=subject],textarea,select',e=>e.map(x=>x.value));
if(o.rows.length){await f.locator('[class*=suggestions__row]').first().click();await p.waitForTimeout(3500);await p.screenshot({path:SS+'3189-06-live-widget-crm-overlay.png'});
 o.overlay=await f.evaluate(()=>{const x=document.querySelector('[class*=suggested]');return x?(x.getAttribute('role')||'')+' | '+x.innerText.slice(0,90).replace(/\s+/g,' '):'none'});
 o.overlayButtons=await f.$$eval('[class*=suggested] button',e=>e.map(x=>(x.getAttribute('aria-label')||x.innerText).trim()));
 await f.getByRole('button',{name:/Back to your ticket/i}).click();await p.waitForTimeout(1500)}
const after=await f.$$eval('input[name=subject],textarea,select',e=>e.map(x=>x.value));o.kept=JSON.stringify(before)===JSON.stringify(after)?'all kept':'CHANGED '+JSON.stringify([before,after]);
await f.locator('input[name=subject]').fill('QA RT context crm fake-tenant');
await f.getByRole('button',{name:/^Submit$/}).click();for(let i=0;i<40;i++){await p.waitForTimeout(1000);if(/We got your ticket/.test(await f.locator('body').innerText()))break}
o.result=(await f.locator('body').innerText()).replace(/\s+/g,' ').slice(0,120);o.hostReportedSent=red(JSON.stringify(seen)).slice(0,600);o.resps=resps;
L('LIVE desk (from NDC-Staging crm Help): ticket "QA RT context crm fake-tenant" — DELETE');
console.log(JSON.stringify(o,null,1));await saveState(p.context());await b.close()})().catch(async e=>{await globalThis.PG?.screenshot({path:SS+'u8-err.png'}).catch(()=>{});console.error('ERR',e.message.split(String.fromCharCode(10)).slice(0,4).join(' | '));process.exit(1)});
