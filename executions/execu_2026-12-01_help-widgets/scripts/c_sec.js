const WT=S('ndc-staging-owner');const o={};const HCW='e74f2abb-e28d-400e-908c-f2c54862e389';const T=JSON.parse(fs.readFileSync(RUN+'/out/sec-temp.json','utf8')).id;
o.tempDelete=(await WT('DELETE',`/help-centers/${HCW}/widgets/${T}`)).s;
const mods=arr((await WT('GET','/modules?app_key=desk')).j?.data);const CON=mods.find(m=>m.moduleKey==='desk_contacts').id,ACC=mods.find(m=>m.moduleKey==='desk_accounts').id;
o.contacts=[];for(const q of ['qa.hw.user1']){for(const f of arr((await WT('GET',`/modules/${CON}/records?limit=20&q=${q}`)).j?.data).map(flat).filter(f=>/^qa-sec-1202:/.test(f.external_key||'')))o.contacts.push(f.external_key+':'+(await WT('DELETE',`/modules/${CON}/records/${f.id}`)).s)}
o.accounts=[];for(const f of arr((await WT('GET',`/modules/${ACC}/records?limit=10&q=QA%20Outside`)).j?.data).map(flat).filter(f=>/qa-sec-1202/.test(f.external_key||'')))o.accounts.push(f.account_name+':'+(await WT('DELETE',`/modules/${ACC}/records/${f.id}`)).s);
const B=JSON.parse(fs.readFileSync(RUN+'/out/sec-baseline.json','utf8'));const w=(await WT('GET',`/help-centers/${HCW}/widgets/8235ca39-3348-4039-9190-134f6f76a0a0`)).j.data;const h=(await WT('GET',`/help-centers/${HCW}`)).j.data;
const pick=x=>({auth:x.auth_mode,origins:x.allowed_origins,ns:x.identity_namespace,dept:x.department?.id,modules:x.config.modules,screenshots:x.config.screenshots,access:x.config.access,launcher:x.config.launcher_visible});
o.widgetEqualsBaseline=JSON.stringify(pick(w))===JSON.stringify(pick(B.widget));o.hcAccessEqualsBaseline=JSON.stringify(h.access)===JSON.stringify(B.hcAccess);
if(!o.hcAccessEqualsBaseline)o.hcDiff=Object.keys(h.access).filter(k=>JSON.stringify(h.access[k])!==JSON.stringify(B.hcAccess[k]));
ledger('CLEANUP SEC: '+JSON.stringify(o));return o;
