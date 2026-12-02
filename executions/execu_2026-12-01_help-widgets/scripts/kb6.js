eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const WT=S('ndc-staging-owner');const o={};const s=await wtSignIn(WT);
const walk=(c,d=0)=>c.map(x=>'  '.repeat(d)+x.label+(x.articles?' → '+x.articles.map(a=>a.title).join(' + '):'')+(x.choices?'\n'+walk(x.choices,d+1):'')).join('\n');
for(const app of ['desk','omnichannel','crm']){const r=await hcApi(s,'GET','guided/tree?language=en&app='+app,undefined,s.origin);o[app]='v'+r.j?.data?.version+'\n'+walk(r.j?.data?.choices||[])}
const t=(await P('owner')('GET','/desk/help-center/guided/trees/de9523e2-0c20-4db6-9604-349b0799e63b')).j.data;o.treeState={rev:t.revision,published:t.published_version,changes:t.has_changes};
return o;
