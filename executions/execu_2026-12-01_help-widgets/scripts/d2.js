eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const SEC=JSON.parse(fs.readFileSync(FR+'/qa-secret.json','utf8')).cur;const O=P('owner');const o={};
const ws=(await wsession(KEYS.qa)).j.data.session;
const nj=sign((({jti,...c})=>c)(claims({sub:'qa-user-nojti',email:'qa.hw.nojti@example.com'})),SEC);
o.noJti_1=reason(await jwtLogin(KEYS.qa,ws,nj));o.noJti_2_sameToken=reason(await jwtLogin(KEYS.qa,ws,nj));o.noJti_3=reason(await jwtLogin(KEYS.qa,ws,nj));
const uv=await jwtLogin(KEYS.qa,ws,sign(claims({sub:'qa-user-unverified',email:'qa.hw.unverified@example.com',email_verified:false}),SEC));o.unverified=reason(uv)+' account='+JSON.stringify(uv.j?.data?.account).slice(0,300);
const uv2=await jwtLogin(KEYS.qa,ws,sign((({email_verified,...c})=>c)(claims({sub:'qa-user-noflag',email:'qa.hw.noflag@example.com'})),SEC));o.noVerifiedClaim=reason(uv2);
const f=await O('GET',WB+'/sign-in-failures');o.failuresRaw=f.s+' '+f.t.slice(0,900);
return o;
