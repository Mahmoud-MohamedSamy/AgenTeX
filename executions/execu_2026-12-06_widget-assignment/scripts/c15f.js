eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const R=JSON.parse(fs.readFileSync(RUN+'/out/t15-ui-req.json','utf8'));
const go=async(tag,hdr,descTag)=>{const b=JSON.parse(R.body);b.submission_id=crypto.randomUUID();b.values.description='QA HWA T-15 replay '+tag;const r=await fetch(R.url,{method:'POST',headers:hdr,body:JSON.stringify(b)});const t=await r.text();let j={};try{j=JSON.parse(t)}catch{}const num=j?.data?.ticket_number;if(num)ledger('T15/T16: ticket #'+num+' replay '+tag+' (exact UI subject) — DELETE');await sleep(6000);
 const l=arr((await O('GET',`/modules/${TM}/records?limit=30&q=${encodeURIComponent('QA HWA GT Booking')}`)).j?.data).map(fl);const x=l.find(z=>String(z.ticket_number)===String(num));return r.status+' #'+num+' → '+NM(x?.owner)};
const H={accept:'application/json','content-type':'application/json','x-help-widget-session':R.headers['x-help-widget-session']};
o.exactSubject=await go('E exact subject',H);
o.exactSubjectBrowserUA=await go('F exact + UA',{...H,'user-agent':R.headers['user-agent'],'sec-ch-ua':R.headers['sec-ch-ua'],'sec-ch-ua-platform':R.headers['sec-ch-ua-platform'],'sec-ch-ua-mobile':'?0'});
const l=arr((await O('GET',`/modules/${TM}/records?limit=40&q=${encodeURIComponent('QA HWA GT')}`)).j?.data).map(fl).sort((a,b)=>a.ticket_number-b.ticket_number);o.all=l.map(x=>'#'+x.ticket_number+' '+x.subject.slice(0,48)+' → '+NM(x.owner));
return o;
