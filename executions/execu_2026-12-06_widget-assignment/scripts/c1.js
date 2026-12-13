eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const B=JSON.parse(fs.readFileSync(RUN+'/out/laneA-baseline.json','utf8'));
// tickets in my departments
const mine=[];for(let pg=1;pg<=10;pg++){const r=await O('GET',`/modules/${TM}/records?limit=200&page=${pg}&q=${encodeURIComponent('QA HWA')}`);const l=arr(r.j?.data).map(fl);for(const x of l)if(/^QA HWA/.test(x.subject||'')&&[IDS.DT,IDS.DT2].includes(x.department))mine.push(x);if(l.length<200)break}
const extra=arr((await O('GET',`/modules/${TM}/records?limit=50&q=${encodeURIComponent('QA HWA probe')}`)).j?.data).map(fl).filter(x=>x.department===IDS.DT&&!mine.find(m=>m.id===x.id));mine.push(...extra);
o.ticketsFound=mine.length;const nums=new Set(mine.map(x=>String(x.ticket_number)));o.tdel={};for(const x of mine){const s=(await O('DELETE',`/modules/${TM}/records/${x.id}`)).s;o.tdel[s]=(o.tdel[s]||0)+1}
// HC accounts
const acc=(await O('GET',`/help-centers/${HCW}/accounts?limit=200`)).j?.data?.accounts||[];const qa=acc.filter(a=>/^qa\.hwa\.(jwt1|visitor\d|guest)@example\.com$|@qa-hwa-dom\.test$/i.test(a.email||''));o.accounts=[];const cids=new Set();for(const a of qa){if(a.contact_id)cids.add(a.contact_id);o.accounts.push(a.email.split('@')[0]+':'+(await O('DELETE',`/help-centers/${HCW}/accounts/${a.id}`)).s)}
// contacts
for(const q of ['qa.hwa.guest','qa.hwa.jwt1','qa-hwa-dom.test','QA HWA']){const l=arr((await O('GET',`/modules/${CM}/records?limit=50&q=${encodeURIComponent(q)}`)).j?.data).map(fl);for(const c of l)if(/^qa\.hwa\.(guest|jwt1|visitor\d)@example\.com$|@qa-hwa-dom\.test$/i.test(c.email||''))cids.add(c.id)}
o.contacts=[];for(const c of cids)o.contacts.push(String(c).slice(0,8)+':'+(await O('DELETE',`/modules/${CM}/records/${c}`)).s);
// rules
o.rules=[];for(const r of IDS.rules||[]){o.rules.push(r.name+':'+(await delRule(r.id)))}
// skill, type, prefs, team, jwt widget
if(IDS.SK)o.skill=(await O('DELETE','/desk/skills/'+IDS.SK+'?department_id='+IDS.DT)).s;if(IDS.SKT)o.skType=(await O('DELETE','/desk/skill-types/'+IDS.SKT+'?department_id='+IDS.DT)).s;
if(IDS.TEAM)o.team=(await O('DELETE',`/desk/teams/${IDS.TEAM}?unassign=true`)).s;
if(IDS.JW)o.jwtWidget=(await O('DELETE',`/help-centers/${HCW}/widgets/${IDS.JW.id}`)).s;
// WT widget + HC access + master switches
const w=(await O('GET',`/help-centers/${HCW}/widgets/${WID}`)).j.data;o.widget=(await O('PUT',`/help-centers/${HCW}/widgets/${WID}`,{name:w.name,department_id:B.widget.department_id,auth_mode:B.widget.auth_mode,show_in_help_center:B.widget.show_in_help_center,allowed_origins:B.widget.allowed_origins,identity_namespace:B.widget.identity_namespace,config:B.widget.config,row_version:w.row_version})).s;
const h=(await O('GET',`/help-centers/${HCW}`)).j.data;o.hc=(await O('PUT',`/help-centers/${HCW}`,{...h,access:B.hcAccess})).s;
const ns=(await O('GET','/desk/assignment/notification-settings')).j.data;o.master=(await O('PUT','/desk/assignment/notification-settings',{...ns,...B.master})).s;
// departments
await sleep(3000);for(const [k,id] of [['DT',IDS.DT],['DT2',IDS.DT2]]){if(!id)continue;let r=await O('DELETE',`/desk/departments/${id}`);if(r.s>=300){const d=await O('POST',`/desk/departments/${id}/disable`,{});r=await O('DELETE',`/desk/departments/${id}`);o[k+'_disable']=d.s}o[k]=r.s+' '+(E(r)||'')}
// verify
const dirs=(await allRules('direct')).map(r=>r.id);o.orderSame=JSON.stringify(dirs)===JSON.stringify(B.directOrder);o.qaRulesLeft=(await allRules('direct')).filter(r=>/^QA HWA/.test(r.name)).length;
const h2=(await O('GET',`/help-centers/${HCW}`)).j.data.access;o.hcNow=h2.mode+'/'+h2.guest_captcha;const w2=(await O('GET',`/help-centers/${HCW}/widgets/${WID}`)).j.data;o.widgetNow=(w2.department?.name||w2.department_id);o.masterNow=JSON.stringify((await O('GET','/desk/assignment/notification-settings')).j.data);
fs.writeFileSync(RUN+'/out/laneA-cleanup-nums.json',JSON.stringify([...nums]));
ledger('CLEANUP LANE A step 1: '+JSON.stringify(o).slice(0,1500));return o;
