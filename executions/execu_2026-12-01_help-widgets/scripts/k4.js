eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const O=P('owner');const WT=S('ndc-staging-owner');const o={};
const LM=(await O('GET',`/help-centers/${HC}/widgets/${LIVE_MAIN}`)).j.data;const t=(await WT('POST','/iam/support/widget-token',{})).j.data.token;
const s=await wsession(LM.key,'https://crm.taviportal.com');o.K4_session=s.s;const r=await jwtLogin(LM.key,s.j?.data?.session,t,'https://crm.taviportal.com');o.K4=reason(r);
// K7 no auth / WT token on main host
const na=await fetch('https://desk.anyware.software/api/v1/help-centers/'+HC+'/widgets/'+LIVE+'/workspaces?offset=0&limit=5',{headers:{'x-app-key':'desk','x-tenant-id':'a7a7a7a7-0000-0000-0000-000000000007'}});o.K7_noAuth=na.status;
const wtTok=await WT.token();const x=await fetch('https://desk.anyware.software/api/v1/help-centers/'+HC+'/widgets/'+LIVE+'/workspaces?offset=0&limit=5',{headers:{'x-app-key':'desk','x-tenant-id':'a7a7a7a7-0000-0000-0000-000000000007',authorization:'Bearer '+wtTok}});o.K7_wtToken=x.status;
// K8 CORS preflight from evil origin on public API
const pf=await fetch('https://crm.taviportal.com/api/v1/help-center/public'+'/widgets/'+encodeURIComponent(KEYS.live)+'/session',{method:'OPTIONS',headers:{Origin:'https://evil.example.com','Access-Control-Request-Method':'POST'}});o.K8_preflight=pf.status+' acao='+pf.headers.get('access-control-allow-origin');
const ws=await wsession(KEYS.live,'https://evil.example.com');o.K8_session=ws.s;
return o;
