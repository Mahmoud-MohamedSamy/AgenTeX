const s=S('ndc-staging-owner'),p=P('owner');const o={};

for(const r of ['identify-secret','identify_secret','identity/secret','secret']){const a=await p('GET',`/salesiq/channels/3377da8f-6e0d-4f96-9f7a-211f77ff250f/${r}`);const b=await s('GET',`/salesiq/channels/e8dc0a24-c645-4346-929d-42e1016bc112/${r}`);o['route'+(['identify-secret','identify_secret','identity/secret','secret'].indexOf(r))]='live '+a.s+' has='+!!(a.j?.data?.identify_secret||a.j?.data?.secret)+' / stg '+b.s+' has='+!!(b.j?.data?.identify_secret||b.j?.data?.secret)}
return o;
