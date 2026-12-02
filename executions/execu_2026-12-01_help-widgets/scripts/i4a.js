const H={'x-app-key':'salesiq'};const o={};const O=P('owner'),A=P('agent');
for(const [n,x] of [['own',O],['ag',A]]){o[n]=(await x('PUT','/salesiq/operators/me/availability',{status:'online'},H)).s;}
o.ops=(await O('GET','/salesiq/operators',undefined,H)).t.slice(0,10);ledger('PROD R2: Owner + Mahmoud salesIQ availability online (I4) — set offline after');return o;
