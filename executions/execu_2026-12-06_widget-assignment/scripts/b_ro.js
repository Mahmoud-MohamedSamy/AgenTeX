eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const A=S('Mahmoud TAVI');const o={};const w=(await A('GET','/help-centers/e74f2abb-e28d-400e-908c-f2c54862e389/widgets/8235ca39-3348-4039-9190-134f6f76a0a0')).j?.data;
o.modules=JSON.stringify(w?.config?.modules);o.chatDepts=JSON.stringify(w?.chat_departments);o.caps=JSON.stringify(w?.widget_capabilities).slice(0,400);o.auth=w?.auth_mode;o.access=JSON.stringify(w?.config?.access).slice(0,300);
const WK=JSON.parse(fs.readFileSync(FR+'/wt-keys.json','utf8'));const s=await sfetch('POST',`/widgets/${encodeURIComponent(WK.key)}/session`,{origin:'http://localhost:8787'});
o.guestSession=s.s;const d=s.j?.data||{};o.guestKeys=Object.keys(d).join(',');o.guestCaps=JSON.stringify(d.capabilities||d.widget_capabilities||d.config?.modules||'').slice(0,500);
o.guestChat=JSON.stringify(d.chat||d.config?.chat||'').slice(0,300);return o;
