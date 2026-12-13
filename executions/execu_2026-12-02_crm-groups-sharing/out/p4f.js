(async()=>{const {A,M,ST,LEADS,err,sleep}=require('./lib2.js');const x1=ST.leads['QA SR EX Shared'],x2=ST.leads['QA SR EX Hidden'];
for(const [id,t] of [[x1,'shared'],[x2,'hidden']]){const n=await A('POST','/modules/'+LEADS+'/records/'+id+'/notes',{body:'<p>QA SR EX note on '+t+' lead</p>'});console.log('note',t,n.s,err(n));}
const nm=s=>[...new Set((s||'').match(/QA SR EX [A-Za-z]+( lead)?/g)||[])].join(', ');
for(const [n,c] of [['owner',A],['M',M]]){
 const rl=await c('GET','/modules/'+LEADS+'/records/'+x1+'/related-lists');const lists=(rl.j&&rl.j.data&&rl.j.data.lists)||[];console.log(n,'related-lists',rl.s,lists.map(l=>(l.label||l.name||l.key)+':'+(l.records||[]).length+(l.total!==undefined?'/'+l.total:'')).join(' | ').slice(0,500),'names:',nm(JSON.stringify(rl.j)));
 for(const [id,t] of [[x1,'shared'],[x2,'hidden']]){const nt=await c('GET','/modules/'+LEADS+'/records/'+id+'/notes');console.log(n,'notes',t,nt.s,nm(JSON.stringify(nt.j)));}
 const lr=await c('POST','/lookups/resolve',{requests:[{entity:'leads',field:'lookup',target_ids:[x1,x2]}]});console.log(n,'lookups/resolve',lr.s,JSON.stringify(lr.j).slice(0,400));
}
})();
