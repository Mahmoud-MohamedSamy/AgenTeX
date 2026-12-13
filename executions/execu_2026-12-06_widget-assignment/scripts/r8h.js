eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));
const mods=arr((await O('GET','/modules')).j?.data);const cm=mods.find(m=>m.key==='desk_contacts'||/contacts/i.test(m.key||'')&&/desk/i.test(m.app_key||m.key||''));
const r=await O('GET',`/modules/${cm.id}/records?limit=50&q=${encodeURIComponent('qa.hwa.v')}`);const L=arr(r.j?.data).map(fl);
return {mod:cm.key,n:L.length,sample:L.slice(0,3).map(x=>({e:x.email,created:x.created_at||x.created_time,src:x.source,by:String(x.created_by||'').slice(0,8)}))};
