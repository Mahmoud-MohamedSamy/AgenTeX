const path=require('path'),os=require('os');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';const {chromium}=require(path.join(P,'node_modules/playwright-core'));const {openHelp,SS}=require('./uihelp');
(async()=>{const b=await chromium.launch({channel:'msedge',headless:false,args:['--auto-accept-this-tab-capture','--auto-select-desktop-capture-source=Entire screen','--use-fake-ui-for-media-stream']});
const ctx=await b.newContext({viewport:{width:1440,height:860},storageState:path.join(os.tmpdir(),'qa-tavi-tokens','r30-ui-ndc-staging-owner.json')});const p=await ctx.newPage();globalThis.PG=p;const o={};
const errs=[];p.on('console',m=>{if(/screen|capture|display|permission/i.test(m.text()))errs.push(m.text().slice(0,150))});
const f=await openHelp(p,'https://staging-crm.taviportal.com');await f.getByText(/^Tickets$/).first().click();await p.waitForTimeout(2000);await f.getByText(/Submit a ticket/i).first().click();await p.waitForTimeout(2500);
await f.getByRole('button',{name:/Add a screenshot/i}).click();await p.waitForTimeout(6000);
o.after=(await f.locator('body').innerText()).match(/Attach files.*?(?=Include page errors|Page errors|Screenshots and)/s)?.[0]?.replace(/\s+/g,' ');o.imgs=await f.$$eval('img',e=>e.map(x=>x.alt+' '+x.naturalWidth+'x'+x.naturalHeight).filter(x=>!/^ 0x0/.test(x)));
await p.screenshot({path:SS+'3197-04-stg-crm-screenshot.png'});o.errs=errs;
await ctx.storageState({path:path.join(os.tmpdir(),'qa-tavi-tokens','r30-ui-ndc-staging-owner.json')});await b.close();console.log(JSON.stringify(o,null,1))})().catch(async e=>{await globalThis.PG?.screenshot({path:SS+'u11-err.png'}).catch(()=>{});console.error('ERR',e.message.split('\n')[0]);process.exit(1)});
