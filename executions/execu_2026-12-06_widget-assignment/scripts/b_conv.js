eval(fs.readFileSync(RUN+'/scripts/b-lib.js','utf8'));const o={};for(const p of (process.env.P||'').split(',')){const r=await ADM('GET',p,undefined,H);o[p]=r.s+' '+r.t.slice(0,900)}return o;
