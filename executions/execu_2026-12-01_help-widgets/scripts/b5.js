const O=P('owner');const o={};const w0=await getW(O);
const mods=w0.config.modules.map(m=>({...m,enabled:m.kind==='kb'||m.kind==='tickets'}));
let r=await putW(O,{department_id:PUB},{modules:mods});o.B1_public=r.s+' '+(r.err||'dept='+r.d?.department?.name);
// B4 untick
let p=await O('PATCH',`/desk/departments/${PUB}`,{name:'QA HW Dept Public',display_in_help_center:false});o.B4_untick=p.s+' vis='+p.j?.data?.visibility;
const s=await O('GET',`/help-centers/${HC}/served-departments`);o.B4_served=s.j.data.department_ids.includes(PUB);
const g=await getW(O);o.B4_widgetDept=g.department?.name;
r=await putW(O,{name:'QA Help Widget'});o.B4_resaveSameDept=r.s+' '+(r.err||'dept='+r.d?.department?.name);
r=await putW(O,{department_id:null});o.B4_moveAway=r.s;r=await putW(O,{department_id:PUB});o.B4_pickAgain=r.s+' '+(r.err||'');
// B5 tick again
p=await O('PATCH',`/desk/departments/${PUB}`,{name:'QA HW Dept Public',display_in_help_center:true});o.B5_tick=p.s+' vis='+p.j?.data?.visibility;
r=await putW(O,{department_id:PUB});o.B5_pick=r.s+' '+(r.err||'dept='+r.d?.department?.name);
for(const k of Object.keys(o))if(/^B/.test(k))0;
return o;
