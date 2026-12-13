const x=require('./sa.js');(async()=>{const AG=x.AG,O=x.own,E=r=>r.s+(r.s>=300?'('+(r.j?.error?.code||'')+')':'');const S=x.as('Mahmoud Samy');
// J4-J6 cover/me
const c0=await S('GET','/agents/sales/cover/me');const off=await S('PUT','/agents/sales/cover/me',{opted_out:true});const c1=await S('GET','/agents/sales/cover/me');x.ledger('Samy cover/me opted_out=true');
const on=await S('PUT','/agents/sales/cover/me',{opted_out:false});const c2=await S('GET','/agents/sales/cover/me');x.ledger('Samy cover/me opted_out=false (baseline)');
x.res('J4',c0.s===200?'Pass':'Fail','Samy GET cover/me '+E(c0)+' '+JSON.stringify(c0.j?.data));
x.res('J5',c1.j?.data?.opted_out===true?'Pass':'Fail','PUT {opted_out:true} '+E(off)+' -> '+JSON.stringify(c1.j?.data)+' '+off.t.slice(0,150));
x.res('J6',c2.j?.data?.opted_out===false?'Pass':'Fail','PUT {opted_out:false} '+E(on)+' -> '+JSON.stringify(c2.j?.data));
const acts=x.arr((await O('GET','/agents/'+AG+'/sales/activities')).j.data.activities).filter(z=>/cover/.test(z.type)).map(z=>z.type+':'+JSON.stringify(z.params).slice(0,80));x.res('J5b',acts.length?'Pass':'Fail','Activity after opt-out/in: '+(acts.join(' | ')||'none (expected cover_opted_out entries)'));
// J7 exclusion on owner's own lead (f8c..? owned by agent) and Samy's lead
const lead=x.st.leads[0];const ex1=await O('PUT','/agents/sales/records/'+lead+'/cover/exclusion',{excluded:true});const ctl=(await O('GET','/agents/sales/records/'+lead+'/control')).j.data;
const ex2=await O('PUT','/agents/sales/records/'+lead+'/cover/exclusion',{excluded:false});x.ledger('cover exclusion on lead '+lead+' true then false');
x.res('J7',(ex1.s<300&&ctl.excluded===true&&ex2.s<300)?'Pass':(ex1.s>=300?'Info':'Fail'),'exclusion true '+E(ex1)+' '+ex1.t.slice(0,160)+'; control.excluded='+ctl.excluded+' can_exclude='+ctl.can_exclude+'; back '+E(ex2));
// J13 I'm back without cover
const ce=await O('POST','/agents/sales/records/'+lead+'/cover/end',{});x.res('J13',/COVER_NOT_ACTIVE/.test(ce.t)?'Pass':'Finding','cover/end with no cover -> '+E(ce)+' '+ce.t.slice(0,160));
// B14 second sales agent
const b2=await O('POST','/agents',{name:'QA SA second',definition:{instructions:'x',sales:{can_receive_leads:false}},kind:'sales'});if(b2.j?.data?.id){x.ledger('SECOND agent created '+b2.j.data.id+' -> delete');await O('DELETE','/agents/'+b2.j.data.id);}
x.res('B14',b2.s>=300?'Pass':'Fail','POST second kind=sales agent -> '+E(b2)+' '+x.err(b2).slice(0,160));
// B15 stale write: two drafts based on same version
const cur=(await O('GET','/agents/'+AG)).j.data;const base={name:cur.name,description:'',definition:cur.draft_definition};
const a=JSON.parse(JSON.stringify(base));a.definition.sales.max_new_leads_per_day=7;const b=JSON.parse(JSON.stringify(base));b.definition.sales.max_open_conversations=99;
const pa=await O('PUT','/agents/'+AG+'/draft',a);const pb=await O('PUT','/agents/'+AG+'/draft',b);const now=(await O('GET','/agents/'+AG)).j.data.draft_definition.sales;
x.res('B15',pb.s>=300?'Pass':'Finding','Two tabs on same base: tab1 leads/day=7 '+E(pa)+', tab2 open=99 '+E(pb)+' -> stored leads/day '+now.max_new_leads_per_day+' open '+now.max_open_conversations+' (tab1 change '+(now.max_new_leads_per_day===7?'kept':'LOST silently')+'); no version/If-Match in PUT draft');
await O('PUT','/agents/'+AG+'/draft',base);x.ledger('draft edits B15 then restored to base');
// M3 IDOR: Samy control/next-action on owner's lead Samy cannot see
const sl=await S('GET',`/modules/${x.L}/records/${lead}`);const sc=await S('GET','/agents/sales/records/'+lead+'/control');const sn=await S('GET','/agents/sales/records/'+lead+'/next-action');
x.res('M3',(sc.s>=300||!JSON.stringify(sc.j?.data||{}).includes('conversation_id":"'))?'Pass':'Fail','Samy record GET '+E(sl)+'; control '+E(sc)+' '+JSON.stringify(sc.j?.data).slice(0,160)+'; next-action '+E(sn));
const rnd=await O('POST','/agents/sales/pending-actions/'+'11111111-2222-3333-4444-555555555555'+'/approve',{});x.res('M2',rnd.s===404||rnd.s===403?'Pass':'Finding','approve random pending id -> '+E(rnd));
const fin=(await O('GET','/agents/'+AG)).j.data;console.log('final undeployed',fin.has_undeployed_changes,fin.deployed_version_no);
})();
