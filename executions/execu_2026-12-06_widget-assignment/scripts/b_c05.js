eval(fs.readFileSync(RUN+'/scripts/b-lib.js','utf8'));const o={};
// close QT1's chat (v16) only; keep DT2's chat (ef0b192c v15) open? v15 must return -> close v15 chat too, then load DT2 with v16's chat reassigned
const r=await ADM('POST','/salesiq/conversations/067b3a49-c36d-40ba-87d5-fd317c3ae316/assign',{operator_id:IDS['Dev Team 2']},H);o.assign=r.s+' '+(r.s>=300?r.t.slice(0,200):'');
o.closeV15=(await ADM('POST','/salesiq/conversations/ef0b192c-8b50-4847-8140-d2a3bb3ef2ee/close',{},H)).s;await sleep(4000);o.ops=await opState();return o;
