const r=await S('ndc-staging-owner')('GET','/help-centers/e74f2abb-e28d-400e-908c-f2c54862e389/assistant');const rows=r.j.data.rows;
const l=await P('owner')('GET',`/help-centers/${HC}/assistant`);
return {stg:rows.slice(0,3),liveAgents:l.j.data.agents,liveDept:l.j.data.department_id};
