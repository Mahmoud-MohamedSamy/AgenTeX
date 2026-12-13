// GET-only probe: node get.js <label> <path> [<path>...]  prints status + redacted JSON
const {client}=require('./lib.js');
const red=o=>JSON.stringify(o,(k,v)=>/token|secret|password|api_key|apikey/i.test(k)?'<'+String(v).length+'>':(typeof v==='string'&&/^eyJ[\w-]+\.[\w-]+\./.test(v)?'<jwt>':v));
(async()=>{const c=client(process.argv[2]);const max=+(process.env.MAX||2500);
for(const p of process.argv.slice(3)){const r=await c('GET',p);console.log('### GET',p,'->',r.s);console.log(r.j?red(r.j).slice(0,max):r.t.slice(0,300));}})().catch(e=>console.log('ERR',e.message));
