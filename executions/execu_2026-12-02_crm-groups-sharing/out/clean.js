(async()=>{const {client,sleep,arr,err,fs}=require('./lib.js');const E=process.env.E;const A=client('ndc-staging-owner');const led=t=>fs.appendFileSync(E+'/ledger.md',t+'\n');
const MID='ff3cfdfb-d6a5-4598-9574-44673d07e619';const base='/modules/'+MID;const R=JSON.parse(fs.readFileSync('recs.json'));const G=JSON.parse(fs.readFileSync('groups.json'));
const wait=async()=>{for(let i=0;i<90;i++){const r=await A('GET',base+'/sharing-rules/recalculation');const st=r.j&&r.j.data&&r.j.data.status;if(st&&st!=='queued'&&st!=='processing')return st;await sleep(2000);}};
led('## Cleanup '+new Date().toISOString());
const L=arr((await A('GET',base+'/sharing-rules')).j.data.rules);for(const x of L){if(/^QA SR/.test(x.name)){await wait();const d=await A('DELETE',base+'/sharing-rules/'+x.id);led('- rule '+x.name+' deleted '+d.s);}}
// any QA SR rules on other modules
const ds=arr((await A('GET','/data-sharing')).j.data.modules);for(const m of ds){if(m.rules.total>0){const rl=arr((await A('GET','/modules/'+m.module_id+'/sharing-rules')).j.data.rules);for(const x of rl)if(/^QA SR/.test(x.name)){const d=await A('DELETE','/modules/'+m.module_id+'/sharing-rules/'+x.id);led('- rule '+x.name+' ('+m.module_key+') deleted '+d.s);}}}
for(const k of ['RA','RS','RM','RC']){const id=R[k];if(!id)continue;await A('DELETE',base+'/records/'+id+'/shares');const d=await A('DELETE',base+'/records/'+id);led('- record '+k+' deleted '+d.s+' '+err(d));}
for(const gid of [G.gMix,G.gHR,G.gT2,G.g1]){const d=await A('DELETE','/iam/groups/'+gid);led('- group '+gid+' deleted '+d.s+' '+err(d));}
const gl=arr((await A('GET','/iam/groups?search=QA SR&per_page=50')).j.data);for(const g of gl){const d=await A('DELETE','/iam/groups/'+g.group_id);led('- group '+g.name+' deleted '+d.s+' '+err(d));}
await wait();const v=await A('PUT',base+'/record-visibility',{mode:'public'});led('- qa_reg_custom visibility -> public (baseline) '+v.s);
// final state
const left=arr((await A('GET','/iam/groups?search=QA SR&per_page=50')).j.data).length;const ds2=arr((await A('GET','/data-sharing')).j.data.modules);
const base0=JSON.parse(fs.readFileSync(E+'/baseline/data-sharing-baseline.json')).data.modules;
const diff=ds2.filter(m=>{const b=base0.find(x=>x.module_id===m.module_id);return !b||b.record_visibility!==m.record_visibility||m.rules.total!==b.rules.total;}).map(m=>m.module_key+':'+m.record_visibility+':'+m.rules.total);
const recs=arr((await A('GET',base+'/records?per_page=200')).j.data).filter(x=>JSON.stringify(x.data).includes('QA SR')).length;
console.log('groups left',left,'| data-sharing diff vs baseline',JSON.stringify(diff),'| QA SR records left',recs);led('- final: groups left '+left+', data-sharing diff '+JSON.stringify(diff)+', QA SR records left '+recs);
})().catch(e=>console.error('ERR',e.stack));
