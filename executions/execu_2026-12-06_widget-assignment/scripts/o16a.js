eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const H={'x-app-key':'salesiq'};
const deps=arr((await O('GET','/desk/departments?page_size=100')).j?.data);o.deskDepts=deps.map(d=>d.name+' | lcw='+(d.live_chat_widget_id||'-')+' | active='+d.is_active);
const ch=await O('GET','/salesiq/channels',undefined,H);o.channels=ch.s+' '+JSON.stringify(arr(ch.j?.data).map(c=>({id:c.id,name:c.name,key:c.channel_key,type:c.type||c.channel_type,brand:c.brand_id?.slice(0,8),idm:c.identity_mode||c.identify_mode||c.visitor_identity?.mode||c.settings?.identity?.mode}))).slice(0,1500);
const c0=arr(ch.j?.data)[0];if(c0)o.channelKeys=Object.keys(c0).join(',');
const b=await O('GET','/salesiq/brands',undefined,H);o.brands=b.s+' '+JSON.stringify(arr(b.j?.data).map(x=>({id:x.id?.slice(0,8),name:x.name}))).slice(0,500);
const dp=await O('GET','/salesiq/departments',undefined,H);o.omniDepts=dp.s+' '+JSON.stringify(arr(dp.j?.data).map(x=>({id:x.id?.slice(0,8),name:x.name,desk:x.desk_department_id?.slice(0,8),brand:x.brand_id?.slice(0,8)}))).slice(0,800);
return o;
