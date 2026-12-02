const O=P('owner');const o={};const base=`/help-centers/${HC}/widgets`;
let d=await O('POST','/desk/departments',{name:'QA HW Dept 2',agent_user_ids:[OWNID]});const D2=d.j?.data?.id;o.dept=d.s+' '+D2;ledger(`PROD R2: department "QA HW Dept 2" ${D2}`);
o.deptPub=(await O('PATCH',`/desk/departments/${D2}`,{name:'QA HW Dept 2',display_in_help_center:true})).j?.data?.visibility;
const c=await O('POST',base,{name:'QA Help Widget 2'});const w=c.j.data;ledger(`PROD R2: widget "QA Help Widget 2" ${w.id}`);
const mods=[{kind:'kb',enabled:true},{kind:'tickets',enabled:true},{kind:'community',enabled:false},{kind:'chat',enabled:false}];
const p=await O('PUT',`${base}/${w.id}`,{name:w.name,department_id:D2,auth_mode:'jwt',show_in_help_center:false,allowed_origins:['http://localhost:8788'],identity_namespace:'qa-hw-1202',config:{...w.config,modules:mods,screenshots:true},row_version:w.row_version});o.put=p.s+' '+(p.s>=300?p.t.slice(0,300):'');
const sec=await O('POST',`${base}/${w.id}/jwt-secret`);const FR='C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/frame';
fs.writeFileSync(FR+'/qa2-secret.json',JSON.stringify({cur:sec.j.data.secret}));const g=(await O('GET',`${base}/${w.id}`)).j.data;
fs.writeFileSync(FR+'/qa2-keys.json',JSON.stringify({id:w.id,key:g.key,snippet:g.snippet,dept:D2}));o.secretLen=sec.j.data.secret.length;
const a=await O('POST',`${base}/${w.id}/workspaces`,{workspace_id:'11111111-2222-4333-8444-555555555501',name:'QA HW Org 1'});o.ws=a.s;
// KB: category in D2 + articles
const cat=await O('POST','/desk/kb/categories',{name:'QA HW Category',description:'QA help widgets run',department_id:D2,hidden_from_help_center:false});const CID=cat.j?.data?.id;o.cat=cat.s+' '+CID;ledger(`PROD R2: KB category "QA HW Category" ${CID}`);
const arts={};for(const [k,t,vis,pub] of [['all','QA HW article all users','all_users',true],['reg','QA HW article registered only','registered_users',true],['draft','QA HW article draft','all_users',false]]){
 const r=await O('POST','/desk/kb/articles',{title:t,body_html:'<p>QA help widgets run test article ('+k+'). Search word: zephyrqa.</p>',summary:'QA test article '+k,category_id:CID,visibility:vis,tags:[]});arts[k]=r.j?.data?.id;ledger(`PROD R2: KB article "${t}" ${arts[k]}`);
 if(pub&&arts[k])o['pub_'+k]=(await O('POST',`/desk/kb/articles/${arts[k]}/publish`,{})).s;o['art_'+k]=r.s}
fs.writeFileSync(RUN+'/out/r2-setup.json',JSON.stringify({D2,W:w.id,CID,arts}));return o;
