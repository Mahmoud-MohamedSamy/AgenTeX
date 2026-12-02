const O=P('owner');const o={};const S2=JSON.parse(fs.readFileSync(RUN+'/out/r2-setup.json','utf8'));const enc=v=>({kind:'string',value:String(v)});
const mods=arr((await O('GET','/modules?app_key=desk')).j?.data);const CON=mods.find(m=>m.moduleKey==='desk_contacts').id;
const scan=async()=>{const out=[];for(let pg=1;pg<=5;pg++){const r=await O('GET',`/modules/${CON}/records?limit=200&page=${pg}`);const l=arr(r.j?.data);for(const x of l){const f=flat(x);if((f.email||'')==='qa2.user1@example.com')out.push({id:f.id,ext:f.external_key||null,src:f.source})}if(l.length<200)break}return out};
o.before=await scan();
const lays=arr((await O('GET',`/modules/${TMOD}/layouts`)).j?.data?.layouts||(await O('GET',`/modules/${TMOD}/layouts`)).j?.data);
let created=null;for(const L of lays){const r=await O('POST',`/modules/${TMOD}/records`,{data:[['subject','QA HW R2 K9 same email from Desk'],['department',S2.D2],['email','qa2.user1@example.com'],['channel','email'],['status','Open']].map(([field,v])=>({field,value:enc(v)})),layout_id:L.id});if(r.s<300){created=r.j?.data;o.layout=L.name;break}}
await sleep(4000);o.after=await scan();
const t=Object.values(await (async()=>{const out={};for(let pg=1;pg<=5;pg++){const r=await O('GET',`/modules/${TMOD}/records?limit=200&page=${pg}`);for(const x of arr(r.j?.data)){const f=flat(x);if(f.subject==='QA HW R2 K9 same email from Desk')out[f.id]=f}if(arr(r.j?.data).length<200)break}return out})())[0];
o.ticketContact=t?.contact_id;o.matchedMarked=o.before.some(c=>c.id===t?.contact_id);if(t)ledger(`PROD R2: ticket #${t.ticket_number} (K9)`);return o;
