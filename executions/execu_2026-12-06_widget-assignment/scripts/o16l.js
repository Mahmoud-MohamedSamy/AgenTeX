eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const g=await guest();const r=await V(g,'GET','guided/assistant?fresh=1');return r.s+' '+r.t.slice(0,600);
