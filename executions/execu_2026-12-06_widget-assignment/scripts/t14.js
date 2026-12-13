eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const g=await guest();const G={email:'qa.hwa.guest@example.com','contact.last_name':'QA HWA Guest'};
RA('T-13','Pass','update rule (execute_on update, subject QA HWA UPD → A3): visitor reply from the widget on a CLOSED ticket reopens it and the rule assigns A3 (history trigger "updated"). A reply on an OPEN ticket alone does not run it (#7875 stayed unassigned until an agent-side field change) — no field changes, same as other channels',['7876','7875']);
RA('F-503','Finding','widget public API returns 503 HELP_CENTER_UNAVAILABLE {"reason":"desk"} on the first call, then 200 on retry 20–25 s later: JWT sign-in 15:2x, visitor reply 15:38, 15:41, 15:43:09 (UTC). Visitor would see "This is not available right now"',['7875','7876']);
const t=await file(g,'QA HWA DIR N-04 reassign',G);await sleep(6000);o.created='#'+t.num+' owner='+(await ownOf(t.tid));
const r=await mkRule({type:'direct',name:'QA HWA N04 on update to A1',description:'QA HWA lane A',is_active:true,execute_on:['update'],targets:[{criteria:SW('QA HWA DIR N-04'),coming_to_department_id:IDS.DT,move_to_department_id:null,assign:AG(U.A1)}]});IDS.R_N04=r.id;saveIds();
const pr=await O('PATCH','/modules/'+TM+'/records/'+t.tid,{data:[{field:'priority',value:enc('low')}]});o.upd=pr.s;await sleep(12000);o.afterUpdate=await ownOf(t.tid);
// notifications
const subj=['QA HWA DIR T-02 guest b','QA HWA DIR N-04 reassign','QA HWA CH T-05 widget','QA HWA CLS T-06 problem'];
for(const who of ['A1','A2','A3']){const n=await agentDo(who,'GET','/notifications?limit=80');const L=arr(n.j?.data);o['notif_'+who]=n.s+' '+L.filter(x=>/QA HWA/.test(JSON.stringify(x))).map(x=>(x.type||x.kind||x.event||'')+' | '+(x.title||x.subject||'').slice(0,70)+' | '+JSON.stringify(x.data||x.payload||'').match(/#?78\d\d/)?.[0]).slice(0,12)}
o.hist=await hist(t.tid);save('laneA-t14.json',o);return o;
