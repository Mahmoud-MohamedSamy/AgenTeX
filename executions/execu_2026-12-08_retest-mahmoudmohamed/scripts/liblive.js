const HCS=HC,WB=`/help-centers/${HCS}/widgets`,OR='http://localhost:8789';
const SCRD='C:/Users/Dell/AppData/Local/Temp/claude/s/212491373539/scratchpad/r30';const SF=SCRD+'/qa3194-live-secret.json';const STATE=path.join(RUN,'out/live-3194-state.json');
const st=()=>fs.existsSync(STATE)?JSON.parse(fs.readFileSync(STATE,'utf8')):{};const setSt=o=>fs.writeFileSync(STATE,JSON.stringify({...st(),...o},null,1));
const WT0=P('owner');const WT=async(m,p,b)=>{let r;for(let i=0;i<4;i++){r=await WT0(m,p,b);if(r.s<500)return r;await sleep(4000)}return r};
const STGAPI='https://crm.taviportal.com/api/v1/help-center/public';
const b64u=b=>Buffer.from(b).toString('base64url');
function sign(c,sec){const h=b64u(JSON.stringify({alg:'HS256',typ:'JWT'})),p=b64u(JSON.stringify(c));return h+'.'+p+'.'+crypto.createHmac('sha256',sec).update(h+'.'+p).digest('base64url')}
const T1='a7a7a7a7-0000-0000-0000-00000000aa01',T2='a7a7a7a7-0000-0000-0000-00000000aa02',X='qa.rt.3194@example.com';
function claims(x={}){const now=Math.floor(Date.now()/1000);const t=x.tenant||T1;const c={sub:'qa-rt-u1',email:X,email_verified:true,last_name:'QA RT User',org:{id:t,name:'QA RT Co'},org_admin:false,iat:now,exp:now+300,jti:crypto.randomUUID(),...x};delete c.tenant;return c}
async function pf(m,p,{ws,hc,body}={}){const h={Accept:'application/json',Origin:OR};if(ws)h['X-Help-Widget-Session']=ws;if(hc)h['X-Help-Center-Session']=hc;if(body!==undefined)h['Content-Type']='application/json';
 let r;for(let i=0;i<4;i++){try{r=await fetch(STGAPI+p,{method:m,headers:h,body:body!==undefined?JSON.stringify(body):undefined});break}catch(e){if(i===3)throw e;await sleep(3000)}}const t=await r.text();let j=null;try{j=JSON.parse(t)}catch{}return{s:r.status,j,t:t.slice(0,3000),hc:r.headers.get('x-help-center-session')}}
const errOf=r=>r.s+' '+(r.j?.error?.code||'')+' '+(r.j?.error?.details?.[0]?.reason||r.j?.error?.message||'');
async function login(key,c){const sec=JSON.parse(fs.readFileSync(SF,'utf8')).cur;const s=await pf('POST',`/widgets/${encodeURIComponent(key)}/session`);const ws=s.j?.data?.session,hk=s.j?.data?.help_center_key;
 const r=await pf('POST',`/widgets/${encodeURIComponent(key)}/sessions/jwt`,{ws,body:{token:sign(claims(c),sec)}});return{ws,hk,hc:r.hc,s:r.s,err:r.s>=300?errOf(r):null,account:r.j?.data?.account,data:r.j?.data,cfg:s.j?.data?.config,sessKeys:Object.keys(s.j?.data||{})}}
const hcApi=(se,m,p,body)=>pf(m,`/${encodeURIComponent(se.hk)}/${p}`,{ws:se.ws,hc:se.hc,body});
async function fileTicket(se,formId,subject){const body={submission_id:crypto.randomUUID(),values:{subject,description:'QA RT 3194 test ticket, will be deleted.',priority:null,classification:null},file_ids:[],captcha_token:null,consent:false,honeypot:'',elapsed_ms:4200,language:'en'};const r=await hcApi(se,'POST',`forms/${formId}/submissions`,body);return{s:r.s,num:r.j?.data?.ticket_number,id:r.j?.data?.id||r.j?.data?.ticket_id,err:r.s>=300?errOf(r)+' '+r.t.slice(0,200):null,keys:Object.keys(r.j?.data||{})}}
const mask=s=>String(s).replace(/[\w.+-]+@[\w.-]+/g,m=>m===X?'<X>':'<email>');
