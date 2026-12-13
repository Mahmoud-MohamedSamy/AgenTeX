eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const g=await guest();const G={email:'qa.hwa.guest@example.com','contact.last_name':'QA HWA Guest'};
o.pres=await setP({A1:'on',A2:'on',A3:'on'});
const seq=async(k,prefix,n,opts={})=>{const out=[];for(let i=1;i<=n;i++){const s=`${prefix} ${i}`;let r;if(opts.desk&&opts.desk(i)){const b={data:[['subject',s],['department',IDS.DT],['status','Open'],['email','qa.hwa.guest@example.com'],...(opts.ch?[['channel',opts.ch]]:[])].map(([f,v])=>({field:f,value:enc(v)}))};const dc=await O('POST','/modules/'+TM+'/records',b);const id=dc.j?.data?.id;if(id){LA(`ticket "${s}" ${id} (Desk API) — DELETE`);(IDS.deskTids=IDS.deskTids||[]).push(id);saveIds()}r={tid:id,num:'desk'}}else r=await file(g,s,G);await sleep(4000);const x=await getT(r.tid);out.push(`#${x.ticket_number}${x.channel?'('+x.channel+')':''}→${NM(x.owner)}`)}o[k]=out.join(', ');return out};
const mkr=async(k,name,prefix,method,pool)=>{if(!IDS[k]){const r=await mkRR(name,SW(prefix),method,pool);IDS[k]=r.id;saveIds();o['rule_'+k]=r.s+' '+(r.e||'')}};
await mkr('RR01','QA HWA RR01 seq A1 A2','QA HWA RR01','sequential',[U.A1,U.A2]);await seq('R-01','QA HWA RR01',4);
await mkr('RR02','QA HWA RR02 seq A1 A2 A3','QA HWA RR02','sequential',[U.A1,U.A2,U.A3]);await seq('R-02','QA HWA RR02',6);
await mkr('RR05','QA HWA RR05 team pool','QA HWA RR05','sequential',{kind:'team',user_ids:[],team_id:IDS.TEAM,excluded_user_ids:[]});await seq('R-05','QA HWA RR05',4);
await mkr('RR15','QA HWA RR15 mixed','QA HWA RR15','sequential',[U.A1,U.A2]);await seq('R-15','QA HWA RR15',4,{desk:i=>i%2===0});
save('laneA-t15.json',o);return o;
