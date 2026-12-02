eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const o={};for(const lab of ['QA Team 1','Test User 1']){try{const U=S(lab);const t=await U('POST','/iam/support/widget-token',{});if(!t.j?.data?.token){o[lab]='token '+t.s+' '+t.t.slice(0,200);continue}
 const p=JSON.parse(Buffer.from(t.j.data.token.split('.')[1],'base64url').toString());const s=await wtSignIn(U);const tl=await hcApi(s,'GET','tickets?tab=mine&status=all',undefined,s.origin);
 o[lab]={org:p.org?.name,org_admin:p.org_admin,signin:s.st,myTickets:tl.s+' total='+tl.j?.data?.total};break}catch(e){o[lab]='ERR '+e.message.slice(0,150)}}
return o;
