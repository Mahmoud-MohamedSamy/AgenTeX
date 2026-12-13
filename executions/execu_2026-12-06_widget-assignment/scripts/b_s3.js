const A=S('Mahmoud TAVI');const H={'x-app-key':'salesiq'};const o={};const ids=JSON.parse(fs.readFileSync(RUN+'/out/laneB-ids.json','utf8'));
const r=await A('GET','/salesiq/operators?page=1&page_size=100&refresh=true',undefined,H);o.refresh=r.s+' '+(r.s>=300?r.t.slice(0,200):'');
const all=[];for(let p=1;p<5;p++){const l=arr((await A('GET',`/salesiq/operators?page=${p}&page_size=100`,undefined,H)).j?.data);all.push(...l);if(l.length<100)break}
o.total=all.length;o.mine=all.filter(x=>Object.values(ids).includes(x.user_id)).map(x=>x.display_name+' depts='+JSON.stringify(x.department_ids)+' '+x.current_status);
for(const [n,id] of Object.entries(ids)){const g=await A('GET',`/salesiq/operators/${id}`,undefined,H);o[n]=g.s}return o;
