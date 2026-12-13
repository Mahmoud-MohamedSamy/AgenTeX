// node hw.js <script.js>  — runner for the Help Widgets run.
// P(label) = support desk (desk.anyware.software) account from the scratchpad creds (owner|agent).
// S(label) = NDC-Staging account from the CSV (label = first CSV column).
// Each returns api(method, path, body, headers) -> {s, j, t}. Tokens kept outside the repo; nothing secret is printed.
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const RUN=path.resolve(__dirname,'..');const ROOT=path.resolve(RUN,'../..');
const SCR='C:/Users/Dell/AppData/Local/Temp/claude/s/212491373539/scratchpad/r30';
const SD=path.join(require('os').tmpdir(),'qa-tavi-tokens');fs.mkdirSync(SD,{recursive:true});
const ENV={P:{api:'https://desk.anyware.software/api/v1',tenant:'a7a7a7a7-0000-0000-0000-000000000007'},S:{api:'https://staging-desk.taviportal.com/api/v1',tenant:'a7a7a7a7-0000-0000-0000-000000000004'}};
function cred(env,label){if(env==='P'){const c=JSON.parse(fs.readFileSync(SCR+'/creds.json','utf8'))[label];if(!c)throw new Error('no cred '+label);return c}
 const rows=fs.readFileSync(path.join(ROOT,'docs/Credentials/TAVI Desk Credentials.csv'),'utf8').split(/\r?\n/).slice(1).filter(Boolean).map(l=>l.split(','));
 const r=rows.find(x=>x[0]===label);if(!r)throw new Error('no such label '+label);return{email:r[1].trim(),password:r.slice(2).join(',').trim()}}
const sessions={};
function mk(env,label,tenantOverride){const key=env+':'+label+(tenantOverride||'');if(sessions[key])return sessions[key];
 const E=ENV[env];const tenant=tenantOverride||E.tenant;const store=path.join(SD,'r30-'+env+'-'+label.replace(/[^a-z0-9]/gi,'_')+(tenantOverride?'-'+tenantOverride.slice(-4):'')+'.json');
 let tok=fs.existsSync(store)?JSON.parse(fs.readFileSync(store,'utf8')):{};const save=()=>fs.writeFileSync(store,JSON.stringify(tok));
 const H={'content-type':'application/json','x-app-key':'desk','x-tenant-id':tenant};
 async function login(){const c=cred(env,label);const res=await fetch(E.api+'/iam/auth/login',{method:'POST',headers:H,body:JSON.stringify({email:c.email,password:c.password,device_label:'qa-automation',remember_me:true})});
  if(res.status===429)throw new Error('RATE_LIMITED '+label);const j=await res.json().catch(()=>({}));if(!j.data||!j.data.access_token)throw new Error('sign-in failed '+label+' '+res.status+' '+JSON.stringify(j.error||j).slice(0,200));
  tok={a:j.data.access_token,r:j.data.refresh_token,at:Date.now(),logins:(tok.logins||0)+1,uid:j.data.user?.id};save()}
 async function refresh(){if(!tok.r)return login();const res=await fetch(E.api+'/iam/auth/refresh',{method:'POST',headers:H,body:JSON.stringify({refresh_token:tok.r})});const j=await res.json().catch(()=>({}));
  if(res.status===200&&j.data&&j.data.access_token){tok={...tok,a:j.data.access_token,r:j.data.refresh_token||tok.r,at:Date.now()};save()}else await login()}
 const ensure=async()=>{if(!tok.a||Date.now()-(tok.at||0)>4*60000)await refresh()};
 const api=async(m,p,body,hdr)=>{await ensure();for(let i=0;i<3;i++){try{const r=await fetch((/^https?:/.test(p)?'':E.api)+p,{method:m,headers:{...H,authorization:'Bearer '+tok.a,...(hdr||{})},body:body!==undefined?JSON.stringify(body):undefined});
  const t=await r.text();let j=null;try{j=JSON.parse(t)}catch(e){}if(r.status===401&&i===0){await refresh();continue}if(r.status===429)throw new Error('RATE_LIMITED '+label+' '+p);return{s:r.status,j,t:t.slice(0,6000)}}catch(e){if(/RATE_LIMITED/.test(e.message)||i===2)throw e;await new Promise(r=>setTimeout(r,3000))}}};
 api.uid=()=>tok.uid;api.token=async()=>{await ensure();return tok.a};return(sessions[key]=api)}
const P=l=>mk('P',l),S=l=>mk('S',l);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const arr=x=>Array.isArray(x)?x:(x&&(x.items||x.data||x.results||x.records||x.widgets||x.workspaces))||[];
const redact=t=>String(t).replace(/("[^"]*(?:token|secret|password|user_hash)[^"]*"\s*:\s*)"([^"]*)"/gi,(m,a,b)=>a+'"<'+b.length+'>"').replace(/eyJ[A-Za-z0-9._-]{20,}/g,m=>'<jwt '+m.length+'>').replace(/hw1\.[\w.-]+/g,m=>'<hw1 '+m.length+'>');
const log=(...a)=>console.log(redact(a.map(x=>typeof x==='string'?x:JSON.stringify(x)).join(' ')));
const stamp=()=>new Date().toISOString().slice(0,19);
const ledger=line=>fs.appendFileSync(path.join(RUN,'ledger.md'),`- ${stamp()} ${line}\n`);
const result=(id,verdict,note,extra)=>fs.appendFileSync(path.join(RUN,'out/results.jsonl'),JSON.stringify({id,verdict,note,at:stamp(),...(extra||{})})+'\n');
const save=(name,obj)=>fs.writeFileSync(path.join(RUN,'out',name),redact(JSON.stringify(obj,null,1)));
const HC='bcfbc85d-2433-4235-b825-a6f7b4d95843',LIVE='8f4f83dc-9753-4c92-99ad-0c513987ccdd',LIVE_MAIN='c5a48d9a-f4b5-4850-8f80-2dd91499b2e6',WT_ROW='008f334c-4aac-41bf-b17f-32b93f36e8d5',SUPPORT='becb205b-e6be-4229-8575-a6c8a4fbd49c';
(async()=>{const AF=Object.getPrototypeOf(async function(){}).constructor;const src=(process.env.NOLIB?'':fs.readFileSync(path.join(__dirname,'lib.js'),'utf8')+String.fromCharCode(10))+fs.readFileSync(process.argv[2],'utf8');
 const out=await new AF('P','S','mk','sleep','arr','fs','path','log','RUN','ledger','result','save','crypto','redact','HC','LIVE','LIVE_MAIN','WT_ROW','SUPPORT',src)(P,S,mk,sleep,arr,fs,path,log,RUN,ledger,result,save,crypto,redact,HC,LIVE,LIVE_MAIN,WT_ROW,SUPPORT);
 if(out!==undefined)console.log(redact(JSON.stringify(out,null,1)))})().catch(e=>{console.error("ERR",redact(e.message),redact(String(e.cause||"")),redact(String(e.stack||"").split(String.fromCharCode(10)).slice(1,4).join(" | ")));process.exit(1)});
