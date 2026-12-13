eval(fs.readFileSync(path.join(RUN,"scripts/lib3194.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const S0=st();const se=await login(S0.key,{sub:'qa-rt-u1',given_name:'QA RT',family_name:'Visitor'});const f=await hcApi(se,'GET','forms');
return {s:f.s,depts:(f.j?.data?.departments||[]).map(d=>d.name+' forms='+(d.forms||[]).map(x=>x.id.slice(0,8)+' '+x.name).join(';'))};
