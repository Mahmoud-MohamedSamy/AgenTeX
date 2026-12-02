const O=P('owner');const H={'x-app-key':'salesiq'};let ops;for(let i=0;i<12;i++){await sleep(10000);ops=arr((await O('GET','/salesiq/operators',undefined,H)).j?.data).filter(x=>[OWNID,AGID].includes(x.user_id));if(ops.every(x=>x.is_connected))break}
return ops.map(x=>({n:x.display_name,connected:x.is_connected,status:x.current_status,manual:x.manual_status}));
