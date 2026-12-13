eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const H={'x-app-key':'salesiq'};
const l=arr((await O('GET','/salesiq/channels',undefined,H)).j?.data).filter(c=>c.channel_key==='web');
return l.map(c=>({id:c.id,name:c.name,brand:c.brand_name,dept:c.department_name,deptIds:c.department_ids,enabled:c.enabled,status:c.effective_status,config:JSON.stringify(c.config).replace(/("[^"]*(secret|key|token)[^"]*"\s*:\s*)"[^"]*"/gi,'$1"<hidden>"').slice(0,2500)}));
