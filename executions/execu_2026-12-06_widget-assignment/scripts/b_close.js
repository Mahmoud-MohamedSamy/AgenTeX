eval(fs.readFileSync(RUN+'/scripts/b-lib.js','utf8'));const l=await convs();const o={};const all=JSON.parse((()=>{try{return fs.readFileSync(RUN+'/out/laneB-chats.json','utf8')}catch{return '[]'}})());
for(const c of l){const id=c.conversation_id||c.id;if(!all.includes(id))all.push(id);if(c.status!=='closed'&&c.status!=='missed'){o[id.slice(0,8)]=(await ADM('POST',`/salesiq/conversations/${id}/close`,{},H)).s}}
fs.writeFileSync(RUN+'/out/laneB-chats.json',JSON.stringify(all));await sleep(4000);return {closed:o,known:all.length,ops:await opState()};
