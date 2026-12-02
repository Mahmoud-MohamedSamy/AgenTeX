const WT=S('ndc-staging-owner');const h=(await WT('GET','/help-centers/e74f2abb-e28d-400e-908c-f2c54862e389')).j.data;return {captcha:h.access.guest_captcha,mode:h.access.mode};
