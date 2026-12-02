const O=P('owner');const H={'x-app-key':'salesiq'};await sleep(40000);const ops=arr((await O('GET','/salesiq/operators',undefined,H)).j?.data).filter(x=>[OWNID,AGID].includes(x.user_id));
return ops.map(x=>({n:x.display_name,connected:x.is_connected,status:x.current_status,manual:x.manual_status,can:x.can_take_chats,active:x.active_chat_count}));
