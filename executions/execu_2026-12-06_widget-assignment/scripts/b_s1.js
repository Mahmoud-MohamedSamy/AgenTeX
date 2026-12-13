const A=S('Mahmoud TAVI');const H={'x-app-key':'salesiq'};const o={};const st={};
const b=await A('POST','/salesiq/brands',{name:'QA HWA Brand',timezone:'Africa/Cairo',languages:['en'],default_language:'en',working_hours_mode:'allday'},H);o.brand=b.s+' '+(b.s<300?b.j.data.id:b.t.slice(0,400));
if(b.s<300){st.brand=b.j.data.id;ledger(`LANE B: Omnichannel brand "QA HWA Brand" ${st.brand} — DELETE at cleanup`)}
const d=await A('POST','/salesiq/departments',{name:'QA HWA Chat Dept',description:'QA help widget assignment run (Lane B), will be deleted',is_public:true,is_enabled:true,default_routing_strategy:'round_robin',operator_ids:[]},H);o.dept=d.s+' '+(d.s<300?d.j.data.id:d.t.slice(0,400));
if(d.s<300){st.dept=d.j.data.id;ledger(`LANE B: Omnichannel department "QA HWA Chat Dept" ${st.dept} — DELETE at cleanup`)}
if(st.brand&&st.dept){const l=await A('PATCH',`/salesiq/brands/${st.brand}`,{department_ids:[st.dept]},H);o.link=l.s+' '+(l.s<300?JSON.stringify(l.j.data.department_ids):l.t.slice(0,300))}
fs.writeFileSync(RUN+'/out/laneB-state.json',JSON.stringify(st));return o;
