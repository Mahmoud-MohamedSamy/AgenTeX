// prints hierarchy matrix: viewer x owner-lead -> RW/R/-
const R=require('./run.js');const {ST,access,code}=R;
const EXP={M:['M','X1','S','X2','X3'],X1:['X1','S','X2','X3'],S:['S'],X2:['X2'],X3:['X3']};
module.exports=async function matrix(tag,exp,opt={}){exp=exp||EXP;const owners=['M','X1','S','X2','X3'];const res={};let bad=[];
 for(const v of ['M','X1','S','X2','X3']){res[v]={};for(const o of owners){const name='QA SR HR '+o;const a=await access(v,ST.recs[name],name,{edit:opt.edit!==false,list:opt.list!==false});res[v][o]=code(a)+(opt.list!==false?'/'+a.l:'');
  const want=exp[v].includes(o);const got=a.g===200;if(want!==got)bad.push(`${v}->${o} want ${want?'access':'none'} got ${a.g}`);if(opt.list!==false&&((a.l==='Y')!==got))bad.push(`${v}->${o} list ${a.l} vs get ${a.g}`);}}
 console.log(tag);console.log('viewer\owner '+owners.join('\t'));for(const v in res)console.log(v.padEnd(12)+owners.map(o=>res[v][o]).join('\t'));
 return {res,bad};};
if(require.main===module)(async()=>{const m=await module.exports('HR-01 reference');console.log('mismatch',m.bad);require('fs').writeFileSync(R.E+'/out/hr01.json',JSON.stringify(m,null,1));})();
