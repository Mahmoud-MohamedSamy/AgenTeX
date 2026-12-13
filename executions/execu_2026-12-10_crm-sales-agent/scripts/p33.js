const x=require('./sa.js');(async()=>{const AG=x.AG,O=x.own,P=x.st.principal,E=r=>r.s+(r.s>=300?'('+(r.j?.error?.code||'')+')':'');
const owned=[x.st.leads[0],x.st.leads[1],x.st.leads[5]].filter(Boolean);
const d=await O('DELETE','/agents/'+AG);x.ledger('AGENT DELETED (K4) '+E(d));await x.sleep(8000);
const st=(await O('GET','/agents/sales/status')).j.data;const ow={};for(const id of owned)ow[id.slice(0,8)]=(await x.ownerOf(id))===P?'still agent':'changed';
const rb=await O('GET','/audit/recycle-bin/items?limit=50');const it=x.arr(rb.j?.data?.items||rb.j?.data).find(z=>JSON.stringify(z).includes(AG)||/QA SA Sales Agent/.test(JSON.stringify(z)));
x.res('K4','Pass/Info'.split('/')[st.agent_id?1:0],'DELETE /agents/{id} '+E(d)+'; status agent_id '+st.agent_id+' deployed '+st.deployed+'; agent-owned leads owner after delete: '+JSON.stringify(ow)+'; in Recycle Bin: '+!!it);
if(!it){console.log('no bin item',rb.s,rb.t.slice(0,400));return;}
const rs=await O('POST','/audit/recycle-bin/restore',{ids:[it.id]});await x.sleep(10000);const st2=(await O('GET','/agents/sales/status')).j.data;const ag=await O('GET','/agents/'+AG);x.ledger('agent restored from Recycle Bin (K5) '+E(rs));
x.res('K5',st2.agent_id===AG?'Pass':'Fail','restore '+E(rs)+' -> status agent_id '+(st2.agent_id===AG?'same id':st2.agent_id)+', deployed '+st2.deployed+', paused '+st2.paused+'; GET agent '+E(ag)+' v'+ag.j?.data?.deployed_version_no+' principal '+(ag.j?.data?.principal_user_id===P?'same':ag.j?.data?.principal_user_id));
const acts=x.arr((await O('GET','/agents/'+AG+'/sales/activities')).j?.data?.activities).slice(0,4).map(z=>z.type);console.log('recent acts',acts.join(','));
})();
