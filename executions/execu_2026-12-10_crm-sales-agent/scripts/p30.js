const x=require('./sa.js');(async()=>{const AG=x.AG,O=x.own,P=x.st.principal,E=r=>r.s+(r.s>=300?'('+(r.j?.error?.code||'')+')':'');const TM='a9d87b62-b704-4c2e-b2d5-1b745d7c2065';
const f=await O('GET',`/modules/${TM}/fields`);const tf=x.arr(f.j?.data).find(z=>(z.field_key||z.key||z.api_name)==='task_type');const opts=JSON.stringify(tf||{}).match(/"(value|label)":"([^"]+)"/g)||[];console.log('task_type opts',opts.slice(0,10).join(' '));
const val=(JSON.stringify(tf||{}).match(/"value":"([^"]+)"/)||[])[1]||'Email';const lead=x.st.leads[x.st.leads.length-1];const due=new Date(Date.now()-86400000).toISOString().slice(0,10);
const tk=await O('POST',`/modules/${TM}/records`,{data:[['subject','Send email'],['status','Not Started'],['owner',P],['due_date',due],['task_type','Email'],['priority','normal'],['task_category','Visits'],['branch','Tahrir'],['related_to',x.L+':'+lead]].map(([a,b])=>({field:a,value:{kind:'string',value:b}})),source:'api'});
const tid=tk.j?.data?.id;console.log('task',E(tk),x.err(tk).slice(0,200),tid);if(tid){x.ledger('task QA SA Z3 '+tid+' owner agent due '+due);x.st.task=tid;x.save();}
const tow=tid?((await O('GET',`/modules/${TM}/records/${tid}`)).j.data.data.find(q=>q.field==='owner')||{}).value?.value:null;
await x.sleep(60000);const acts=tid?x.arr((await O('GET','/agents/'+AG+'/sales/activities')).j.data.activities).filter(z=>JSON.stringify(z).includes(tid)).length:0;
x.res('Z3','Gap','Task "Send email" on lead QA SA D8 retest (type Email, due '+due+') with owner = agent -> '+E(tk)+(tid?'; owner stored '+(tow===P?'agent':tow):' '+x.err(tk).slice(0,120))+'; agent activity about the task after 60 s: '+acts+'. The agent has no task handling.');

})();
