eval(fs.readFileSync(path.join(RUN,"scripts/liblive.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};const S0=st();const p=P('owner');
const base={category_id:'4875b720-e251-4af8-923c-b97cc97793e1',visibility:'registered_users'};
const list=[{title:'QA RT 3189 تغيير رقم الجوال في حسابك',summary:'طريقة تغيير رقم الجوال المسجل في حسابك.',body_html:'<p>افتح الإعدادات ثم اختر تغيير رقم الجوال وأدخل الرقم الجديد.</p>',tags:['الجوال']},
 {title:'QA RT 3189 zebrafax members billing guide',summary:'Members-only zebrafax billing steps.',body_html:'<p>QA test article, will be deleted.</p>',tags:['zebrafax']}];
const ids=[];
for(const a of list){const r=await p('POST','/desk/kb/articles',{...base,...a,status:'published'});const d=r.j?.data;o[a.title.slice(-20)]=r.s+' '+(d?.status||r.t.slice(0,200))+' vis='+d?.visibility;if(d?.id){ids.push(d.id);ledger(`LIVE: KB article "${a.title}" ${d.id} (registered_users) — DELETE+PURGE`)}
 if(d?.id&&d.status!=='published'){const q=await p('POST',`/desk/kb/articles/${d.id}/publish`,{});o['pub'+ids.length]=q.s+' '+q.j?.data?.status}}
setSt({articles:ids});return o;
