(async()=>{const {client,arr}=require('./lib.js');const A=client('ndc-staging-owner');const X=s=>String(s).replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g,'<id>');
const wf=arr((await A('GET','/workflow/rules?appKey=crm&limit=200')).j.data);const em=wf.find(r=>JSON.stringify(r).match(/Email/i));
console.log('WF n',wf.length,'email rule actions:',X(JSON.stringify(em&&(em.actions||[]).filter(a=>/mail/i.test(a.type)).slice(0,1))).slice(0,1500));
const ap=arr((await A('GET','/workflow/approval-processes?appKey=crm')).j.data);if(ap[0]){const d=(await A('GET','/workflow/approval-processes/'+ap[0].id)).j.data;console.log('AP keys',Object.keys(d).join(','),'\nrule0',X(JSON.stringify(d.rules&&d.rules[0])).slice(0,1500));}
const ar=arr((await A('GET','/workflow/assignment-rules?appKey=crm')).j.data);if(ar[0]){const d=(await A('GET','/workflow/assignment-rules/'+ar[0].id)).j.data;console.log('AR',X(JSON.stringify(d)).slice(0,1500));}
const rp=arr((await A('GET','/workflow/review-processes?appKey=crm')).j.data);if(rp[0]){const d=(await A('GET','/workflow/review-processes/'+rp[0].id)).j.data;console.log('RP',X(JSON.stringify(d)).slice(0,1800));}
console.log('counts',wf.length,ap.length,ar.length,rp.length);
})().catch(e=>console.error('ERR',e.stack));
