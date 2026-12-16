const fs=require('fs');const p=process.argv[2];let s=fs.readFileSync(p,'utf8');
const a=s.indexOf('const R=['),b=s.indexOf('\n];',a)+3;const R=eval(s.slice(a+8,b-1));
const src=fs.readFileSync(__dirname+'/rt11-cap-upd.js','utf8');const D='13 Dec: ';const U=eval(src.slice(src.indexOf('const U=[')+8,src.indexOf('\n];',src.indexOf('const U=['))+2));
let n=0;for(const u of U){const [app,act,st,note]=u.length===5?[u[0],u[2],u[3],u[4]]:u;const r=R.find(x=>x[0]===app&&x[2]===act);if(!r){console.log('MISS',app,act);continue}r[4]=st;r[5]=note;n++}
s=s.slice(0,a)+'const R=[\n'+R.map(r=>JSON.stringify(r)).join(',\n')+'\n];'+s.slice(b);fs.writeFileSync(p,s);console.log('updated',n,'of',U.length);
