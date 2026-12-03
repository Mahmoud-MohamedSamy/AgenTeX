const WT=S('ndc-staging-owner');const B='/help-centers/e74f2abb-e28d-400e-908c-f2c54862e389/widgets';const id=JSON.parse(fs.readFileSync(RUN+'/out/case5-widget.json','utf8')).id;const o={del:(await WT('DELETE',`${B}/${id}`)).s};
o.widgets=[...arr((await WT('GET',`${B}?state=active`)).j?.data),...arr((await WT('GET',`${B}?state=inactive`)).j?.data)].map(x=>x.name);
const acc=((await WT('GET','/help-centers/e74f2abb-e28d-400e-908c-f2c54862e389/accounts?limit=100')).j?.data?.accounts||[]).find(x=>x.email==='mmohamed@anyware.software');o.accountStatus=acc?.status;
ledger('CLEANUP CASE5: '+JSON.stringify(o));return o;
