const p=P('owner');const o={};
const c=await p('GET','/desk/kb/categories');o.c=c.s+' '+c.t.slice(0,1500);
const g=await p('GET','/desk/kb/category-groups');o.g=g.s+' '+g.t.slice(0,800);
return o;
