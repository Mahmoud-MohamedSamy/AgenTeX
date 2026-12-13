// Setup QA RT29 FX (CRM) + 3273 formulas + records
const TS='5ea90671-4df5-4642-939d-49494f8e4d6e';const fdef=(n,l,d,o)=>({fieldName:n,labels:{en:l},datatypeKey:d,required:false,unique:false,...(o?{datatypeOptions:o}:{})});
const mods=L((await api('crm','GET','/modules')).j?.data);const ACC=mods.find(m=>m.moduleKey==='accounts')?.id;made.accMod=ACC;
if(!made.fx){const r=await api('crm','POST',`/teamspaces/${TS}/modules`,{moduleKey:'qa_rt29_fx',labels:{en:'QA RT29 FX'},pluralForm:'QA RT29 FX',singularForm:'QA RT29 FX record',description:'Retest r29 6 Dec 2026 - delete afterwards'});log('module',E(r));if(r.s!==201)return;made.fx=r.j.data.id;keep();led('CRM module QA RT29 FX '+made.fx);}
const M=made.fx;
const F=[fdef('qa_text','QA Text','single_line'),fdef('qa_email','QA Email','email'),fdef('qa_num','QA Num','number'),fdef('qa_auto','QA Auto','auto_number',{prefix:'RT-',start_number:1,padding:3,increment:1}),fdef('qa_pick','QA Pick','pick_list',{allowed_values:['Red','Green','Blue']}),fdef('qa_date','QA Date','date'),fdef('qa_dt','QA DT','date_time'),fdef('qa_account','QA Account','lookup',{target_module_id:ACC,related_list_title:'QA RT29 FX'})];
let have=new Set(L((await api('crm','GET',`/modules/${M}/fields`)).j?.data).map(f=>f.fieldName));
for(const f of F)if(!have.has(f.fieldName))log(f.fieldName,E(await api('crm','POST',`/modules/${M}/fields`,{fields:[f]})).slice(0,200));
const lay=await api('crm','GET',`/modules/${M}/layouts`);const ls=Array.isArray(lay.j?.data)?lay.j.data:lay.j?.data?.layouts;made.fxLayout=ls?.[0]?.id;keep();
if(!made.acc){const r=await api('crm','POST',`/modules/${ACC}/records`,{data:data({account_name:'QA RT29 Acc'})});log('acc',E(r));if(r.j?.data?.id){made.acc=r.j.data.id;keep();led('CRM account QA RT29 Acc '+made.acc);}}
const FX=[['fx_add_pick','qa_pick + 1'],['fx_add_date','qa_date + 1'],['fx_add_dt','qa_dt + 1'],['fx_add_auto','qa_auto + 1'],['fx_add_email','qa_email + 1'],['fx_add_text','qa_text + 1'],['fx_add_num','qa_num + 1']];
const res={save:{}};have=new Set(L((await api('crm','GET',`/modules/${M}/fields`)).j?.data).map(f=>f.fieldName));
for(const[n,e]of FX){if(have.has(n)){res.save[n]='exists';continue;}const r=await api('crm','POST',`/modules/${M}/fields`,{fields:[fdef(n,'QA RT29 '+n,'formula',{expression:e,return_kind:'number'})]});res.save[n]=e+' → '+E(r).slice(0,300);}
// 3227 formula
if(!have.has('fx_blue'))res.save.fx_blue=E(await api('crm','POST',`/modules/${M}/fields`,{fields:[fdef('fx_blue','QA RT29 fx_blue','formula',{expression:'qa_pick = "Blue"',return_kind:'boolean'})]})).slice(0,200);
const mk=async(name,v)=>{const r=await api('crm','POST',`/modules/${M}/records`,{layout_id:made.fxLayout,data:data({name,...v})});if(r.j?.data?.id){(made.fxRecs=made.fxRecs||[]).push(r.j.data.id);keep();}return r.j?.data?.id;};
made.fxFull=await mk('QA RT29 full',{qa_text:'ab',qa_email:'qa.rt29@example.com',qa_num:4,qa_pick:'Blue',qa_date:'2026-12-06',qa_dt:'2026-12-06T21:30:00Z',qa_account:made.acc});
made.fxEmpty=await mk('QA RT29 empty',{});keep();await sleep(5000);
for(const[k,id]of[['full',made.fxFull],['empty',made.fxEmpty]]){const f=flat((await api('crm','GET',`/modules/${M}/records/${id}`)).j?.data?.data);res[k]=Object.fromEntries(Object.entries(f).filter(([k])=>/^(fx_|qa_pick|qa_date|qa_auto)/.test(k)));}
fs.writeFileSync(RUN+'/out/fx1.json',JSON.stringify(res,null,1));return res;
