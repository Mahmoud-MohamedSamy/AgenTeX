eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const O=P('owner');const o={};const KEY=fs.readFileSync(RUN+'/out/gt-key.txt','utf8').trim();const ORG='http://localhost:8790';
const tree=async()=>{const s=await wsession(KEY,ORG);const g={ws:s.j?.data?.session,hk:s.j?.data?.help_center_key};const x=await hcApi(g,'GET','guided/tree?language=en',undefined,ORG);return x.s+' '+(x.j?.data?.prompt||x.j?.error?.code||'')};
let h=(await O('GET',`/help-centers/${HC}`)).j.data;o.before=h.access.guided_help;
ledger('PROD GT: Help Center access.guided_help → false (brief test) — RESTORE true');
let r=await O('PUT',`/help-centers/${HC}`,{...h,access:{...h.access,guided_help:false}});o.off=r.s+' '+(r.s>=300?r.t.slice(0,200):'');
await sleep(2000);o.treeWhenHcOff=await tree();
h=(await O('GET',`/help-centers/${HC}`)).j.data;r=await O('PUT',`/help-centers/${HC}`,{...h,access:{...h.access,guided_help:true}});o.on=r.s;
ledger('PROD GT: Help Center access.guided_help restored true ('+r.s+')');
o.treeAfterRestore=await tree();
// diff vs saved baseline
const base=JSON.parse(fs.readFileSync(RUN+'/out/hc-before-guided.json','utf8'));const now=(await O('GET',`/help-centers/${HC}`)).j.data;
const diff=[];const walk=(a,b,p)=>{if(JSON.stringify(a)===JSON.stringify(b))return;if(a&&b&&typeof a==='object'&&typeof b==='object'){for(const k of new Set([...Object.keys(a),...Object.keys(b)]))walk(a[k],b[k],p+'.'+k)}else diff.push(p)};walk(base,now,'');
o.diffVsBaseline=diff.filter(p=>!/updated_at|row_version|last_modified/.test(p));
return o;
