const path=require('path');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';const O=P+'/executions/execu_2026-12-10_survey-plan-mapping/shots/';
const {chromium}=require(path.join(P,'node_modules/playwright-core'));
(async()=>{const b=await chromium.launch({channel:'msedge'});const errs=[];
for(const [w,n] of [[1300,'d'],[390,'m']]){const p=await b.newPage({viewport:{width:w,height:950}});p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file:///'+P+'/docs/zoho-survey/survey-app-explained-ar.html');await p.waitForTimeout(5000);
const unclosed=await p.evaluate(()=>{const hs=[...document.querySelectorAll('h2,h3,h4')];return {h2:document.querySelectorAll('h2').length,h3:document.querySelectorAll('h3').length,h4:document.querySelectorAll('h4').length,rawH4close:(document.body.innerHTML.match(/<\/h4>/g)||[]).length}});
console.log(n,'svgs',await p.locator('.mm svg').count(),'overflow',await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),unclosed);
await p.locator('#zoho').scrollIntoViewIfNeeded();await p.screenshot({path:O+'merged-'+n+'-part2.png'});
await p.locator('#z-builder').scrollIntoViewIfNeeded();await p.screenshot({path:O+'merged-'+n+'-builder.png'});}
console.log('errors',errs);await b.close()})();
