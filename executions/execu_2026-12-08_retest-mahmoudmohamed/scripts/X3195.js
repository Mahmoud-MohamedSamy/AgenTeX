const s=S('ndc-staging-owner');const p=P('owner');const w=(await p('GET',`/help-centers/${HC}/widgets/${LIVE}`)).j.data;
const PUB='https://crm.taviportal.com/api/v1/help-center/public';const ORG='https://staging-desk.taviportal.com';
const f=async(m,pth,{ws,body}={})=>{const h={Accept:'application/json',Origin:ORG};if(ws)h['X-Help-Widget-Session']=ws;if(body)h['Content-Type']='application/json';const r=await fetch(PUB+pth,{method:m,headers:h,body:body?JSON.stringify(body):undefined});const tx=await r.text();let j=null;try{j=JSON.parse(tx)}catch{}return{s:r.status,j}};
const tok=(await s('POST','/iam/support/widget-token',{})).j.data.token;const t0=Date.now();
await sleep(11*60*1000);
const ss=await f('POST',`/widgets/${encodeURIComponent(w.key)}/session`);const l=await f('POST',`/widgets/${encodeURIComponent(w.key)}/sessions/jwt`,{ws:ss.j?.data?.session,body:{token:tok}});
return {waitedMin:((Date.now()-t0)/60000).toFixed(1),afterWaitResult:l.s+' '+(l.j?.error?.code||'')+' '+(l.j?.error?.details?.[0]?.reason||'')};
