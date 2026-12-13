const p=P('owner'),s=S('ndc-staging-owner');const o={};const c=(await p('GET','/salesiq/channels/3377da8f-6e0d-4f96-9f7a-211f77ff250f')).j?.data;
o.live={channel_key:c.channel_key,connection_mode:c.connection_mode,status:c.status,brand_id:c.brand_id,department_id:c.department_id,department_ids:c.department_ids,configKeys:Object.keys(c.config)};
const sc=await s('GET','/salesiq/channels');o.stg=arr(sc.j?.data).map(x=>({id:x.id,key:x.channel_key,brand:x.brand_name,dept:x.department_name,enabled:x.enabled,verif:x.config?.identify_verification,sio:x.config?.signed_in_only}));
const lb=(await p('GET','/salesiq/brands/41fe4515-0196-421d-a744-d2bd567fbf78')).j?.data;o.liveBrand={keys:Object.keys(lb||{}).join(','),dept:lb?.department_ids,bot:lb?.default_fallback_bot_id,wh:lb?.working_hours_mode};
return o;
