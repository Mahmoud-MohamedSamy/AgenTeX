const p=P('owner');const rows=arr((await p('GET',`/help-centers/${HC}/widgets/${LIVE}/workspaces?offset=0&limit=50`)).j?.data);const r=rows.find(x=>x.id===WT_ROW);
save('wt-row-before-9dec.json',r);return {keys:Object.keys(r).join(' '),caps:r.capabilities,status:r.status,rv:r.row_version};
