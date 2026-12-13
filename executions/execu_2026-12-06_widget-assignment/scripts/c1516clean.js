eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const X=JSON.parse(fs.readFileSync(RUN+'/out/t1516-ids.json','utf8'));const B=JSON.parse(fs.readFileSync(RUN+'/out/t1516-baseline.json','utf8'));
const R=async f=>{for(let i=0;i<4;i++){try{return await f()}catch(e){await sleep(5000)}}return {s:'netfail'}};
// tickets
const L=[];for(const q of ['QA HWA GT','QA HWA LAG']){const l=arr((await R(()=>O('GET',`/modules/${TM}/records?limit=60&q=${encodeURIComponent(q)}`))).j?.data).map(fl);for(const x of l)if(/^QA HWA (GT|LAG)/.test(x.subject||'')&&!L.find(y=>y.id===x.id))L.push(x)}
o.ticketsFound=L.length;o.tdel={};for(const x of L){const s=(await R(()=>O('DELETE','/modules/'+TM+'/records/'+x.id))).s;o.tdel[s]=(o.tdel[s]||0)+1}
// rules
o.rules=[];for(const k of ['rGT','rAI','rLAG'])if(X[k])o.rules.push(k+':'+await R(()=>delRule(X[k])));
// tree
if(X.tree)o.tree=(await R(()=>O('DELETE','/desk/help-center/guided/trees/'+X.tree))).s;
// HC access back to baseline
const h=(await O('GET',`/help-centers/${HCW}`)).j.data;const r=await O('PUT',`/help-centers/${HCW}`,{...h,access:{...h.access,mode:B.hcAccess.mode,guest_captcha:B.hcAccess.guest_captcha,guest_ai:B.hcAccess.guest_ai,guided_help:B.hcAccess.guided_help}});o.hc=r.s;
// master switch back
const ns=(await O('GET','/desk/assignment/notification-settings')).j.data;o.master=(await O('PUT','/desk/assignment/notification-settings',{...ns,...B.master})).s;
// contact qa.hwa.guest
const c=arr((await O('GET',`/modules/${CM}/records?limit=20&q=${encodeURIComponent('qa.hwa.guest@example.com')}`)).j?.data).map(fl).filter(x=>/qa\.hwa\.guest@example\.com/i.test(JSON.stringify(x)));o.contacts=[];for(const x of c)o.contacts.push((await R(()=>O('DELETE','/modules/'+CM+'/records/'+x.id))).s);
await sleep(5000);
const bin=arr((await O('GET','/audit/recycle-bin/items?limit=200')).j?.data);const mine=bin.filter(x=>/QA HWA (GT|LAG)|QA HWA Guest|qa\.hwa\.guest|QA HWA (GT|AI|LAG) to owner|QA HWA: What do you need/i.test(JSON.stringify(x)));
o.bin=mine.length;o.purge=mine.length?(await O('POST','/audit/recycle-bin/delete',{ids:mine.map(x=>x.id)})).s:'none';
// verify
const h2=(await O('GET',`/help-centers/${HCW}`)).j.data.access;o.diffHC=Object.keys(B.hcAccess).filter(k=>JSON.stringify(B.hcAccess[k])!==JSON.stringify(h2[k]));
const ns2=(await O('GET','/desk/assignment/notification-settings')).j.data;o.masterNow={d:ns2.direct_rules_enabled,rr:ns2.round_robin_rules_enabled};
o.trees=arr((await O('GET',`/desk/help-center/guided/trees?help_center_id=${HCW}`)).j?.data).map(t=>t.id.slice(0,8)+' w='+(t.widget_id||'null').slice(0,8));
o.left=arr((await O('GET',`/modules/${TM}/records?limit=20&q=${encodeURIComponent('QA HWA')}`)).j?.data).length;o.rulesLeft=(await allRules('direct')).filter(x=>/QA HWA/.test(x.name)).length;
ledger('CLEANUP T15/T16: '+JSON.stringify(o));return o;
