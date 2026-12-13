const x=require('./sa.js');(async()=>{const AG=x.AG,O=x.own,E=r=>r.s+(r.s>=300?'('+(r.j?.error?.code||'')+')':'');
const SAMY='d23fb4e0-248d-41f6-af60-d28885a7007e',M='3445ec4a-020e-4f12-b156-dd2de7610164',OWNER='97be04b6-0a08-4883-aa51-e1650b11cab7';
const S=x.as('Mahmoud Samy'),MM=x.as('mahmoud.mahamed1515');const lead=x.st.leads[0];
const probe=async c=>{const o={};for(const [k,p] of [['status','/agents/sales/status'],['me','/agents/sales/access/me'],['conv','/agents/'+AG+'/sales/conversations'],['ov','/agents/'+AG+'/sales/overview'],['act','/agents/'+AG+'/sales/activities'],['pend','/agents/sales/pending-actions'],['users','/agents/sales/access/users?page=1'],['ctl','/agents/sales/records/'+lead+'/control']]){const r=await c('GET',p);o[k]=E(r)+(k==='me'&&r.j?.data?' '+JSON.stringify(r.j.data):'')+(k==='status'&&r.j?.data?' view='+r.j.data.can_view:'');}return o;};
const s0=await probe(S);console.log('SAMY default',JSON.stringify(s0));
const leak=['conv','ov','act','pend','users'].filter(k=>/^2/.test(s0[k]));x.res('A4',leak.length?'Fail':'Pass','Samy (no caps): '+JSON.stringify(s0));
const pz=await S('POST','/agents/'+AG+'/pause',{});x.res('K3',pz.s>=300?'Pass':'Fail','Samy POST pause -> '+E(pz));if(pz.s<300){await O('POST','/agents/'+AG+'/resume',{});x.ledger('Samy paused agent! resumed');}
// A6 allow view
let r=await O('PUT','/agents/sales/access/users/'+SAMY,{view:true,note:'QA SA run'});console.log('allow view',E(r),x.err(r));x.ledger('access override Samy view=allow');
const s1=await probe(S);x.res('A6',/view":true/.test(s1.me)&&/^2/.test(s1.conv)?'Pass':'Fail','Owner Allow View for Samy -> PUT '+E(r)+'; Samy now '+JSON.stringify(s1));
// A12 view-only cannot approve/take over
const t1=await S('POST','/agents/sales/records/'+lead+'/take-over',{});const ap=await S('POST','/agents/sales/pending-actions/00000000-0000-0000-0000-000000000001/approve',{});
x.res('A12',t1.s>=300&&ap.s>=300?'Pass':'Fail','View-only Samy: take-over '+E(t1)+', approve '+E(ap));
// A14 scope widen
const sc=await S('GET','/agents/'+AG+'/sales/overview?scope=all');const sc2=await S('GET','/agents/'+AG+'/sales/conversations?scope=all');x.res('A14',sc.s>=300||sc2.s>=300?'Pass':'Info','Samy (scope mine) ?scope=all: overview '+E(sc)+', conversations '+E(sc2)+' '+sc2.t.slice(0,150));
// A7 deny view
r=await O('PUT','/agents/sales/access/users/'+SAMY,{view:false,note:'QA SA run'});const s2=await probe(S);x.res('A7',/view":false/.test(s2.me)&&!/^2/.test(s2.conv)?'Pass':'Fail','Deny View -> '+E(r)+'; Samy '+JSON.stringify(s2));
// A9 note 501
r=await O('PUT','/agents/sales/access/users/'+SAMY,{view:true,note:'n'.repeat(501)});x.res('A9',r.s>=300?'Pass':'Fail','note 501 chars -> '+E(r)+' '+x.err(r).slice(0,120));
// A16 type confusion
const tc=[];for(const b of [{view:'yes'},{bogus:true},{view:1},{},{overrides:{view:true}}]){const q=await O('PUT','/agents/sales/access/users/'+SAMY,b);tc.push(JSON.stringify(b)+'='+E(q));}
const nu=await O('PUT','/agents/sales/access/users/00000000-0000-0000-0000-0000000000ff',{view:true});tc.push('unknown user='+E(nu));
x.res('A16',tc.every(z=>/=4\d\d/.test(z))?'Pass':'Finding',tc.join(' ; '));
// A11 owner self
const so=await O('PUT','/agents/sales/access/users/'+OWNER,{manage:false});x.res('A11',so.s>=300?'Pass':'Fail','Owner PUT own access -> '+E(so)+' '+x.err(so).slice(0,100));
// A10 non-owner with Manage edits access
r=await O('PUT','/agents/sales/access/users/'+M,{manage:true,view:true,note:'QA SA run'});x.ledger('access override 1515 manage+view=allow');
const mu=await MM('GET','/agents/sales/access/users?page=1');const mp=await MM('PUT','/agents/sales/access/users/'+SAMY,{operate:true});
x.res('A10',mu.s>=300&&mp.s>=300?'Pass':'Fail','1515 with Manage: list '+E(mu)+', PUT Samy '+E(mp));
// M-manage can pause (positive)
const mz=await MM('POST','/agents/'+AG+'/pause',{});const mr=await MM('POST','/agents/'+AG+'/resume',{});x.res('K-M',mz.s<300&&mr.s<300?'Pass':'Fail','Non-owner with Manage pause '+E(mz)+' resume '+E(mr));x.ledger('1515 paused+resumed agent');
// A8 reset
const d1=await O('DELETE','/agents/sales/access/users/'+SAMY);const d2=await O('DELETE','/agents/sales/access/users/'+M);x.ledger('access overrides Samy + 1515 reset');
const fin=x.arr((await O('GET','/agents/sales/access/users?page=1')).j.data.users).filter(u=>u.overrides);x.res('A8',d1.s<300&&d2.s<300&&!fin.length?'Pass':'Fail','DELETE overrides '+E(d1)+' '+E(d2)+'; users with overrides left: '+fin.length);
const s3=await probe(S);console.log('SAMY after reset',JSON.stringify(s3));
})();
