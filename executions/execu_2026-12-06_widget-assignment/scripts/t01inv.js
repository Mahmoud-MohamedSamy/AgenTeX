eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};
const L=fs.readFileSync('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/docs/Credentials/ZOHO Accounts 12-6-2026.txt','utf8').split(/\r?\n/);const em=L[2].replace(/^[^:]*:\s*/,'').trim().split(/\s+/)[0];o.emailLen=em.length;o.hasAt=em.includes('@');
const mask=s=>String(s).split(em).join('<test user 1>');
const acc=(await O('GET',`/help-centers/${HCW}/accounts?limit=200`)).j?.data?.accounts||[];const ex=acc.find(a=>(a.email||'').toLowerCase()===em.toLowerCase());o.existing=ex?{status:ex.status,id:ex.id}:null;
if(!ex){for(const b of [{emails:[em]},{invitations:[{email:em,name:'QA HWA Test User 1'}]},{email:em,name:'QA HWA Test User 1'}]){const r=await O('POST',`/help-centers/${HCW}/invitations`,b);o['try '+Object.keys(b)[0]]=r.s+' '+mask(r.t.slice(0,400));if(r.s<300){ledger('T-01: WT Help Center invitation sent to test user 1 (QA HWA Test User 1) — DELETE account at cleanup');break}}}
const acc2=(await O('GET',`/help-centers/${HCW}/accounts?limit=200`)).j?.data?.accounts||[];const a=acc2.find(x=>(x.email||'').toLowerCase()===em.toLowerCase());o.after=a?{id:a.id,status:a.status,keys:Object.keys(a).join(',')}:null;
return JSON.parse(mask(JSON.stringify(o)));
