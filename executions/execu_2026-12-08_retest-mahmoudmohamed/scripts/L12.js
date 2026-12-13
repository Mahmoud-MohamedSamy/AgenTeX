const p=P('owner');const w=(await p('GET',`/help-centers/${HC}/widgets/${LIVE}`)).j.data;const m=(await p('GET',`/help-centers/${HC}/widgets/${LIVE_MAIN}`)).j.data;
const s=S('ndc-staging-owner');const c=await s('GET','/iam/support/config?app=desk&language=en');
return {stagingApps:{origins:w.allowed_origins,ns:w.identity_namespace,screens:JSON.stringify(w.config).slice(0,600)},main:{origins:m.allowed_origins,ns:m.identity_namespace},supportConfig:c.s+' '+c.t.slice(0,600)};
