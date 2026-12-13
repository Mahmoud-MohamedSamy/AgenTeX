(async()=>{const {client,arr,err,fs}=require('./lib.js');const A=client('ndc-staging-owner'),M=client('mahmoud.mahamed1515');
const MID='ff3cfdfb-d6a5-4598-9574-44673d07e619';const base='/modules/'+MID;
const ds=arr((await A('GET','/data-sharing')).j.data.modules).find(m=>m.module_id===MID);console.log('vis before',ds.record_visibility);
const p=await A('PUT',base+'/record-visibility',{mode:'hierarchy'});console.log('reset',p.s);
const L=arr((await A('GET',base+'/sharing-rules')).j.data.rules);for(const x of L){console.log('rule',x.name,JSON.stringify(x.created_by).slice(0,80));if(/QA SR by/.test(x.name)){const d=await A('DELETE',base+'/sharing-rules/'+x.id);console.log('del',d.s,err(d));fs.appendFileSync(process.env.E+'/ledger.md','  deleted rule '+x.name+' '+d.s+'\n');}}
const perms=(await M('GET','/iam/me/permissions')).j.data;console.log('M perms matching:',perms.filter(k=>/module|metadata|shar|group|admin|setting/i.test(k)).join(' '));
const me=(await M('GET','/iam/me')).j.data;console.log('M profiles',JSON.stringify(me.profiles_by_app||me.profiles).slice(0,300));
})();
