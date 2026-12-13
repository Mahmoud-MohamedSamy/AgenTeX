const R=require('./run.js');const {U,ids,ST,access,code,rec,led,err,sleep,LEADS,recalcIdle,vals}=R;const matrix=require('./matrix.js');
const one=async(id,name,vs,o={})=>{const out=[];for(const v of vs){const a=await access(v,id,name,o);out.push(v+':'+code(a));}return out.join(' ');};
const ALL=['M','X1','S','X2','X3'];
(async()=>{
// HR-10 recalc
let r=await U.ADM('POST','/modules/'+LEADS+'/sharing-rules/recalculation',{});console.log('recalc',r.s,err(r));const st=await recalcIdle();
let m=await matrix('HR-10',null,{list:false});rec('HR-10',m.bad.length?'Fail':'Pass','Recalculate Leads ('+r.s+', '+st+'): '+(m.bad.length?m.bad.join('; '):'hierarchy matrix identical'));
// HR-11 Private -> Public RO -> Private
r=await U.ADM('PUT','/modules/'+LEADS+'/record-visibility',{mode:'public_read_only'});led('Leads -> public_read_only '+r.s);console.log('pro',r.s,err(r));await recalcIdle();await sleep(3000);
m=await matrix('HR-11 public RO',{M:ALL,X1:ALL,S:ALL,X2:ALL,X3:ALL},{list:false});
// expected edit: owner+hierarchy RW, others R
const wantRW={M:['M','X1','S','X2','X3'],X1:['X1','S','X2','X3'],S:['S'],X2:['X2'],X3:['X3']};const ebad=[];
for(const v of ALL)for(const o of ALL){const rw=m.res[v][o]==='RW';if(rw!==wantRW[v].includes(o))ebad.push(v+'->'+o+' '+m.res[v][o]);}
r=await U.ADM('PUT','/modules/'+LEADS+'/record-visibility',{mode:'hierarchy'});led('Leads -> hierarchy (back) '+r.s);await recalcIdle();await sleep(3000);
let m2=await matrix('HR-11 back private',null,{list:false});
rec('HR-11',(!m.bad.length&&!ebad.length&&!m2.bad.length)?'Pass':'Fail','Public Read Only: all read'+(m.bad.length?' (mismatch '+m.bad.join('; ')+')':'')+', edit only owner+hierarchy'+(ebad.length?' (wrong: '+ebad.join(', ')+')':'')+'; back to Private: '+(m2.bad.length?m2.bad.join('; '):'matrix identical'));
// HR-12 owner change S lead -> X3
const sl=ST.recs['QA SR HR S'];
r=await U.ADM('PATCH','/modules/'+LEADS+'/records/'+sl,{data:[{field:'owner',value:{kind:'string',value:ids.X3}}]});led('S lead owner -> X3 '+r.s);await sleep(3000);
const d=await one(sl,'QA SR HR S',ALL,{edit:false});
r=await U.ADM('PATCH','/modules/'+LEADS+'/records/'+sl,{data:[{field:'owner',value:{kind:'string',value:ids.S}}]});led('S lead owner -> S (back) '+r.s);await sleep(3000);
const b=await one(sl,'QA SR HR S',ALL,{edit:false});
rec('HR-12',(/M:R\?? X1:R\?? S:- X2:- X3:R/.test(d)&&/M:R\?? X1:R\?? S:R\?? X2:- X3:-/.test(b))?'Pass':'Check',`S lead owned by X3 (Team 1): ${d}; back to S: ${b} (M/X1 keep it because Team 1 is under HR)`);
})();
