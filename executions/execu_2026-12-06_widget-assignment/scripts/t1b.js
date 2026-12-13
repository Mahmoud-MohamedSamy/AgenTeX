eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};
const r=await O('GET',`/modules/${TM}/records?limit=20&q=${encodeURIComponent('QA HWA')}`);o.list=arr(r.j?.data).map(fl).map(x=>x.ticket_number+' '+x.subject+' '+NM(x.owner));
const g=await guest();const acct=JSON.parse(fs.readFileSync(FR+'/hwa-acct.json','utf8'));
const su=await V(g,'POST','sign-up',{email:acct.email,password:acct.password,first_name:'QA HWA',last_name:'Visitor 1',name:'QA HWA Visitor 1',language:'en',accept_terms:true,phone:'+201000000001'});o.signup=su.s+' '+(su.s>=300?su.t.slice(0,250):JSON.stringify(Object.keys(su.j?.data||{})));if(su.s<300)LA('HC account qa.hwa.visitor1@example.com — DELETE');
const si=await V(g,'POST','sign-in',{email:acct.email,password:acct.password});o.signin=si.s+' hc='+(si.hc?'yes':'no')+' '+(si.s>=300?si.t.slice(0,200):JSON.stringify(Object.keys(si.j?.data||{})));
const sub=await V(g,'POST',`forms/7aa56663-2961-418c-a2f4-ecd465490d5a/submissions`,{submission_id:crypto.randomUUID(),values:{subject:'QA HWA probe',email:'qa.hwa.guest@example.com','contact.last_name':'QA HWA Guest'},file_ids:[],captcha_token:null,consent:false,honeypot:'',elapsed_ms:5000,language:'en'});o.sub=sub.s+' '+sub.t.slice(0,300);
return o;
