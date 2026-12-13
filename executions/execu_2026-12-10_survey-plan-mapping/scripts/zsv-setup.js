// Read-only: open Portal Setup and click each menu item, dump text + screenshot per item.
const path=require('path'),fs=require('fs');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';const R=P+'/executions/execu_2026-12-10_survey-plan-mapping';
const {chromium}=require(path.join(P,'node_modules/playwright-core'));
const items=[['Portal Users',0],['Sender Email Authentication',0],['Apps and Services',0],['Audit Logs',0],['Department Information',0],['Department Users',0],['Roles and Permissions',0],['Audit Logs',1],['Manage Contacts',0],['Domain Authentication',0],['Hash Algorithm',0]];
(async()=>{const b=await chromium.launch({headless:false,channel:'msedge',args:['--disable-http2']});
 const ctx=await b.newContext({viewport:{width:1600,height:1000},storageState:R+'/zsv-state.json'});const page=await ctx.newPage();
 await page.goto('https://survey.zoho.com/survey/newui#/portal/950309646/setup',{waitUntil:'domcontentloaded',timeout:120000});await page.waitForTimeout(15000);
 let i=0;for(const [txt,nth] of items){i++;try{const l=page.getByText(txt,{exact:true}).nth(nth);const bx=await l.boundingBox();if(!bx){console.log('nobox',txt);continue}
  await page.mouse.click(bx.x+bx.width/2,bx.y+bx.height/2);await page.waitForTimeout(7000);if(await page.getByText('Up for an Upgrade?').count()){console.log('UPGRADE MODAL',txt);await page.keyboard.press('Escape');await page.mouse.click(1059,344);await page.waitForTimeout(1500)}
  const t=(await page.innerText('body')).replace(/[ \t]+/g,' ').replace(/\n\s*\n+/g,'\n');const cut=t.lastIndexOf('single window');
  const name='setup-'+String(i).padStart(2,'0')+'-'+txt.replace(/\W+/g,'-').toLowerCase()+(nth?'-dept':'');
  fs.writeFileSync(R+'/shots/'+name+'.txt',page.url()+'\n'+t);await page.screenshot({path:R+'/shots/'+name+'.png'});
  console.log('=== '+name+' '+page.url().split('#')[1]);console.log((cut>0?t.slice(cut+15):t).slice(0,1800))}catch(e){console.log('ERR',txt,e.message.split('\n')[0])}}
 await b.close()})().catch(e=>{console.error('ERR',e.message.split('\n')[0]);process.exit(1)});
