eval(fs.readFileSync(RUN+'/scripts/b-lib.js','utf8'));const o={};ctl({'QA Team 1':{mode:'quit'},'Dev Team 2':{mode:'quit'},'Mahmoud Mohamed':{mode:'quit'}});
const all=[];for(let p=1;p<=10;p++){const r=await ADM('GET',`/salesiq/conversations?page=${p}&page_size=50`,undefined,H);const l=arr(r.j?.data?.items||r.j?.data);all.push(...l);if(l.length<50)break}
const mine=all.filter(c=>c.department_id===ST.dept||c.channel_instance_id===ST.channel);o.total=all.length;o.mine=mine.length;o.byStatus=mine.reduce((a,c)=>(a[c.status]=(a[c.status]||0)+1,a),{});
for(const c of mine.filter(c=>c.status!=='closed'&&c.status!=='archived')){const r=await ADM('POST',`/salesiq/conversations/${c.conversation_id}/close`,{},H);o['close_'+c.conversation_id.slice(0,8)]=r.s}
const ids=mine.map(c=>c.conversation_id);save('laneB-chats-final.json',ids);if(ids.length){const d=await ADM('POST','/salesiq/conversations/bulk/delete',{conversation_ids:ids},H);o.del=d.s+' '+d.t.slice(0,300)}
for(const n of OPN)o['off_'+n]=await setAvail(n,'offline');return o;
