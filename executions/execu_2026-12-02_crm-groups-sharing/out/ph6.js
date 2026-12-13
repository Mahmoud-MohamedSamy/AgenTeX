(async()=>{
const {client,sleep,arr,err,S,fs}=require('./lib.js');const E=process.env.E;const A=client('ndc-staging-owner');
const G=JSON.parse(fs.readFileSync(E+'/out/groups.json'));const MID='ff3cfdfb-d6a5-4598-9574-44673d07e619';const base='/modules/'+MID;
const rec=(id,v,f)=>{console.log([id,v,f].join(' | '));fs.appendFileSync(E+'/results.tsv',[id,v,f].join('\t')+'\n');};
const led=t=>fs.appendFileSync(E+'/ledger.md',t+'\n');const X=s=>String(s).replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g,'<id>');
const wait=async()=>{for(let i=0;i<90;i++){const r=await A('GET',base+'/sharing-rules/recalculation');const st=r.j&&r.j.data&&r.j.data.status;if(st&&st!=='queued'&&st!=='processing')return st;await sleep(2000);}};
const nt2=await fetch('https://staging-crm.taviportal.com/api/v1/iam/groups',{headers:{'x-app-key':'crm','x-tenant-id':'a7a7a7a7-0000-0000-0000-000000000004'}});rec('A8 no token',nt2.status===401?'Pass':'Fail',''+nt2.status);
const ot=await A('GET','/iam/groups/'+G.gHR.replace(/.$/,'0'));rec('A7 random group id','info',''+ot.s);
let rr=await A('POST',base+'/sharing-rules',{name:'QA SR Uses Group',rule_type:'owner',source:{kind:'user_group',id:G.gT2},target:{kind:'user_group',id:G.gHR},access_level:'read',superiors_allowed:false,is_active:false});if(rr.s<300)led('- rule Uses Group '+rr.j.data.id);
let gd=await A('DELETE','/iam/groups/'+G.gT2);let us=await A('GET','/iam/groups/'+G.gT2+'/usages');
rec('D5 delete group used by rule blocked',gd.s>=400?'Pass':'Fail',gd.s+' '+err(gd)+' usages='+X(us.t.slice(0,350)));
gd=await A('DELETE','/iam/groups/'+G.gHR);rec('D5c delete group used by another group + rule',gd.s>=400?'Pass':'Fail',gd.s+' '+err(gd));
// D1 rename group used by a rule -> rule shows new name
const g=(await A('GET','/iam/groups/'+G.gT2)).j.data;let u=await A('PUT','/iam/groups/'+G.gT2,{name:'QA SR G Team2 renamed',description:g.description,members:g.members.map(m=>({kind:m.kind,id:m.id})),version:g.version});
const rl=(await A('GET',base+'/sharing-rules/'+rr.j.data.id)).j.data;rec('D1 rename shows in rule',u.s<300&&JSON.stringify(rl.source).includes('renamed')?'Pass':'Info','put '+u.s+' '+err(u)+' rule source='+X(JSON.stringify(rl.source)));
await wait();await A('DELETE',base+'/sharing-rules/'+rr.j.data.id);led('  deleted Uses Group');
// H7 clone = create copy: UI only. H10 rerun
let rn=await A('POST',base+'/sharing-rules/recalculation',{});rec('H10 rerun',rn.s<300?'Pass':'Fail',rn.s+' '+err(rn)+' '+X(rn.t.slice(0,200)));
let rn2=await A('POST',base+'/sharing-rules/recalculation',{});rec('H10b rerun while running','info',rn2.s+' '+err(rn2));await wait();
// rules not supported module? try Desk-like or system; try leads summary rules_apply
for(const p of ['/audit-log?per_page=100','/audit/logs?per_page=100','/audit-logs?per_page=100','/iam/audit-log?per_page=100','/settings/audit-log?per_page=100','/audit?per_page=100']){const au=await A('GET',p);rec('A10 audit path '+p,'info',au.s+' '+X(au.t.slice(0,120)));if(au.s===200)break;}
console.log('DONE');})().catch(e=>{console.error('ERR',e.stack);process.exit(1)});
