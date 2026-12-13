// run helpers for 6 Dec sharing + hierarchy run
const L=require('./lib.js');const {client,sleep,arr,err,fs}=L;
const E='D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-12-06_crm-sharing-rules';
const ids=require('./ids.json');
const U={ADM:client('ndc-staging-owner'),M:client('mahmoud.mahamed1515'),S:client('Mahmoud Samy'),X1:client('QA Team 1'),X2:client('Test User 1'),X3:client('Customer Experience Specialists 2')};
const LEADS='841043e1-c078-41f9-8d6e-dfd61bee45c3';
const SF=E+'/out/state.json';const ST=fs.existsSync(SF)?JSON.parse(fs.readFileSync(SF)):{};const save=()=>fs.writeFileSync(SF,JSON.stringify(ST,null,1));
const rec=(id,v,f)=>{const line=[id,v,String(f).replace(/\s+/g,' ')].join('\t');console.log(line);fs.appendFileSync(E+'/results.tsv',line+'\n');};
const led=t=>{fs.appendFileSync(E+'/ledger.md','- '+new Date().toISOString().slice(11,19)+' '+t+'\n');};
const vals=o=>Object.entries(o).map(([k,v])=>({field:k,value:{kind:'string',value:String(v)}}));
async function mkLead(who,name,extra,mod){const m=mod||LEADS;const r=await U[who]('POST','/modules/'+m+'/records',{data:vals({first_name:name,last_name:'Reg',single_line_3_9:'x',...(extra||{})})});const id=r.j&&r.j.data&&r.j.data.id;if(id){(ST.recs=ST.recs||{})[name]=id;save();led('record '+name+' '+id+' by '+who);}return {s:r.s,id,e:err(r)};}
async function getRec(who,id,mod){const r=await U[who]('GET','/modules/'+(mod||LEADS)+'/records/'+id);const o={_s:r.s};for(const f of (r.j&&r.j.data&&r.j.data.data)||[])o[f.field]=f.value&&(f.value.value!==undefined?f.value.value:f.value);return o;}
// access: g=GET status, e=edit status (PATCH harmless field), l=in list search
async function access(who,id,name,opts={}){const m=opts.mod||LEADS;const g=await U[who]('GET','/modules/'+m+'/records/'+id);let e='-';
 if(opts.edit!==false&&g.s===200){const p=await U[who]('PATCH','/modules/'+m+'/records/'+id,{data:vals({single_line_3_9:'e'+who})});e=p.s;}
 let l='-';if(opts.list!==false){const q=await U[who]('GET','/modules/'+m+'/records?q='+encodeURIComponent(name)+'&per_page=50');l=q.s===200?(JSON.stringify(q.j.data).includes(id)?'Y':'N'):'err'+q.s;}
 return {g:g.s,e,l};}
const code=a=>a.g===200?(a.e===200?'RW':a.e==='-'?'R?':'R'):'-';
async function recalcIdle(mod,sec=120){for(let i=0;i<sec/3;i++){const r=await U.ADM('GET','/modules/'+(mod||LEADS)+'/sharing-rules/recalculation');const st=r.j&&r.j.data&&r.j.data.status;if(['idle','completed','failed'].includes(st))return st;await sleep(3000);}return 'timeout';}
module.exports={...L,U,ids,LEADS,ST,save,rec,led,vals,mkLead,getRec,access,code,recalcIdle,E};
