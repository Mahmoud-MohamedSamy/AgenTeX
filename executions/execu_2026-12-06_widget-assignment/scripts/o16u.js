eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const H={'x-app-key':'salesiq'};const X=JSON.parse(fs.readFileSync(RUN+'/out/t16o-ids.json','utf8'));const o={};
o.ch=(await O('DELETE','/salesiq/channels/'+X.chan,undefined,H)).j?.error?.message;
const r=await O('GET','/salesiq/articles?page_size=100',undefined,H);const L=arr(r.j?.data).length?arr(r.j.data):(r.j?.data?.items||[]);o.arts=L.map(a=>a.id.slice(0,8)+' '+a.status+' '+a.department_id?.slice(0,8));
const c=await O('GET','/salesiq/conversations?page_size=100',undefined,H);const cl=arr(c.j?.data).length?arr(c.j.data):(c.j?.data?.items||[]);o.convKeys=Object.keys(cl[0]||{}).join(',');return o;
