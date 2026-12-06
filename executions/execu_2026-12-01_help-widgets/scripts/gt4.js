eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const O=P('owner');const o={};const KEY=fs.readFileSync(RUN+'/out/gt-key.txt','utf8').trim();const ORG='http://localhost:8790';
const GW=fs.readFileSync(RUN+"/out/gt-widget-id.txt","utf8").trim();const GWB=`/help-centers/${HC}/widgets/${GW}`;
// allow origin
let w=(await O("GET",GWB)).j.data;let r=await O("PUT",GWB,{name:w.name,department_id:null,auth_mode:'anonymous',show_in_help_center:false,allowed_origins:[ORG],identity_namespace:w.identity_namespace,config:w.config,row_version:w.row_version});o.origin=r.s+' '+(r.s>=300?r.t.slice(0,200):'');
// articles
const arts=arr((await O('GET','/desk/kb/articles?page_size=100')).j?.data);const A=p=>arts.find(a=>a.id.startsWith(p));
const ids={merge:A('ab95ba5c').id,close:A('d40b3e9b').id,canned:A('79298960').id,transfer:A('648bb1c1').id};
// QA draft article (not published)
r=await O('POST','/desk/kb/articles',{title:'QA Guided draft-only article',body_html:'<p>QA draft, never published.</p>',summary:'QA',category_id:A('ab95ba5c').category_id,section_id:null,visibility:'all_users',tags:[]});
ids.draft=r.j?.data?.id;o.draftArt=r.s+' '+(r.j?.data?.status||r.t.slice(0,200));if(ids.draft)ledger(`PROD GT: KB article "QA Guided draft-only article" ${ids.draft} (draft) — DELETE at cleanup`);
fs.writeFileSync(RUN+'/out/gt-ids.json',JSON.stringify(ids));
// tree
r=await O('POST','/desk/help-center/guided/trees',{help_center_id:HC,widget_id:GW,department_id:null});o.treeCreate=r.s+' '+(r.s>=300?r.t.slice(0,300):'');const t=r.j?.data;if(!t)return o;
ledger(`PROD GT: guided tree ${t.id} for QA Guided Widget — DELETE at cleanup`);fs.writeFileSync(RUN+'/out/gt-tree-id.txt',t.id);
o.tree={id:t.id,rev:t.revision,pub:t.published_version,chg:t.has_changes,seeded:JSON.stringify(t.draft).slice(0,300),seed_notes:t.seed_notes};
// public view before our draft
const s=await wsession(KEY,ORG);o.session=s.s+' '+(s.s>=300?s.t.slice(0,200):'');const g={ws:s.j?.data?.session,hk:s.j?.data?.help_center_key};
const pt=async()=>{const x=await hcApi(g,'GET','guided/tree?language=en&app=desk',undefined,ORG);return x.s+' '+x.t.slice(0,600)};
o.publicBeforeDraft=await pt();
const L=(en)=>({en,ar:''});
const content={schema:1,prompt:L('QA: What do you need help with?'),choices:[
 {kind:'question',id:'qa-tickets',label:L('QA Tickets'),hint:L('Merge, close'),source:null,prompt:L('QA: Which ticket task?'),choices:[
   {kind:'articles',id:'qa-merge-close',label:L('QA Merge or close a ticket'),hint:null,source:null,articles:[ids.merge,ids.close]},
   {kind:'articles',id:'qa-draft-only',label:L('QA Draft article only'),hint:null,source:null,articles:[ids.draft]},
   {kind:'dead_end',id:'qa-tickets-else',label:L('QA Something else'),hint:null,source:null}]},
 {kind:'articles',id:'qa-chat',label:L('QA Chat help'),hint:null,source:null,articles:[ids.canned,ids.transfer]},
 {kind:'articles',id:'qa-vault-only',label:L('QA Vault only'),hint:null,source:null,articles:[ids.canned],apps:['vault']},
 {kind:'dead_end',id:'qa-none',label:L('QA None of these'),hint:null,source:null}]};
r=await O('PUT',`/desk/help-center/guided/trees/${t.id}/draft`,{revision:t.revision,content});o.saveDraft=r.s+' '+(r.s>=300?r.t.slice(0,400):JSON.stringify({rev:r.j?.data?.revision,chg:r.j?.data?.has_changes}));
o.publicAfterDraftBeforePublish=await pt();
return o;
