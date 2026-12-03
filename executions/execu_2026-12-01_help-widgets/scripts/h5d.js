eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const WT=S('ndc-staging-owner');const w=(await WT('GET','/help-centers/e74f2abb-e28d-400e-908c-f2c54862e389/widgets/8235ca39-3348-4039-9190-134f6f76a0a0')).j.data;const o={auth:w.auth_mode,origins:w.allowed_origins,enabled:w.enabled,updated:w.updated_at};
for(const OR of ['http://localhost:8787','http://localhost:8789','https://example.org']){const s=await sfetch('POST',`/widgets/${encodeURIComponent(w.key)}/session`,{origin:OR});o[OR]=s.s+' '+(s.s>=300?s.t.slice(0,150):'ok')}
const html=fs.readFileSync(RUN+'/../execu_2026-12-01_kb-articles/widget-test/index.html','utf8');o.pageKeyMatches=html.includes(w.key);return o;
