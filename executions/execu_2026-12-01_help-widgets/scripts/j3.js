const WT=S('ndc-staging-owner');const O=P('owner');const o={};const nums=JSON.parse(fs.readFileSync(RUN+'/out/j2-nums.json','utf8'));
const mods=arr((await WT('GET','/modules?app_key=desk')).j?.data);const T=mods.find(m=>m.moduleKey==='desk_tickets').id;
const found={};for(let pg=1;pg<=1;pg++){const r=await WT('GET',`/modules/${T}/records?limit=5&q=QA%20HW%20WT%20own`);const l=arr(r.j?.data);for(const x of l){const f=flat(x);if(nums.includes(String(f.ticket_number)))found[f.ticket_number]=f}if(l.length<200)break}
const u=arr((await WT('GET','/iam/users?app_key=desk&limit=200')).j?.data);const nm=id=>{const x=u.find(y=>y.userId===id);return x?x.email.split('@')[0].slice(0,14):id||'unassigned'};
o.J2_J3=Object.values(found).map(f=>({n:f.ticket_number,dept:f.department==='19510fdc-91f3-4a7a-8888-153f1318b765'?'Tech':f.department,owner:nm(f.owner),channel:f.channel,source:f.source,id:f.id}));
const main=await ticketsByNum(O,nums);o.J2_notOnMain=Object.keys(main).length===0?'none on main tenant with these numbers':JSON.stringify(Object.values(main).map(f=>f.subject));
fs.writeFileSync(RUN+'/out/j2-tickets.json',JSON.stringify(o.J2_J3));return o;
