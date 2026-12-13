eval(fs.readFileSync(RUN+'/scripts/b-lib.js','utf8'));const all=[];for(let p=1;p<=10;p++){const r=await ADM('GET',`/salesiq/conversations?page=${p}&page_size=50`,undefined,H);const l=arr(r.j?.data?.items||r.j?.data);all.push(...l);if(l.length<50)break}
const mine=all.filter(c=>c.department_id===ST.dept||c.channel_instance_id===ST.channel);const ids=new Set(mine.map(c=>c.conversation_id));
return {total:all.length,unique:new Set(all.map(c=>c.conversation_id)).size,mineUnique:ids.size,names:[...new Set(mine.map(c=>c.visitor_display_name))],depts:[...new Set(mine.map(c=>c.department_name))]};
