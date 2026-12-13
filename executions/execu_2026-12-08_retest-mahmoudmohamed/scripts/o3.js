// step file for o2.js (QA Team 1 console): runs w1.js visitor steps in a child while watching the console. env W1 = JSON array of steps, TAG
const {spawn}=require('child_process');const TAG=process.env.TAG||'o3';const steps=JSON.parse(process.env.W1);
const st=await api('PUT','/salesiq/operators/me/status',{manual_status:process.env.OPSTATUS||'online'});log('op status',st.j?.data?.current_status,st.j?.data?.is_connected);
const before=new Set(((await api('GET','/salesiq/conversations?page_size=50')).j?.data||[]).map(c=>c.id));
let vis='';const child=spawn('node',['w1.js',...steps],{cwd:__dirname,env:{...process.env}});child.stdout.on('data',d=>vis+=d);child.stderr.on('data',d=>vis+=d);
const done=new Promise(r=>child.on('close',r));let seen=null,shots=0,timeline=[];
while(true){const fin=await Promise.race([done.then(()=>true),sleep(5000).then(()=>false)]);
 const offers=(await api('GET','/salesiq/conversations/offers')).j?.data;const list=(await api('GET','/salesiq/conversations?page_size=50')).j?.data||[];
 const nw=list.filter(c=>!before.has(c.id));if(nw.length&&!seen){seen=nw[0].id;timeline.push(new Date().toISOString().slice(11,19)+' new conv '+seen.slice(0,8)+' status='+nw[0].status+' op='+(nw[0].operator_id||nw[0].assignee_id||'-'));}
 if(offers&&(Array.isArray(offers)?offers.length:Object.keys(offers).length)&&shots<2){timeline.push('offers '+JSON.stringify(offers).slice(0,300));await p.screenshot({path:SS+TAG+'-console-offer'+shots+'.png'});shots++}
 if(fin)break}
log('visitor',vis.replace(/"\d{3} [A-Z]+ [^"]*",?\s*/g,'').slice(0,3500));log('timeline',timeline);
if(!seen){const list=(await api('GET','/salesiq/conversations?page_size=50')).j?.data||[];const nw=list.filter(c=>!before.has(c.id));seen=nw[0]?.id}
if(seen){const c=(await api('GET','/salesiq/conversations/'+seen)).j?.data;log('conv',JSON.stringify(c).replace(/"(email|phone)":"[^"]*"/g,'').slice(0,1800));
 fs.writeFileSync(path.resolve(SS,'../../out/'+TAG+'-conv.json'),em(JSON.stringify(c,null,1)));
 await p.goto('https://staging-omnichannel.taviportal.com/chats/'+seen,{waitUntil:'domcontentloaded'});await sleep(9000);
 log('console text',(await p.locator('main').first().innerText()).replace(/\s+/g,' ').slice(0,2500));await p.screenshot({path:SS+TAG+'-console-chat.png'});
 L(`STG: conversation ${seen} (${TAG}) — QA conversation, close/delete at cleanup`)}
for(const pg of ["my-chats","chats"]){await p.goto("https://staging-omnichannel.taviportal.com/"+pg,{waitUntil:"domcontentloaded"});await sleep(8000);log(pg,(await p.locator("body").innerText()).replace(/s+/g," ").slice(0,900));await p.screenshot({path:SS+TAG+"-console-"+pg+".png"})}
return{seen};
