eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const TECH='19510fdc-91f3-4a7a-8888-153f1318b765';const X=JSON.parse(fs.readFileSync(RUN+'/out/t1516-ids.json','utf8'));
const r=await O('POST','/desk/assignment-rules',{type:'direct',name:'QA HWA LAG to owner',description:'QA HWA T15 lag check',is_active:true,execute_on:['create'],targets:[{criteria:{conditions:[{field_key:'subject',operator:'contains',value:'QA HWA LAG'}],pattern:'1'},coming_to_department_id:TECH,move_to_department_id:null,assign:{kind:'agent',user_id:U.OWN,team_id:null}}]});
const id=r.j?.data?.id||r.j?.data?.rule?.id;X.rLAG=id;fs.writeFileSync(RUN+'/out/t1516-ids.json',JSON.stringify(X,null,1));ledger('T15/T16: direct rule "QA HWA LAG to owner" '+id+' — DELETE');const t0=Date.now();o.rule=r.s;
o.seq=[];for(let i=1;i<=8;i++){const g=await guest();const s=await submit(g,(await formFor(g,TECH)).fid,'QA HWA LAG '+i,{email:'qa.hwa.guest@example.com','contact.last_name':'QA HWA Guest'});await sleep(4000);const t=await bySubj('QA HWA LAG '+i);
 const a=await O('GET','/desk/tickets/'+t.id+'/activity');const cr=(arr(a.j?.data).length?arr(a.j.data):(a.j?.data?.items||[])).find(e=>e.action==='ticket.created');
 o.seq.push('+'+Math.round((Date.now()-t0)/1000)+'s #'+s.num+' initOwner='+NM(cr?.summary?.initial?.owner_id||cr?.details?.initial?.owner_id));if(i<8)await sleep(16000)}
return o;
