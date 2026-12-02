const O=P('owner');const o={};
// A3 names
const names={empty:'',one:'Q',n100:'QA '+'x'.repeat(97),n101:'QA '+'x'.repeat(98),dup:'Tavi support',arabic:'QA ودجت المساعدة',emoji:'QA Help 🚀',html:'QA <b>x</b>',xss:'QA <img src=x onerror=alert(1)>'};
for(const [k,v] of Object.entries(names)){const r=await putW(O,{name:v});o['A3_'+k]=r.s+' '+(r.err||('stored='+JSON.stringify(r.d?.name).slice(0,60)))}
o.restore=(await putW(O,{name:'QA Help Widget'})).s;
// A5 modules
const w=await getW(O);const allOff=w.config.modules.map(m=>({...m,enabled:false}));o.A5_allOff=JSON.stringify(await putW(O,{},{modules:allOff})).slice(0,300);
const re=[...w.config.modules].reverse().map(m=>({...m,enabled:m.kind!=='community'}));const r5=await putW(O,{},{modules:re});o.A5_reorder=r5.s+' '+(r5.err||JSON.stringify(r5.d?.config?.modules));
// B: department picker
for(const [k,id] of [['B1_public',PUB],['B2_private',PRIV],['B3_inactive',INA],['B9_supportOK',SUPPORT]]){const r=await putW(O,{department_id:id});o[k]=r.s+' '+(r.err||('dept='+r.d?.department?.name))}
o.restoreDept=(await putW(O,{department_id:null})).s;
return o;
