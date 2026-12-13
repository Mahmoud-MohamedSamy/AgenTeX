eval(fs.readFileSync(RUN+'/scripts/b-lib.js','utf8'));const o={};const t=r=>r.s+(r.s>=300?' '+r.t.slice(0,220):'');
for(const n of OPN){o['rm_'+n]=t(await ADM('DELETE',`/salesiq/operators/${IDS[n]}`,undefined,H))}
await sleep(4000);for(const n of OPN){const g=await ADM('GET',`/salesiq/operators/${IDS[n]}`,undefined,H);o['get_'+n]=g.s;const p=await ADM('GET',`/iam/users/${IDS[n]}/profiles`,undefined,H);o['iam_'+n]=p.s+' '+JSON.stringify(arr(p.j?.data?.profiles||p.j?.data).filter(x=>/salesiq/i.test(JSON.stringify(x))).map(x=>(x.profile_id||x.id)+' '+(x.scope_id||'')))}
o.dept=t(await ADM('DELETE',`/salesiq/departments/${ST.dept}`,undefined,H));o.brand=t(await ADM('DELETE',`/salesiq/brands/${ST.brand}`,undefined,H));
o.deptGet=(await ADM('GET',`/salesiq/departments/${ST.dept}`,undefined,H)).s;o.brandGet=(await ADM('GET',`/salesiq/brands/${ST.brand}`,undefined,H)).s;return o;
