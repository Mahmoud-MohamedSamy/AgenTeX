eval(fs.readFileSync(path.join(RUN,"scripts/lib3194.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};const S0=st();const se=await login(S0.key,{sub:'qa-rt-u1',given_name:'QA RT',family_name:'Visitor'});o.login=se.s+' '+(se.err||'');
const t=await hcApi(se,'GET','guided/tree');o.tree=t.s+' '+t.t.slice(0,900);const a=await hcApi(se,'GET','guided/assistant?fresh=1');o.assist=a.s+' '+a.t.slice(0,500);
return o;
