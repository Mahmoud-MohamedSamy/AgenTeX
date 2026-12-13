eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};
const w=await O('GET','/desk/departments/chat-widgets');o.widgets=w.s+' '+JSON.stringify(w.j?.data).slice(0,1500);
const d=arr((await O('GET','/desk/departments?limit=100')).j?.data).find(x=>x.name==='Tech');o.tech=d?JSON.stringify({id:d.id,channels:d.channels||d.channel_settings||d.configuration}).slice(0,800):'none';
return o;
