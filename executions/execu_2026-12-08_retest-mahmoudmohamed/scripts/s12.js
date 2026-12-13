const O=S('ndc-staging-owner');const K='hc1.a7a7a7a7000000000000000000000004.rDvrZfW_-TBcbb_XkySGodjzQfiQLj80dsTNfdLteDw';const B='https://staging-crm.taviportal.com/api/v1/help-center/public/'+K;
const get=async()=>{const d=(await O('GET','/desk/kb/insights?date_preset=today')).j.data;const all=[...d.top_searches,...d.no_result_searches];return{searches:d.searches,terms:all.filter(t=>/zebrafax|okapi|quokka/.test(t.term))}};
const before=await get();
for(const t of ['zebrafax','zebrafax guide','quokka setup','zebrafax 2','quokka'])await fetch(B+'/kb/suggestions',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({text:t,language:'en'})});
await fetch(B+'/kb/search?q=okapi77');
await sleep(20000);const after=await get();return {before,after};
