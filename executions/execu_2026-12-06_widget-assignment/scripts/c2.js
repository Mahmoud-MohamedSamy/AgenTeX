eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const nums=new Set(JSON.parse(fs.readFileSync(RUN+'/out/laneA-cleanup-nums.json','utf8')));
const items=[];let cur=null;for(let i=0;i<15;i++){const r=await O('GET','/audit/recycle-bin/items?limit=100'+(cur?'&cursor='+encodeURIComponent(cur):''));items.push(...arr(r.j?.data));cur=r.j?.meta?.next_cursor;if(!cur)break}
o.binTotal=items.length;o.sample=items.slice(0,2).map(x=>JSON.stringify({m:x.module_key,l:x.record_label,d:x.deleted_at,by:x.deleted_by_name||x.deleted_by}).slice(0,200));
const mine=items.filter(x=>{if((x.deleted_at||'')<'2026-12-06T15:00')return false;const l=x.record_label||'';const m=l.match(/^#(\d+)\s/);if(m&&nums.has(m[1])&&/QA HWA/.test(l))return true;if(/qa\.hwa\.(guest|jwt1|visitor\d)@example\.com|qa-hwa-dom\.test|^QA HWA (Guest|Dom|JWT 1)|QA HWA (Team|Skill|Type|JWT widget|Dept T2?$)/i.test(l))return true;return false});
o.mine=mine.length;o.kinds=[...new Set(mine.map(x=>x.module_key))];o.notMatchedQA=items.filter(x=>(x.deleted_at||'')>='2026-12-06T15:00'&&/QA HWA/.test(x.record_label||'')&&!mine.includes(x)).map(x=>x.module_key+':'+x.record_label).slice(0,20);
if(mine.length){for(let i=0;i<mine.length;i+=100){const r=await O('POST','/audit/recycle-bin/delete',{ids:mine.slice(i,i+100).map(x=>x.id)});o['purge'+i]=r.s+' '+(E(r)||'')}}
await sleep(5000);
for(const [k,id] of [['DT',IDS.DT],['DT2',IDS.DT2]]){const a=await O('PUT',`/desk/departments/${id}/agents`,{agent_user_ids:[]});let r=await O('DELETE',`/desk/departments/${id}`);o[k]=a.s+'/'+r.s+' '+(E(r)||'')}
save('laneA-c2.json',o);ledger('CLEANUP LANE A step 2 (bin purge + departments): '+JSON.stringify(o).slice(0,1200));return o;
