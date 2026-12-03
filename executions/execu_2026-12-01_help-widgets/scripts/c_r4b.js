const WT=S('ndc-staging-owner');await sleep(5000);const bin=arr((await WT('GET','/audit/recycle-bin/items?limit=100')).j?.data).filter(x=>/QA HW mail check 3 Dec/.test(x.record_label||''));
const o={found:bin.map(x=>x.module_key+':'+x.record_label)};if(bin.length)o.purge=(await WT('POST','/audit/recycle-bin/delete',{ids:bin.map(x=>x.id)})).s;ledger('CLEANUP R4 bin: '+JSON.stringify(o));return o;
