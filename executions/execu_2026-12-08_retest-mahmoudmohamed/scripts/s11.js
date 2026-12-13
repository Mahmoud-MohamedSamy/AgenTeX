const O=S('ndc-staging-owner');const r=await O('GET','/desk/kb/insights?date_preset=today');const d=r.j?.data||{};
const pick=k=>JSON.stringify(d[k]).slice(0,400);
return {s:r.s,keys:Object.keys(d).join(' '),top:pick('top_searches'),none:pick('no_result_searches'),raw:r.s>=300?r.t.slice(0,300):''};
