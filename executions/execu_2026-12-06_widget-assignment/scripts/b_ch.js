const A=S('Mahmoud TAVI');const H={'x-app-key':'salesiq'};const l=arr((await A('GET','/salesiq/channels',undefined,H)).j?.data);
return l.filter(c=>c.channel_key==='web').map(c=>[c.id,c.config?.name,c.brand_name,c.department_name,c.enabled,c.status,JSON.stringify(c.config?.allowed_origins)].join(' | '));
