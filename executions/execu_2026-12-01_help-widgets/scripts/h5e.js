const WT=S('ndc-staging-owner');const w=(await WT('GET','/help-centers/e74f2abb-e28d-400e-908c-f2c54862e389/widgets/8235ca39-3348-4039-9190-134f6f76a0a0')).j.data;
return Object.fromEntries(Object.entries(w).filter(([k])=>/updated|saved|by|row_version|namespace|secret/i.test(k)).map(([k,v])=>[k,typeof v==='object'?JSON.stringify(v).slice(0,120):v]));
