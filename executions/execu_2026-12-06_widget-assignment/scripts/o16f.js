eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const H={'x-app-key':'salesiq'};const X=JSON.parse(fs.readFileSync(RUN+'/out/t16o-ids.json','utf8'));const TECH='19510fdc-91f3-4a7a-8888-153f1318b765';const o={};
const p='/salesiq/desk-integration/departments/'+X.dept;
for(const m of ['PUT','POST']){const r=await O(m,p,{mode:'mapped',desk_department_id:TECH},H);o[m]=r.s+' '+r.t.slice(0,300);if(r.s<300){ledger('T16 OMNI: desk mapping QA HWA T16 Chat Dept → Desk Tech ('+m+') — REVERT to choose_on_demand');break}}
const di=(await O('GET','/salesiq/desk-integration/departments',undefined,H)).j?.data;o.mine=JSON.stringify((di?.departments||[]).find(d=>d.salesiq_department_id===X.dept));
await sleep(3000);
o.techLcw=(await O('GET','/desk/departments/'+TECH)).j?.data?.live_chat_widget_id||null;
o.chatDepts=(await O('GET',`/help-centers/${HCW}/widgets/${WID}`)).j.data.chat_departments;
return o;
