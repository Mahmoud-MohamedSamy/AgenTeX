const A=P('agent');const H={'x-app-key':'salesiq'};const READY=RUN+'/out/r3-c4-ready.json';for(let i=0;i<60&&!fs.existsSync(READY);i++)await sleep(5000);
const C=JSON.parse(fs.readFileSync(RUN+'/out/r3-chats.json','utf8')).find(c=>c.v==='ndc-staging-owner').id;await sleep(2000);
const m=await A('POST',`/salesiq/conversations/${C}/messages`,{content_type:'text',body:'QA HW R3: second reply, widget closed (test).'},H);return {reply:m.s,at:new Date().toISOString().slice(11,19)};
