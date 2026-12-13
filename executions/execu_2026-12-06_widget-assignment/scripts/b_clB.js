eval(fs.readFileSync(RUN+'/scripts/b-lib.js','utf8'));const o={};const HCW='e74f2abb-e28d-400e-908c-f2c54862e389';const t=r=>r.s+(r.s>=300?' '+r.t.slice(0,200):'');
o.widget=t(await ADM('DELETE',`/help-centers/${HCW}/widgets/${ST.widget}`));
const rid='123d453a-cbcb-4b6f-991f-b1785437b6b7';const g=(await ADM('GET',`/desk/assignment-rules/${rid}`)).j?.data;o.rule=g?t(await ADM('DELETE',`/desk/assignment-rules/${rid}?version=${g.version}`)):'not found';
o.deskChan=t(await ADM('PUT',`/desk/departments/${ST.deskDept}/channels`,{channels:[{channel_type:'chat',is_enabled:false,configuration:{}}]}));
o.deskDept=t(await ADM('DELETE',`/desk/departments/${ST.deskDept}`));
const ch=arr((await ADM('GET','/salesiq/channels',undefined,H)).j?.data).filter(c=>(c.brand_id===ST.brand)||/QA HWA/.test(c.name||''));o.channels=ch.map(c=>c.id.slice(0,8)+' '+c.name+' '+c.brand_id?.slice(0,8));
for(const c of ch){if(c.brand_id!==ST.brand){o['skip_'+c.id.slice(0,8)]='other brand';continue}o['chdel_'+c.id.slice(0,8)]=t(await ADM('DELETE',`/salesiq/channels/${c.id}/permanent`,undefined,H))}
return o;
