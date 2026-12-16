const path=require('path');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';const O=P+'/executions/execu_2026-12-10_survey-plan-mapping/shots/';
const {chromium}=require(path.join(P,'node_modules/playwright-core'));
(async()=>{const b=await chromium.launch({channel:'msedge'});const errs=[];
for(const [w,n] of [[1300,'d'],[390,'m']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///'+P+'/docs/zoho-survey/survey-app-explained-ar.html');await p.waitForTimeout(2500);
for(const s of ['.dg','.mock','.rf'])await p.locator(s).screenshot({path:O+'dg-'+n+s.replace('.','-')+'.png'});
console.log(n,'overflow',await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth));}
console.log('errors',errs);await b.close()})();
