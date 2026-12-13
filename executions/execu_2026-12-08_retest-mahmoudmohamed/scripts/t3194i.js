eval(fs.readFileSync(path.join(RUN,"scripts/lib3194.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};
const mods=arr((await WT('GET','/modules?app_key=desk')).j?.data);const M=k=>mods.find(m=>m.moduleKey===k).id;
const r=await WT('GET',`/modules/${M('desk_contacts')}/records?limit=20&q=${encodeURIComponent('qa.rt.3194')}`);
const c=arr(r.j?.data)[0];o.type=Array.isArray(c.data);o.first=mask(JSON.stringify(Array.isArray(c.data)?c.data.slice(0,2):Object.entries(c.data).slice(0,3)));
return o;
