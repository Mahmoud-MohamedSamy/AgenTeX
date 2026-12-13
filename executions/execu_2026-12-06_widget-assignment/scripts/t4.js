eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};
const A=JSON.parse(fs.readFileSync(FR+'/hc-account.json','utf8'));const g=await guest();
const si=await V(g,'POST','sign-in',{email:A.email,password:A.password});o.old=si.s+' hc='+(si.hc?'yes':'no')+' '+(si.s>=300?si.j?.error?.code:'');
const hu=await O('GET',`/help-centers/${HCW}/users?limit=50&search=qa.h`);o.hcusers=hu.s+' '+hu.t.slice(0,300);
return o;
