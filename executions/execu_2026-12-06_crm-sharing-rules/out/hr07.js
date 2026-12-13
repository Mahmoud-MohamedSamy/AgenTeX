const R=require('./run.js');const {U,ids,ST,access,code,rec,led,err,sleep,mkLead,LEADS,recalcIdle}=R;const {mkRule,delRule,setActive}=require('./rules.js');const matrix=require('./matrix.js');
const one=async(id,name,vs,o={})=>{const out=[];for(const v of vs){const a=await access(v,id,name,o);out.push(v+':'+code(a));}return out.join(' ');};
const ALL=['M','X1','S','X2','X3'];
(async()=>{
// HR-07 criteria on M lead -> HR R/W
let r=await mkRule({name:'QA SR HR07 Crit',rule_type:'criteria',criteria:[{field:'first_name',operator:'equals',value:'QA SR HR M'}],criteria_pattern:null,target:{kind:'org_unit',id:ids.OU.hr},access_level:'read_write'});console.log('rule',r.s,r.e);
let m=await matrix('HR-07 on',{M:['M','X1','S','X2','X3'],X1:['M','X1','S','X2','X3'],S:['M','S'],X2:['M','X2'],X3:['X3']},{list:false});
const on=`S on M ${m.res.S.M}, X2 on M ${m.res.X2.M}, X1 on M ${m.res.X1.M}`;
let s=await setActive('QA SR HR07 Crit',false);console.log('off',s);
let m2=await matrix('HR-07 off',null,{list:false});
rec('HR-07',(!m.bad.length&&m.res.S.M==='RW'&&m.res.X2.M==='RW'&&!m2.bad.length)?'Pass':'Fail',`Criteria rule (M lead) -> HR R/W on: ${on}${m.bad.length?' mismatch '+m.bad.join('; '):''}; off: ${m2.bad.length?'mismatch '+m2.bad.join('; '):'back to hierarchy matrix'}`);
await delRule('QA SR HR07 Crit');
// HR-08 share X2 lead to S full, then revoke all
const x2=ST.recs['QA SR HR X2'];
r=await U.X2('PUT','/modules/'+LEADS+'/records/'+x2+'/shares',{shares:[{principal:{kind:'user',id:ids.S},access:'full_access'}],notify:false});
let by='X2';if(r.s===403){r=await U.ADM('PUT','/modules/'+LEADS+'/records/'+x2+'/shares',{shares:[{principal:{kind:'user',id:ids.S},access:'full_access'}],notify:false});by='ADM';}
led('share X2 lead -> S full by '+by+' '+r.s);console.log('share',by,r.s,err(r));
const during=await one(x2,'QA SR HR X2',ALL);
const rv=await U.ADM('DELETE','/modules/'+LEADS+'/records/'+x2+'/shares');led('revoke all shares X2 lead '+rv.s);console.log('revoke',rv.s,err(rv));
const after=await one(x2,'QA SR HR X2',ALL);
rec('HR-08',(/S:RW/.test(during)&&/M:RW X1:RW S:- X2:RW X3:-/.test(after))?'Pass':'Fail',`Share X2 lead -> S Full (by ${by}): ${during}; after Revoke all: ${after}`);
// HR-09 ADM lead shared to X3 only
if(!ST.recs['QA SR HR AdmLead'])await mkLead('ADM','QA SR HR AdmLead');const al=ST.recs['QA SR HR AdmLead'];
const before=await one(al,'QA SR HR AdmLead',ALL,{edit:false});
r=await U.ADM('PUT','/modules/'+LEADS+'/records/'+al+'/shares',{shares:[{principal:{kind:'user',id:ids.X3},access:'read'}],notify:false});led('share AdmLead -> X3 read '+r.s);
const sh=await one(al,'QA SR HR AdmLead',ALL,{edit:false});
const rv2=await U.ADM('DELETE','/modules/'+LEADS+'/records/'+al+'/shares');led('revoke AdmLead shares '+rv2.s);
rec('HR-09',/M:- X1:- S:- X2:- X3:R/.test(sh)?'Pass':'Info',`ADM lead shared with X3 only: before ${before}; shared ${sh} (superiors of X3 ${/M:R/.test(sh)?'DO':'do not'} gain access)`);
})();
