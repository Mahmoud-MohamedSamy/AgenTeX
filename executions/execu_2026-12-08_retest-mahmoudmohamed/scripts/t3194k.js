const s=S('ndc-staging-owner');const t=await s('POST','/iam/support/widget-token',{});const c=JSON.parse(Buffer.from(t.j.data.token.split('.')[1],'base64url').toString());
const me=(await s('GET','/iam/me')).j.data;const sub=c.sub;
return{len:sub.length,startsWithTenant:sub.startsWith('a7a7a7a7-0000-0000-0000-000000000004'),sep:sub.charAt(36),endsWithUser:sub.endsWith(me.user_id),parts:sub.split(sub.charAt(36)).map(p=>p.length)};
