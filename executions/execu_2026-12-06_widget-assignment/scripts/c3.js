eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};await sleep(30000);
for(const [k,id] of [['DT',IDS.DT],['DT2',IDS.DT2]]){const d=(await O('GET',`/desk/departments/${id}`)).j?.data;o[k+'_count']=d?.ticket_count;
 let live=0;for(let pg=1;pg<=5;pg++){const r=await O('GET',`/modules/${TM}/records?limit=200&page=${pg}`);const l=arr(r.j?.data).map(fl);live+=l.filter(x=>x.department===id).length;if(l.length<200)break}o[k+'_live_in_first1000']=live;
 const t=await O('GET',`/desk/tickets?department_id=${id}&limit=50`);o[k+'_deskList']=t.s+' n='+arr(t.j?.data).length;
 const r=await O('DELETE',`/desk/departments/${id}`);o[k+'_del']=r.s+' '+(E(r)||'').slice(0,120)}
return o;
