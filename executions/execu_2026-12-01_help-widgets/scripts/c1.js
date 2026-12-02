const O=P('owner');const o={};
let r=await putW(O,{auth_mode:'jwt',allowed_origins:[]});o.C1=r.s+' '+(r.err||'');
const tries={https:['https://qa-hw.example.com'],localhost:['http://localhost:8787'],noScheme:['qa-hw2.example.com'],path:['https://qa.example.com/path'],dup:['https://a.example.com','https://a.example.com'],ten:Array.from({length:10},(_,i)=>`https://q${i}.example.com`),eleven:Array.from({length:11},(_,i)=>`https://q${i}.example.com`),idn:['https://مثال.example.com'],wildcard:['https://*.example.com'],http:['http://qa.example.com'],ip:['http://127.0.0.1:8787']};
for(const [k,v] of Object.entries(tries)){r=await putW(O,{auth_mode:'jwt',allowed_origins:v});o['C2_'+k]=r.s+' '+(r.err||JSON.stringify(r.d?.allowed_origins).slice(0,120))}
r=await putW(O,{auth_mode:'anonymous',allowed_origins:[]});o.C3_anonEmpty=r.s+' '+(r.err||'');
const ns={a:'a',two:'ab',forty:'q'.repeat(40),fortyone:'q'.repeat(41),caps:'QA-HW',under:'qa_hw',space:'qa hw',taken:'tavi-staging',ok:'qa-hw-1201'};
for(const [k,v] of Object.entries(ns)){r=await putW(O,{auth_mode:'jwt',allowed_origins:['http://localhost:8787'],identity_namespace:v});o['C5_'+k]=r.s+' '+(r.err||'ns='+r.d?.identity_namespace)}
return o;
