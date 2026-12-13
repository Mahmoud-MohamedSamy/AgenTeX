const R=require('./run.js');const {U,ids,ST,access,code,led,err,sleep}=R;
(async()=>{const id=ST.recs['QA SR HR X3'];
const show=async t=>{const o=[];for(const v of ['M','X1','S','X2']){const a=await access(v,id,'QA SR HR X3',{edit:false});o.push(v+':'+code(a)+'/'+a.l);}console.log(t,o.join(' '));};
let r=await U.ADM('PATCH','/iam/users/'+ids.X3,{org_unit_id:ids.OU.sales});led('PATCH org_unit X3 -> sales '+r.s);await sleep(4000);await show('X3 in Sales:');
// reverse direction: S lead seen by X3? (X3 User in Sales)
r=await U.ADM('PATCH','/iam/users/'+ids.X3,{org_unit_id:ids.OU.team1});led('PATCH org_unit X3 -> team1 (back) '+r.s);await sleep(3000);await show('X3 back in Team1:');
for(const v of ['M','X1','S','X2','X3']){const s=await U[v]('GET','/iam/me/subordinates');console.log('subordinates of',v,s.s,JSON.stringify(s.j&&s.j.data).replace(/"[^"]*@[^"]*"/g,'"<e>"').replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g,x=>Object.keys(ids).find(k=>ids[k]===x)||'<id>').slice(0,300));}
})();
