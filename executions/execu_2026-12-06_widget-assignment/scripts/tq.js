eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};
const r=await O('GET','/desk/teams');o.raw=r.t.slice(0,1500);return o;
