const s=S('ndc-staging-owner');const o={};const st=r=>r.s+' '+(r.s>=300?r.t.slice(0,300):'');const D='1c06bdfa-f06a-46f1-9d97-41c2cfa3467b';
const c=(await s('GET','/desk/kb/categories')).j;const x=arr(c?.data)[0];o.catKeys=Object.keys(x||{}).join(' ');o.cat=String(JSON.stringify(c)).slice(0,300);
if(0){}
const r=await s('POST','/desk/kb/categories',{name:'QA RT 3191 Help',department_id:D,visibility:'all_users'});o.create=st(r);const cid=r.j?.data?.id;
if(cid){ledger(`STG: KB category "QA RT 3191 Help" ${cid} — DELETE`);
 const a=await s('POST','/desk/kb/articles',{title:'QA RT 3191 How to reset your password',body_html:'<p>To reset your password, open the sign-in page and click <strong>Forgot password</strong>. Enter your email address. We send a reset link that works for 30 minutes. Open the link and choose a new password with at least 8 characters.</p>',category_id:cid,visibility:'all_users',status:'published'});o.article=st(a);const aid=a.j?.data?.id;
 if(aid){ledger(`STG: KB article "QA RT 3191 How to reset your password" ${aid} — DELETE+PURGE`);if(a.j.data.status!=='published'){const q=await s('POST',`/desk/kb/articles/${aid}/publish`,{});o.pub=st(q)}}
 const stt=JSON.parse(fs.readFileSync(path.join(RUN,'out/stg-3191-state.json'),'utf8'));Object.assign(stt,{kbCat:cid,kbArt:aid});save('stg-3191-state.json',stt)}
return o;
