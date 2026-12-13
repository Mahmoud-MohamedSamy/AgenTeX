const O=S('ndc-staging-owner');const base={category_id:'59a2b38e-83d5-4b7c-9974-a741ee9aab3b',section_id:'a3b0ba91-d326-4c55-aee8-32a3eee71a56',visibility:'all_users'};
const list=[{title:'QA RT 3189 تغيير رقم الجوال في حسابك',summary:'طريقة تغيير رقم الجوال المسجل في حسابك.',body_html:'<p>افتح الإعدادات ثم اختر تغيير رقم الجوال وأدخل الرقم الجديد.</p>',tags:['الجوال']}];
for(let i=1;i<=6;i++)list.push({title:`QA RT 3189 zebrafax guide ${i}`,summary:`Zebrafax setup step ${i}.`,body_html:`<p>Zebrafax step ${i}.</p>`,tags:['zebrafax']});
const out=[];
for(const a of list){const r=await O('POST','/desk/kb/articles',{...base,...a,status:'published'});const d=r.j?.data;out.push([a.title,r.s,d?.id,d?.status,r.s>=300?r.t.slice(0,300):'']);if(d?.id)ledger(`NDC-Staging KB article "${a.title}" ${d.id} (3189)`)}
save('stg-3189-articles.json',out);return out;
