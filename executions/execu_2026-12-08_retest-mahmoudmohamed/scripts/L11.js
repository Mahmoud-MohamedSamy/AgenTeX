eval(fs.readFileSync(path.join(RUN,"scripts/liblive.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};const S0=st();const p=P('owner');const B='https://crm.taviportal.com/api/v1/help-center/public/'+encodeURIComponent(S0.hk);
const ins=async()=>{const d=(await p('GET','/desk/kb/insights?date_preset=today')).j?.data||{};return{searches:d.searches,terms:[...(d.top_searches||[]),...(d.no_result_searches||[])].filter(t=>/zebrafax|okapi|quokka/.test(t.term)).map(t=>t.term+':'+t.count)}};
o.before=await ins();
for(const t of ['quokka','quokka setup','zebrafax 2','zebrafax guide','quokka billing','okapi plan','zebrafax okapi','quokka 3','zebrafax 4','quokka 5'])await fetch(B+'/kb/suggestions',{method:'POST',headers:{'content-type':'application/json',Origin:'https://desk.anyware.software'},body:JSON.stringify({text:t,language:'en'})});
const s=await fetch(B+'/kb/search?q=okapi9dec');o.searchCall=s.status;
await sleep(25000);o.after=await ins();
// 08 burst
const one=async()=>{try{const r=await fetch(B+'/kb/suggestions',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({text:'password',language:'en'})});await r.text();return [r.status,r.headers.get('retry-after')]}catch(e){return ['ERR']}};
const res=[];for(let k=0;k<6&&!res.some(x=>x[0]===429);k++)res.push(...await Promise.all(Array.from({length:60},()=>one())));
const c={};for(const [x] of res)c[x]=(c[x]||0)+1;o.burst={sent:res.length,codes:c,retryAfter:res.find(x=>x[0]===429)?.[1]};
const sr=await fetch(B+'/kb/search?q=password');o.searchDuringLimit=sr.status;
const A=await login(S0.key,{sub:T1+':qa-rt-same',tenant:T1,last_name:'QA RT User A'});
const t=await fileTicket(A,S0.fid,'QA RT 3189 submit during suggestion limit (live)');o.submitDuringLimit=t.s+' #'+t.num;if(t.num){ledger(`LIVE: ticket #${t.num} QA RT 3189 submit during limit — DELETE`);setSt({t3189:t})}
o.suggestRightAfter=await one();await sleep(65000);o.suggestAfter65s=await one();
return o;
