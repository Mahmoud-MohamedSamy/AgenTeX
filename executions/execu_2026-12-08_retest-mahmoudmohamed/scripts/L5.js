eval(fs.readFileSync(path.join(RUN,"scripts/liblive.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const hcs=arr((await WT('GET',`/help-centers/${HCS}/accounts?limit=100&q=qa.rt.3194`)).j?.data?.accounts);
const mine=hcs.filter(a=>a.identity_namespace==='qa-rt-3194');setSt({hcAccIds:mine.map(a=>a.id)});
return {mine:mine.map(a=>a.id.slice(0,8)+' ext='+a.external_subject+' name='+(a.last_name||a.display_name)),other:hcs.filter(a=>a.identity_namespace!=='qa-rt-3194').map(a=>a.id.slice(0,8)+' ns='+a.identity_namespace+' emailIsX='+(a.email===X)+' created='+String(a.created_at).slice(0,16))};
