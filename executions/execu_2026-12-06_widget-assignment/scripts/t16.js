eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const g=await guest();const G={email:'qa.hwa.guest@example.com','contact.last_name':'QA HWA Guest'};
const one=async s=>{const r=await file(g,s,G);await sleep(9000);const x=await getT(r.tid);return `#${x.ticket_number}→${NM(x.owner)}${x.skills?.length?'['+x.skills+']':''}`};
const wl=async()=>{const w={};for(const k of ['A1','A2','A3']){const r=await O('GET','/desk/agents/'+U[k]+'/workload');w[k]=(r.j?.data?.departments||[]).reduce((a,d)=>a+(d.open_tickets||0)+(d.on_hold_tickets||0),0)}return w};
// R-05 redo with members
const tm=(await O('GET',`/desk/teams/${IDS.TEAM}`)).j.data.team;let pu=await O('PUT',`/desk/teams/${IDS.TEAM}`,{name:tm.name,description:tm.description,department_id:IDS.DT,member_user_ids:[U.A1,U.A3]});o.teamPut=pu.s+' '+(E(pu)||'');o.members=JSON.stringify((await O('GET',`/desk/teams/${IDS.TEAM}`)).j.data.member_user_ids?.map(NM));
if(/A1/.test(o.members)){o.R05=[];for(let i=5;i<=8;i++)o.R05.push(await one('QA HWA RR05 '+i))}
// R-03 load based
if(!IDS.RR03){const r=await mkRR('QA HWA RR03 load','QA HWA RR03'?SW('QA HWA RR03'):null,'load',[U.A1,U.A2,U.A3]);IDS.RR03=r.id;saveIds();o.r03=r.s+' '+(r.e||'')}
o.R03=[];for(let i=1;i<=4;i++){const w=await wl();o.R03.push(JSON.stringify(w)+' then '+await one('QA HWA RR03 '+i))}
// R-16 direct + RR in same dept
if(!IDS.RR16){const r=await mkRR('QA HWA RR16 seq A1 A2','QA HWA RRX'?SW('QA HWA RRX'):null,'sequential',[U.A1,U.A2]);IDS.RR16=r.id;saveIds()}
if(!IDS.R_RRXD){const r=await mkDirect('QA HWA RRX D direct to A3',SW('QA HWA RRX D'),AG(U.A3));IDS.R_RRXD=r.id;saveIds()}
o.R16=[];for(const s of ['QA HWA RRX 1','QA HWA RRX D1','QA HWA RRX 2','QA HWA RRX D2','QA HWA RRX 3'])o.R16.push(await one(s));
// R-04 skill based
if(!IDS.SKT){const c=await O('POST','/desk/skill-types',{name:'QA HWA Type',department_id:IDS.DT});IDS.SKT=c.j?.data?.id;o.skt=c.s+' '+(E(c)||'');if(IDS.SKT){LA(`skill type "QA HWA Type" ${IDS.SKT} — DELETE`);saveIds()}}
const B=JSON.parse(fs.readFileSync(RUN+'/out/laneA-baseline.json','utf8'));if(!B.skillPrefs){B.skillPrefs=(await O('GET','/desk/skill-preferences?department_id='+IDS.DT)).j?.data||null;fs.writeFileSync(RUN+'/out/laneA-baseline.json',JSON.stringify(B,null,1))}
o.sp=(await O('PUT','/desk/skill-preferences?department_id='+IDS.DT,{auto_add:true,placement:'settings_order'})).s;
if(!IDS.SK){const c=await O('POST','/desk/skills?department_id='+IDS.DT,{name:'QA HWA Skill',type_id:IDS.SKT,criteria:{conditions:[{field_key:'subject',operator:'contains',value:'SKILLED'}],pattern:null},description:'QA HWA lane A'});IDS.SK=c.j?.data?.id||c.j?.data?.skill?.id;o.sk=c.s+' '+(E(c)||'');if(IDS.SK){LA(`skill "QA HWA Skill" ${IDS.SK} — DELETE`);saveIds()}}
o.ska=(await O('PUT','/desk/skills/'+IDS.SK+'/agents',{user_ids:[U.A3]})).s;
if(!IDS.RR04){const r=await mkRR('QA HWA RR04 skill','x'?SW('QA HWA SK'):null,'skill',[U.A1,U.A2,U.A3]);IDS.RR04=r.id;saveIds();o.r04=r.s+' '+(r.e||'')}
o.R04=[];for(const s of ['QA HWA SK SKILLED 1','QA HWA SK plain 1','QA HWA SK SKILLED 2','QA HWA SK plain 2','QA HWA SK plain 3'])o.R04.push(await one(s));
// R-17 burst 9 tickets
if(!IDS.RR17){const r=await mkRR('QA HWA RR17 burst','x'?SW('QA HWA BURST'):null,'sequential',[U.A1,U.A2,U.A3]);IDS.RR17=r.id;saveIds()}
const {fid}=await formFor(g,IDS.DT);const t0=Date.now();const subs=await Promise.all([...Array(9)].map((_,i)=>V(g,'POST',`forms/${fid}/submissions`,{submission_id:crypto.randomUUID(),values:{subject:'QA HWA BURST '+(i+1),description:'QA HWA lane A burst',...G},file_ids:[],captcha_token:null,consent:false,honeypot:'',elapsed_ms:5000,language:'en'})));o.burstMs=Date.now()-t0;o.burstCodes=subs.map(s=>s.s).join(',');
await sleep(15000);const L=arr((await O('GET',`/modules/${TM}/records?limit=50&q=${encodeURIComponent('QA HWA BURST')}`)).j?.data).map(fl).filter(x=>/^QA HWA BURST \d$/.test(x.subject));
for(const x of L){if(!IDS.tickets.includes(String(x.ticket_number))){IDS.tickets.push(String(x.ticket_number));LA(`ticket #${x.ticket_number} "${x.subject}" — DELETE`)}}saveIds();
const cnt={};for(const x of L){const n=NM(x.owner);cnt[n]=(cnt[n]||0)+1}o.R17={n:L.length,cnt,list:L.sort((a,b)=>a.ticket_number-b.ticket_number).map(x=>x.ticket_number+'→'+NM(x.owner)).join(', ')};
save('laneA-t16.json',o);return o;
