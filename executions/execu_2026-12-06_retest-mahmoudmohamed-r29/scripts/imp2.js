const M=made.fx,LID=made.fxLayout;const res={};
const NL=String.fromCharCode(10);const fd=new FormData();
fd.append('file',new Blob(['Name,QA Account'+NL+'QA RT29 imp anyware,Anyware Software'+NL+'QA RT29 imp qa acc,QA RT29 Acc'+NL+'QA RT29 imp nomatch,QA RT29 No Such Acc'+NL],{type:'text/csv'}),'qa-rt29-imp.csv');
const up=await api('crm','POST',`/modules/${M}/import`,fd,{form:true});const sid=up.j?.data?.session_id;res.upload=E(up).slice(0,200);made.impSessions=(made.impSessions||[]).concat(sid);keep();led('CRM QA RT29 FX import session '+sid);
const opts={skip_empty:true,replace_empty:null,notify_email:false,assign_to_user_id:null,trigger_automation:false,assignment_rule_id:null,manual_approval:false,default_tag_ids:[],duplicate_check_module_ids:[]};
res.map=E(await api('crm','PUT',`/modules/${M}/import/${sid}/mapping`,{mode:'add',match_field_key:null,layout_id:LID,mapping:[{header:'Name',field:'name'},{header:'QA Account',field:'qa_account',match_by:process.env.MB}],options:opts})).slice(0,300);
const v=await api('crm','POST',`/modules/${M}/import/${sid}/validate`);res.validate=E(v).slice(0,100)+' '+JSON.stringify(v.j?.data).slice(0,900);
res.exec=E(await api('crm','POST',`/modules/${M}/import/${sid}/execute`)).slice(0,200);
let s;for(let i=0;i<30;i++){await sleep(3000);s=await api('crm','GET',`/modules/${M}/import/${sid}`);if(/completed|failed/.test(s.j?.data?.status||''))break;}
res.status=s.j?.data?.status;res.created=s.j?.data?.created_count;res.errors=JSON.stringify(s.j?.data?.errors).slice(0,500);
const recs=L((await api('crm','GET',`/modules/${M}/records?limit=100`)).j?.data).map(x=>({id:x.id,...flat(x.data)})).filter(r=>/QA RT29 imp/.test(r.name||''));
const accs={[made.acc]:'QA RT29 Acc'};const any=L((await api('crm','GET',`/modules/${made.accMod}/records?limit=50&search=Anyware`)).j?.data).map(x=>({id:x.id,n:flat(x.data).account_name})).filter(a=>a.n==='Anyware Software');for(const a of any)accs[a.id]='Anyware Software';res.anywareCount=any.length;
res.records=recs.map(r=>({name:r.name,qa_account:accs[typeof r.qa_account==='object'?r.qa_account?.id:r.qa_account]||JSON.stringify(r.qa_account)}));for(const r of recs)if(!made.fxRecs.includes(r.id)){made.fxRecs.push(r.id);keep();}
fs.writeFileSync(RUN+'/out/imp-'+process.env.MB+'.json',JSON.stringify(res,null,1));return res;
