eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const WT=S('ndc-staging-owner');const O=P('owner');const o={};const LB=`/help-centers/${HC}/widgets/${LIVE}/workspaces`;
const row=arr((await O('GET',LB+'?offset=0&limit=100')).j?.data).find(x=>x.id===WT_ROW);o.before=[row.status,row.row_version];
const open=await wtSignIn(WT);o.preOpen=open.st;  // session already open (E5)
const t0=Date.now();const off=await O('PATCH',LB+'/'+WT_ROW,{row_version:row.row_version,status:'off'});o.E3_off=off.s+' '+off.j?.data?.status;ledger(`LIVE: Wonder Travel row OFF at ${new Date().toISOString()}`);
try{
 o.E4_newSignIn=(await wtSignIn(WT)).st;
 const k=await hcApi(open,'GET','kb/search?q=vault',undefined,open.origin);o.E5_openSession_search=k.s+' n='+arr(k.j?.data?.articles).length+' '+(k.s>=300?k.t.slice(0,150):'');
 const tl=await hcApi(open,'GET','tickets?tab=mine&status=all',undefined,open.origin);o.E5_openSession_tickets=tl.s+' '+(tl.s>=300?tl.t.slice(0,150):'total='+tl.j?.data?.total);
 const fr=await hcApi(open,'GET','forms',undefined,open.origin);o.E5_openSession_forms=fr.s;
 const ws=await wsession(KEYS.live,'https://staging-desk.taviportal.com');o.E4_sessionCfg=JSON.stringify(ws.j?.data?.config?.modules||'').slice(0,100);
}finally{
 const cur=arr((await O('GET',LB+'?offset=0&limit=100')).j?.data).find(x=>x.id===WT_ROW);const on=await O('PATCH',LB+'/'+WT_ROW,{row_version:cur.row_version,status:'on'});o.E6_on=on.s+' '+on.j?.data?.status;ledger(`LIVE: Wonder Travel row back ON at ${new Date().toISOString()} (${Math.round((Date.now()-t0)/1000)}s off)`);o.offSeconds=Math.round((Date.now()-t0)/1000)}
o.E6_signIn=(await wtSignIn(WT)).st;
const h=await O('GET',LB+'/'+WT_ROW+'/history');o.history=JSON.stringify(h.j?.data?.changes?.slice(0,2)?.map(c=>[c.at,c.actor?.name,c.changes])).slice(0,400);
const f=await O('GET',`/help-centers/${HC}/widgets/${LIVE}/sign-in-failures`);o.refusedLogged=arr(f.j?.data?.failures).slice(0,2).map(x=>[x.reason,x.origin]);
return o;
