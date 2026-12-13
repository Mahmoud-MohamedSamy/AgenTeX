// one sign-in to the staging Omnichannel staff console as the staging owner; saves state; logs API calls. node o1.js
const {open,SS,red}=require('./uihelp');const fs=require('fs'),path=require('path'),os=require('os');
const ROOT=path.resolve(__dirname,'../../..');
const L=s=>fs.appendFileSync(path.resolve(__dirname,'../ledger.md'),`- ${new Date().toISOString().slice(0,19)} ${s}\n`);
(async()=>{const {b,ctx,p,errs}=await open(process.env.ACCT||'ndc-staging-owner');const api=[];
p.on('response',r=>{const u=r.url();if(/\/api\/v1\//.test(u)&&!/\/iam\/auth/.test(u))api.push(r.status()+' '+r.request().method()+' '+u.replace(/^https:\/\/([^/]+)\/api\/v1/,'$1 ').replace(/\?.*/,''))});
await p.goto('https://staging-omnichannel.taviportal.com/',{waitUntil:'domcontentloaded',timeout:90000});await p.waitForTimeout(8000);
const o={url0:p.url()};
if(await p.locator('input[type=password]').count()){
 const rows=fs.readFileSync(path.join(ROOT,'docs/Credentials/TAVI Desk Credentials.csv'),'utf8').split(/\r?\n/).slice(1).filter(Boolean).map(l=>l.split(','));
 const r=rows.find(x=>x[0]===(process.env.ACCT||'ndc-staging-owner'));const email=r[1].trim(),pw=r.slice(2).join(',').trim();
 const em=p.locator('input[type=email],input[name=email],input[autocomplete=username]').first();await em.fill(email);
 await p.locator('input[type=password]').first().fill(pw);
 await p.getByRole('button',{name:/sign in|log in|continue/i}).first().click();
 L('STG: one browser sign-in as '+(process.env.ACCT||'ndc-staging-owner')+' on staging-omnichannel.taviportal.com (operator cases)');o.signedIn=true;
 for(let i=0;i<30;i++){await p.waitForTimeout(1000);if(!(await p.locator('input[type=password]').count()))break}
 await p.waitForTimeout(8000)}
o.url=p.url();o.text=(await p.locator('body').innerText()).replace(/\s+/g,' ').replace(/[\w.+-]+@[\w.-]+/g,'<email>').slice(0,700);
await p.screenshot({path:SS+'o1-omni-home.png'});
await ctx.storageState({path:path.join(os.tmpdir(),'qa-tavi-tokens','r30-ui-'+(process.env.ACCT||'ndc-staging-owner')+'.json')});
o.api=[...new Set(api)].slice(0,80);o.errs=errs.slice(0,5);console.log(red(JSON.stringify(o,null,1)));await b.close()})().catch(e=>{console.error('ERR',e.message.split('\n')[0]);process.exit(1)});
