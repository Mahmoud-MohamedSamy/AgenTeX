const L=require('./lib.js');const {client,sleep,arr,err,fs}=L;const E='D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-12-02_crm-groups-sharing';
const A=client('ndc-staging-owner'),M=client('mahmoud.mahamed1515'),S=client('Mahmoud Samy');
const ids=JSON.parse(fs.readFileSync(E+'/out/ids.json'));ids.owner='97be04b6-0a08-4883-aa51-e1650b11cab7';
const MID='ff3cfdfb-d6a5-4598-9574-44673d07e619';const SF=E+'/out/state2.json';const ST=fs.existsSync(SF)?JSON.parse(fs.readFileSync(SF)):{};const save=()=>fs.writeFileSync(SF,JSON.stringify(ST,null,1));
const rec=(id,v,f)=>{console.log([id,v,f].join(' | '));fs.appendFileSync(E+'/results.tsv',[id,v,String(f).replace(/\s+/g,' ')].join('\t')+'\n');};
const led=t=>fs.appendFileSync(E+'/ledger.md',t+'\n');const X=s=>String(s).replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g,'<id>');
const SM=(f,op,v)=>({kind:'StringMatch',field:f,operator:op,stringValue:v});
const vals=o=>Object.entries(o).map(([k,v])=>({field:k,value:{kind:'string',value:String(v)}}));
async function mkGroup(key,name,members){if(ST[key])return ST[key];const r=await A('POST','/iam/groups',{name,description:'QA SR part 2',members});const id=r.j&&r.j.data&&r.j.data.group_id;if(!id)throw new Error('group '+err(r));ST[key]=id;save();led('- group '+name+' '+id);return id;}
async function mkRec(who,name,extra){const r=await who('POST','/modules/'+MID+'/records',{data:vals({name,...(extra||{})})});const id=r.j&&r.j.data&&r.j.data.id;if(id){(ST.recs=ST.recs||{})[name]=id;save();led('- record '+name+' '+id);}return {s:r.s,id,e:err(r),r};}
async function getRec(who,id){const r=await who('GET','/modules/'+MID+'/records/'+id);const o={_s:r.s};for(const f of arr(r.j&&r.j.data&&r.j.data.data))o[f.field]=f.value&&(f.value.value!==undefined?f.value.value:f.value);return o;}
async function waitFor(fn,sec=60,ms=3000){for(let i=0;i<sec*1000/ms;i++){const v=await fn();if(v)return v;await sleep(ms);}return null;}
module.exports={...L,A,M,S,ids,MID,ST,save,rec,led,X,SM,vals,mkGroup,mkRec,getRec,waitFor,E};
const LEADS='841043e1-c078-41f9-8d6e-dfd61bee45c3';
async function mkLead(who,name,extra,source){const v=require('./lib2.js').vals;const r=await who('POST','/modules/'+LEADS+'/records',{data:v({first_name:name,last_name:'Reg',single_line_3_9:'x',...(extra||{})}),...(source?{source}:{})});const id=r.j&&r.j.data&&r.j.data.id;if(id){const {ST,save,led}=module.exports;(ST.leads=ST.leads||{})[name]=id;save();led('- lead '+name+' '+id);}return {s:r.s,id,e:require('./lib.js').err(r)};}
async function getLead(who,id){const r=await who('GET','/modules/'+LEADS+'/records/'+id);const o={_s:r.s};for(const f of (r.j&&r.j.data&&r.j.data.data)||[])o[f.field]=f.value&&(f.value.value!==undefined?f.value.value:f.value);return o;}
Object.assign(module.exports,{LEADS,mkLead,getLead});
