eval(fs.readFileSync(path.join(RUN,"scripts/lib3194.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};const S0=st();const B='973f5d41-3175-5c1f-b5ed-fc888a60a430';const s=S('ndc-staging-owner');const se=await login(S0.key,{sub:'qa-rt-u1',given_name:'QA RT',family_name:'Visitor'});const mode=process.env.MODE;
const av=async()=>{const a=await hcApi(se,'GET','guided/assistant?fresh=1');return a.s+' '+JSON.stringify(a.j?.data)};const rows=async()=>(await s('GET','/help-centers/e74f2abb-e28d-400e-908c-f2c54862e389/assistant')).j?.data?.rows?.filter(x=>!x.ok).map(x=>x.key+':'+x.reason+' fix='+x.fix);
const r=await s('POST',`/salesiq/zobots/${B}/${mode}`,{});o[mode]=r.s+' '+(r.s>=300?r.t.slice(0,200):'');ledger(`STG: QA bot ${B} ${mode} (3191-07) → ${r.s}`);
o.botStatus=(await s('GET','/salesiq/zobots/'+B)).j.data.status;o.avail=await av();o.failRows=await rows();return o;
