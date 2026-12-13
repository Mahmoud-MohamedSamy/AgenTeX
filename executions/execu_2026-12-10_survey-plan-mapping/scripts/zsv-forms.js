// Read-only: open forms (no save) in Portal Setup, screenshot + dump. Closes with Escape.
const path=require('path'),fs=require('fs');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';const R=P+'/executions/execu_2026-12-10_survey-plan-mapping';
const {chromium}=require(path.join(P,'node_modules/playwright-core'));
(async()=>{const b=await chromium.launch({headless:false,channel:'msedge',args:['--disable-http2']});
 const ctx=await b.newContext({viewport:{width:1600,height:1000},storageState:R+'/zsv-state.json'});const page=await ctx.newPage();
 await page.goto('https://survey.zoho.com/survey/newui#/portal/950309646/setup',{waitUntil:'domcontentloaded',timeout:120000});await page.waitForTimeout(15000);
 const clickT=async(t,n=0)=>{const bx=await page.getByText(t,{exact:true}).nth(n).boundingBox();if(!bx){console.log('nobox',t);return false}await page.mouse.click(bx.x+bx.width/2,bx.y+bx.height/2);await page.waitForTimeout(5000);return true};
 const snap=async n=>{await page.screenshot({path:R+'/shots/'+n+'.png'});const t=(await page.innerText('body')).replace(/[ \t]+/g,' ').replace(/\n\s*\n+/g,'\n');fs.writeFileSync(R+'/shots/'+n+'.txt',t);console.log('=== '+n)};
 await clickT('Roles and Permissions');await page.mouse.click(1225,149);await page.waitForTimeout(4000);await snap('form-new-role');
 // open each select-like control in the role form to list options
 const sels=await page.$$('select');console.log('selects',sels.length);
 for(const s of sels){console.log('opts',await s.$$eval('option',o=>o.map(x=>x.textContent.trim()).join(' / ')))}
 await page.keyboard.press('Escape');await page.waitForTimeout(1500);
 if(await page.getByText('CANCEL',{exact:true}).count()){const c=page.getByText('CANCEL',{exact:true});for(let i=0;i<await c.count();i++){const bx=await c.nth(i).boundingBox();if(bx){await page.mouse.click(bx.x+bx.width/2,bx.y+bx.height/2);break}}await page.waitForTimeout(1500)}
 await page.mouse.click(262,580);await page.waitForTimeout(4000);await snap('form-new-department');await page.keyboard.press('Escape');await page.waitForTimeout(1500);
 await page.goto('https://survey.zoho.com/survey/newui#/portal/950309646/setup',{waitUntil:'domcontentloaded'});await page.reload();await page.waitForTimeout(12000);
 await clickT('Department Users');const a=page.getByText('Add Users',{exact:true});for(let i=0;i<await a.count();i++){const bx=await a.nth(i).boundingBox();if(bx&&bx.x>1000){await page.mouse.click(bx.x+bx.width/2,bx.y+bx.height/2);break}}await page.waitForTimeout(4000);await snap('form-dept-add-user');
 await page.keyboard.press('Escape');await b.close()})().catch(e=>{console.error('ERR',e.message.split('\n')[0]);process.exit(1)});
