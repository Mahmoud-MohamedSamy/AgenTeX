const id='65dae375-4abf-4271-ac39-f40a40aa2ef1';const u=await api('GET','/iam/groups/'+id+'/usages');const d=await api('DELETE','/iam/groups/'+id);const g=await api('GET','/iam/groups/'+id);
return {usages:u.t.slice(0,300),del:[d.s,d.t.slice(0,300)],after:g.s};
