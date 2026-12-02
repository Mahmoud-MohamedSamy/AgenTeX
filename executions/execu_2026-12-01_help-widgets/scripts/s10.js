const WT=S('ndc-staging-owner');const HCW='e74f2abb-e28d-400e-908c-f2c54862e389';const o={};const h=(await WT('GET',`/help-centers/${HCW}`)).j.data;
if(process.env.MODE==='on'){o.put=(await WT('PUT',`/help-centers/${HCW}`,{...h,access:{...h.access,mode:'open',guest_captcha:false}})).s;ledger('STG SEC: WT HC open + captcha off (c22) — REVERT')}
else{o.put=(await WT('PUT',`/help-centers/${HCW}`,{...h,access:{...h.access,mode:'sign_in_to_submit',guest_captcha:true}})).s;ledger('STG SEC: WT HC access restored (sign_in_to_submit, captcha on)')}
const h2=(await WT('GET',`/help-centers/${HCW}`)).j.data;o.now=[h2.access.mode,h2.access.guest_captcha];return o;
