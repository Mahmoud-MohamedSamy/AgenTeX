// Explore guided flow in the widget (staging CRM, signed in) down to the "no ready answer" panel
const {open,openHelp,SS,saveState}=require('./uihelp');
(async()=>{const {b,p}=await open('ndc-staging-owner');globalThis.PG=p;const o={steps:[]};const f=await openHelp(p,'https://staging-crm.taviportal.com');
const txt=async()=>(await f.locator('body').innerText()).replace(/\s+/g,' ').slice(0,700);
o.home=await txt();
for(let i=0;i<6;i++){const t=await txt();if(/no ready answer|Ask our assistant|Talk to a person/i.test(t)){o.panel=t;break}
 const opts=f.locator('main button, [role=list] button, ul button, a[role=button]').filter({hasNotText:/^(Home|Articles|Tickets|Chat|Community|Back)$/});
 const n=await opts.count();const labels=[];for(let k=0;k<Math.min(n,8);k++)labels.push((await opts.nth(k).innerText()).replace(/\s+/g,' ').slice(0,60));o.steps.push(labels);
 let target=opts.filter({hasText:/none of these|something else|other|still need help|didn.t help|no,|not solved|no$/i});if(!(await target.count()))target=opts;
 await target.first().click();await p.waitForTimeout(2500);await p.screenshot({path:SS+`g7-step${i}.png`})}
await p.screenshot({path:SS+'3191-01-stg-panel.png'});await saveState(p.context());await b.close();console.log(JSON.stringify(o,null,1))})().catch(async e=>{await globalThis.PG?.screenshot({path:SS+'g7-err.png'}).catch(()=>{});console.error('ERR',e.message.split('\n')[0]);process.exit(1)});
