eval(fs.readFileSync(path.join(RUN,"scripts/lib3194.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};const p=P('owner');const w=(await p('GET',`/help-centers/${HC}/widgets/${LIVE}`)).j.data;
const s=S('ndc-staging-owner');const t=await s('POST','/iam/support/widget-token',{});const tok=t.j.data.token;
const PUB='https://crm.taviportal.com/api/v1/help-center/public';const ORG='https://staging-desk.taviportal.com';
const f=async(m,pth,{ws,hc,body}={})=>{const h={Accept:'application/json',Origin:ORG};if(ws)h['X-Help-Widget-Session']=ws;if(hc)h['X-Help-Center-Session']=hc;if(body)h['Content-Type']='application/json';const r=await fetch(PUB+pth,{method:m,headers:h,body:body?JSON.stringify(body):undefined});const tx=await r.text();let j=null;try{j=JSON.parse(tx)}catch{}return{s:r.status,j,hc:r.headers.get('x-help-center-session')}};
const ss=await f('POST',`/widgets/${encodeURIComponent(w.key)}/session`);const ws=ss.j?.data?.session,hk=ss.j?.data?.help_center_key;
const l=await f('POST',`/widgets/${encodeURIComponent(w.key)}/sessions/jwt`,{ws,body:{token:tok}});o.realTokenOnLive=l.s+' '+(l.s>=300?(l.j?.error?.code||'')+' '+JSON.stringify(l.j?.error?.details||''):'signed in, company_tickets='+l.j?.data?.account?.company_tickets);
if(l.hc){const tl=await f('GET',`/${encodeURIComponent(hk)}/tickets?limit=5`,{ws,hc:l.hc});o.liveTickets=tl.s+' counts='+JSON.stringify(tl.j?.data?.counts)}
// HC account on live for this person: namespace + external subject shape
const acc=arr((await p('GET',`/help-centers/${HC}/accounts?limit=50&q=ndc-staging-owner`)).j?.data?.accounts);o.liveAccounts=acc.map(a=>'ns='+a.identity_namespace+' extLen='+String(a.external_subject||'').length+' extStartsTenant='+String(a.external_subject||'').startsWith('a7a7a7a7-0000-0000-0000-000000000004'));
return o;
