eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));
const w=(await O('GET',`/help-centers/${HCW}/widgets/${WID}`)).j.data;const all=arr((await O('GET',`/help-centers/${HCW}/widgets`)).j?.data).map(x=>({n:x.name,cd:x.chat_departments}));
return {chatDepts:w.chat_departments,caps:w.widget_capabilities,others:JSON.stringify(all).slice(0,800)};
