const id='65dae375-4abf-4271-ac39-f40a40aa2ef1';const g=await api('GET','/iam/groups/'+id);
const l=await api('GET','/iam/groups?per_page=50');
return {get:[g.s,g.t.slice(0,200)],list:arr(l.j.data).map(x=>x.name.slice(0,30)+' '+x.group_id.slice(0,8))};
