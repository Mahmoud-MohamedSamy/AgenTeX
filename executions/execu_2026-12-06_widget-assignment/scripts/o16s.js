eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const H={'x-app-key':'salesiq'};const o={};await sleep(30000);
const k=await O('GET','/salesiq/desk-integration/kb-sync',undefined,H);o.kbsync=k.s+' '+k.t.slice(0,1500);
o.rows=(await O('GET',`/help-centers/${HCW}/assistant`)).j.data.rows.filter(r=>!r.ok).map(r=>r.key+':'+r.reason);
const g=await guest();o.assistantGuest=(await V(g,'GET','guided/assistant?fresh=1')).t.slice(0,200);return o;
