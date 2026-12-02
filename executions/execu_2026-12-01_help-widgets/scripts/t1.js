const O=P('owner');const o={};const B=JSON.parse(fs.readFileSync(RUN+'/out/baseline-raw.json','utf8'));
const a=arr(B.prod['widget_'+LIVE].ws).map(x=>x.workspace_id),b=arr(B.prod['widget_'+LIVE_MAIN].ws).map(x=>x.workspace_id);o.sharedInLiveWidgets=a.filter(x=>b.includes(x));
const base=`/help-centers/${HC}/widgets`;const c=await O('POST',base,{name:'QA HW dup tenant check'});const w=c.j?.data;o.create=c.s;
if(w?.id){ledger(`PROD: widget "QA HW dup tenant check" ${w.id} (temp, D-dup)`);
 try{const b2={name:w.name,department_id:null,auth_mode:'jwt',show_in_help_center:false,allowed_origins:['http://localhost:8787'],identity_namespace:'qa-hw-dup-1202',config:w.config,row_version:w.row_version};
  const p=await O('PUT',`${base}/${w.id}`,b2);o.jwt=p.s+' '+(p.s>=300?p.t.slice(0,200):'');
  const add=await O('POST',`${base}/${w.id}/workspaces`,{workspace_id:'a7a7a7a7-0000-0000-0000-000000000004',name:'Wonder Travel'});o.addWonderTravel=add.s+' '+(add.s<300?'ADDED status='+add.j?.data?.status:add.t.slice(0,300));
  const lst=arr((await O('GET',`${base}/${w.id}/workspaces?offset=0&limit=10`)).j?.data);o.rowsOnTemp=lst.map(x=>x.name+' '+x.status);
  const live=arr((await O('GET',`${base}/${LIVE}/workspaces?offset=0&limit=100`)).j?.data).find(x=>x.id===WT_ROW);o.liveWTRow=live?.status;
 }finally{o.delete=(await O('DELETE',`${base}/${w.id}`)).s;ledger(`PROD: temp widget ${w.id} deleted (${o.delete})`)}}
return o;
