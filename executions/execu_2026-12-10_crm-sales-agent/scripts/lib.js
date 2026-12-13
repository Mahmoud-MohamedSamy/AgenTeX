// multi-account CRM client; reuses api.js token stores (no extra sign-ins)
const fs=require('fs'),path=require('path');
const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';
const SD='C:/Users/Dell/AppData/Local/Temp/claude/s/680718524048/scratchpad/crm/salesagent1210';
const API='https://staging-crm.taviportal.com/api/v1';
const H={'content-type':'application/json','x-app-key':'crm','x-tenant-id':'a7a7a7a7-0000-0000-0000-000000000004'};
function client(label){
  const store=path.join(SD,'tok-crm-'+label.replace(/[^a-z0-9]/gi,'_')+'.json');let tok=fs.existsSync(store)?JSON.parse(fs.readFileSync(store,'utf8')):{};
  async function login(){const rows=fs.readFileSync(path.join(P,'docs/Credentials/TAVI Desk Credentials.csv'),'utf8').split(/\r?\n/).slice(1).filter(Boolean).map(l=>l.split(','));const r=rows.find(x=>x[0]===label);
    const res=await fetch(API+'/iam/auth/login',{method:'POST',headers:H,body:JSON.stringify({email:r[1].trim(),password:r.slice(2).join(',').trim(),device_label:'qa-automation',remember_me:true})});if(res.status===429)throw new Error('RATE_LIMITED');const j=await res.json();if(!j.data||!j.data.access_token)throw new Error('sign-in failed '+label+' '+res.status);
    tok={a:j.data.access_token,r:j.data.refresh_token,at:Date.now(),logins:(tok.logins||0)+1};fs.writeFileSync(store,JSON.stringify(tok));}
  async function refresh(){if(!tok.r)return login();const res=await fetch(API+'/iam/auth/refresh',{method:'POST',headers:H,body:JSON.stringify({refresh_token:tok.r})});const j=await res.json().catch(()=>({}));if(res.status===200&&j.success&&j.data&&j.data.access_token)tok={...tok,a:j.data.access_token,r:j.data.refresh_token||tok.r,at:Date.now()};else await login();fs.writeFileSync(store,JSON.stringify(tok));}
  return async(m,p,body)=>{if(!tok.a||Date.now()-(tok.at||0)>4*60000)await refresh();
    for(let i=0;i<4;i++){try{const r=await fetch(API+p,{method:m,headers:(body instanceof FormData)?{'x-app-key':H['x-app-key'],'x-tenant-id':H['x-tenant-id'],authorization:'Bearer '+tok.a}:{...H,authorization:'Bearer '+tok.a},body:body===undefined?undefined:(body instanceof FormData?body:JSON.stringify(body))});const t=await r.text();let j=null;try{j=JSON.parse(t)}catch(e){}
      if(r.status===401&&i===0){await refresh();continue;}return{s:r.status,j,t:t.slice(0,3000)};}catch(e){if(i===3)throw e;await new Promise(r=>setTimeout(r,3000));}}};
}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const arr=x=>Array.isArray(x)?x:(x&&(x.items||x.data||x.results||x.records))||[];
const err=r=>r&&r.j&&r.j.error?(r.j.error.code+': '+r.j.error.message+(r.j.error.details?' '+JSON.stringify(r.j.error.details).replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g,'<id>').slice(0,240):'')):'';
const S=v=>({kind:'string',value:v});
module.exports={client,sleep,arr,err,S,fs};
