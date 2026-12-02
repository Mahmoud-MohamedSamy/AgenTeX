const WT=S('ndc-staging-owner');const t=await WT('POST','/iam/support/widget-token',{});const p=JSON.parse(Buffer.from(t.j.data.token.split('.')[1],'base64url').toString());
return {claimKeys:Object.keys(p),org_admin:p.org_admin,email_verified:p.email_verified,orgName:p.org?.name,subHasTenantPrefix:/^a7a7a7a7-0000-0000-0000-000000000004:/.test(p.sub),ttl:p.exp-p.iat};
