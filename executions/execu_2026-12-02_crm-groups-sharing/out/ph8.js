(async()=>{const {client,arr,fs}=require('./lib.js');const E=process.env.E;const A=client('ndc-staging-owner');
const rec=(id,v,f)=>{console.log([id,v,f].join(' | '));fs.appendFileSync(E+'/results.tsv',[id,v,f].join('\t')+'\n');};const X=s=>String(s).replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g,'<id>');
let all=[],cur=null;for(let i=0;i<15;i++){const r=await A('GET','/audit/events?limit=100'+(cur?'&cursor='+encodeURIComponent(cur):''));if(r.s!==200){console.log(r.s,r.t.slice(0,300));break;}
 const it=arr(r.j.data&&(r.j.data.items||r.j.data.events)||r.j.data);all=all.concat(it);cur=(r.j.meta&&(r.j.meta.next_cursor))||(r.j.data&&r.j.data.next_cursor);if(!cur||!it.length)break;
 const last=it[it.length-1];if(String(last.occurred_at||last.created_at||'')<'2026-12-02T12:00')break;}
console.log('n',all.length,'keys',Object.keys(all[0]||{}).join(','));
const qa=all.filter(x=>/QA SR|user_group|sharing|record_visibility|record_share/i.test(JSON.stringify(x)));
const sum=x=>[x.occurred_at.slice(11,19),x.target_type,x.action.replace('audit.action.',''),(x.target_label||'').slice(0,40),x.actor_label,JSON.stringify(x.changes||'').slice(0,80)].join(' / ');
const types={};for(const x of qa){const k=(x.target_type)+':'+x.action.replace('audit.action.','');types[k]=(types[k]||0)+1;}
rec('A10/D9/H13 audit events (today, QA)','info',X(JSON.stringify(types)));
console.log(X(qa.slice(0,40).map(sum).join('\n')));
})().catch(e=>console.error('ERR',e.stack));
