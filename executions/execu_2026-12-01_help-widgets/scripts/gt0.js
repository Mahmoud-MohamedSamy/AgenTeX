const O=P('owner');const o={};const l=await O('GET',`/desk/help-center/guided/trees?help_center_id=${HC}`);o.list=l.s+' '+JSON.stringify(arr(l.j?.data).map(t=>({id:t.id,widget:t.widget_id,dept:t.department_id,rev:t.revision,status:t.status}))).slice(0,500);
const t=(await O('GET','/desk/help-center/guided/trees/de9523e2-0c20-4db6-9604-349b0799e63b')).j?.data;fs.writeFileSync(RUN+'/out/guided-tree-before.json',JSON.stringify(t,null,1));
o.keys=Object.keys(t||{});const c=t.draft?.content||t.content||t.live?.content||t.published?.content;o.contentKeys=c&&Object.keys(c);
return o;
