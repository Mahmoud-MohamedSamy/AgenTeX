// node c_zlogin.js <line 1..3> <outState>  Sign in to Zoho with line N of "ZOHO Accounts 12-6-2026.txt" (label: email password). Headed Edge. Prints no secret, only landing URLs.
const fs=require('fs'),path=require('path');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';
const L=fs.readFileSync(P+'/docs/Credentials/ZOHO Accounts 12-6-2026.txt','utf8').split(/\r?\n/);const n=+process.argv[2];
const rest=L[n].replace(/^[^:]*:\s*/,'').trim().split(/\s+/);const user=rest[0],pw=process.env.ZPW||rest.slice(1).join(" ");
console.log('parsed: userLen',user.length,'userHasAt',/@.+\./.test(user),'pwLen',pw.length);
const {chromium}=require(path.join(P,'node_modules/playwright-core'));
(async()=>{const out=process.argv[3];const b=await chromium.launch({headless:false,channel:'msedge'});const ctx=await b.newContext({viewport:{width:1600,height:900}});const page=await ctx.newPage();
 await page.goto('https://accounts.zoho.com/signin',{waitUntil:'domcontentloaded',timeout:90000});
 await page.fill('#login_id',user);await page.click('#nextbtn');await page.waitForSelector('#password',{state:'visible',timeout:30000});await page.fill('#password',pw);await page.click('#nextbtn');
 for(let k=0;k<60;k++){await page.waitForTimeout(1000);const u=page.url();const t=await page.innerText('body').catch(()=>'');
  if(/incorrect password|invalid password/i.test(t)){console.log('login refused');await b.close();process.exit(2)}
  if(/verify|otp|one-time/i.test(t)&&/code/i.test(t)&&k>5){console.log('needs verification code');break}
  const s=page.locator('text=/Remind me later|Skip for now|I understand|Not now/i');if(await s.count())await s.first().click().catch(()=>{});
  if(/accounts\.zoho\.com\/home|myaccount|zoho\.com\/(crm|agent|desk)/.test(u))break}
 await ctx.storageState({path:out});const res={};
 await page.goto('https://desk.zoho.com/agent/qaanywarehwa/anyware-qa/tickets/list/all-cases',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await page.waitForTimeout(15000);
 res.desk={url:page.url().replace(/[?#].*$/,'').slice(0,100),title:(await page.title()).slice(0,60),body:(await page.innerText('body').catch(()=>'')).slice(0,300).replace(/[\w.+-]+@[\w.-]+/g,'<e>')};
 await page.screenshot({path:out+'.desk.png',timeout:90000}).catch(()=>{});await ctx.storageState({path:out});await b.close();console.log(JSON.stringify(res))})().catch(e=>{console.error('ERR',e.message.split('\n')[0]);process.exit(1)});
