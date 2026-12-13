eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const A='075044c6-ffea-5c95-a329-ff3416064fbb';
for(const p of ['/agents/'+A,'/agents/'+A+'/draft','/agents/templates','/agents/catalog','/agents/tools','/agents/kbs','/agents/knowledge-bases']){const r=await O('GET',p);o[p]=r.s+' '+r.t.slice(0,1500)}return o;
