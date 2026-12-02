const O=P('owner');const o={prod:{},stg:{}};
for(const w of [LIVE,LIVE_MAIN]){const d=await O('GET',`/help-centers/${HC}/widgets/${w}`);const ws=await O('GET',`/help-centers/${HC}/widgets/${w}/workspaces?offset=0&limit=100`);o.prod['widget_'+w]={s:d.s,d:d.j?.data,ws:ws.j?.data}}
o.prod.wtHistory=(await O('GET',`/help-centers/${HC}/widgets/${LIVE}/workspaces/${WT_ROW}/history`)).j;
o.prod.depts=(await O('GET','/desk/departments?limit=100')).j;
o.prod.support=(await O('GET',`/desk/departments/${SUPPORT}`)).j;
for(const t of ['round_robin','direct'])o.prod['rules_'+t]=(await O('GET',`/desk/assignment-rules?type=${t}&department_id=${SUPPORT}`)).j;
o.prod.hc=(await O('GET',`/help-centers/${HC}`)).j;
let W;try{W=S('ndc-staging-owner');await W('GET','/help-centers')}catch(e){o.stg.err=e.message;W=null}
if(W){
o.stg.hcs=(await W('GET','/help-centers')).j;
o.stg.depts=(await W('GET','/desk/departments?limit=100')).j}
save('baseline-raw.json',o);
const sum={prodDepts:arr(o.prod.depts?.data).map(d=>[d.id,d.name,d.visibility,d.status||d.is_active,d.display_in_help_center]),
 stgHcs:arr(o.stg.hcs?.data).map(h=>[h.id,h.name]),stgDepts:arr(o.stg.depts?.data).map(d=>[d.id,d.name,d.visibility,d.status||d.is_active]),
 supportKeys:Object.keys(o.prod.support?.data||{}),rr:JSON.stringify(o.prod.rules_round_robin).slice(0,400),direct:JSON.stringify(o.prod.rules_direct).slice(0,400),
 liveWs:arr(o.prod['widget_'+LIVE].ws).map(x=>[x.id,x.name,x.status,x.row_version])};
return sum;
