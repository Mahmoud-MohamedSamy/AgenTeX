const VO='ff2611f5-4c5b-4cd2-8853-dd8767f401b6';const o={};
const a=await api('desk','GET',`/desk/departments/${VO}/agents?limit=200`);o.agents=L(a.j?.data).map(x=>(x.display_name||x.name||'')+' '+(x.user_id||x.id||'').slice(0,8));
o.empty=(await api('desk','PUT',`/desk/departments/${VO}/agents`,{agent_user_ids:[]})).s;
const d=await api('desk','DELETE',`/desk/departments/${VO}`);o.del=d.s<300?d.s:d.s+' '+E(d).slice(0,200);
o.after=(await api('desk','GET',`/desk/departments/${VO}`)).s;log(JSON.stringify(o));led('6 Dec cleanup: QA RT26 VO Dept '+JSON.stringify(o));
