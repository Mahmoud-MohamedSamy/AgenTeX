const R=require('./run.js');const {U,ids,ST,rec,led,err,LEADS,arr}=R;
(async()=>{let vs=await U.M('GET','/modules/'+LEADS+'/views?kind=list');let l=arr(vs.j&&vs.j.data);if(!l.length)l=arr(vs.j&&vs.j.data&&vs.j.data.views);
const sv=l.find(v=>/shared to me/i.test(v.name||v.label||''));console.log('views',vs.s,l.length,sv&&(sv.name||sv.label),sv&&(sv.id||sv.view_id));
const vid=sv&&(sv.id||sv.view_id);const al=ST.recs['QA SR HR AdmLead'];
let r=await U.ADM('PUT','/modules/'+LEADS+'/records/'+al+'/shares',{shares:[{principal:{kind:'user',id:ids.M},access:'read'}],notify:false});led('share AdmLead -> M '+r.s);
const v=await U.M('GET','/modules/'+LEADS+'/records?view_id='+vid+'&per_page=100');const names=[...new Set((JSON.stringify(v.j).match(/QA SR HR [A-Za-z0-9]+/g)||[]))];
r=await U.ADM('DELETE','/modules/'+LEADS+'/records/'+al+'/shares');led('revoke AdmLead shares '+r.s);
rec('HR-18',(v.s===200&&names.length===1&&/AdmLead/.test(names[0]))?'Pass':'Fail','M "'+(sv&&(sv.name||sv.label))+'" ('+v.s+' '+err(v)+'): '+(names.join(', ')||'none')+'; hierarchy leads not listed');})();
