eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const r=await O('GET',`/help-centers/${HCW}/assistant`);return r.s+' '+r.t.slice(0,2500);
