const R=require('./run.js');const {U,ids,ST,access,code,rec,led,err,sleep,LEADS,recalcIdle}=R;const matrix=require('./matrix.js');const {mkRule,delRule}=require('./rules.js');
const one=async(id,name,vs,o={})=>{const out=[];for(const v of vs){const a=await access(v,id,name,o);out.push(v+':'+code(a));}return out.join(' ');};
const ALL=['M','X1','S','X2','X3'];const KEY='general.company.hierarchy.preference';
const pref=async()=>{const r=await U.ADM('GET','/settings/resolved?app_key=general&key='+KEY+'&scope_type=Org');return r.j.data;};
const setPref=async(v,ver)=>{const r=await U.ADM('PUT','/settings/values',{app_key:'general',key:KEY,scope_type:'Org',scope_id:null,value_json:JSON.stringify(v),expected_version:ver});led('hierarchy pref -> '+v+' '+r.s);return r;};
(async()=>{
// HR-13 promote X2 -> Supervisor
let r=await U.ADM('POST','/iam/users/'+ids.X2+'/profiles',{profile_id:ids.P.supervisor,scope_id:ids.OU.hr,replace:true});led('X2 -> Supervisor '+r.s);await sleep(3000);
let m=await matrix('HR-13 X2 Supervisor',{M:ALL,X1:['X1','S','X3'],S:['S'],X2:['X2','S','X3'],X3:['X3']},{list:false});
r=await U.ADM('POST','/iam/users/'+ids.X2+'/profiles',{profile_id:ids.P.user,scope_id:ids.OU.hr,replace:true});led('X2 -> User (back) '+r.s);await sleep(3000);
let m2=await matrix('HR-13 back',null,{list:false});
rec('HR-13',(!m.bad.length&&!m2.bad.length)?'Pass':'Fail','X2 promoted to Supervisor: '+(m.bad.length?m.bad.join('; '):'X2 sees S and X3, X1 loses X2 (same rank), M unchanged')+'; back to User: '+(m2.bad.length?m2.bad.join('; '):'matrix identical'));
// HR-14 move S to Sales and back
r=await U.ADM('PATCH','/iam/users/'+ids.S,{org_unit_id:ids.OU.sales});led('S -> Sales '+r.s);await sleep(3000);
const sl=ST.recs['QA SR HR S'];const d=await one(sl,'QA SR HR S',ALL,{edit:false});
r=await U.ADM('PATCH','/iam/users/'+ids.S,{org_unit_id:ids.OU.hr});led('S -> HR (back) '+r.s);await sleep(3000);
m=await matrix('HR-14 back',null,{list:false});
rec('HR-14',(/M:- X1:- S:R\?? X2:- X3:-/.test(d)&&!m.bad.length)?'Pass':'Fail','S moved HR -> Sales: S lead '+d+'; back in HR: '+(m.bad.length?m.bad.join('; '):'matrix identical'));
// HR-15 reporting mode
const p0=await pref();console.log('pref before',p0.value_json,p0.version);
r=await U.ADM('PATCH','/iam/users/'+ids.X3+'/reporting-manager',{reporting_manager_id:ids.S});led('X3 reporting manager -> S '+r.s);console.log('rm',r.s,err(r));
r=await setPref('reporting',p0.version);console.log('pref reporting',r.s,err(r));await sleep(4000);
m=await matrix('HR-15 reporting',{M:['M'],X1:['X1'],S:['S','X3'],X2:['X2'],X3:['X3']},{list:false});
let rr=await mkRule({name:'QA SR HR15 Sales to HR',rule_type:'owner',source:{kind:'org_unit',id:ids.OU.sales},target:{kind:'org_unit',id:ids.OU.hr},access_level:'read'});
const sales=await one(ST.recs['QA SR HR SalesLead'],'QA SR HR SalesLead',ALL,{edit:false});await delRule('QA SR HR15 Sales to HR');
const p1=await pref();r=await setPref('role',p1.version);console.log('pref back',r.s,err(r));
r=await U.ADM('PATCH','/iam/users/'+ids.X3+'/reporting-manager',{reporting_manager_id:null});led('X3 reporting manager -> null '+r.s);console.log('rm clear',r.s,err(r));await sleep(4000);
m2=await matrix('HR-15 back role',null,{list:false});const p2=await pref();
rec('HR-15',(!m.bad.length&&/M:R\?? X1:R\?? S:R\?? X2:R\?? X3:-/.test(sales)&&!m2.bad.length)?'Pass':'Fail','Reporting mode (X3 reports to S): '+(m.bad.length?'mismatch '+m.bad.join('; '):'S sees X3 lead, M/X1 see only own')+'; rule Sales->HR still adds: '+sales+'; back to Role: '+(m2.bad.length?m2.bad.join('; '):'matrix identical')+'; pref '+p0.version+' -> '+p2.version+' value '+p2.value_json);
})();
