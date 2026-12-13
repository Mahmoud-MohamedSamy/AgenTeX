// public widget API helpers (prepended manually)
const FR='C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/frame';
const KEYS=JSON.parse(fs.readFileSync(FR+'/keys.json','utf8'));const PUBAPI='https://crm.taviportal.com/api/v1/help-center/public';
const b64u=b=>Buffer.from(b).toString('base64url');
function sign(claims,secret,alg='HS256'){const h=b64u(JSON.stringify({alg,typ:'JWT'}));const p=b64u(JSON.stringify(claims));if(alg==='none')return h+'.'+p+'.';const s=crypto.createHmac(alg==='HS512'?'sha512':'sha256',secret).update(h+'.'+p).digest('base64url');return h+'.'+p+'.'+s}
function claims(x={}){const now=Math.floor(Date.now()/1000);return{sub:'qa-user-1',email:'qa.hw.user1@example.com',email_verified:true,name:'QA HW User 1',org:{id:'11111111-2222-4333-8444-555555555501',name:'QA HW Org 1'},org_admin:false,iat:now,exp:now+300,jti:crypto.randomUUID(),...x}}
async function pfetch(m,p,{origin='http://localhost:8787',ws,hc,body,base}={}){const h={Accept:'application/json',Origin:origin};if(ws)h['X-Help-Widget-Session']=ws;if(hc)h['X-Help-Center-Session']=hc;if(body!==undefined)h['Content-Type']='application/json';
 const r=await fetch((base||PUBAPI)+p,{method:m,headers:h,body:body!==undefined?JSON.stringify(body):undefined});const t=await r.text();let j=null;try{j=JSON.parse(t)}catch{}
 return{s:r.status,j,t:t.slice(0,3000),ws:r.headers.get('x-help-widget-session'),hc:r.headers.get('x-help-center-session'),acao:r.headers.get('access-control-allow-origin')}}
async function wsession(key,origin){return pfetch('POST',`/widgets/${encodeURIComponent(key)}/session`,{origin})}
async function jwtLogin(key,ws,token,origin){return pfetch('POST',`/widgets/${encodeURIComponent(key)}/sessions/jwt`,{origin,ws,body:{token}})}
const reason=r=>r.s+' '+((r.hc||r.s===200)?'SIGNED-IN keys='+Object.keys(r.j?.data||{}).join('/'):(r.j?.error?.details?.[0]?.reason||r.j?.error?.code||r.t.slice(0,150)));
async function signIn(key,c,SEC,origin){const s=await wsession(key,origin);const ws=s.j?.data?.session;const hk=s.j?.data?.help_center_key;const r=await jwtLogin(key,ws,sign(claims(c),SEC),origin);return{ws,hk,hc:r.hc,st:reason(r),account:r.j?.data?.account}}
async function hcApi(sess,m,p,body,origin){return pfetch(m,`/${encodeURIComponent(sess.hk)}/${p}`,{origin,ws:sess.ws,hc:sess.hc,body})}
async function fileTicket(sess,formId,subject,extra={}){const body={submission_id:crypto.randomUUID(),values:{subject,description:'QA help widgets run — test ticket, will be deleted.',priority:null,classification:null,...(extra.values||{})},file_ids:extra.file_ids||[],captcha_token:null,consent:false,honeypot:'',elapsed_ms:4200,language:'en',...(extra.host?{host_reported:extra.host}:{})};const r=await hcApi(sess,'POST',`forms/${formId}/submissions`,body,sess.origin);return{s:r.s,num:r.j?.data?.ticket_number,data:r.j?.data,t:r.t.slice(0,400)}}
async function wtSignIn(WT,origin='https://staging-desk.taviportal.com'){const t=await WT('POST','/iam/support/widget-token',{});const tok=t.j?.data?.token;if(!tok)return{st:'token '+t.s+' '+t.t.slice(0,200)};
 const s=await wsession(KEYS.live,origin);const ws=s.j?.data?.session;const r=await jwtLogin(KEYS.live,ws,tok,origin);return{ws,hk:s.j?.data?.help_center_key,hc:r.hc,st:reason(r),account:r.j?.data?.account,cfg:s.j?.data?.config,origin}}
const STGAPI='https://staging-crm.taviportal.com/api/v1/help-center/public';
async function sfetch(m,p,o={}){return pfetch(m,p,{...o,base:STGAPI})}
async function sApi(sess,m,p,body,origin){return sfetch(m,`/${encodeURIComponent(sess.hk)}/${p}`,{origin,ws:sess.ws,hc:sess.hc,body})}
const QA2=JSON.parse(fs.readFileSync(FR+'/qa2-keys.json','utf8'));
const SEC2=()=>JSON.parse(fs.readFileSync(FR+'/qa2-secret.json','utf8')).cur;
const O2='http://localhost:8788';
const PUBAPI2='https://crm.taviportal.com/api/v1/help-center/public';
