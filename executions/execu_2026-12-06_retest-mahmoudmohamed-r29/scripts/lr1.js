// 3062 server: layout Test Layout Rules, category technical, checkbox_mandatory_by_layout_rules false/missing; edit true->false; control true
const TK='88e8ea44-1658-4df3-9930-d0902b91073d',LID='913b2c84-f235-404d-b563-c2cfa9566b6a';const res={};
const fl=L((await api('desk','GET',`/modules/${TK}/fields`)).j?.data);const cb=fl.filter(f=>/checkbox/i.test(f.fieldName)&&/mandatory/i.test(f.fieldName)).map(f=>f.fieldName);res.cbFields=cb;const CB=cb.find(x=>/layout/i.test(x))||cb[0];
const rules=L((await api('desk','GET',`/modules/${TK}/layout-rules?layout_id=${LID}`)).j?.data);res.rules=rules.map(r=>r.name+' active='+(r.isActive??r.is_active)).slice(0,5);
const base={subject:'QA RT29 LR',description:'QA RT29 retest NDC-3062 - delete',status:'Open',department:'7e1ac409-58b0-41ab-97e1-0e7d5c8c5158',channel:'phone',category:'technical'};
const mk=async(k,extra)=>{const x=await api('desk','POST',`/modules/${TK}/records`,{layout_id:LID,data:data({...base,subject:'QA RT29 LR '+k,...extra})});if(x.j?.data?.id){made.tickets.push(x.j.data.id);keep();led('Desk ticket QA RT29 LR '+k+' '+x.j.data.id);}return x;};
let x=await mk('false',{[CB]:false});res.create_false=E(x).slice(0,300);
x=await mk('missing',{});res.create_missing=E(x).slice(0,300);
x=await mk('true',{[CB]:true});res.create_true=E(x).slice(0,200);const tid=x.j?.data?.id;
if(tid){const p=await api('desk','PATCH',`/modules/${TK}/records/${tid}`,{data:data({[CB]:false})});res.edit_true_to_false=E(p).slice(0,300);}
x=await mk('general',{category:'general'});res.create_general=E(x).slice(0,150);const gid=x.j?.data?.id;
if(gid){const p=await api('desk','PATCH',`/modules/${TK}/records/${gid}`,{data:data({category:'technical'})});res.edit_cat_to_technical=E(p).slice(0,300);}
return res;
