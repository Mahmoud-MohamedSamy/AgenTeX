eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const WT=S('ndc-staging-owner');const o={};const HCW='e74f2abb-e28d-400e-908c-f2c54862e389',WID='8235ca39-3348-4039-9190-134f6f76a0a0';const TWB=`/help-centers/${HCW}/widgets/${WID}`;
const gTW=async()=>(await WT('GET',TWB)).j.data;const pTW=async(p,cfg)=>{const w=await gTW();const r=await WT('PUT',TWB,{name:w.name,department_id:w.department?.id??null,auth_mode:w.auth_mode,show_in_help_center:w.show_in_help_center,allowed_origins:w.allowed_origins,identity_namespace:w.identity_namespace,config:{...w.config,...(cfg||{})},row_version:w.row_version,...p});return r.s+' '+(r.s>=300?r.t.slice(0,200):'')};
const key=(await gTW()).key;const sess=async og=>{const r=await sfetch('POST',`/widgets/${encodeURIComponent(key)}/session`,{origin:og});return r.s+' acao='+r.acao};
o.c7_empty_anyOrigin={a:await sess('https://random-site.example.org'),b:await sess('http://localhost:8787')};
try{o.set=await pTW({allowed_origins:['http://localhost:8789']});ledger('STG SEC: Test Help Widget origins [localhost:8789] (c15/16) — REVERT []');
 o.c16_listedOrigin=await sess('http://localhost:8789');o.c15_otherOrigin=await sess('http://localhost:8787');o.c15_other2=await sess('https://random-site.example.org');
 const w=await gTW();o.c19_blockedKeys=Object.keys(w).filter(k=>/block|refus|fail|denied/i.test(k));const f=await WT('GET',TWB+'/sign-in-failures');o.c19_failures=f.s+' '+JSON.stringify(arr(f.j?.data?.failures).slice(0,3).map(x=>[x.reason,x.origin])).slice(0,300);
 const bo=await WT('GET',TWB+'/blocked-origins');o.c19_blockedRoute=bo.s;
}finally{o.restore=await pTW({allowed_origins:[]});o.after=JSON.stringify((await gTW()).allowed_origins);ledger('STG SEC: Test Help Widget origins restored []')}
// screenshots toggle saved (c20/21/23)
o.c23_off=await pTW({},{screenshots:false});o.c23_offRead=(await gTW()).config.screenshots;
o.c23_on=await pTW({},{screenshots:true});o.c23_onRead=(await gTW()).config.screenshots;
return o;
