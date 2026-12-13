eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const AS6B='ce1d8a43-07df-4b37-891c-cc8b2eceec6f';
const b=(await O('GET',`/desk/departments/${AS6B}`)).j?.data;o.as6bBefore=b?.ticket_count;
const r=await O('DELETE',`/desk/departments/${IDS.DT2}?transfer_to_department_id=${AS6B}`);o.del=r.s+' '+(E(r)||'');
const a=(await O('GET',`/desk/departments/${AS6B}`)).j?.data;o.as6bAfter=a?.ticket_count;o.dt2=(await O('GET',`/desk/departments/${IDS.DT2}`)).s;o.dt=(await O('GET',`/desk/departments/${IDS.DT}`)).s;
// leftovers check
o.ticketsLeft=arr((await O('GET',`/modules/${TM}/records?limit=50&q=${encodeURIComponent('QA HWA')}`)).j?.data).map(fl).filter(x=>[IDS.DT,IDS.DT2].includes(x.department)).length;
o.rulesLeft=(await allRules('direct')).filter(r=>/^QA HWA/.test(r.name)).length;o.teams=arr((await O('GET','/desk/teams')).j?.data?.teams||[]).filter(t=>/QA HWA/.test(t.name)).length;
const items=[];let cur=null;for(let i=0;i<3;i++){const x=await O('GET','/audit/recycle-bin/items?limit=100'+(cur?'&cursor='+encodeURIComponent(cur):''));items.push(...arr(x.j?.data));cur=x.j?.meta?.next_cursor;if(!cur)break}
o.binQA=items.filter(x=>(x.deleted_at||'')>='2026-12-06T15:00'&&/QA HWA (Dept T|Team|Skill|Type|JWT|Guest|Dom)|qa\.hwa\.|QA HWA (DIR|DOM|CH|CLS|PRI|TEAM|MOVE|UPD|RR|SK|BURST|NOMATCH|probe)/.test(x.record_label||'')).map(x=>x.module_key+':'+x.record_label);
ledger('CLEANUP LANE A step 3: '+JSON.stringify(o).slice(0,900));return o;
