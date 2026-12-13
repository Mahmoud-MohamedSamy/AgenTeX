eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const H={'x-app-key':'salesiq'};const X=JSON.parse(fs.readFileSync(RUN+'/out/t16o-ids.json','utf8'));const o={};
const c=await O('GET','/salesiq/conversations?page_size=100',undefined,H);const cl=arr(c.j?.data).length?arr(c.j.data):(c.j?.data?.items||[]);const mine=cl.filter(x=>x.department_id===X.dept);
o.convs=[];for(const x of mine){const d=await O('DELETE','/salesiq/conversations/'+x.conversation_id,undefined,H);o.convs.push(x.conversation_id.slice(0,8)+':'+d.s+(d.s>=300?' '+d.t.slice(0,120):''))}
let d=await O('DELETE','/salesiq/channels/accounts/'+X.chan,undefined,H);o.channel=d.s+(d.s>=300?' '+d.t.slice(0,200):'');
d=await O('DELETE','/salesiq/departments/'+X.dept,undefined,H);o.dept=d.s+(d.s>=300?' '+d.t.slice(0,200):'');
// verify
const ch=arr((await O('GET','/salesiq/channels',undefined,H)).j?.data);o.chLeft=JSON.stringify(ch).includes(X.chan);
const br=arr((await O('GET','/salesiq/brands',undefined,H)).j?.data);o.brLeft=JSON.stringify(br).includes(X.brand);
const dp=arr((await O('GET','/salesiq/departments',undefined,H)).j?.data);o.dpLeft=JSON.stringify(dp).includes(X.dept);
const c2=await O('GET','/salesiq/conversations?page_size=100',undefined,H);o.convLeft=(arr(c2.j?.data).length?arr(c2.j.data):(c2.j?.data?.items||[])).filter(x=>x.department_id===X.dept).length;
ledger('CLEANUP T16 OMNI part 2: '+JSON.stringify(o));return o;
