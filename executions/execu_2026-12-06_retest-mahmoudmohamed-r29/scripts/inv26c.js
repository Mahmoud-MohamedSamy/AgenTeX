const TK='88e8ea44-1658-4df3-9930-d0902b91073d',VO='ff2611f5-4c5b-4cd2-8853-dd8767f401b6',LF='9f189148-feb5-4d70-b1e8-5bd8de533d04';
const all=async(app,m)=>{const a=[];for(let p=1;p<=50;p++){const r=await api(app,'GET',`/modules/${m}/records?limit=100&page=${p}`);const d=L(r.j?.data);a.push(...d);if(!r.j?.meta?.more_records||!d.length)break;}return a;};
const t=await all('desk',TK);const tix=t.filter(x=>{const f=flat(x.data);return /QA RT26/i.test(f.subject||'')||f.department===VO;}).map(x=>{const f=flat(x.data);return {id:x.id,s:f.subject,dep:f.department===VO?'VO':'other',by:x.created_by_name,at:x.created_at};});
log('tickets scanned',t.length,'match',tix.length);for(const x of tix)log(' ',x.dep,x.at?.slice(0,10),x.by,'|',x.s);
const lf=await all('crm',LF);const by={},day={};for(const x of lf){by[x.created_by_name]=(by[x.created_by_name]||0)+1;const d=(x.created_at||'').slice(0,10);day[d]=(day[d]||0)+1;}
log('LF records',lf.length,JSON.stringify(by),JSON.stringify(day));log('LF sample',lf.slice(0,3).map(x=>JSON.stringify(flat(x.data)).slice(0,150)).join(' || '));
fs.writeFileSync(RUN+'/out/inv26.json',JSON.stringify({tix,lfIds:lf.map(x=>x.id)},null,1));
