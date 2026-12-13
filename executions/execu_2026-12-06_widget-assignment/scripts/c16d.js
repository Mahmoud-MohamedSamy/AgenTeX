eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const X=JSON.parse(fs.readFileSync(RUN+'/out/t16o-ids.json','utf8'));
const L=await allRules('direct','19510fdc-91f3-4a7a-8888-153f1318b765');const r1=await O('GET','/desk/assignment-rules/'+X.rAI);
return {n:L.length,qa:L.filter(r=>/QA HWA/.test(r.name)).map(r=>r.id.slice(0,8)+' '+r.name+' active='+r.is_active),byId:r1.s+' '+r1.t.slice(0,300),recent:L.slice(0,5).map(r=>r.name+' '+(r.updated_at||''))};
