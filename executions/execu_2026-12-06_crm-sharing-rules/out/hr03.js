const R=require('./run.js');const {U,ids,ST,access,code,rec,led,err,sleep,mkLead,LEADS}=R;const {mkRule,delRule,putRule,setActive}=require('./rules.js');const matrix=require('./matrix.js');
const SU='7e5e7c27-46e4-4bf6-b021-7bd219d34472';
const one=async(id,name,vs,o={})=>{const out=[];for(const v of vs){const a=await access(v,id,name,o);out.push(v+':'+code(a));}return out.join(' ');};
const same=(m,t)=>m.bad.length?t+' CHANGED: '+m.bad.join('; '):t+' hierarchy matrix unchanged';
const ALL=['M','X1','S','X2','X3'];
(async()=>{
if(!ST.recs['QA SR HR SalesLead']){const c=await mkLead('ADM','QA SR HR SalesLead',{owner:SU});console.log('sales lead',c.s,c.e);}
const sl=ST.recs['QA SR HR SalesLead'];const o=await R.getRec('ADM',sl);console.log('owner is sales user',String(o.owner).includes(SU)||JSON.stringify(o.owner).slice(0,80));
// HR-03
let r=await mkRule({name:'QA SR HR03 Sales to HR',rule_type:'owner',source:{kind:'org_unit',id:ids.OU.sales},target:{kind:'org_unit',id:ids.OU.hr},access_level:'read'});console.log('rule',r.s,r.e,r.st);
let acc=await one(sl,'QA SR HR SalesLead',ALL);let m=await matrix('HR-03 matrix',null,{list:false});
rec('HR-03',(/M:R .*X1:R .*S:R .*X2:R .*X3:-/.test(acc)&&!m.bad.length)?'Pass':'Fail','Rule Sales->HR Read: Sales lead '+acc+'; '+same(m,'HR'));
await delRule('QA SR HR03 Sales to HR');
// HR-04
r=await mkRule({name:'QA SR HR04 HR to Team1',rule_type:'owner',source:{kind:'org_unit',id:ids.OU.hr},target:{kind:'org_unit',id:ids.OU.team1},access_level:'read'});console.log('rule',r.s,r.e);
const exp4={...require('./matrix.js').EXP};
m=await matrix('HR-04 matrix',{M:['M','X1','S','X2','X3'],X1:['X1','S','X2','X3'],S:['S'],X2:['X2'],X3:['M','X1','S','X2','X3']},{list:false});
const x3=[];for(const k of ['M','X1','S','X2']){x3.push(k+':'+m.res.X3[k]);}
rec('HR-04',(!m.bad.length&&x3.every(s=>/:R$/.test(s)))?'Pass':'Fail','Rule HR->Team1 Read: X3 now on HR leads '+x3.join(' ')+'; '+(m.bad.length?'mismatch '+m.bad.join('; '):'rest of matrix unchanged'));
// HR-05 superiors on
let p=await putRule('QA SR HR04 HR to Team1',{superiors_allowed:true});console.log('superiors on',p.s,p.e);
m=await matrix('HR-05 matrix',{M:['M','X1','S','X2','X3'],X1:['X1','S','X2','X3'],S:['S'],X2:['X2'],X3:['M','X1','S','X2','X3']},{list:false});
rec('HR-05',m.bad.length?'Info':'Pass','Superiors Allowed on (rule HR->Team1): '+(m.bad.length?'changed: '+m.bad.join('; '):'no change for HR users (they already see their own unit by hierarchy); X3 unchanged'));
await delRule('QA SR HR04 HR to Team1');
// HR-06 same unit HR->HR
r=await mkRule({name:'QA SR HR06 HR to HR',rule_type:'owner',source:{kind:'org_unit',id:ids.OU.hr},target:{kind:'org_unit',id:ids.OU.hr},access_level:'read'});console.log('rule',r.s,r.e);
m=await matrix('HR-06 matrix',{M:['M','X1','S','X2','X3'],X1:['M','X1','S','X2','X3'],S:['M','X1','S','X2'],X2:['M','X1','S','X2'],X3:['X3']},{list:false});
const keepRW=['S','X2'].every(k=>m.res.M[k]==='RW'&&m.res.X1[k]==='RW');
rec('HR-06',(!m.bad.length&&m.res.S.X2==='R'&&m.res.X2.S==='R'&&keepRW)?'Pass':'Fail','Rule HR->HR Read: S on X2 '+m.res.S.X2+', X2 on S '+m.res.X2.S+', S on M '+m.res.S.M+', X1 on M '+m.res.X1.M+'; M/X1 keep RW on S,X2: '+keepRW+(m.bad.length?'; mismatch '+m.bad.join('; '):''));
await delRule('QA SR HR06 HR to HR');
m=await matrix('HR-06 after delete',null,{list:false});rec('HR-06b',m.bad.length?'Fail':'Pass','After deleting HR->HR rule: '+same(m,'')+' (S/X2 lost each other, M/X1 kept)');
})();
