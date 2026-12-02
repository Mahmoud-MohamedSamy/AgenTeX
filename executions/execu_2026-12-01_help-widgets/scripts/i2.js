const O=P('owner');const T='1b2164f6-7e44-4c5e-9643-d66b6e6866df';
const r=await O('GET',`/modules/${T}/records?limit=10&sort_by=created_time&sort_order=desc`);return r.s+' '+r.t.slice(0,2500);
