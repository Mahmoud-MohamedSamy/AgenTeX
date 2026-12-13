// node rt.js <script.js>  API runner r29. Owner token via /iam/auth/login once, refresh after; tokens in scratchpad, never printed.
// Script gets: api(app,m,p,body,o) ; c(label) for another account; log, L, E, led, made, keep, sleep, fs, RUN
const fs=require('fs'),path=require('path');
const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';
const RUN=P+'/executions/execu_2026-12-06_retest-mahmoudmohamed-r29';
const SD='C:/Users/Dell/AppData/Local/Temp/claude/s/529325897430/scratchpad';
const TEN='a7a7a7a7-0000-0000-0000-000000000004';
const base=a=>'https://staging-'+a+'.taviportal.com/api/v1';
function client(label){
  const store=path.join(SD,'tok-'+label.replace(/[^a-z0-9]/gi,'_')+'.json');let tok=fs.existsSync(store)?JSON.parse(fs.readFileSync(store,'utf8')):{};
  const H=a=>({'content-type':'application/json','x-app-key':a,'x-tenant-id':TEN});
  async function login(){const rows=fs.readFileSync(path.join(P,'docs/Credentials/TAVI Desk Credentials.csv'),'utf8').split(/\r?\n/).slice(1).filter(Boolean).map(l=>l.split(','));const r=rows.find(x=>x[0]===label);
    const res=await fetch(base('crm')+'/iam/auth/login',{method:'POST',headers:H('crm'),body:JSON.stringify({email:r[1].trim(),password:r.slice(2).join(',').trim(),device_label:'qa-automation',remember_me:true})});if(res.status===429)throw new Error('RATE_LIMITED');const j=await res.json();if(!j.data||!j.data.access_token)throw new Error('sign-in failed '+label+' '+res.status);
    tok={a:j.data.access_token,r:j.data.refresh_token,at:Date.now(),logins:(tok.logins||0)+1};fs.writeFileSync(store,JSON.stringify(tok));}
  async function refresh(){if(!tok.r)return login();const res=await fetch(base('crm')+'/iam/auth/refresh',{method:'POST',headers:{...H('crm'),'X-Session-Transport':'cookie',cookie:'aw_staging_s_refresh='+tok.r},body:'{}'});
    const ck={};for(const c of res.headers.getSetCookie()){if(/max-age=0/.test(c))continue;const nv=c.split(';')[0];const i=nv.indexOf('=');ck[nv.slice(0,i)]=nv.slice(i+1);}
    if(res.status===200&&ck.aw_staging_s_access&&ck.aw_staging_s_refresh)tok={...tok,a:ck.aw_staging_s_access,r:ck.aw_staging_s_refresh,at:Date.now()};else{throw new Error('SESSION LOST refresh '+res.status+' - no auto sign-in');}fs.writeFileSync(store,JSON.stringify(tok));}
  return async(app,m,p,body,o={})=>{if(!tok.a||Date.now()-(tok.at||0)>4*60000)await refresh();
    for(let i=0;i<4;i++){try{const r=await fetch(base(app)+p,{method:m,headers:{...(o.form?{'x-app-key':app,'x-tenant-id':TEN}:H(app)),authorization:'Bearer '+tok.a},body:o.form?body:(body!==undefined?JSON.stringify(body):undefined)});const t=await r.text();let j=null;try{j=JSON.parse(t)}catch(e){}
      if(r.status===401&&i===0){await refresh();continue;}if(r.status===429)throw new Error('429');return{s:r.status,j,t:t.slice(0,4000)};}catch(e){if(/429/.test(e.message)||i===3)throw e;await new Promise(r=>setTimeout(r,3000));}}};
}
const red=s=>String(s).replace(/eyJ[A-Za-z0-9._-]{20,}/g,'<jwt>');
const log=(...a)=>console.log(...a.map(x=>red(typeof x==='string'?x:JSON.stringify(x))));
const L=x=>Array.isArray(x)?x:(x&&(x.items||x.data||x.results||x.records||x.fields))||[];
const E=r=>r.s+(r.s>=300?' '+(r.j?.error?.code||'')+' '+String(r.j?.error?.message||r.t).slice(0,300)+(r.j?.error?.details?' '+JSON.stringify(r.j.error.details).slice(0,400):''):'');
const MADE=RUN+'/scripts/made.json';const made=(()=>{try{return JSON.parse(fs.readFileSync(MADE,'utf8'))}catch(e){return{}}})();
const keep=()=>fs.writeFileSync(MADE,JSON.stringify(made,null,1));
const led=m=>fs.appendFileSync(RUN+'/ledger.md','- '+new Date().toISOString().slice(0,19)+'Z '+m+'\n');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const sv=v=>v===null||v===undefined?{kind:'null'}:typeof v==='number'?{kind:'number',value:v}:typeof v==='boolean'?{kind:'boolean',value:v}:Array.isArray(v)?{kind:'array',items:v.map(sv)}:typeof v==='object'?(v.kind?v:{kind:'object',properties:Object.fromEntries(Object.entries(v).map(([k,x])=>[k,sv(x)]))}):{kind:'string',value:String(v)};
const unv=v=>!v?v:v.kind==='array'?(v.items||[]).map(unv):v.kind==='object'?Object.fromEntries(Object.entries(v.properties||{}).map(([k,x])=>[k,unv(x)])):v.kind==='null'?null:v.value;
const data=o=>Object.entries(o).map(([k,v])=>({field:k,value:sv(v)}));
const flat=d=>{const o={};for(const x of(d||[]))o[x.field]=unv(x.value);return o;};
const own=client('ndc-staging-owner');
(async()=>{const AF=Object.getPrototypeOf(async function(){}).constructor;
 const out=await new AF('api','c','log','L','E','led','made','keep','sleep','fs','RUN','sv','data','flat',fs.readFileSync(process.argv[2],'utf8'))(own,client,log,L,E,led,made,keep,sleep,fs,RUN,sv,data,flat);
 if(out!==undefined)console.log(red(JSON.stringify(out,null,1)));})().catch(e=>{console.error('ERR',red(e.message));process.exit(1);});
