const O=P('owner');const WT=S('ndc-staging-owner');const o={};const B=JSON.parse(fs.readFileSync(RUN+'/out/baseline-raw.json','utf8'));
const strip=w=>{const x=JSON.parse(JSON.stringify(w));for(const k of ['updated_at','last_modified_by_name','row_version','key','snippet','standalone_url'])delete x[k];return x};
const diff=(a,b,p='')=>{const out=[];if(JSON.stringify(a)===JSON.stringify(b))return out;if(typeof a!=='object'||typeof b!=='object'||!a||!b)return [p+': '+JSON.stringify(a)?.slice(0,80)+' → '+JSON.stringify(b)?.slice(0,80)];for(const k of new Set([...Object.keys(a),...Object.keys(b)]))out.push(...diff(a[k],b[k],p+'.'+k));return out};
for(const w of [LIVE,LIVE_MAIN]){const now=(await O('GET',`/help-centers/${HC}/widgets/${w}`)).j.data;o['widget_'+w.slice(0,4)]=diff(strip(B.prod['widget_'+w].d),strip(JSON.parse(redact(JSON.stringify(now)))));
 const ws=arr((await O('GET',`/help-centers/${HC}/widgets/${w}/workspaces?offset=0&limit=100`)).j?.data);const bws=arr(B.prod['widget_'+w].ws);
 o['rows_'+w.slice(0,4)]=bws.map(b=>{const n=ws.find(x=>x.id===b.id);if(!n)return b.name+' MISSING';const d=diff({s:b.status,c:b.capabilities,t:b.tier,d:b.department_id,n:b.notes},{s:n.status,c:n.capabilities,t:n.tier,d:n.department_id,n:n.notes});return d.length?b.name+' '+d.join('; '):null}).filter(Boolean);o['rowCount_'+w.slice(0,4)]=bws.length+' → '+ws.length}
const sp=(await O('GET',`/desk/departments/${SUPPORT}`)).j.data;const bs=B.prod.support.data;o.support=diff({a:bs.agent_user_ids,r:bs.routing_strategy,v:bs.visibility,ch:bs.channels,lcw:bs.live_chat_widget_id},{a:sp.agent_user_ids,r:sp.routing_strategy,v:sp.visibility,ch:sp.channels,lcw:sp.live_chat_widget_id});
o.supportRules=((await O('GET',`/desk/assignment-rules?type=round_robin&department_id=${SUPPORT}`)).j?.data?.rules||[]).length+'/'+((await O('GET',`/desk/assignment-rules?type=direct&department_id=${SUPPORT}`)).j?.data?.rules||[]).length;
o.widgets=arr((await O('GET',`/help-centers/${HC}/widgets?state=active`)).j?.data).map(w=>w.name).concat(arr((await O('GET',`/help-centers/${HC}/widgets?state=inactive`)).j?.data).map(w=>'(inactive) '+w.name));
o.depts=arr((await O('GET','/desk/departments?limit=100')).j?.data).filter(d=>/QA HW/.test(d.name)).map(d=>d.name);
const mah=arr((await O('GET','/iam/users?limit=100')).j?.data).find(y=>y.userId===AGID);o.mahmoud=mah?.profileNames;
o.mahPresence=JSON.stringify((await P('agent')('GET','/desk/agents/me/presence')).j?.data?.online);
// staging
const HCW='e74f2abb-e28d-400e-908c-f2c54862e389',WID='8235ca39-3348-4039-9190-134f6f76a0a0',TECH='19510fdc-91f3-4a7a-8888-153f1318b765';
const wb=JSON.parse(fs.readFileSync(RUN+'/out/wt-widget-baseline.json','utf8'));const wn=(await WT('GET',`/help-centers/${HCW}/widgets/${WID}`)).j.data;o.wtWidget=diff(strip(wb),strip(wn));
const h=(await WT('GET',`/help-centers/${HCW}`)).j.data;o.wtHcAccess=[h.access.mode,h.access.guest_captcha];
const pr=(await WT('GET',`/desk/departments/${TECH}/round-robin-preferences`)).j.data;const bp=JSON.parse(fs.readFileSync(RUN+'/out/baseline-wt-widget.json','utf8')).techPrefs;o.techPrefs=diff(bp,pr);
const td=(await WT('GET',`/desk/departments/${TECH}`)).j.data;o.techChannels=td.channels.map(c=>c.channel_type+':'+c.is_enabled+':'+JSON.stringify(c.configuration));o.techChat=td.live_chat_widget_id;
fs.writeFileSync(RUN+'/out/revert-diff.json',JSON.stringify(o,null,1));return o;
