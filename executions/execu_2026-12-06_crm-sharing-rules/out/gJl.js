const R=require('./run.js');const {U,ids,rec,led,err,sleep,LEADS,vals,arr}=R;
(async()=>{const mk=async n=>{const r=await U.ADM('POST','/modules/'+LEADS+'/records',{data:vals({first_name:n,last_name:'Reg',single_line_3_9:'x'})});const id=r.j.data.id;led('record '+n+' '+id+' by ADM');return id;};
const a=await mk('QA SR J2 Direct');const s=await U.ADM('PUT','/modules/'+LEADS+'/records/'+a+'/shares',{shares:[{principal:{kind:'user',id:ids.M},access:'read'}],notify:false});led('share J2 Direct -> M '+s.s);
const out=[];for(const t of [0,5,20,60]){await sleep(t*1000);const g=await U.M('GET','/modules/'+LEADS+'/records/'+a);const l=await U.M('GET','/modules/'+LEADS+'/records?q='+encodeURIComponent('QA SR J2 Direct')+'&per_page=50');const l2=await U.M('GET','/modules/'+LEADS+'/records?per_page=100&sort=-created_at');out.push(`t+${t}s get ${g.s} search-list ${l.t.includes(a)} plain-list ${l2.t.includes(a)}`);}
console.log('share',s.s,err(s));out.forEach(x=>console.log(x));
rec('J1 direct share in list',out.every(x=>/get 200 search-list true/.test(x))?'Pass':'Check','Lead shared with M (read, PUT '+s.s+'): '+out.join(' | '));
await U.ADM('DELETE','/modules/'+LEADS+'/records/'+a+'/shares');const d=await U.ADM('DELETE','/modules/'+LEADS+'/records/'+a);led('deleted record QA SR J2 Direct '+d.s);})();
