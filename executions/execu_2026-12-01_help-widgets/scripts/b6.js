const O=P('owner');const o={};const before=await getW(O);o.before=[before.department?.name,before.row_version,before.updated_at,before.last_modified_by_name];
await O('PATCH',`/desk/departments/${PUB}`,{name:'QA HW Dept Public',display_in_help_center:false});
const mid=await getW(O);o.mid=[mid.department?.name??null,mid.row_version,mid.updated_at];
const list=await O('GET',`/help-centers/${HC}/widgets?state=active`);o.listRow=JSON.stringify(arr(list.j?.data).find(x=>x.id===W)?.department);
await O('PATCH',`/desk/departments/${PUB}`,{name:'QA HW Dept Public',display_in_help_center:true});
const after=await getW(O);o.after=[after.department?.name??null,after.row_version,after.updated_at];
// inactive dept on widget
await O('POST',`/desk/departments/${PUB}/disable`,{});const ina=await getW(O);o.disabled=[ina.department?.name??null];await O('POST',`/desk/departments/${PUB}/enable`,{});const en=await getW(O);o.reenabled=[en.department?.name??null];
return o;
