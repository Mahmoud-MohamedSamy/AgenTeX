eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const TECH='19510fdc-91f3-4a7a-8888-153f1318b765';const B=JSON.parse(fs.readFileSync(RUN+'/out/t16-tech-before.json','utf8'));
const r=await O('PATCH','/desk/departments/'+TECH,{name:B.name,display_in_help_center:B.visibility==='public'});
const d2=(await O('GET','/desk/departments/'+TECH)).j.data;const diff=Object.keys(B).filter(k=>!/updated_at/.test(k)&&JSON.stringify(B[k])!==JSON.stringify(d2[k]));
ledger('T16 OMNI: Desk Tech visibility restored via display_in_help_center ('+r.s+'), now '+d2.visibility+', diff vs before: '+JSON.stringify(diff));return {r:r.s,now:d2.visibility,diff};
