const r={dialogs:[]};page.on('dialog',async d=>{r.dialogs.push(d.message());await d.dismiss()});
for(const [n,id] of [['78','70e5cddd-45cc-4e4f-a627-594c68416110'],['71','1dcc9bfe-3846-4046-816c-5759438b59b2']]){
 await go('/modules/1b2164f6-7e44-4c5e-9643-d66b6e6866df/records/'+id);await sleep(9000);const t=await text();const i=t.search(/Customer workspace|workspace/i);r['t'+n]=i>=0?t.slice(Math.max(0,i-100),i+900):'NO WORKSPACE TEXT; url='+page.url()+' '+t.slice(0,300);await shot('ui/g3-ticket-'+n,{fullPage:true})}
return r;
