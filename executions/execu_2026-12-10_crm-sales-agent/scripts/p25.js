const x=require('./sa.js');(async()=>{const O=x.own,P=x.st.principal;
const pp=await O('GET','/iam/profiles/'+x.st.saProfile+'/permissions?app_key=crm');console.log('perms now',JSON.stringify(pp.j?.data).slice(0,400));
const l=await x.mkLead('QA SA D8 retest');x.st.leads.push(l.id);x.save();const g=await O('GET',`/modules/${x.L}/records/${l.id}`);
const p=await O('PATCH',`/modules/${x.L}/records/${l.id}`,{data:[{field:'owner',value:{kind:'string',value:P}}],row_version:g.j.data.row_version});x.ledger('lead '+l.id+' owner -> agent (D8 retest after read access)');console.log('patch',p.s);
let ok=false;for(let i=0;i<8&&!ok;i++){await x.sleep(15000);const c=(await O('GET','/agents/sales/records/'+l.id+'/control')).j?.data;const cv=x.arr((await O('GET','/agents/'+x.AG+'/sales/conversations')).j?.data?.conversations);console.log('t+'+(i+1)*15,'controlled',c?.controlled,'convs',cv.length);ok=c?.controlled||cv.length>0;}
const a=x.arr((await O('GET','/agents/'+x.AG+'/sales/activities')).j.data.activities).filter(z=>!/settings|cover_opted|paused|resumed/.test(z.type)).map(z=>z.type+':'+z.reason_code);console.log('acts',a.join(', '));
x.res('D8b',ok?'Pass':'Fail','After read access given (records.access + read_all): new lead '+l.id.slice(0,8)+' owner -> agent; controlled/conversation after 2 min: '+ok+'; activities: '+(a.join(', ')||'none'));
})();
