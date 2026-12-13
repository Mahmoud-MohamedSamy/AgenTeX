const R=require('./run.js');const {U,ids,ST,save,led,err}=R;
(async()=>{let r=await U.ADM('POST','/iam/groups',{name:'QA SR عربي 😀',description:'x',members:[{kind:'user',id:ids.S}]});const id=r.j.data&&r.j.data.group_id;led('group emoji '+id);
const g=await U.ADM('GET','/iam/groups/'+id);const n=g.j.data.name;console.log('stored name',JSON.stringify(n),[...n].map(c=>c.codePointAt(0).toString(16)).join(' '));
const d=await U.ADM('DELETE','/iam/groups/'+id);led('deleted group emoji '+d.s);
// spaces variants
for(const v of ['QA  SR G A','QA SR  G A',' QA SR G A','QA\u00a0SR G A']){const x=await U.ADM('POST','/iam/groups',{name:v,members:[{kind:'user',id:ids.S}]});const gid=x.j.data&&x.j.data.group_id;let stored='';if(gid){stored=(await U.ADM('GET','/iam/groups/'+gid)).j.data.name;led('group space variant '+gid);const dd=await U.ADM('DELETE','/iam/groups/'+gid);led('deleted '+dd.s);}console.log(JSON.stringify(v),x.s,err(x),'stored',JSON.stringify(stored));}
})();
