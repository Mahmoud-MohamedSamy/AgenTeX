(async()=>{const {client,sleep,err,fs}=require('./lib.js');const E=process.env.E;const A=client('ndc-staging-owner');const ids=JSON.parse(fs.readFileSync('ids.json'));
const led=t=>fs.appendFileSync(E+'/ledger.md',t+'\n');let seen=0,tries=0;
for(let i=0;i<12;i++){tries++;const g=await A('POST','/iam/groups',{name:'QA SR G Unav '+i,members:[{kind:'user',id:ids.m1515}]});const gid=g.j.data.group_id;led('- group QA SR G Unav '+i+' '+gid);
 const u=await A('GET','/iam/groups/'+gid+'/usages');const un=(u.j.data&&u.j.data.unavailable)||[];
 const d=await A('DELETE','/iam/groups/'+gid);led('  delete '+d.s);
 console.log(i,'usages.unavailable',JSON.stringify(un),'delete',d.s,err(d).slice(0,200));if(un.length)seen++;if(d.s>=300){await A('DELETE','/iam/groups/'+gid);}
 await sleep(1500);}
console.log('tries',tries,'unavailable seen',seen);})().catch(e=>console.error('ERR',e.stack));
