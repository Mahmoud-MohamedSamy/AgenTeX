// 3182 setup: look at one existing item of each type, to clone payload shape
const TS='5ea90671-4df5-4642-939d-49494f8e4d6e';
const lists={wf:'/workflow/rules?app_key=crm&limit=5',ar:'/workflow/assignment-rules?limit=5',act:'/workflow/actions?limit=5',ap:'/workflow/approval-processes?limit=5',rp:'/workflow/review-processes?limit=5'};
const out={};
for(const [k,p] of Object.entries(lists)){const r=await api('crm','GET',p);const l=L(r.j?.data);out[k]={s:r.s,n:l.length,first:l[0]?JSON.stringify(l[0]).slice(0,1500):null};}
return out;
