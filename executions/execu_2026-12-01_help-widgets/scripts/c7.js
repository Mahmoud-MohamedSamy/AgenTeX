const O=P('owner');const o={};const SF='C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/frame/qa-secret.json';
const before=await getW(O);o.stateBefore=before.jwt_secret_state;
const r=await O('POST',WB+'/jwt-secret');const d=r.j?.data||{};const sk=Object.keys(d);o.gen=r.s+' keys='+sk.join(',');
const sec=d.secret||d.jwt_secret||d.value;if(sec){fs.writeFileSync(SF,JSON.stringify({cur:sec,at:Date.now()}));o.secretLen=sec.length}
const after=await getW(O);o.stateAfter=after.jwt_secret_state;o.setAt=after.jwt_secret_set_at;o.detailHasSecret=JSON.stringify(after).includes(sec||'@@none');
return o;
