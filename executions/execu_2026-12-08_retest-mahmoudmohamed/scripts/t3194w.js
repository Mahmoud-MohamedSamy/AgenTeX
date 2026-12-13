eval(fs.readFileSync(path.join(RUN,"scripts/lib3194.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};const S0=st();const mods=arr((await WT('GET','/modules?app_key=desk')).j?.data);const M=k=>mods.find(m=>m.moduleKey===k).id;
const t=await WT('GET',`/modules/${M('desk_tickets')}/records/${S0.tguest}`);o.ccFields=t.j.data.data.map(x=>x.field).filter(f=>/cc|email|watch|follow/i.test(f));
const f=await WT('GET',`/modules/${M('desk_tickets')}/fields`);o.fieldsCC=arr(f.j?.data).map(x=>x.field_key||x.key||x.api_name).filter(k=>/cc/i.test(k||''));
return o;
