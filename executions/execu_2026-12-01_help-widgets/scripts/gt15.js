const O=P('owner');const r=await O('GET',`/modules/${TMOD}/records/1d8d68da-32f0-4e83-82b1-28017478ec22`);const s=JSON.stringify(r.j);const i=s.indexOf('guided');const out={around:s.slice(Math.max(0,i-500),i+700)};
const d=(r.j?.data?.data||[]);out.fieldsWithGuided=d.filter(x=>JSON.stringify(x).includes('guided')).map(x=>({f:x.field,v:JSON.stringify(x.value).slice(0,600)}));
return out;
