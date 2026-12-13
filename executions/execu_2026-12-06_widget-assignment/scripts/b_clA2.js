eval(fs.readFileSync(RUN+'/scripts/b-lib.js','utf8'));const o={rounds:[]};let gone=[];try{gone=JSON.parse(fs.readFileSync(RUN+'/out/laneB-chats-deleted.json','utf8'))}catch{}
for(let i=0;i<5;i++){const r=await ADM('GET',`/salesiq/conversations?page=1&page_size=50`,undefined,H);const mine=arr(r.j?.data).filter(c=>c.department_id===ST.dept||c.channel_instance_id===ST.channel);const ids=[...new Set(mine.map(c=>c.conversation_id))];
if(!ids.length){o.rounds.push('none left');break}for(const c of mine.filter(c=>!['closed','archived'].includes(c.status)))await ADM('POST',`/salesiq/conversations/${c.conversation_id}/close`,{},H);
const d=await ADM('POST','/salesiq/conversations/bulk/delete',{conversation_ids:ids},H);o.rounds.push(ids.length+' → '+d.s+' '+d.t.slice(0,200));if(d.s<300)gone.push(...ids);else break;await sleep(3000)}
fs.writeFileSync(RUN+'/out/laneB-chats-deleted.json',JSON.stringify([...new Set(gone)]));o.deleted=new Set(gone).size;return o;
