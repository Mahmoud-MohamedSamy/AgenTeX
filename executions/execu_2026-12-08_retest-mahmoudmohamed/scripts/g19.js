const s=S('ndc-staging-owner'),p=P('owner');const o={};
const li=await p('GET','/salesiq/desk-integration/departments');o.liveMap=li.s+' '+JSON.stringify(li.j?.data).slice(0,700);
const si=await s('GET','/salesiq/desk-integration/departments');o.stgMapKeys=si.s+' '+JSON.stringify(arr(si.j?.data).slice(0,2)).slice(0,500);
const sb=await s('GET','/salesiq/brands');o.stgBrands=arr(sb.j?.data).map(x=>x.name+' '+x.id.slice(0,8));
return o;
