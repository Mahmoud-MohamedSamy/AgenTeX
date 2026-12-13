const x=require('./sa.js');(async()=>{const O=x.own;const cur=(await O('GET','/agents/'+x.AG)).j.data;const base={name:cur.name,description:'',definition:cur.draft_definition};
const b=JSON.parse(JSON.stringify(base));b.name='QA SA <img src=x onerror=alert(1)>';b.definition.instructions='QA <script>alert(2)</script> instructions';
const p=await O('PUT','/agents/'+x.AG+'/draft',b);console.log('put',p.s,x.err(p));x.ledger('draft name/instructions XSS (M1) -> restore after UI check');})();
