const O=P('owner');const o={};const base=`/help-centers/${HC}/widgets`;
const c=await O('POST',base,{name:'QA Guided Widget'});o.create=c.s;const w=c.j?.data;if(!w?.id)return c.t.slice(0,400);
ledger(`PROD GT: widget "QA Guided Widget" ${w.id} — DELETE at cleanup`);fs.writeFileSync(RUN+'/out/qa-widget-id.txt',w.id);fs.writeFileSync(RUN+'/out/gt-widget-id.txt',w.id);
o.id=w.id;o.keys=Object.keys(w);o.guided=w.config?.guided;o.modules=w.config?.modules;o.caps=w.widget_capabilities;o.enabled=w.enabled;
const s=JSON.stringify(w);const m=s.match(/hw1\.[\w.-]+/);if(m)fs.writeFileSync(RUN+'/out/gt-key.txt',m[0]);o.keyFound=!!m;o.keyField=Object.keys(w).filter(k=>/key|snippet|embed/i.test(k));
return o;
