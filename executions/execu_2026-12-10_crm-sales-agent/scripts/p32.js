const x=require('./sa.js');(async()=>{const TM='a9d87b62-b704-4c2e-b2d5-1b745d7c2065';const L=x.arr((await x.own('GET',`/modules/${TM}/fields`)).j.data);
for(const k of ['branch','related_to']){const z=L.find(q=>q.apiName===k||q.fieldName===k);console.log(k,z&&z.datatypeKey,JSON.stringify(z&&z.datatypeOptions).slice(0,300),JSON.stringify(z&&z.config).slice(0,200));}
const ex=await x.own('GET',`/modules/${TM}/records?limit=3`);const r=x.arr(ex.j?.data)[0];console.log('sample',JSON.stringify((r?.data||[]).filter(f=>/branch|related/.test(f.field))).slice(0,500));})();
