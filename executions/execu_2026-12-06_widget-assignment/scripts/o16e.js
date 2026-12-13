eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const H={'x-app-key':'salesiq'};const X=JSON.parse(fs.readFileSync(RUN+'/out/t16o-ids.json','utf8'));const TECH='19510fdc-91f3-4a7a-8888-153f1318b765';const o={};
const tries=['mapped','always','map','fixed_department','auto','specific','direct'].map(md=>['PUT',,{mode:md,desk_department_id:TECH}]);
for(const [m,p,b] of tries){const r=await O(m,p,b,H);o[b.mode]=r.s+' '+r.t.slice(0,300);if(r.s<300){ledger('T16 OMNI: desk mapping QA HWA T16 Chat Dept → Desk Tech ('+m+') — REVERT to choose_on_demand');break}}
const di=(await O('GET','/salesiq/desk-integration/departments',undefined,H)).j?.data;o.mine=JSON.stringify((di?.departments||[]).find(d=>d.salesiq_department_id===X.dept));
o.techLcw=(await O('GET','/desk/departments/'+TECH)).j?.data?.live_chat_widget_id||null;o.chatDepts=(await O('GET',`/help-centers/${HCW}/widgets/${WID}`)).j.data.chat_departments;
return o;
