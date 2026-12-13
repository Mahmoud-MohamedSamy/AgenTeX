eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const G=async id=>(await O('GET','/desk/departments/'+id)).j?.data||{};
const c=await O('POST','/desk/departments',{name:'QA HWA RT8c Dept',agent_user_ids:[]});const D=c.j?.data?.id;if(!D)return c.t.slice(0,300);ledger(`8 Dec D6 retest c: department "QA HWA RT8c Dept" ${D} — DELETE`);
const s='QA HWA RT8c D6 ticket';const b={data:[['subject',s],['department',D],['status','Open'],['email','qa.hwa.guest@example.com']].map(([f,v])=>({field:f,value:enc(v)}))};const r=await O('POST','/modules/'+TM+'/records',b);const id=r.j?.data?.id;ledger(`8 Dec D6 retest c: ticket "${s}" ${id} — DELETE`);
const t0=fl((await O('GET','/modules/'+TM+'/records/'+id)).j.data);o.ticketDept=t0.department===D;o.no=t0.ticket_number;
for(const w of [5,15,30]){await sleep(w*1000);o['count_'+w]=(await G(D)).ticket_count}
const del=await O('DELETE','/desk/departments/'+D);o.deleteDept=del.s+' '+(del.s>=300?del.t.slice(0,250):'');
const t1=await O('GET','/modules/'+TM+'/records/'+id);const tt=t1.j?.data?fl(t1.j.data):{};o.ticketAfter={st:t1.s,dept:tt.department===D?'deleted dept id':String(tt.department).slice(0,8)};
const dt=await O('GET','/desk/tickets/'+id);o.deskTicket=dt.s+' '+JSON.stringify({dep:dt.j?.data?.department_id===D?'deleted dept':dt.j?.data?.department_id,depName:dt.j?.data?.department?.name}).slice(0,200);
o.cleanT=(await O('DELETE','/modules/'+TM+'/records/'+id)).s;if(o.deleteDept.startsWith('4')){o.del2=(await O('DELETE','/desk/departments/'+D+'?transfer_to_department_id=ce1d8a43-07df-4b37-891c-cc8b2eceec6f')).s}
await sleep(2000);const bin=arr((await O('GET','/audit/recycle-bin/items?limit=200')).j?.data);const m=bin.filter(x=>/QA HWA RT8c/.test(JSON.stringify(x)));o.purge=m.length?m.length+':'+(await O('POST','/audit/recycle-bin/delete',{ids:m.map(x=>x.id)})).s:'none';o.gone=(await O('GET','/desk/departments/'+D)).s;
ledger('CLEANUP 8 Dec D6 retest c: '+JSON.stringify(o).slice(0,300));return o;
