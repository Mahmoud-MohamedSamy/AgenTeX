eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const WK=JSON.parse(fs.readFileSync(FR+'/wt-keys.json','utf8'));const o={};
const s=await sfetch('POST',`/widgets/${encodeURIComponent(WK.key)}/session`);o.session=s.s+' '+(s.s>=300?s.t.slice(0,200):'');const g={ws:s.j?.data?.session,hk:s.j?.data?.help_center_key};
const kb=await sApi(g,'GET','kb');o.J1_categories=(kb.j?.data?.categories||[]).map(c=>c.name+'('+c.article_count+')');o.J1_recent=(kb.j?.data?.recent||[]).map(a=>a.title).slice(0,8);
const se=await sApi(g,'GET','kb/search?q=password');o.J1_search=arr(se.j?.data?.articles).map(a=>a.title);
const se2=await sApi(g,'GET','kb/search?q=vault');o.J1_noMainTenant=arr(se2.j?.data?.articles).map(a=>a.title);
const f=await sApi(g,'GET','forms');o.forms=f.s+' '+JSON.stringify(f.j?.data).slice(0,300);
return o;
