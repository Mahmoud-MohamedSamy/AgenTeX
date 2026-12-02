const O=P('owner');const c=await O('GET','/desk/kb/categories');const a=await O('GET','/desk/kb/articles?page_size=5');
return {c:c.s+' '+c.t.slice(0,600),a:a.s+' '+a.t.slice(0,500)};
