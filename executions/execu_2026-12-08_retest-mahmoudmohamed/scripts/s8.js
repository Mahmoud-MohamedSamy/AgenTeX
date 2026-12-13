const K='hc1.a7a7a7a7000000000000000000000004.rDvrZfW_-TBcbb_XkySGodjzQfiQLj80dsTNfdLteDw';const B='https://staging-crm.taviportal.com/api/v1/help-center/public/'+K;
const one=async()=>{const r=await fetch(B+'/kb/suggestions',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({text:'password',language:'en'})});await r.text();return [r.status,r.headers.get('retry-after')]};
const res=await Promise.all(Array.from({length:300},()=>one()));const c={};for(const [s] of res)c[s]=(c[s]||0)+1;
const ra=res.find(x=>x[0]===429)?.[1];
const s=await fetch(B+'/kb/search?q=password');const after=await one();
await sleep(65000);const later=await one();
return {burst300:c,retryAfter:ra,searchDuringLimit:s.status,suggestRightAfter:after,suggestAfter65s:later};
