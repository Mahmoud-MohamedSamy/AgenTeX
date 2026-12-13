eval(fs.readFileSync(path.join(RUN,"scripts/lib3194.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};const S0=st();
const mods=arr((await WT('GET','/modules?app_key=desk')).j?.data);const M=k=>mods.find(m=>m.moduleKey===k).id;
const flat=c=>{const d=c.data;if(Array.isArray(d))return Object.fromEntries(d.map(x=>[x.field,(x.value&&typeof x.value==="object"&&"value" in x.value)?x.value.value:x.value]));return d||{}};
const r=await WT('GET',`/modules/${M('desk_contacts')}/records?limit=20&q=${encodeURIComponent('qa.rt.3194')}`);
o.contacts=arr(r.j?.data).map(c=>{const f=flat(c);return mask(JSON.stringify(Object.fromEntries(Object.entries(f).filter(([k,v])=>v!=null&&v!==''&&!/^(created|modified|owner)/.test(k)).map(([k,v])=>[k,typeof v==='object'?JSON.stringify(v).slice(0,120):v]))))+' source='+JSON.stringify(c.source)});
const ra=await WT('GET',`/modules/${M('desk_accounts')}/records?limit=20&q=${encodeURIComponent('QA RT Co')}`);
o.accounts=arr(ra.j?.data).map(c=>{const f=flat(c);return mask(JSON.stringify(Object.fromEntries(Object.entries(f).filter(([k,v])=>v!=null&&v!=='').map(([k,v])=>[k,typeof v==='object'?JSON.stringify(v).slice(0,120):v]))))});
return o;
