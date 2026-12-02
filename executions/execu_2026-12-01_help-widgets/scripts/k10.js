eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const o={};const s=await wsession(QA2.key,O2);const r=await jwtLogin(QA2.key,s.j.data.session,sign(claims({sub:'qa2-rate',email:'qa2.rate@example.com'}),SEC2()),O2);const u={ws:s.j.data.session,hk:s.j.data.help_center_key,hc:r.hc};
const run=async(sess,n)=>{const codes={};let first429=null;for(let i=0;i<n;i++){let x;try{x=await hcApi(sess,'GET','kb/search?q=zephyrqa',undefined,O2)}catch(e){x={s:'neterr'}}codes[x.s]=(codes[x.s]||0)+1;if(x.s===429&&first429===null)first429=i+1}return {codes,first429}};
const t0=Date.now();o.signedIn=await run(u,130);o.signedSecs=Math.round((Date.now()-t0)/1000);
const g=await wsession(QA2.key,O2);o.guestAfter=await run({ws:g.j.data.session,hk:g.j.data.help_center_key},20);
// E10 IAM config
const WT=S('ndc-staging-owner');for(const app of ['desk','vault','unknownapp']){const c=await WT('GET',`/iam/support/config?app=${app}&language=en`);o['E10_'+app]=c.s+' enabled='+c.j?.data?.enabled+' origins='+(c.j?.data?.app_origins||[]).length}
return o;
