// prelude: open portal, define Z(method, path, body) for internal API
await page.goto('https://desk.zoho.com/agent/qaanywarehw/qa-anyware-hw/tickets',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await sleep(14000);
const Z=(m,p,b)=>page.evaluate(async([m,p,b])=>{const c=(document.cookie.match(/crmcsr=([^;]+)/)||[])[1];const r=await fetch('/supportapi/zd/qaanywarehw/api/v1/'+p+(p.includes('?')?'&':'?')+'orgId=949796069',{method:m,headers:{'X-ZCSRF-TOKEN':'crmcsrfparam='+c,'orgId':'949796069','Content-Type':'application/json'},body:b?JSON.stringify(b):undefined});const t=await r.text();let j=null;try{j=JSON.parse(t)}catch(e){}return{s:r.status,j,t:t.slice(0,1500)}},[m,p,b]);
const o={};const D='1467971000000006907',MM='1467971000000139001';const ids=JSON.parse(fs.readFileSync(RUN+'/out/z-ids.json','utf8'));
const st=await Z('GET','skillTypes?departmentId='+D);o.stGet=st.s+' '+st.t.slice(0,200);
const stc=await Z('POST','skillTypes',{name:'QA HWA Type',departmentId:D});o.stPost=stc.s+' '+stc.t.slice(0,250);
let stId=stc.j?.id||stc.j?.skillTypeId;if(!stId){const st2=await Z('GET','skillTypes?departmentId='+D);stId=(st2.j?.data||[]).find(x=>/QA HWA/.test(x.name||x.skillTypeName))?.id}
if(stId){ids.skillType=stId;ledger('skill type "QA HWA Type" '+stId+' — DELETE')}
const sk=await Z('POST','skills',{name:'QA HWA SkillX',skillTypeId:stId,agentIds:[MM],status:'ACTIVE',criteria:{fieldConditions:[{fieldModule:'tickets',fieldName:'Subject',condition:'contains',value:['SKILLX']}],pattern:'1'}});o.skPost=sk.s+' '+sk.t.slice(0,300);
const skl=await Z('GET','skills?departmentId='+D);const s=(skl.j?.data||[]).find(x=>/QA HWA/.test(x.name));o.skill=s&&JSON.stringify(s).slice(0,300);if(s){ids.skill=s.id;ledger('skill "QA HWA SkillX" '+s.id+' (criteria subject contains SKILLX, agent MM) — DELETE')}
fs.writeFileSync(RUN+'/out/z-ids.json',JSON.stringify(ids));return o;
