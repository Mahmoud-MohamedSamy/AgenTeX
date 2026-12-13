const TK = '88e8ea44-1658-4df3-9930-d0902b91073d';
const f = arr((await api('GET', `/modules/${TK}/fields`, undefined, { 'x-app-key': 'desk' })).j?.data);
return f.filter(x => /subject|depart|status|priority|email|contact|owner/.test(x.fieldName)).map(x => x.fieldName + ':' + x.datatypeKey + (x.required ? '!' : ''));
