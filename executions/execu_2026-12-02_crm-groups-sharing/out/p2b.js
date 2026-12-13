(async()=>{const {client,arr}=require('./lib.js');const A=client('ndc-staging-owner');const X=s=>String(s).replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g,'<id>');
const LEADS='841043e1-c078-41f9-8d6e-dfd61bee45c3';
for(const k of ['list','kanban']){const v=arr((await A('GET','/modules/'+LEADS+'/views?kind='+k)).j.data);const sh=v.find(x=>x.visibility&&x.visibility!=='public'&&x.visibility!=='private')||v.find(x=>!x.is_system)||v[0];console.log(k,'n',v.length,'keys',Object.keys(v[0]||{}).join(','));console.log(' sample',X(JSON.stringify(sh)).slice(0,900));}
const rp=await A('GET','/reporting/reports?per_page=5');const r0=arr(rp.j.data)[0]||arr(rp.j.data&&rp.j.data.items)[0];console.log('reports',rp.s,r0&&Object.keys(r0).join(','));if(r0){const s=await A('GET','/reporting/reports/'+r0.id+'/shares');console.log(' shares',s.s,X(s.t).slice(0,500));}
const sp=await A('GET','/reporting/share-principals?q=QA');console.log('share-principals',sp.s,X(sp.t).slice(0,400));
const me=await A('GET','/iam/me');console.log('me',me.j&&me.j.data&&(me.j.data.user_id||me.j.data.id));
})().catch(e=>console.error('ERR',e.stack));
