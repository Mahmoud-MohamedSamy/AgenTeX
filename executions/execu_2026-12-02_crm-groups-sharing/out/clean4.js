(async()=>{const {A,M,ST,save,LEADS,led,err,arr}=require('./lib2.js');const o=[];
if(ST.exRule){const d=await A('DELETE','/modules/'+LEADS+'/sharing-rules/'+ST.exRule);o.push('rule '+d.s);if(d.s<300)delete ST.exRule;}
for(const n of ['QA SR EX Shared','QA SR EX Hidden','QA SR EX Mine','QA SR EX Rule','QA SR EX Group']){const id=ST.leads[n];if(!id)continue;await A('DELETE','/modules/'+LEADS+'/records/'+id+'/shares');const d=await A('DELETE','/modules/'+LEADS+'/records/'+id);o.push(n+' '+d.s);if(d.s<300)delete ST.leads[n];}
if(ST.exDeal){const d=await A('DELETE','/modules/f42cbafd-ab4e-4a6b-a40c-02c1d0ecb430/records/'+ST.exDeal);o.push('deal '+d.s);if(d.s<300)delete ST.exDeal;}
if(ST.gEX){const d=await A('DELETE','/iam/groups/'+ST.gEX);o.push('group '+d.s+' '+err(d));if(d.s<300)delete ST.gEX;}
for(const [n,c] of [['M',M],['owner',A]]){const cv=await c('GET','/agents/tia/conversations?per_page=20');const l=arr(cv.j&&cv.j.data&&(cv.j.data.items||cv.j.data.conversations)||cv.j&&cv.j.data);for(const x of l.filter(x=>/QA SR EX/.test(x.title||''))){const d=await c('DELETE','/agents/tia/conversations/'+x.id);o.push('tia conv '+n+' '+d.s);}}
save();const g=arr((await A('GET','/iam/groups?search=QA SR&per_page=50')).j.data);o.push('QA SR groups left '+g.length);
const rl=arr((await A('GET','/modules/'+LEADS+'/sharing-rules')).j.data.rules).filter(x=>/QA SR/.test(x.name));o.push('QA SR rules left on Leads '+rl.length);
const ls=await A('GET','/modules/'+LEADS+'/records?q=QA%20SR%20EX&per_page=50');o.push('EX leads left '+((JSON.stringify(ls.j).match(/QA SR EX [A-Za-z]+/g)||[]).length));
for(const x of o)led('- 3 Dec '+x);console.log(o.join('\n'));})();
