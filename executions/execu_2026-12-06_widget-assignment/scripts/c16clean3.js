eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const B=JSON.parse(fs.readFileSync(RUN+'/out/t16-hc-access-baseline.json','utf8'));
const h=(await O('GET',`/help-centers/${HCW}`)).j.data;const r=await O('PUT',`/help-centers/${HCW}`,{...h,access:{...B,ai_department_id:''}});
const a=(await O('GET',`/help-centers/${HCW}`)).j.data.access;const diff=Object.keys(B).filter(k=>JSON.stringify(B[k])!==JSON.stringify(a[k]));
ledger('CLEANUP T16: HC access.ai_department_id cleared ('+r.s+'), diff vs baseline '+JSON.stringify(diff));return {r:r.s+' '+(r.s>=300?r.t.slice(0,300):''),now:a.ai_department_id,diff};
