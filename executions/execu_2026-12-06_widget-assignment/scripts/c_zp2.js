// Create the Desk portal on the new trial (user approved 7 Dec). node c_zp2.js <state> <company> <portal> <phone>. Phone is never written to disk or printed.
const path=require('path'),fs=require('fs');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';const {chromium}=require(path.join(P,'node_modules/playwright-core'));
const [st,company,portal,phone]=process.argv.slice(2);const RUN=path.resolve(__dirname,'..');
(async()=>{const b=await chromium.launch({headless:false,channel:'msedge'});const ctx=await b.newContext({storageState:st,viewport:{width:1600,height:900}});const page=await ctx.newPage();
await page.goto('https://desk.zoho.com/agent/',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await page.waitForSelector('input[name=company]',{timeout:60000});
await page.fill('input[name=company]',company);await page.fill('input[name=portalUrl]','');await page.fill('input[name=portalUrl]',portal);await page.fill('input[name=phone_Number]',phone.replace(/^0/,''));
await page.waitForTimeout(2500);const err1=(await page.innerText('body')).match(/(already|not available|invalid|taken)[^\n]{0,80}/i);
await page.screenshot({path:RUN+'/evidence/Z/zp2-filled.png'});
if(err1){console.log('form message:',err1[0]);await b.close();return}
{const btn=page.getByRole('button',{name:/Create Your Zoho Desk Account/i});if(await btn.count()){await btn.first().click({timeout:10000}).catch(async()=>{await page.mouse.click(370,837)})}else{await page.mouse.click(370,837)}}
for(let k=0;k<90;k++){await page.waitForTimeout(2000);const u=page.url();if(new RegExp('/agent/'+portal,'i').test(u)&&k>3)break;const t=await page.innerText('body').catch(()=>'');const m=t.match(/(already|not available|invalid|taken|error)[^\n]{0,80}/i);if(m&&k>2){console.log('message:',m[0]);break}}
await page.waitForTimeout(8000);await page.screenshot({path:RUN+'/evidence/Z/zp2-after.png'});await ctx.storageState({path:st.replace('.json','-portal.json')});
console.log(JSON.stringify({url:page.url().replace(/[?#].*/,''),title:await page.title()}));
fs.appendFileSync(RUN+'/ledger.md',`- ${new Date().toISOString().slice(0,19)} LANE C ZOHO NEW TRIAL: Desk portal "${portal}" created (company "${company}", user approved 7 Dec, phone given by user, not stored) — trial portal, keep\n`);
await b.close()})().catch(e=>{console.error('ERR',e.message.split('\n')[0]);process.exit(1)});
