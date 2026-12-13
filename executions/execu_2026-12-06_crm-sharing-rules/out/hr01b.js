const R=require('./run.js');const {U,ids,ST,access,code,led,err,sleep,recalcIdle}=R;
(async()=>{const id=ST.recs['QA SR HR X3'];
const show=async t=>{const o=[];for(const v of ['M','X1','S','X2']){const a=await access(v,id,'QA SR HR X3',{edit:false});o.push(v+':'+code(a)+'/'+a.l);}console.log(t,o.join(' '));};
await show('X3 in Team1:');
let r=await U.ADM('PATCH','/iam/users/'+ids.X3,{org_unit_id:ids.OU.team2});led('PATCH org_unit X3 -> team2 '+r.s);console.log('move',r.s,err(r));
console.log('recalc',await recalcIdle());await sleep(4000);await show('X3 in Team2:');
// rule-access explanation endpoint?
const ac=await U.M('GET','/modules/'+R.LEADS+'/records/'+id+'/access');console.log('M access info',ac.s,JSON.stringify(ac.j&&ac.j.data).slice(0,400));
r=await U.ADM('PATCH','/iam/users/'+ids.X3,{org_unit_id:ids.OU.team1});led('PATCH org_unit X3 -> team1 (back) '+r.s);console.log('back',r.s);
await sleep(3000);await show('X3 back in Team1:');
})();
