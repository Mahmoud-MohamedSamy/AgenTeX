const SH='e74f2abb-e28d-400e-908c-f2c54862e389';const s=S('ndc-staging-owner'),p=P('owner');const o={};
const sb=await s('GET',`/help-centers/${SH}`);const lb=await p('GET',`/help-centers/${HC}`);
save('g-stg-hc-baseline-9dec.json',sb.j?.data);save('g-live-hc-baseline-9dec.json',lb.j?.data);
o.stgRv=sb.j?.data?.row_version;o.liveRv=lb.j?.data?.row_version;o.accessKeys=Object.keys(sb.j?.data?.access||{}).join(',');
// what the setup route wants
const t=await s('POST',`/help-centers/${SH}/assistant/setup`,{dry_run:true});o.setupProbe=t.s+' '+t.t.slice(0,300);
return o;
