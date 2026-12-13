const SH='e74f2abb-e28d-400e-908c-f2c54862e389';const s=S('ndc-staging-owner');const o={};await sleep(60000);
const su=await s('POST',`/help-centers/${SH}/assistant/setup`,{department_id:'1c06bdfa-f06a-46f1-9d97-41c2cfa3467b'});o.setup=su.s+' '+su.t.slice(0,500);
if(su.s<300)ledger(`STG: HC ${SH} assistant/setup on dept QA RT 3191 Help AI → ${su.s} — UNDO at cleanup`);return o;
