const WT=S('ndc-staging-owner');const o={};const HCW='e74f2abb-e28d-400e-908c-f2c54862e389',WID='8235ca39-3348-4039-9190-134f6f76a0a0';
const w=(await WT('GET',`/help-centers/${HCW}/widgets/${WID}`)).j.data;const h=(await WT('GET',`/help-centers/${HCW}`)).j.data;
fs.writeFileSync(RUN+'/out/sec-baseline.json',JSON.stringify({widget:w,hcAccess:h.access},null,1));
o.widget={auth:w.auth_mode,origins:w.allowed_origins,screenshots:w.config.screenshots,ns:w.identity_namespace,secret:w.jwt_secret_state,rv:w.row_version,dept:w.department?.name};o.hc={mode:h.access.mode,signup:h.access.sign_up,captcha:h.access.guest_captcha};
const u=arr((await WT('GET','/iam/users?app_key=desk&limit=200')).j?.data);o.profiles=[...new Set(u.map(x=>x.profileNames))];return o;
