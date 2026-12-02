const C=JSON.parse(fs.readFileSync('C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/hw-prod/creds.json','utf8'));
const O=P('owner');const u=await O('GET','/iam/users?limit=100');const m=arr(u.j?.data).find(y=>(y.email||'').toLowerCase()===C.agent.email.toLowerCase());
const p=await O('GET','/iam/profiles?app_key=desk');const om=await O('GET','/iam/profiles?app_key=omnichannel');
return {agent:m&&{id:m.userId,profiles:m.profileNames,status:m.status},deskProfileKeys:Object.keys(arr(p.j?.data)[0]||{}),desk:arr(p.j?.data).map(x=>[x.profileId||x.profile_id||x.id,x.name]),omni:om.s+' '+JSON.stringify(arr(om.j?.data).map(x=>[x.profileId||x.id,x.name]))};
