(async()=>{const {client,arr,fs}=require('./lib.js');const A=client('ndc-staging-owner');const X=s=>String(s).replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g,'<id>');
const MID='ff3cfdfb-d6a5-4598-9574-44673d07e619';
const p=await A('PUT','/modules/'+MID+'/record-visibility',{mode:'public_read_only'});const p2=await A('PUT','/modules/'+MID+'/record-visibility',{mode:'hierarchy'});console.log('puts',p.s,p2.s);
await new Promise(r=>setTimeout(r,4000));
const r=await A('GET','/audit/events?limit=30');const it=arr(r.j.data&&(r.j.data.items||r.j.data.events)||r.j.data).filter(x=>x.target_type==='audit.entity.module'&&/QA REG/.test(x.target_label||''));
console.log(X(JSON.stringify(it.slice(0,2).map(x=>({at:x.occurred_at,action:x.action,label:x.target_label,changes:x.changes,metadata:x.metadata})),null,1)).slice(0,2500));
})();
