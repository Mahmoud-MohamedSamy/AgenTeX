const O=P('owner');const o={};const S2=JSON.parse(fs.readFileSync(RUN+'/out/r2-setup.json','utf8'));const base=`/help-centers/${HC}/widgets`;const WB2=`${base}/${S2.W}`;
const list=[...arr((await O('GET',base+'?state=active')).j?.data),...arr((await O('GET',base+'?state=inactive')).j?.data)];o.showFlags=list.map(w=>w.name+':'+w.show_in_help_center);
const get=async id=>(await O('GET',`${base}/${id}`)).j.data;const put=async(id,patch)=>{const w=await get(id);const r=await O('PUT',`${base}/${id}`,{name:w.name,department_id:w.department?.id??null,auth_mode:w.auth_mode,show_in_help_center:w.show_in_help_center,allowed_origins:w.allowed_origins,identity_namespace:w.identity_namespace,config:w.config,row_version:w.row_version,...patch});return r.s+' '+(r.s>=300?JSON.stringify(r.j?.error).slice(0,300):'show='+r.j?.data?.show_in_help_center)};
if(list.some(w=>w.show_in_help_center&&w.id!==S2.W)){o.note='a live widget already shows on HC — test conflict with QA widget only'; o.A7_conflict=await put(S2.W,{show_in_help_center:true})}
else{ // no widget on HC: set QA2 briefly, then a temp widget tries
 o.A7_qa2On=await put(S2.W,{show_in_help_center:true});ledger('PROD R2: QA Help Widget 2 show_in_help_center ON (A7) — brief');
 const c=await O('POST',base,{name:'QA HW show-on-HC check'});const t=c.j.data;
 try{o.A7_second=await put(t.id,{show_in_help_center:true})}finally{o.tempDel=(await O('DELETE',`${base}/${t.id}`)).s}
 o.A7_qa2Off=await put(S2.W,{show_in_help_center:false});ledger('PROD R2: QA Help Widget 2 show_in_help_center OFF')}
return o;
