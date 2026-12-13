// prelude: open portal, define Z(method, path, body) for internal API
await page.goto('https://desk.zoho.com/agent/qaanywarehw/qa-anyware-hw/tickets',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await sleep(14000);
const Z=(m,p,b)=>page.evaluate(async([m,p,b])=>{const c=(document.cookie.match(/crmcsr=([^;]+)/)||[])[1];const r=await fetch('/supportapi/zd/qaanywarehw/api/v1/'+p+(p.includes('?')?'&':'?')+'orgId=949796069',{method:m,headers:{'X-ZCSRF-TOKEN':'crmcsrfparam='+c,'orgId':'949796069','Content-Type':'application/json'},body:b?JSON.stringify(b):undefined});const t=await r.text();let j=null;try{j=JSON.parse(t)}catch(e){}return{s:r.status,j,t:t.slice(0,1500)}},[m,p,b]);
const o={r:[]};const D='1467971000000006907',MM='1467971000000139001',A1='1467971000000471001';
const crit={fieldConditions:[{fieldModule:'tickets',fieldName:'Subject',condition:'starts with',value:['QA HWA RR']}],pattern:'1'};
for(const at of ['AGENT','AGENTS','TEAM','LOAD_BALANCED','LOAD_BALANCE','SEQUENTIAL_ASSIGNMENT','SKILL_BASED','LEAST_LOADED','BALANCED','EQUAL','TICKET_COUNT','ROUNDROBIN','RR','SKILLS']){
 const r=await Z('POST','roundRobinRules',{name:'QA HWA RR',departmentId:D,executeOn:['CREATE'],status:'ACTIVE',targets:[{criteria:crit,agentIds:[MM,A1],assignmentType:at}]});
 o.r.push(at+' -> '+r.s+' '+r.t.slice(0,200));if(r.s<300){o.ok=at;o.resp=r.t.slice(0,600);ledger('RR rule "QA HWA RR" created (assignmentType '+at+') — DELETE');break}}
const rl=await Z('GET','roundRobinRules?departmentId='+D);o.list=rl.t.slice(0,800);return o;
