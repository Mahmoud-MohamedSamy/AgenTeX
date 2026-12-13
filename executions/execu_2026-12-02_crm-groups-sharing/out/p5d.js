(async()=>{const {A,M,S,ids,ST,LEADS,arr,err,sleep}=require('./lib2.js');
let tot=0,blocked=[];for(const q of ['QA','lead','test']){const r=await M('GET','/search?q='+encodeURIComponent(q));const hits=(r.j.data.groups||[]).flatMap(g=>(g.hits||[]).map(h=>({...h,gt:g.type})));for(const h of hits.slice(0,25)){const mod=h.module_id||(h.meta&&h.meta.module_id)||(h.url&&(h.url.match(/modules\/([0-9a-f-]{36})/)||[])[1]);if(!mod){continue;}tot++;const g=await M('GET','/modules/'+mod+'/records/'+h.id);if(g.s!==200)blocked.push([q,h.title&&h.title.text,g.s,mod.slice(0,8)]);}}
console.log('M search hits checked',tot,'not openable by M:',JSON.stringify(blocked).slice(0,800));
const r=await M('GET','/search?q=QA');console.log('hit shape',JSON.stringify(((r.j.data.groups||[])[0]||{}).hits&&r.j.data.groups[0].hits[0]).slice(0,400));
const o=await A('GET','/iam/org-units/'+ids.sales);console.log('sales unit',o.s,JSON.stringify(o.j&&o.j.data).replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g,'<id>').slice(0,400));
})();
