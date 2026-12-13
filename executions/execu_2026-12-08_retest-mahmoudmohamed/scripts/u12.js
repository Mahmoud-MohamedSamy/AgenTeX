const {open,openHelp,SS,saveState}=require('./uihelp');
(async()=>{const {b,p}=await open('ndc-staging-owner',{scheme:'dark'});globalThis.PG=p;const o={};const f=await openHelp(p,'https://staging-crm.taviportal.com');
await f.getByText(/^Tickets$/).first().click();await p.waitForTimeout(2000);await f.getByText(/Submit a ticket/i).first().click();await p.waitForTimeout(2500);
o.screenshotButton=await f.getByRole('button',{name:/Add a screenshot/i}).count();o.pageErrorsButton=await f.getByRole('button',{name:/page errors/i}).count();
await p.screenshot({path:SS+'3197-09-stg-crm-screenshot-off.png'});await saveState(p.context());await b.close();console.log(JSON.stringify(o))})().catch(e=>{console.error('ERR',e.message.split('\n')[0]);process.exit(1)});
