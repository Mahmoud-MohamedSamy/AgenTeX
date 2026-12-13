eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};
const w=(await O('GET',`/help-centers/${HCW}/widgets/${WID}`)).j?.data;o.config=JSON.stringify(w.config).slice(0,1500);o.auth=w.auth_mode;o.origins=w.allowed_origins;o.standalone=w.standalone_url;
const d=(await O('GET','/desk/departments/19510fdc-91f3-4a7a-8888-153f1318b765')).j?.data;o.deptKeys=Object.keys(d||{});o.members=JSON.stringify(d?.agent_user_ids||d?.agents||d?.member_user_ids||'').slice(0,400);
const ag=await O('GET','/desk/departments/19510fdc-91f3-4a7a-8888-153f1318b765/agents');o.agents=ag.s+' '+JSON.stringify(arr(ag.j?.data).map(a=>NM(a.user_id||a.id))).slice(0,300);
o.ns=(await O('GET','/desk/assignment/notification-settings')).j.data;
return o;
