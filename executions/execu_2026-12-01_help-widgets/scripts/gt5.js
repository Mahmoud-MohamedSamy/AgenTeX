eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const O=P('owner');const o={};const KEY=fs.readFileSync(RUN+'/out/gt-key.txt','utf8').trim();const ORG='http://localhost:8790';const T=fs.readFileSync(RUN+'/out/gt-tree-id.txt','utf8').trim();const TB=`/desk/help-center/guided/trees/${T}`;
const s=await wsession(KEY,ORG);const g={ws:s.j?.data?.session,hk:s.j?.data?.help_center_key};
const pt=async(app)=>{const x=await hcApi(g,'GET','guided/tree?language=en'+(app?'&app='+app:''),undefined,ORG);return x.j?.data||x.t.slice(0,300)};
const sum=d=>typeof d==='string'?d:{v:d.version,prompt:d.prompt,choices:(d.choices||[]).map(c=>c.label+' ['+c.kind+']'+(c.choices?' > '+c.choices.map(x=>x.label+' ['+x.kind+'] '+(x.articles?x.articles.map(a=>a.title).join(' | '):'')).join(' ; '):'')+(c.articles?' : '+c.articles.map(a=>a.title).join(' | '):''))};
let t=(await O('GET',TB)).j.data;
// stale revision publish
let r=await O('POST',`${TB}/publish`,{revision:t.revision-1});o.publishStale=r.s+' '+r.t.slice(0,200);
r=await O('POST',`${TB}/publish`,{revision:t.revision});o.publish=r.s+' '+(r.s>=300?r.t.slice(0,300):JSON.stringify({rev:r.j?.data?.revision,pub:r.j?.data?.published_version,chg:r.j?.data?.has_changes}));
o.pub_desk=sum(await pt('desk'));o.pub_vault=sum(await pt('vault'));o.pub_noapp=sum(await pt(''));
o.pub_ar=(await (async()=>{const x=await hcApi(g,'GET','guided/tree?language=ar&app=desk',undefined,ORG);return x.j?.data?.prompt+' / '+(x.j?.data?.choices||[]).map(c=>c.label).join(', ')})());
// validation
t=(await O('GET',TB)).j.data;const base=JSON.parse(JSON.stringify(t.draft));const L=en=>({en,ar:''});
const tryDraft=async(name,mut)=>{const c=JSON.parse(JSON.stringify(base));mut(c);const cur=(await O('GET',TB)).j.data;const x=await O('PUT',`${TB}/draft`,{revision:cur.revision,content:c});o['val_'+name]=x.s+' '+(x.s>=300?(x.j?.error?.code+' '+JSON.stringify(x.j?.error?.details||'').slice(0,250)):'saved')};
await tryDraft('emptyLabel',c=>{c.choices[1].label=L('')});
await tryDraft('labelTooLong',c=>{c.choices[1].label=L('x'.repeat(81))});
await tryDraft('dupIds',c=>{c.choices[1].id='qa-none'});
await tryDraft('16choices',c=>{for(let i=0;i<12;i++)c.choices.push({kind:'dead_end',id:'qa-x'+i,label:L('QA x'+i),hint:null,source:null})});
await tryDraft('noArticles',c=>{c.choices[1].articles=[]});
await tryDraft('badArticle',c=>{c.choices[1].articles=['00000000-0000-0000-0000-000000000001']});
await tryDraft('emptyQuestion',c=>{c.choices[0].choices=[]});
await tryDraft('depth7',c=>{let n=c.choices[0];for(let i=0;i<6;i++){const q={kind:'question',id:'qa-d'+i,label:L('QA d'+i),hint:null,source:null,prompt:L('QA depth '+i),choices:[{kind:'dead_end',id:'qa-de'+i,label:L('QA end'+i),hint:null,source:null}]};n.choices.push(q);n=q}});
await tryDraft('xss',c=>{c.choices[1].label=L('<img src=x onerror=alert(1)>QA')});
// put draft back to base and check has_changes/discard
const cur=(await O('GET',TB)).j.data;o.afterValidation={rev:cur.revision,chg:cur.has_changes,label1:cur.draft.choices[1].label.en};
r=await O('POST',`${TB}/discard`,{revision:cur.revision});o.discard=r.s+' '+(r.s>=300?r.t.slice(0,200):JSON.stringify({chg:r.j?.data?.has_changes,label1:r.j?.data?.draft?.choices?.[1]?.label?.en}));
o.pub_after=sum(await pt('desk'));
return o;
