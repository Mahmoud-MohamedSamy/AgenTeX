const O=P('owner');const o={};for(const id of [LIVE,HC]){const r=await O('GET',`/help-centers/${id}`);const s=JSON.stringify(r.j?.data||{});o[id.slice(0,8)]={s:r.s,name:r.j?.data?.name,hits:(s.match(/"[a-z_]*(colleague|company)[a-z_]*":[^,}]*/g)||[])}}
const all=arr((await O('GET','/help-centers')).j?.data);o.list=all.map(x=>x.id.slice(0,8)+' '+x.name);return o;
