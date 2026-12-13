(async()=>{const {A,M,sleep}=require('./lib2.js');const crypto=require('crypto');
async function ask(c,msg){const tid=crypto.randomUUID();const r=await c('POST','/agents/tia/turn/stream',{turn_id:tid,message:msg,page:null});let resp=null;for(let i=0;i<40;i++){const s=await c('GET','/agents/tia/turns/'+tid);const d=s.j&&s.j.data;if(d&&d.status&&d.status!=='running'&&d.status!=='pending'){resp=d;break;}await sleep(3000);}return {post:r.s,status:resp&&resp.status,text:JSON.stringify(resp&&resp.response||resp||r.t).replace(/\n/g,' ').slice(0,700)};}
const qs=['Find leads whose name starts with "QA SR EX" and list each one with its owner.','Show me the details of the lead named "QA SR EX Hidden".'];
for(const [n,c] of [['M',M],['owner',A]])for(const q of qs){const a=await ask(c,q);console.log('\n##',n,'|',q,'\n',a.post,a.status,a.text);}
})();
