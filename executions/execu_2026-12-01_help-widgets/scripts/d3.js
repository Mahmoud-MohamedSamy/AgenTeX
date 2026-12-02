eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const SEC=JSON.parse(fs.readFileSync(FR+'/qa-secret.json','utf8')).cur;const O=P('owner');const o={};
const org=n=>({id:`11111111-2222-4333-8444-5555555555${String(n).padStart(2,'0')}`,name:'QA HW Org '+n});
// D3 open policy
const acc=(await getW(O)).config.access;let r=await putW(O,{},{access:{...acc,policy:'open'}});o.D3_set=r.s+' '+(r.err||'');
let ws=(await wsession(KEYS.qa)).j.data.session;o.D3_login=reason(await jwtLogin(KEYS.qa,ws,sign(claims({sub:'qa-u2',email:'qa.hw.u2@example.com',org:org(2)}),SEC)));
// D4 defaults chat+community off
r=await putW(O,{},{access:{policy:'open',default_capabilities:{...acc.default_capabilities,chat:false,community:false}}});o.D4_set=r.s+' '+(r.err||'');
o.D4_login=reason(await jwtLogin(KEYS.qa,ws,sign(claims({sub:'qa-u3',email:'qa.hw.u3@example.com',org:org(3)}),SEC)));
let rows=arr((await O('GET',WB+'/workspaces?offset=0&limit=50')).j?.data);o.rows=rows.map(x=>[x.name,x.status,x.capabilities&&Object.entries(x.capabilities).filter(([k,v])=>!v).map(([k])=>k).join('/')]);
// back to listed
r=await putW(O,{},{access:{policy:'listed',default_capabilities:acc.default_capabilities}});o.backListed=r.s;
// D5 add workspace
const add=async(id,name)=>{const x=await O('POST',WB+'/workspaces',{workspace_id:id,name});return x.s+' '+(x.s<300?'ok '+x.j?.data?.status:JSON.stringify(x.j?.error).slice(0,250))};
o.D5_valid=await add(org(4).id,'QA HW Org 4 added');o.D5_invalid=await add('not-a-uuid','x');o.D5_zero=await add('00000000-0000-0000-0000-000000000000','zero');o.D5_emptyName=await add(org(5).id,'');o.D5_dup=await add(org(4).id,'again');o.D5_xss=await add(org(6).id,'QA <img src=x onerror=alert(1)>');
// D6 search/filter
const q=async s=>{const x=await O('GET',WB+'/workspaces?'+s);return x.s+' n='+arr(x.j?.data).length+' counts='+JSON.stringify(x.j?.data?.counts)};
o.D6_name=await q('q=Org%204&offset=0&limit=50');o.D6_id=await q('q='+org(4).id+'&offset=0&limit=50');o.D6_on=await q('status=on&offset=0&limit=50');o.D6_off=await q('status=off&offset=0&limit=50');o.D6_limit=await q('offset=0&limit=500');
return o;
