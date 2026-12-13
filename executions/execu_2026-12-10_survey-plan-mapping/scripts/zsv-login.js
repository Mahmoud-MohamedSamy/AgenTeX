// node zsv-login.js <line> <outState> : sign in with line N of "ZOHO Accounts 12-6-2026.txt", open Zoho Survey (read only), save state. Prints no secret.
const fs=require('fs'),path=require('path');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';
const L=fs.readFileSync(P+'/docs/Credentials/ZOHO Accounts 12-6-2026.txt','utf8').split(/\r?\n/);const n=+process.argv[2];
const rest=L[n].replace(/^[^:]*:\s*/,'').trim().split(/\s+/);const user=rest[0],pw=rest.slice(1).join(' ');
const {chromium}=require(path.join(P,'node_modules/playwright-core'));
(async()=>{const out=process.argv[3];const b=await chromium.launch({headless:false,channel:'msedge',args:['--disable-http2']});const ctx=await b.newContext({viewport:{width:1600,height:900}});const page=await ctx.newPage();
 await page.goto('https://accounts.zoho.com/signin?servicename=ZohoSurvey&serviceurl=https://survey.zoho.com/',{waitUntil:'domcontentloaded',timeout:90000});
 await page.fill('#login_id',user);await page.click('#nextbtn');await page.waitForSelector('#password',{state:'visible',timeout:30000});await page.fill('#password',pw);await page.click('#nextbtn');
 for(let k=0;k<60;k++){await page.waitForTimeout(1000);const u=page.url();const t=await page.innerText('body').catch(()=>'');
  if(/incorrect password|invalid password/i.test(t)){console.log('login refused');await b.close();process.exit(2)}
  const s=page.locator('text=/Remind me later|Skip for now|I understand|Not now/i');if(await s.count())await s.first().click().catch(()=>{});
  if(/survey\.zoho\.com|accounts\.zoho\.com\/home|myaccount/.test(u))break}
 if(!/survey\.zoho\.com/.test(page.url()))await page.goto('https://survey.zoho.com/',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});
 await page.waitForTimeout(15000);
 console.log('landing',page.url().replace(/[?].*$/,'').slice(0,120),'|',(await page.title()).slice(0,60));
 console.log((await page.innerText('body').catch(()=>'')).replace(/\s+/g,' ').slice(0,700));
 await page.screenshot({path:out+'.png'});await ctx.storageState({path:out});await b.close();})().catch(e=>{console.error('ERR',e.message.split('\n')[0]);process.exit(1)});
