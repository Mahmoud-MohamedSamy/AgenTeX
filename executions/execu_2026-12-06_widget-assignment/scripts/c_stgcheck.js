const U=mk('S','mahmoud.mahamed1515');const mods=arr((await U('GET','/modules?app_key=desk')).j?.data);const T=mods.find(m=>m.moduleKey==='desk_tickets').id;
const l=arr((await U('GET',`/modules/${T}/records?limit=10&q=${encodeURIComponent('QA HWA X-01')}`)).j?.data);return {ndcStagingHits:l.length};
