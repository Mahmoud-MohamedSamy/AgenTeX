const p=P('owner'),s=S('ndc-staging-owner');const red=x=>JSON.stringify(x,(k,v)=>typeof v==='string'&&v.length>100?v.slice(0,100)+'…':v);
const l=(await p('GET','/salesiq/zobots/2b33327e-bd46-5c1f-89b4-9f3da547f85e')).j?.data;const q=(await s('GET','/salesiq/zobots/973f5d41-3175-5c1f-b5ed-fc888a60a430')).j?.data;
return {liveKeys:Object.keys(l||{}).join(','),live:red(l).slice(0,2200),stg:red(q).slice(0,1500)};
