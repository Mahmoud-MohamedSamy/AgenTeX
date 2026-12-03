const o={};const s=[['S',S('ndc-staging-owner'),'e74f2abb-e28d-400e-908c-f2c54862e389'],['P',P('owner'),HC]];
const WT=s[0][1];const d=await WT('GET',`/help-centers/${s[0][2]}/accounts/6224dffe-39fb-4fab-9e4a-31b40f0af5c8`);o.case5Detail=d.s+' keys='+Object.keys(d.j?.data||{}).join(',');o.linkLike=JSON.stringify(d.j?.data||{}).match(/"[a-z_]*(link|url|token)[a-z_]*":/gi);
for(const [k,A,H] of s){let all=[];for(let off=0;off<1000;off+=100){const l=await A('GET',`/help-centers/${H}/accounts?limit=100&offset=${off}`);const a=l.j?.data?.accounts||[];all=all.concat(a);if(a.length<100)break}
 const qa=all.filter(a=>/^qa[.-]/i.test(a.email||'')||/example\.com$/i.test(a.email||''));o[k+'_total']=all.length;o[k+'_qa']=qa.map(a=>a.email+' '+a.origin+' '+a.status+' '+(a.created_at||'').slice(0,10));}
return o;
