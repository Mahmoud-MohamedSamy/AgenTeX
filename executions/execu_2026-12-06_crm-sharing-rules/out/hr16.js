const R=require('./run.js');const {U,ids,ST,save,access,code,rec,led,err,sleep,LEADS,recalcIdle,vals}=R;const matrix=require('./matrix.js');const {mkRule,delRule}=require('./rules.js');
const one=async(id,name,vs,o={})=>{const out=[];for(const v of vs){const a=await access(v,id,name,o);out.push(v+':'+code(a));}return out.join(' ');};
const ALL=['M','X1','S','X2','X3'];const D='5a26c8b0-a170-487a-ac10-65dab792715d';const dim=k=>({dataset_id:D,field_key:k,grain:null,path:null,date_part:null,range:null});
(async()=>{
// HR-16 group target
let g=await U.ADM('POST','/iam/groups',{name:'QA SR HR Tree',description:'QA SR 6 Dec',members:[{kind:'org_unit_tree',id:ids.OU.hr}]});const gid=g.j&&g.j.data&&g.j.data.group_id;led('group QA SR HR Tree '+gid+' '+g.s);console.log('group',g.s,err(g));ST.groupHR=gid;save();
await mkRule({name:'QA SR HR16 Sales to Group',rule_type:'owner',source:{kind:'org_unit',id:ids.OU.sales},target:{kind:'user_group',id:gid},access_level:'read'});
const sl=await one(ST.recs['QA SR HR SalesLead'],'QA SR HR SalesLead',ALL,{edit:false});let m=await matrix('HR-16 with group rule',null,{list:false});
await delRule('QA SR HR16 Sales to Group');const gd=await U.ADM('DELETE','/iam/groups/'+gid);led('deleted group QA SR HR Tree '+gd.s);
let m2=await matrix('HR-16 after delete',null,{list:false});
rec('HR-16',(/M:R\?? X1:R\?? S:R\?? X2:R\?? X3:R/.test(sl)&&!m.bad.length&&!m2.bad.length)?'Pass':'Fail','Group (HR + sub-units) as rule target: Sales lead '+sl+'; hierarchy '+(m.bad.length?m.bad.join('; '):'unchanged')+'; after rule + group delete ('+gd.s+'): '+(m2.bad.length?m2.bad.join('; '):'unchanged'));
// HR-17 report + export
const spec={dimensions:[dim('first_name'),dim('owner')],measures:[],filters:[{dataset_id:D,field_key:'first_name',operator:'starts_with',value:'QA SR HR'}],sort:[],limit:100,where:null,row_groups:[],column_groups:null,show_detail_rows:true,show_sub_totals:false,show_grand_total:false,base_dataset_id:D,ir_version:14};
const rep={};for(const v of ['ADM','M','X1','S']){for(let i=0;i<4;i++){const q=await U[v]('POST','/reporting/query',{query_spec:spec});if(q.s>=500){await sleep(5000);continue;}rep[v]=q.s+':'+[...new Set((JSON.stringify(q.j).match(/QA SR HR [A-Za-z0-9]+/g)||[]).map(x=>x.slice(9)))].sort().join(',');break;}}
const exp={};for(const v of ['M','S']){const x=await U[v]('GET','/modules/'+LEADS+'/records/export?format=csv&scope=all&q='+encodeURIComponent('QA SR HR')+'&fields=first_name');exp[v]=x.s+':'+[...new Set((x.t.match(/QA SR HR [A-Za-z0-9]+/g)||[]).map(y=>y.slice(9)))].sort().join(',');}
console.log('report',JSON.stringify(rep),'export',JSON.stringify(exp));
const okR=rep.M&&['M','S','X1','X2','X3'].every(k=>rep.M.includes(k))&&!/SalesLead|AdmLead/.test(rep.M);
rec('HR-17',okR&&/X3/.test(exp.M)?'Pass':'Fail','Report "QA SR HR*": ADM '+rep.ADM+' | M '+rep.M+' | X1 '+rep.X1+' | S '+rep.S+'; export M '+exp.M+' | S '+exp.S);
// HR-18 shared to me
const al=ST.recs['QA SR HR AdmLead'];let r=await U.ADM('PUT','/modules/'+LEADS+'/records/'+al+'/shares',{shares:[{principal:{kind:'user',id:ids.M},access:'read'}],notify:false});led('share AdmLead -> M '+r.s);
const v=await U.M('GET','/modules/'+LEADS+'/records?view_id=system:shared_to_me&per_page=100');const names=[...new Set((JSON.stringify(v.j).match(/QA SR HR [A-Za-z0-9]+/g)||[]))];
r=await U.ADM('DELETE','/modules/'+LEADS+'/records/'+al+'/shares');led('revoke AdmLead shares '+r.s);
rec('HR-18',(v.s===200&&names.length===1&&/AdmLead/.test(names[0]))?'Pass':'Fail','M "Leads Shared to Me" ('+v.s+'): '+(names.join(', ')||'none')+' - hierarchy leads not listed');
})();
