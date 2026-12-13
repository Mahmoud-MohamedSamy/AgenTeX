const s=S('ndc-staging-owner');const o={};const h=(await s('GET','/help-centers/e74f2abb-e28d-400e-908c-f2c54862e389')).j.data;o.hcName=h.name;o.hcDisplay=h.display_name||h.branding?.name||h.title;
const a=await s('GET','/salesiq/articles?page=1&page_size=50&q=QA%20RT');o.arts=arr(a.j?.data?.articles).map(x=>x.title+' | '+x.status+' | synced '+x.synced_at);
const g=(await s('GET','/salesiq/desk-integration/kb-sync')).j.data;o.sync={initial_status:g.initial_status,lastRuns:g.runs.slice(0,3).map(r=>r.trigger+' '+r.started_at+' created='+r.created+' upd='+r.updated)};
const c=(await s('GET','/salesiq/channels/e8dc0a24-c645-4346-929d-42e1016bc112')).j.data;o.chatName=c.config?.name||c.name;
return o;
