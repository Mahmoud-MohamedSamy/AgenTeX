const O=P('owner');const o={};
const c=await O('GET','/salesiq/conversations?limit=10',undefined,{'x-app-key':'salesiq'});o.list=c.s+' '+c.t.slice(0,200);
const l=arr(c.j?.data?.conversations||c.j?.data?.items||c.j?.data);o.convs=l.slice(0,5).map(x=>JSON.stringify({id:x.id,st:x.status,v:x.visitor?.name||x.visitor_name,email:x.visitor?.email,dept:x.department_name||x.department?.name,q:x.question||x.last_message?.text||x.preview,op:x.operator_name||x.assignee?.name,created:x.created_at}).slice(0,300));
const ops=await O('GET','/salesiq/operators',undefined,{'x-app-key':'salesiq'});o.operators=ops.s+' '+JSON.stringify(arr(ops.j?.data?.operators||ops.j?.data).map(x=>[x.user_id?.slice(0,8)||x.id?.slice(0,8),x.name,x.status,x.role])).slice(0,400);
return o;
