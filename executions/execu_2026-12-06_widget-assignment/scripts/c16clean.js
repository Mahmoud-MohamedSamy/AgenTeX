eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const H={'x-app-key':'salesiq'};const TECH='19510fdc-91f3-4a7a-8888-153f1318b765';
const IF=RUN+'/out/t16o-ids.json';const X=JSON.parse(fs.readFileSync(IF,'utf8'));const rd=f=>JSON.parse(fs.readFileSync(RUN+'/out/'+f,'utf8'));const o={};
const st=async(k,fn)=>{try{o[k]=await fn()}catch(e){o[k]='ERR '+e.message.slice(0,150)}};
const BOT='a80b4044-7e3a-5cf7-8ce7-0c171bd91a98';const CONVS=['2c90d2f0','2e8ab5fa','3691cd03','aa4b816d'];
// 1 tickets
await st('tickets',async()=>{const r=[];for(const id of X.tickets||[])r.push((await O('DELETE','/modules/'+TM+'/records/'+id)).s);return r});
// 2 rule + master
await st('rule',async()=>X.rAI?await delRule(X.rAI):'none');
await st('master',async()=>{const ns=(await O('GET','/desk/assignment/notification-settings')).j.data;return (await O('PUT','/desk/assignment/notification-settings',{...ns,direct_rules_enabled:false,round_robin_rules_enabled:false})).s});
// 3 tree
await st('tree',async()=>X.tree?(await O('DELETE','/desk/help-center/guided/trees/'+X.tree)).s:'none');
// 4 widget + HC access
await st('widget',async()=>{const w=(await O('GET',`/help-centers/${HCW}/widgets/${WID}`)).j.data;return (await O('PUT',`/help-centers/${HCW}/widgets/${WID}`,{name:w.name,department_id:w.department?.id||null,auth_mode:w.auth_mode,show_in_help_center:w.show_in_help_center,allowed_origins:w.allowed_origins,identity_namespace:w.identity_namespace,config:rd('t16-widget-config-baseline.json'),row_version:w.row_version})).s});
await st('hcAccess',async()=>{const h=(await O('GET',`/help-centers/${HCW}`)).j.data;const r=await O('PUT',`/help-centers/${HCW}`,{...h,access:rd('t16-hc-access-baseline.json')});return r.s+(r.s>=300?' '+r.t.slice(0,200):'')});
// 5 bot
await st('bot',async()=>{const u=await O('POST','/salesiq/zobots/'+BOT+'/unpublish',{},H);const d=await O('DELETE','/salesiq/zobots/'+BOT,undefined,H);return 'unpub '+u.s+' del '+d.s+(d.s>=300?' '+d.t.slice(0,150):'')});
// 6 kb sync + articles
await st('kbsync',async()=>{const k=(await O('GET','/salesiq/desk-integration/kb-sync',undefined,H)).j.data;const r=await O('PUT','/salesiq/desk-integration/kb-sync',{...k,enabled:false,mappings:[],row_version:k.row_version},H);return r.s+(r.s>=300?' '+r.t.slice(0,200):'')});
await st('articles',async()=>{const r=[];for(const id of X.articles||[]){const d=await O('DELETE','/salesiq/articles/'+id,undefined,H);r.push(d.s)}return r});
// 7 agent
await st('agent',async()=>{if(!X.agent)return 'none';const d=await O('DELETE','/agents/'+X.agent);return d.s+(d.s>=300?' '+d.t.slice(0,200):'')});
// 8 policy
await st('policy',async()=>{const B=rd('t16-ai-policy-baseline.json');for(let i=0;i<3;i++){const p=(await O('GET','/ai/policy')).j.data;if(!p.descriptor.features.agents?.enabled)return 'off v'+p.version;const d=JSON.parse(JSON.stringify(p.descriptor));d.features.agents=B.descriptor.features.agents;await O('PUT','/ai/policy',{expected_version:p.version,descriptor:d});await sleep(5000)}const p=(await O('GET','/ai/policy')).j.data;return 'agents='+p.descriptor.features.agents?.enabled+' v'+p.version});
// 9 Tech channels
await st('techChannels',async()=>{const b=rd('t16-tech-channels-baseline.json');const ch=b.map(c=>({channel_type:c.channel_type,is_enabled:c.is_enabled,configuration:c.configuration}));const r=await O('PUT',`/desk/departments/${TECH}/channels`,{channels:ch});return r.s+(r.s>=300?' '+r.t.slice(0,200):'')});
// 10 conversations
await st('convs',async()=>{const c=await O('GET','/salesiq/conversations?page_size=100',undefined,H);const cl=arr(c.j?.data).length?arr(c.j.data):(c.j?.data?.items||[]);const mine=cl.filter(x=>x.department_id===X.dept);const r=[];for(const x of mine)r.push(x.id.slice(0,8)+':'+(await O('DELETE','/salesiq/conversations/'+x.id,undefined,H)).s);return r});
// 11 channel, brand, dept
await st('channel',async()=>{const d=await O('DELETE','/salesiq/channels/'+X.chan,undefined,H);return d.s+(d.s>=300?' '+d.t.slice(0,200):'')});
await st('brand',async()=>{const d=await O('DELETE','/salesiq/brands/'+X.brand,undefined,H);return d.s+(d.s>=300?' '+d.t.slice(0,200):'')});
await st('dept',async()=>{const d=await O('DELETE','/salesiq/departments/'+X.dept,undefined,H);return d.s+(d.s>=300?' '+d.t.slice(0,200):'')});
// 12 recycle bin (own items only)
await sleep(5000);await st('bin',async()=>{const bin=arr((await O('GET','/audit/recycle-bin/items?limit=200')).j?.data);const mine=bin.filter(x=>/QA HWA AI|QA HWA T16/i.test(JSON.stringify(x)));return mine.length?mine.length+' → '+(await O('POST','/audit/recycle-bin/delete',{ids:mine.map(x=>x.id)})).s:'none'});
ledger('CLEANUP T16 OMNI/AI: '+JSON.stringify(o));return o;
