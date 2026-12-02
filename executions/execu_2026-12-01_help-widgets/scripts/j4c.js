const WT=S('ndc-staging-owner');const H={'x-app-key':'salesiq'};const o={};
const l=arr((await WT('GET','/salesiq/conversations?limit=10',undefined,H)).j?.data);const c=l.find(x=>/QA WT Visitor|qa\.wt|QA/i.test(JSON.stringify(x)))||l[0];
o.conv={id:c?.conversation_id||c?.id,visitor:c?.visitor_display_name,status:c?.status,dept:c?.department_name};const C=o.conv.id;
o.pick=(await WT('POST','/salesiq/conversations/bulk/assign-to-me',{conversation_ids:[C]},H)).s;
const m=await WT('POST',`/salesiq/conversations/${C}/messages`,{content_type:'text',body:'QA HW: Wonder Travel operator reply (test).'},H);o.reply=m.s;
const main=arr((await P('owner')('GET','/salesiq/conversations?limit=5',undefined,H)).j?.data).filter(x=>/QA WT Visitor/.test(x.visitor_display_name||''));o.onMainTenant=main.length;
fs.writeFileSync(RUN+'/out/j4-conv.json',JSON.stringify({C}));ledger(`STG R2: chat ${C} (J4) — close at cleanup`);return o;
