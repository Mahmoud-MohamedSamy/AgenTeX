eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const o={};const s=await wsession(QA2.key,O2);const g={ws:s.j.data.session,hk:s.j.data.help_center_key};
for(const app of ['desk','omnichannel','crm','']){const r=await hcApi(g,'GET','guided/tree?language=en'+(app?'&app='+app:''),undefined,O2);o['tree_'+(app||'none')]=r.s+' '+r.t.slice(0,700)}
const k=await hcApi(g,'GET','kb?app=desk',undefined,O2);o.kb_desk=(k.j?.data?.recent||[]).map(a=>a.title).slice(0,5);
return o;
