// Lane A presence keeper: holds one API session per agent (signed in once), applies out/laneA-presence.json {A1:'on'|'off',...,stop:true}
// and runs one-off agent actions from out/laneA-do.json. Prints no secrets.
const A={A1:S('Test User 1'),A2:S('Mahmoud Samy'),A3:S('Customer Experience Specialists 2')};const CTL=RUN+'/out/laneA-presence.json',DO=RUN+'/out/laneA-do.json',ST=RUN+'/out/laneA-presence-stat.json';
const last={};let n=0;
for(;;){let c={};try{c=JSON.parse(fs.readFileSync(CTL,'utf8'))}catch(e){}if(c.stop)break;const st={};
 for(const k of Object.keys(A)){const want=c[k]||'off';try{if(want==='on'){if(last[k]!=='on'){st[k+'_put']=(await A[k]('PUT','/desk/agents/me/presence',{channels:{email:true,chat:false,phone:false}})).s}if(c[k+'_mail']===false&&last[k+'_mail']!==false){st[k+'_mailoff']=(await A[k]('PUT','/desk/agents/me/presence',{channels:{email:false,chat:false,phone:false}})).s}if(c[k+'_mail']!==false&&last[k+'_mail']===false){st[k+'_mailon']=(await A[k]('PUT','/desk/agents/me/presence',{channels:{email:true,chat:false,phone:false}})).s}last[k+'_mail']=c[k+'_mail'];st[k]=(await A[k]('POST','/desk/agents/me/presence/heartbeat',{active:true})).s}else if(last[k]!=='off'){st[k+'_out']=(await A[k]('POST','/desk/agents/me/presence/sign-out',{})).s}last[k]=want}catch(e){st[k+'_err']=String(e.message).slice(0,120)}}
 try{if(fs.existsSync(DO)){const L=JSON.parse(fs.readFileSync(DO,'utf8'));fs.unlinkSync(DO);for(const d of L){const r=await A[d.who](d.m,d.p,d.body);fs.writeFileSync(RUN+'/out/laneA-done-'+d.id+'.json',JSON.stringify({s:r.s,j:r.j?{data:r.j.data,error:r.j.error}:null}).slice(0,200000))}}}catch(e){st.do_err=String(e.message).slice(0,160)}
 fs.writeFileSync(ST,JSON.stringify({at:new Date().toISOString(),n:++n,...st}));
 for(let i=0;i<30;i++){await sleep(1000);if(fs.existsSync(DO))break}}
for(const k of Object.keys(A))await A[k]('POST','/desk/agents/me/presence/sign-out',{}).catch(()=>{});return 'stopped';
