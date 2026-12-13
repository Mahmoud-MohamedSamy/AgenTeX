// run helpers for the Sales Agent run
const {client,sleep,arr,err,S,fs}=require('./lib.js');const path=require('path');
const RUN=path.resolve(__dirname,'..');const AG='801e38b5-0e07-5284-b5bc-16781e4c642b';const L='841043e1-c078-41f9-8d6e-dfd61bee45c3';
const st=fs.existsSync(RUN+'/out/state.json')?JSON.parse(fs.readFileSync(RUN+'/out/state.json','utf8')):{};const save=()=>fs.writeFileSync(RUN+'/out/state.json',JSON.stringify(st,null,1));
const ledger=s=>fs.appendFileSync(RUN+'/ledger.md','- '+new Date().toISOString().slice(11,16)+'Z '+s+'\n');
const res=(id,v,note)=>{fs.appendFileSync(RUN+'/results.tsv',[id,v,String(note).replace(/\s+/g,' ').slice(0,900)].join('\t')+'\n');console.log('RESULT',id,v,String(note).slice(0,400));};
const C={};const as=l=>C[l]||(C[l]=client(l));const own=as('ndc-staging-owner');
const vals=o=>Object.entries(o).map(([k,v])=>({field:k,value:{kind:'string',value:String(v)}}));
function phoneOf(n){let h=7;for(const c of n)h=(h*31+c.charCodeAt(0))%100000000;return '010'+String(h).padStart(8,'0');}
async function mkLead(name,extra={},label='ndc-staging-owner'){const r=await as(label)('POST',`/modules/${L}/records`,{data:vals({first_name:name,last_name:'QA',phone:phoneOf(name),single_line_3_9:'QA SA',email:'mmohamed+'+name.replace(/\W/g,'').toLowerCase()+'@anyware.software',...extra}),source:'api'});const id=r.j?.data?.id;if(id)ledger(`lead ${name} ${id}`);return{s:r.s,id,err:err(r),j:r.j};}
async function lead(id){const r=await own('GET',`/modules/${L}/records/${id}`);const d=r.j?.data||{};return{s:r.s,owner:d.owner_id||d.owner?.id||d.data?.owner_id?.value||d.data?.owner?.value,raw:d};}
const sw=(f,v)=>({kind:'StringMatch',field:f,operator:'StartsWith',negate:null,caseInsensitive:null,stringValue:v,value:null,values:null,operands:null});
const entry=(cond,users)=>({condition:cond,target:{kind:'Category',members:users.map((u,i)=>({userId:u,order:i,kind:'User'})),poolCriteria:null,fieldApiName:null},availability:{requireOnline:false,requireOnShift:false},followUpTask:null});
async function getRule(id){return (await own('GET','/workflow/assignment-rules/'+id)).j?.data;}
async function setActive(id,on){const x=await getRule(id);const r=await own('PATCH','/workflow/assignment-rules/'+id,{...x,isActive:on});return r.s+' '+err(r);}
module.exports={client,sleep,arr,err,S,fs,RUN,AG,L,st,save,ledger,res,as,own,vals,mkLead,lead,sw,entry,getRule,setActive};
const NL='\n';const csvq=s=>/[",\n]/.test(String(s))?'"'+String(s).replace(/"/g,'""')+'"':String(s);
async function imp(names,o={}){const hdr=['First Name','Last Name','Phone','Email','QA'];const keys=['first_name','last_name','phone','email','single_line_3_9'];
 const rows=names.map(n=>[n,'QA','010'+String(Math.abs([...n].reduce((h,c)=>(h*31+c.charCodeAt(0))%100000000,7))).padStart(8,'0'),'mmohamed+'+n.replace(/\W/g,'').toLowerCase()+'@anyware.software','QA SA']);
 const fd=new FormData();fd.append('file',new Blob([[hdr,...rows].map(r=>r.map(csvq).join(',')).join(NL)+NL],{type:'text/csv'}),'qa-sa.csv');const a=as(o.as||'ndc-staging-owner');
 const up=await a('POST',`/modules/${L}/import`,fd);const sid=up.j?.data?.session_id;if(!sid)return{up:up.s+' '+err(up)};
 const opts={skip_empty:true,replace_empty:null,notify_email:false,assign_to_user_id:null,trigger_automation:o.trig!==false,assignment_rule_id:o.rule??null,manual_approval:false,default_tag_ids:[],duplicate_check_module_ids:[]};
 const mp=await a('PUT',`/modules/${L}/import/${sid}/mapping`,{mode:'add',match_field_key:null,layout_id:null,mapping:hdr.map((h,i)=>({header:h,field:keys[i]})),options:opts});if(mp.s>=300)return{mapping:mp.s+' '+err(mp)};
 await a('POST',`/modules/${L}/import/${sid}/validate`);const ex=await a('POST',`/modules/${L}/import/${sid}/execute`);let s;
 for(let i=0;i<100;i++){await sleep(3000);s=await a('GET',`/modules/${L}/import/${sid}`);if(/complete|fail|error|done|finished/i.test(s.j?.data?.status||''))break;}
 ledger('import session '+sid+' names '+names.join('; '));return{sid,status:s.j?.data?.status,ex:ex.s};}
async function findLeads(prefix){const r=await own('GET',`/modules/${L}/records?q=${encodeURIComponent(prefix)}&limit=50`);return arr(r.j?.data).map(z=>{const f=k=>(z.data||[]).find(q=>q.field===k)?.value?.value;return{id:z.id,name:f('first_name'),owner:f('owner')};});}
async function ownerOf(id){const r=await own('GET',`/modules/${L}/records/${id}`);return (r.j?.data?.data||[]).find(q=>q.field==='owner')?.value?.value;}
module.exports={...module.exports,imp,findLeads,ownerOf};
