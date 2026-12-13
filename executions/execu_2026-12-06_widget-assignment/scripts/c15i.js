eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const TECH='19510fdc-91f3-4a7a-8888-153f1318b765';const T0=Date.parse('2026-12-07T13:04:56Z');
const R=async f=>{for(let i=0;i<4;i++){try{return await f()}catch(e){await sleep(5000)}}return null};
const init=async t=>{const a=await R(()=>O('GET','/desk/tickets/'+t.id+'/activity'));const cr=(arr(a?.j?.data).length?arr(a.j.data):(a?.j?.data?.items||[])).find(e=>e.action==='ticket.created');return NM(cr?.summary?.initial?.owner_id||cr?.details?.initial?.owner_id)};
o.seq=[];const t1=await R(()=>bySubj('QA HWA LAG 1'));if(t1)o.seq.push('#'+t1.ticket_number+' (8s) initOwner='+await init(t1));
for(let i=2;i<=8;i++){const ts=Date.now();const s=await R(async()=>{const g=await guest();return submit(g,(await formFor(g,TECH)).fid,'QA HWA LAG '+i,{email:'qa.hwa.guest@example.com','contact.last_name':'QA HWA Guest'})});await sleep(4000);const t=await R(()=>bySubj('QA HWA LAG '+i));
 o.seq.push('+'+Math.round((ts-T0)/1000)+'s #'+(s?.num)+' initOwner='+(t?await init(t):'?'));if(i<8)await sleep(15000)}
return o;
