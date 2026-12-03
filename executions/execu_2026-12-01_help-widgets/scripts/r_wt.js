const WT=S('ndc-staging-owner');const B='/help-centers/e74f2abb-e28d-400e-908c-f2c54862e389/widgets/8235ca39-3348-4039-9190-134f6f76a0a0';const w=(await WT('GET',B)).j.data;
fs.writeFileSync(RUN+'/out/wt-widget-before-revert-3dec.json',JSON.stringify(w));const BL=JSON.parse(fs.readFileSync(RUN+'/out/wt-widget-baseline.json','utf8'));
const p=await WT('PUT',B,{name:w.name,department_id:w.department?.id??null,auth_mode:BL.auth_mode,show_in_help_center:w.show_in_help_center,allowed_origins:BL.allowed_origins,identity_namespace:BL.identity_namespace,config:w.config,row_version:w.row_version});
const n=(await WT('GET',B)).j.data;ledger(`STG 3 Dec: Test Help Widget set back to baseline (was ${w.auth_mode} ${JSON.stringify(w.allowed_origins)}, now ${n.auth_mode} ${JSON.stringify(n.allowed_origins)}) — user asked`);
return {before:{auth:w.auth_mode,origins:w.allowed_origins},put:p.s,now:{auth:n.auth_mode,origins:n.allowed_origins,ns:n.identity_namespace}};
