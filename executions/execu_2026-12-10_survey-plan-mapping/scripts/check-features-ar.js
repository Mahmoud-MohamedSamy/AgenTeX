const path=require('path');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';const O=P+'/executions/execu_2026-12-10_survey-plan-mapping/shots/';
const {chromium}=require(path.join(P,'node_modules/playwright-core'));
(async()=>{const b=await chromium.launch({channel:'msedge'});const errs=[];
for(const [w,n] of [[1300,'d'],[390,'m']]){const p=await b.newPage({viewport:{width:w,height:950}});p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file:///'+P+'/docs/zoho-survey/zoho-survey-features-ar.html');await p.waitForTimeout(4500);
console.log(n,'svgs',await p.locator('.mm svg').count(),'overflow',await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),'h2',await p.locator('h2').count());
await p.screenshot({path:O+'feat-ar-'+n+'-top.png'});
await p.locator('#builder').scrollIntoViewIfNeeded();await p.screenshot({path:O+'feat-ar-'+n+'-builder.png'});
await p.locator('#respondent').scrollIntoViewIfNeeded();await p.screenshot({path:O+'feat-ar-'+n+'-flow.png'});}
console.log('errors',errs);await b.close()})();
