const K='hc1.a7a7a7a7000000000000000000000004.rDvrZfW_-TBcbb_XkySGodjzQfiQLj80dsTNfdLteDw';const B='https://staging-crm.taviportal.com/api/v1/help-center/public/'+K;
const post=async(b)=>{const r=await fetch(B+'/kb/suggestions',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)});const t=await r.text();let j=null;try{j=JSON.parse(t)}catch{};return{s:r.status,j,t:t.slice(0,300)}};
const o={};
const one=await post({text:'reset password',language:'en'});o.raw=one.s+' '+one.t;
for(const q of ['password','ticket','merge','close ticket resolution','canned replies','transfer chat','how do I','a','الجوال','تذكرة']){const r=await post({text:q,language:'en'});const items=arr(r.j?.data?.items||r.j?.data);o[q]=r.s+' n='+items.length+' '+JSON.stringify(items.map(i=>[i.title,i.reference,i.language,(i.summary||'').length])).slice(0,400)}
const s=await fetch(B+'/kb/search?q=ticket');o.search=(await s.text()).slice(0,800);
return o;
