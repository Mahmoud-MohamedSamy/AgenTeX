eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const R=JSON.parse(fs.readFileSync(RUN+'/out/t15-ui-req.json','utf8'));
const go=async(tag,hdr)=>{const b=JSON.parse(R.body);b.submission_id=crypto.randomUUID();b.values.subject='QA HWA GT replay '+tag;const r=await fetch(R.url,{method:'POST',headers:hdr,body:JSON.stringify(b)});const t=await r.text();let j={};try{j=JSON.parse(t)}catch{}const num=j?.data?.ticket_number;if(num)ledger('T15/T16: ticket #'+num+' "QA HWA GT replay '+tag+'" — DELETE');await sleep(5000);const x=await bySubj('QA HWA GT replay '+tag);return r.status+' #'+(num||x?.ticket_number)+' → '+NM(x?.owner)+(r.status>=300?' '+t.slice(0,200):'')};
const H={accept:'application/json','content-type':'application/json','x-help-widget-session':R.headers['x-help-widget-session']};
o.sameSession=await go('same session',H);
o.sameSessionWithOrigin=await go('same session origin',{...H,origin:'https://staging-crm.taviportal.com'});
const g=await guest();o.apiSessionOnUiUrl=await go('api session',{...H,'x-help-widget-session':g.ws,origin:ORG});
return o;
