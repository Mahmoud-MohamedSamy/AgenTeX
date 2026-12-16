const path=require('path');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';const O=P+'/executions/execu_2026-12-10_survey-plan-mapping/shots/';
const {chromium}=require(path.join(P,'node_modules/playwright-core'));
(async()=>{const b=await chromium.launch({channel:'msedge'});const errs=[];
for(const [w,n] of [[1300,'d'],[390,'m']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file:///'+P+'/docs/zoho-survey/survey-app-explained-ar.html');await p.waitForTimeout(5000);
console.log(n,'svgs',await p.locator('.mm svg').count(),'overflow',await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
const mm=p.locator('.mm');for(let i=0;i<await mm.count();i++)await mm.nth(i).screenshot({path:O+'en-g'+i+'-'+n+'.png'});
await p.locator('.mock').screenshot({path:O+'en-mock-'+n+'.png'});}
console.log('errors',errs);await b.close()})();
