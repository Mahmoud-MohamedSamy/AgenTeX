eval(fs.readFileSync(path.join(RUN,"scripts/lib3194.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};const S0=st();
const h=(await WT('GET',`/help-centers/${HCS}`)).j.data;o.access=JSON.stringify(h.access).slice(0,900);
const rows=arr((await WT('GET',`${WB}/${S0.wid}/workspaces?offset=0&limit=10`)).j?.data);o.ws=rows.map(r=>r.name+' cap='+JSON.stringify(r.capabilities)+' tier='+r.tier);
const w=(await WT('GET',`${WB}/${S0.wid}`)).j.data;o.wcap=JSON.stringify(w.widget_capabilities);o.cfgKeys=Object.keys(w.config||{});
return o;
