const O=P('owner');const o={};const AG=AGID;const H={'x-app-key':'salesiq'};
// mahmoud profile
const sc='b4e31587-da8f-0c43-bb9b-8a3ca119ab78';const d=await O('DELETE',`/iam/users/${AG}/profiles/44444444-4444-4444-4444-444444444402?scopeId=${sc}`);o.profile=d.s+' '+(d.s>=300?d.t.slice(0,200):'');
const u=arr((await O('GET','/iam/users?limit=100')).j?.data).find(y=>y.userId===AG);o.mahmoudProfilesNow=u?.profileNames;
// QA departments
for(const [n,id] of [['Public',PUB],['Private',PRIV],['Inactive',INA]]){const r=await O('DELETE',`/desk/departments/${id}`);o['dept_'+n]=r.s+' '+(r.s>=300?r.t.slice(0,200):'')}
// contacts + accounts created by QA sign-ins
const mods=arr((await O('GET','/modules?app_key=desk')).j?.data);const ACC=mods.find(m=>m.moduleKey==='desk_accounts').id,CON=mods.find(m=>m.moduleKey==='desk_contacts').id;
const scan=async(mid,test)=>{const out=[];for(let pg=1;pg<=10;pg++){const r=await O('GET',`/modules/${mid}/records?limit=200&page=${pg}`);const l=arr(r.j?.data);for(const x of l){const f=flat(x);if(test(f))out.push(f)}if(l.length<200)break}return out};
const cons=await scan(CON,f=>/^qa-hw-1201:/.test(f.external_key||'')||/^qa\.hw\./.test(f.email||''));o.contacts=[];for(const f of cons){o.contacts.push((f.email||'')+':'+(await O('DELETE',`/modules/${CON}/records/${f.id}`)).s)}
const accs=await scan(ACC,f=>/^qa-hw-1201:/.test(f.external_key||''));o.accounts=[];for(const f of accs){o.accounts.push(f.account_name+':'+(await O('DELETE',`/modules/${ACC}/records/${f.id}`)).s)}
// QA chat conversation
o.chatDelete=(await O('POST','/salesiq/conversations/bulk/delete',{conversation_ids:['1f90e2f4-f35e-48b7-896d-2e1ae21701f6']},H)).t.slice(0,200);
ledger('CLEANUP PROD step 2: '+JSON.stringify(o).slice(0,600));return o;
