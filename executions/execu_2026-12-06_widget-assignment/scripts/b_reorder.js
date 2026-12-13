eval(fs.readFileSync(RUN+'/scripts/b-lib.js','utf8'));const o={};const A1='8e62568c-2488-4b02-a6c8-523c45ec57b3',B1='051fe43c-97c3-4100-8d71-27341fc7ce6f';
for(const b of [{brand_id:ST.brand,ordered_rule_ids:[A1,B1]}]){const r=await ADM('PUT','/salesiq/settings/chat-routing/reorder',b,H);o[Object.keys(b).join('+')]=r.s+' '+r.t.slice(0,200);if(r.s<300)break}
o.list=arr((await ADM('GET','/salesiq/settings/chat-routing',undefined,H)).j?.data).filter(r=>r.brand_id===ST.brand).map(r=>r.title+' '+r.order);return o;
