const p=P('owner');const v=process.env.V==='on';const rows=arr((await p('GET',`/help-centers/${HC}/widgets/${LIVE}/workspaces?offset=0&limit=50`)).j?.data);const r=rows.find(x=>x.id===WT_ROW);
const q=await p('PATCH',`/help-centers/${HC}/widgets/${LIVE}/workspaces/${WT_ROW}`,{row_version:r.row_version,capabilities:{...r.capabilities,screenshots:v}});
const now=arr((await p('GET',`/help-centers/${HC}/widgets/${LIVE}/workspaces?offset=0&limit=50`)).j?.data).find(x=>x.id===WT_ROW);
ledger(`LIVE staging-apps widget, Wonder Travel row: capabilities.screenshots -> ${now.capabilities.screenshots} (3197-09)${v?' RESTORED':' — RESTORE to true'}`);
return {patch:q.s+' '+(q.s>=300?q.t.slice(0,200):''),screenshots:now.capabilities.screenshots,status:now.status};
