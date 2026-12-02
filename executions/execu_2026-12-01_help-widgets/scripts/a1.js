const O=P('owner');const o={};const base=`/help-centers/${HC}/widgets`;
const c=await O('POST',base,{name:'QA Help Widget'});o.create=c.s+' '+(c.s<300?'':c.t.slice(0,300));const w=c.j?.data;
if(w?.id){ledger(`PROD: widget "QA Help Widget" ${w.id} — DELETE at cleanup`);fs.writeFileSync(RUN+'/out/qa-widget-id.txt',w.id);
 o.defaults={enabled:w.enabled,dept:w.department,auth:w.auth_mode,show_in_hc:w.show_in_help_center,origins:w.allowed_origins,ns:w.identity_namespace,modules:w.config?.modules,launcher:w.config?.launcher,access:w.config?.access,secret:w.jwt_secret_state,caps:w.widget_capabilities,configKeys:Object.keys(w.config||{}),rv:w.row_version,lastBy:w.last_modified_by_name}}
return o;
