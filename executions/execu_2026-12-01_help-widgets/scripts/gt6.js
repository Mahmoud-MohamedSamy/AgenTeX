eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const O=P('owner');const o={};const KEY=fs.readFileSync(RUN+'/out/gt-key.txt','utf8').trim();const ORG='http://localhost:8790';const T=fs.readFileSync(RUN+'/out/gt-tree-id.txt','utf8').trim();const TB=`/desk/help-center/guided/trees/${T}`;
const s=await wsession(KEY,ORG);const g={ws:s.j?.data?.session,hk:s.j?.data?.help_center_key};
const pt=async()=>{const x=await hcApi(g,'GET','guided/tree?language=en&app=desk',undefined,ORG);return x.s+' '+JSON.stringify((x.j?.data?.choices||[]).map(c=>c.label+(c.choices?'>'+c.choices.map(y=>y.label).join('/'):'')))};
const base=JSON.parse(JSON.stringify((await O('GET',TB)).j.data.draft));const L=en=>({en,ar:''});
const tryPub=async(name,mut)=>{const c=JSON.parse(JSON.stringify(base));mut(c);let cur=(await O('GET',TB)).j.data;let x=await O('PUT',`${TB}/draft`,{revision:cur.revision,content:c});const sv=x.s;cur=(await O('GET',TB)).j.data;
 x=await O('POST',`${TB}/publish`,{revision:cur.revision});o['pub_'+name]=`save ${sv} / publish ${x.s} `+(x.s>=300?(x.j?.error?.code+' '+JSON.stringify(x.j?.error?.details||x.j?.error?.message).slice(0,220)):'PUBLISHED → visitor sees '+(await pt()));
 if(x.s<300){cur=(await O('GET',TB)).j.data;const y=await O('PUT',`${TB}/draft`,{revision:cur.revision,content:base});cur=(await O('GET',TB)).j.data;await O('POST',`${TB}/publish`,{revision:cur.revision})}
 else{cur=(await O('GET',TB)).j.data;await O('POST',`${TB}/discard`,{revision:cur.revision})}};
await tryPub('emptyLabel',c=>{c.choices[1].label=L('')});
await tryPub('noArticles',c=>{c.choices[1].articles=[]});
await tryPub('badArticle',c=>{c.choices[1].articles=['00000000-0000-0000-0000-000000000001']});
await tryPub('emptyQuestion',c=>{c.choices[0].choices=[]});
await tryPub('onlyDraftArticle',c=>{c.choices[1].articles=[JSON.parse(fs.readFileSync(RUN+'/out/gt-ids.json','utf8')).draft]});
await tryPub('xssLabel',c=>{c.choices[1].label=L('<img src=x onerror=alert(1)>QA')});
await tryPub('emptyRootPrompt',c=>{c.prompt=L('')});
const fin=(await O('GET',TB)).j.data;o.final={rev:fin.revision,pub:fin.published_version,chg:fin.has_changes};o.visitorFinal=await pt();
return o;
