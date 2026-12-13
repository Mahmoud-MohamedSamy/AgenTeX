// prelude: open portal, define Z(method, path, body) for internal API
await page.goto('https://desk.zoho.com/agent/qaanywarehw/qa-anyware-hw/tickets',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await sleep(14000);
const Z=(m,p,b)=>page.evaluate(async([m,p,b])=>{const c=(document.cookie.match(/crmcsr=([^;]+)/)||[])[1];const r=await fetch('/supportapi/zd/qaanywarehw/api/v1/'+p+(p.includes('?')?'&':'?')+'orgId=949796069',{method:m,headers:{'X-ZCSRF-TOKEN':'crmcsrfparam='+c,'orgId':'949796069','Content-Type':'application/json'},body:b?JSON.stringify(b):undefined});const t=await r.text();let j=null;try{j=JSON.parse(t)}catch(e){}return{s:r.status,j,t:t.slice(0,1500)}},[m,p,b]);
const o={url:page.url().replace(/[?#].*/,'')};
const d=await Z('GET','departments');o.depts=d.s+' '+(d.j?.data||[]).map(x=>x.id+' '+x.name+' en='+x.isEnabled).join(' | ');
const a=await Z('GET','agents?limit=50');o.agents=a.s+' '+(a.j?.data||[]).map(x=>x.id+' '+x.name+' '+x.status+' role='+(x.roleId||'')+' depts='+(x.associatedDepartmentIds||[]).length).join(' | ');
return o;
