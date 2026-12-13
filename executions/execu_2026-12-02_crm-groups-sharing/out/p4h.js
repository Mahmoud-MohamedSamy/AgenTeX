(async()=>{const {A,M,ST,save,LEADS,err,led,vals}=require('./lib2.js');const DL='f42cbafd-ab4e-4a6b-a40c-02c1d0ecb430';const x2=ST.leads['QA SR EX Hidden'];
let did=ST.exDeal;if(!did){const c=await A('POST','/modules/'+DL+'/records',{data:vals({deal_name:'QA SR EX Deal'})});did=c.j&&c.j.data&&c.j.data.id;console.log('deal',c.s,err(c).slice(0,300));if(did){ST.exDeal=did;save();led('- deal QA SR EX Deal '+did);}}
if(!did)return;
const p=await A('PATCH','/modules/'+LEADS+'/records/'+x2,{data:[{field:'connected_to',value:{kind:'string',value:did}}]});console.log('link',p.s,err(p).slice(0,150));
const nm=s=>[...new Set((s||'').match(/QA SR EX [A-Za-z]+/g)||[])].join(', ');
for(const [n,c] of [['owner',A],['M',M]]){const g=await c('GET','/modules/'+DL+'/records/'+did);const rl=await c('GET','/modules/'+DL+'/records/'+did+'/related-lists');const rl2=await c('GET','/modules/'+DL+'/records/'+did+'/related-lists?source_module_id='+LEADS+'&field_name=connected_to');console.log(n,'deal',g.s,'| rel',rl.s,(rl.j&&rl.j.data&&rl.j.data.lists||[]).map(l=>(l.module_key||l.label||'?')+'.'+(l.field_name||'')+':'+(l.records||[]).length+'/'+l.total).join(' '),'names',nm(JSON.stringify(rl.j)),'| rel2',rl2.s,nm(JSON.stringify(rl2.j)));}
})();
