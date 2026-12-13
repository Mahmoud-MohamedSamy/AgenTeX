eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));
const L=arr((await O('GET',`/modules/${TM}/records?limit=8&sort=-created_at`)).j?.data).map(fl).slice(0,8);
const us=arr((await O('GET','/iam/users?app_key=desk&limit=200')).j?.data);const nm=id=>{const u=us.find(x=>x.id===id||x.user_id===id);return u?(u.name||u.full_name||u.display_name||'?'):id};
return L.map(t=>t.ticket_number+' '+t.subject+' owner='+(t.owner?nm(Array.isArray(t.owner)?t.owner[0]:t.owner):'none')+' cat='+t.category+' pri='+t.priority);
