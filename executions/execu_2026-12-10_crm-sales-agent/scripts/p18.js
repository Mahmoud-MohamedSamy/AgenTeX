const x=require('./sa.js');(async()=>{const O=x.own,E=r=>r.s+(r.s>=300?'('+(r.j?.error?.code||'')+')':'');
const l=await x.mkLead('QA SA J7 person lead');x.st.leads.push(l.id);x.save();console.log('lead',l.s,l.id);
const c0=(await O('GET','/agents/sales/records/'+l.id+'/control')).j?.data;
const a=await O('PUT','/agents/sales/records/'+l.id+'/cover/exclusion',{excluded:true});const c1=(await O('GET','/agents/sales/records/'+l.id+'/control')).j?.data;
const b=await O('PUT','/agents/sales/records/'+l.id+'/cover/exclusion',{excluded:false});const c2=(await O('GET','/agents/sales/records/'+l.id+'/control')).j?.data;x.ledger('cover exclusion lead '+l.id+' on/off');
const S=x.as('Mahmoud Samy');const sx=await S('PUT','/agents/sales/records/'+l.id+'/cover/exclusion',{excluded:true});
x.res('J7',a.s<300&&c1?.excluded===true&&c2?.excluded===false?'Pass':'Fail','owner-owned lead: can_exclude '+c0?.can_exclude+'; exclude '+E(a)+' -> excluded '+c1?.excluded+'; include '+E(b)+' -> '+c2?.excluded+'. Agent-owned lead returns 404 AI_NOT_FOUND "Record was not found." (misleading text)');
x.res('J8',sx.s>=300?'Pass':'Fail','Samy (no access to owner lead) PUT exclusion -> '+E(sx)+' '+x.err(sx).slice(0,100));
})();
