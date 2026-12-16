const path=require('path');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';
const {chromium}=require(path.join(P,'node_modules/playwright-core'));
(async()=>{const b=await chromium.launch({channel:'msedge'});const errs=[];
for(const [w,h,n] of [[1300,1000,'ar-desk'],[390,850,'ar-phone']]){const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///'+P+'/docs/zoho-survey/survey-app-explained-ar.html');await p.waitForTimeout(2500);
await p.screenshot({path:P+'/executions/execu_2026-12-10_survey-plan-mapping/shots/'+n+'-top.png'});
await p.locator('#screens').scrollIntoViewIfNeeded();await p.screenshot({path:P+'/executions/execu_2026-12-10_survey-plan-mapping/shots/'+n+'-scr.png'});
console.log(n,'cards',await p.locator('.scr').count(),'qt',await p.locator('.qt div').count(),'overflow',await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth));}
console.log('errors',errs);await b.close()})();
