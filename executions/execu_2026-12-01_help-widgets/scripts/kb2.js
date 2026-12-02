eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const WT=S('ndc-staging-owner');const o={};const s=await wtSignIn(WT);
for(const app of ['desk','omnichannel','crm']){const r=await hcApi(s,'GET','guided/tree?language=en&app='+app,undefined,s.origin);o['tree_'+app]=r.s+' '+r.t.slice(0,900);
 const k=await hcApi(s,'GET','kb?app='+app,undefined,s.origin);o['kbRecent_'+app]=(k.j?.data?.recent||[]).map(a=>a.title).slice(0,4)}
return o;
