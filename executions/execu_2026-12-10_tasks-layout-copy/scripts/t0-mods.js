const ms = arr((await api('GET', '/modules')).j);
return ['841043e1-c078-41f9-8d6e-dfd61bee45c3', '6f553963-01d6-4b68-9fb3-143d23044c41'].map(id => { const m = ms.find(x => x.id === id); return id.slice(0, 8) + ' ' + (m && (m.apiName || m.moduleKey)); });
