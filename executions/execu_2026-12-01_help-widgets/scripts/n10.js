const O=P('owner');const H={'x-app-key':'salesiq'};const o={};
o.statusPut=(await O('PUT',`/salesiq/operators/${OWNID}/status`,{status:'online'},H)).t.slice(0,160);o.avail=(await O('PUT','/salesiq/operators/me/availability',{status:'online',away:false},H)).s;
let ops;for(let i=0;i<12;i++){await sleep(8000);ops=arr((await O('GET','/salesiq/operators',undefined,H)).j?.data).filter(x=>[OWNID,AGID].includes(x.user_id));if(ops.every(x=>x.is_connected&&x.current_status==='online'))break}
o.ops=ops.map(x=>({n:x.display_name,connected:x.is_connected,status:x.current_status,manual:x.manual_status}));return o;
