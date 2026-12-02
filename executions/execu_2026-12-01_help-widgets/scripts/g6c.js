const O=P('owner');const h=(await O('GET',`/help-centers/${HC}`)).j.data;return {access:JSON.stringify(h.access).slice(0,900),auth:JSON.stringify(h.auth_policy).slice(0,300)};
