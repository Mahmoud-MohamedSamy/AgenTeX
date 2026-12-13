const s=S('ndc-staging-owner');const HCS='e74f2abb-e28d-400e-908c-f2c54862e389';const d=(await s('GET',`/help-centers/${HCS}/widgets/1414bb75-7bc6-41dc-93f4-ec0824cf7c21`)).j?.data;
return {config:JSON.stringify(d.config).slice(0,1200),chat:JSON.stringify(d.chat_departments),caps:JSON.stringify(d.widget_capabilities).slice(0,500),dept:JSON.stringify(d.department)};
