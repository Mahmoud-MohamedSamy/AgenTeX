const O=P('owner');const o={};const mods=arr((await O('GET','/modules?app_key=desk')).j?.data);
const acc=mods.find(m=>m.moduleKey==='desk_accounts'),con=mods.find(m=>m.moduleKey==='desk_contacts');o.mods=[acc?.id,con?.id,mods.map(m=>m.moduleKey).join(',')];
const scan=async(mid,re)=>{const out=[];for(let pg=1;pg<=5;pg++){const r=await O('GET',`/modules/${mid}/records?limit=200&page=${pg}`);const l=arr(r.j?.data);for(const x of l){const f=flat(x);if(re.test(JSON.stringify(f)))out.push(f)}if(l.length<200)break}return out};
if(acc)o.accounts=(await scan(acc.id,/QA HW|qa-hw-1201|Wonder Travel/)).map(f=>JSON.stringify(f).slice(0,300));
if(con)o.contacts=(await scan(con.id,/qa\.hw|QA HW/)).map(f=>JSON.stringify(f).slice(0,400));
return o;
