const s=S('ndc-staging-owner'),p=P('owner');const l=(await p('GET','/salesiq/channels/3377da8f-6e0d-4f96-9f7a-211f77ff250f')).j.data;const g=(await s('GET','/salesiq/channels/e8dc0a24-c645-4346-929d-42e1016bc112')).j.data;
const sh=(await s('GET','/help-centers/e74f2abb-e28d-400e-908c-f2c54862e389')).j.data;
return {liveOrigins:l.config.allowed_origins,liveBrandEnabled:l.brand_enabled,liveEff:l.effective_status,stgOrigins:g.config.allowed_origins,stgEff:g.effective_status,stgBrandEnabled:g.brand_enabled,stgHome:sh.home_url,stgEnabled:sh.is_enabled};
