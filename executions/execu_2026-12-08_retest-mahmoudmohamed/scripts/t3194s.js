eval(fs.readFileSync(path.join(RUN,"scripts/lib3194.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};const S0=st();const D=await login(S0.key,{sub:T1+':qa-rt-same',tenant:T1,last_name:'QA RT User D'});
for(let i=0;i<3;i++){const ow=await hcApi(D,'POST',`tickets/${S0.td}/replies`,{client_reply_id:crypto.randomUUID(),upload_ids:[],body_text:'QA RT 3194 own reply '+i});o['try'+i]=ow.s+' '+(ow.j?.error?.code||'')+' '+(ow.j?.error?.message||'');if(ow.s<300)break;await sleep(5000)}
const d=await hcApi(D,'GET','tickets/'+S0.td);o.replyCount=JSON.stringify(d.j?.data?.reply_count??(d.j?.data?.thread||d.j?.data?.replies||[]).length);
return o;
