const LF='9f189148-feb5-4d70-b1e8-5bd8de533d04';const o={};
const list=async()=>{const m=[];for(let p=0,cur='';p<60;p++){const r=await api('crm','GET',`/audit/recycle-bin/items?app_key=crm&app_key=iam&app_key=workflow&app_key=reporting&limit=200${cur}`);for(const it of L(r.j?.data))if(it.module_id===LF||/QA (LF|RT26)/i.test(it.record_label||''))m.push(it.id);const n=r.j?.meta?.next_cursor;if(!n)break;cur='&cursor='+encodeURIComponent(n);}return m;};
let m=await list();o.before=m.length;let ok=0,nf=0,other=0;
for(let i=0;i<m.length;i+=25){const b=m.slice(i,i+25);const r=await api('crm','POST','/audit/recycle-bin/delete',{ids:b});if(r.s<300)ok+=b.length;else if(r.s===404){for(const id of b){const x=await api('crm','POST','/audit/recycle-bin/delete',{ids:[id]});if(x.s<300)ok++;else if(x.s===404)nf++;else other++;}}else other+=b.length;}
o.purged=ok;o.notFound=nf;o.other=other;o.after=(await list()).length;log(JSON.stringify(o));led('6 Dec cleanup CRM bin LF '+JSON.stringify(o));
