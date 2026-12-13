const s=S('ndc-staging-owner');const o={};const st=r=>r.s+' '+(r.s>=300?r.t.slice(0,400):'');const HCS='e74f2abb-e28d-400e-908c-f2c54862e389',WID='1414bb75-7bc6-41dc-93f4-ec0824cf7c21';
const S0=JSON.parse(fs.readFileSync(path.join(RUN,'out/stg-3191-state.json'),'utf8'));
if(!S0.kbArt2){const a=await s('POST','/desk/kb/articles',{title:'QA RT 3191 Change your email address',body_html:'<p>To change the email address on your account, open <strong>My profile</strong>, choose <strong>Email</strong>, enter the new address and confirm it from the message we send. The old address stops working once the new one is confirmed.</p>',category_id:S0.kbCat,visibility:'all_users',status:'published'});o.art2=st(a);S0.kbArt2=a.j?.data?.id;if(S0.kbArt2){ledger(`STG: KB article "QA RT 3191 Change your email address" ${S0.kbArt2} — DELETE+PURGE`);if(a.j.data.status!=='published')o.pub2=st(await s('POST',`/desk/kb/articles/${S0.kbArt2}/publish`,{}))}}
const L=en=>({en,ar:''});
const content={schema:1,prompt:L('What do you need help with?'),choices:[
 {kind:'question',id:'qa-signin',label:L('QA RT Signing in and account'),hint:L('Passwords and email'),source:null,prompt:L('What do you need to do?'),choices:[
   {kind:'articles',id:'qa-forgot',label:L('QA RT I forgot my password'),hint:null,source:null,articles:[S0.kbArt,S0.kbArt2]},
   {kind:'dead_end',id:'qa-signin-else',label:L('QA RT Something else'),hint:null,source:null}]},
 {kind:'dead_end',id:'qa-none',label:L('QA RT None of these'),hint:null,source:null}]};
let r=await s('POST','/desk/help-center/guided/trees',{help_center_id:HCS,widget_id:WID,department_id:null});o.treeCreate=st(r);const t=r.j?.data;
if(t){S0.tree=t.id;ledger(`STG: guided tree ${t.id} for QA RT 3194 widget — DELETE at cleanup`);
 r=await s('PUT',`/desk/help-center/guided/trees/${t.id}/draft`,{revision:t.revision,content});o.draft=st(r);const rev=r.j?.data?.revision;
 r=await s('POST',`/desk/help-center/guided/trees/${t.id}/publish`,{revision:rev});o.publish=st(r)}
save('stg-3191-state.json',S0);return o;
