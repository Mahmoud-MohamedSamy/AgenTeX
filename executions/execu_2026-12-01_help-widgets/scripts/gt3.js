const O=P('owner');const arts=arr((await O('GET','/desk/kb/articles?page_size=100')).j?.data);
return {n:arts.length,keys:Object.keys(arts[0]||{}).join(','),sample:arts.slice(0,40).map(a=>[a.id.slice(0,8),a.status,a.visibility,(a.title||'').slice(0,40),a.department_id?.slice?.(0,8)||a.department?.name])};
