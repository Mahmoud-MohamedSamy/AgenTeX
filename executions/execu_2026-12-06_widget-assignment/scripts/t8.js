eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const g=await guest();const G={email:'qa.hwa.guest@example.com','contact.last_name':'QA HWA Guest'};
const res=async(k,r,ms=7000)=>{await sleep(ms);if(!r.tid){o[k]='no ticket '+r.s+' '+(r.e||'');return}const x=await getT(r.tid);o[k]=`#${x.ticket_number} owner=${NM(x.owner)} team=${x.team?String(x.team).slice(0,8):'-'} dept=${x.department===IDS.DT?'DT':x.department===IDS.DT2?'DT2':String(x.department).slice(0,8)}`;return x};
// T-08 team
if(!IDS.TEAM){const c=await O('POST','/desk/teams',{name:'QA HWA Team',description:'QA HWA lane A',department_id:IDS.DT,member_user_ids:[U.A1,U.A3]});o.team=c.s+' '+(E(c)||'');IDS.TEAM=c.j?.data?.id;if(IDS.TEAM){LA(`team "QA HWA Team" ${IDS.TEAM} — DELETE`);saveIds()}}
if(IDS.TEAM&&!IDS.R_TEAM){const r=await mkDirect('QA HWA TEAM to team',SW('QA HWA TEAM'),{kind:'team',user_id:null,team_id:IDS.TEAM});o.rteam=r.s+' '+(r.e||'');IDS.R_TEAM=r.id;saveIds()}
await res('T-08',await file(g,'QA HWA TEAM T-08',G));
// T-09 A2 offline
o.presOff=await setP({A2:'off'});await res('T-09',await file(g,'QA HWA DIR T-09 A2 offline',G));o.presOn=await setP({A2:'on'});
// T-10 order
const dirs=await allRules('direct');const B=JSON.parse(fs.readFileSync(RUN+'/out/laneA-baseline.json','utf8'));if(!B.directOrder){B.directOrder=dirs.filter(r=>!/^QA HWA/.test(r.name)).map(r=>r.id);fs.writeFileSync(RUN+'/out/laneA-baseline.json',JSON.stringify(B,null,1))}
if(!IDS.R_DIR2){const r=await mkDirect('QA HWA DIR2 to A1',SW('QA HWA DIR'),AG(U.A1));IDS.R_DIR2=r.id;saveIds();o.rdir2=r.s+' '+(r.e||'')}
await res('T-10a',await file(g,'QA HWA DIR T-10 order a',G));
let L=await allRules('direct');const d2=L.find(r=>r.id===IDS.R_DIR2),d1=L.find(r=>r.id===IDS.R_DIR);const ord=L.filter(r=>r.id!==IDS.R_DIR2);ord.splice(ord.indexOf(d1),0,d2);
const ro=await O('PUT','/desk/assignment-rules/order',{type:'direct',rules:ord.map(r=>({id:r.id,version:r.version}))});o.reorder=ro.s+' '+(E(ro)||'');if(ro.s<300)LA('direct rule order changed (DIR2 above DIR) — restore baseline order');
await res('T-10b',await file(g,'QA HWA DIR T-10 order b',G));
o.delDir2=await delRule(IDS.R_DIR2);LA('rule QA HWA DIR2 deleted '+o.delDir2);delete IDS.R_DIR2;saveIds();
// T-11 inactive
o.off=await setActive(IDS.R_DIR,false);await res('T-11',await file(g,'QA HWA DIR T-11 rule inactive',G));o.on=await setActive(IDS.R_DIR,true);
// T-12 move + assign
if(!IDS.DT2){const c=await O('POST','/desk/departments',{name:'QA HWA Dept T2',agent_user_ids:[U.OWN,U.A1]});IDS.DT2=c.j?.data?.id;o.dt2=c.s;if(IDS.DT2){LA(`department "QA HWA Dept T2" ${IDS.DT2} — DELETE`);saveIds()}}
if(!IDS.R_MOVE){const r=await mkRule({type:'direct',name:'QA HWA MOVE to T2 + A1',description:'QA HWA lane A',is_active:true,execute_on:['create'],targets:[{criteria:SW('QA HWA MOVE'),coming_to_department_id:IDS.DT,move_to_department_id:IDS.DT2,assign:AG(U.A1)}]});IDS.R_MOVE=r.id;saveIds();o.rmove=r.s+' '+(r.e||'')}
const K=IDS.JW;const SEC=JSON.parse(fs.readFileSync(FR+'/hwa-jwt-secret.json','utf8')).cur;const jo='http://localhost:8789';const js=await sfetch('POST',`/widgets/${encodeURIComponent(K.key)}/session`,{origin:jo});const jg={ws:js.j?.data?.session,hk:js.j?.data?.help_center_key,origin:jo};
const jl=await sfetch('POST',`/widgets/${encodeURIComponent(K.key)}/sessions/jwt`,{origin:jo,ws:jg.ws,body:{token:sign(claims({sub:'qa-hwa-jwt-1',email:'qa.hwa.jwt1@example.com',name:'QA HWA JWT 1',org:{id:'11111111-2222-4333-8444-5555555512a1',name:'QA HWA Org'}}),SEC)}});jg.hc=jl.hc;
await res('T-12',await file(jg,'QA HWA MOVE T-12 jwt'));const mine=await V(jg,'GET','tickets?tab=mine&status=all');o.mine=mine.s+' '+arr(mine.j?.data).map(t=>(t.ticket_number||t.number)+' '+t.subject).filter(s=>/QA HWA/.test(s)).join(' | ');
save('laneA-t8.json',o);return o;
