eval(fs.readFileSync(path.join(RUN,"scripts/lib3194.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};const S0=st();const e=r=>r.s+' '+(r.j?.error?.code||'')+' '+JSON.stringify(r.j?.error?.details||r.j?.error?.message||'').slice(0,200);
let ok=false;for(const b of [{address:X}]){const r=await WT('POST',`/desk/tickets/${S0.tguest}/cc`,b);o['cc '+Object.keys(b)[0]]=e(r)+(r.s<300?' OK '+mask(JSON.stringify(r.j?.data)).slice(0,200):'');if(r.s<300){ok=true;ledger('STG: CC '+X+' added on guest ticket (deleted with ticket)');break}}
const cc=await WT('GET',`/desk/tickets/${S0.tguest}/cc`);o.ccList=cc.s+' '+mask(JSON.stringify(cc.j?.data)).slice(0,300);
for(const [k,c] of [['A',{sub:'qa-rt-u1',tenant:T1,last_name:'QA RT User A'}],['D',{sub:T1+':qa-rt-same',tenant:T1,last_name:'QA RT User D'}]]){const s=await login(S0.key,c);
 const l=await hcApi(s,'GET','tickets?limit=20&tab=cc');const m=await hcApi(s,'GET','tickets?limit=20');o[k+'_cc_tab']=JSON.stringify(arr(l.j?.data?.tickets).map(t=>'#'+t.number))+' counts='+JSON.stringify(m.j?.data?.counts);o[k+'_opens_cc_ticket']=(await hcApi(s,'GET','tickets/'+S0.tguest)).s}
return o;
