eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const WT=S('ndc-staging-owner');const O=P('owner');const o={};const LB=`/help-centers/${HC}/widgets/${LIVE}/workspaces`;
const cur=async()=>arr((await O('GET',LB+'?offset=0&limit=100')).j?.data).find(x=>x.id===WT_ROW);
const base=(await cur()).capabilities;o.base=JSON.stringify(base);
const probe=async s=>{const r={};for(const [k,p] of [['kb','kb'],['tickets','tickets?tab=mine&status=all'],['forms','forms']]){const x=await hcApi(s,'GET',p,undefined,s.origin);r[k]=x.s}return r};
for(const cap of ['articles','tickets','chat','community','ai','guided','screenshots','page_errors']){
 const c=await cur();const off=await O('PATCH',LB+'/'+WT_ROW,{row_version:c.row_version,capabilities:{[cap]:false}});
 try{const s=await wtSignIn(WT);o['E7_'+cap]=off.s+' signin='+s.st+' '+JSON.stringify(await probe(s))+' cfgMods='+JSON.stringify((s.cfg?.modules||[]).map(m=>m.kind))}
 finally{const c2=await cur();const on=await O('PATCH',LB+'/'+WT_ROW,{row_version:c2.row_version,capabilities:{[cap]:true}});if(on.s>=300)o['RESTORE_FAIL_'+cap]=on.t}}
ledger('LIVE: Wonder Travel capabilities each turned off ~3s and back on (E7)');
// E8 all off
let c=await cur();const all=Object.fromEntries(Object.keys(base).map(k=>[k,false]));const a=await O('PATCH',LB+'/'+WT_ROW,{row_version:c.row_version,capabilities:all});
try{const s=await wtSignIn(WT);o.E8_allOff=a.s+' signin='+s.st+' '+JSON.stringify(await probe(s))}finally{c=await cur();const r=await O('PATCH',LB+'/'+WT_ROW,{row_version:c.row_version,capabilities:base});o.E8_restore=r.s}
ledger('LIVE: Wonder Travel all capabilities off ~3s and restored (E8)');
o.after=JSON.stringify((await cur()).capabilities)===JSON.stringify(base)?'caps equal baseline':'DIFF '+JSON.stringify((await cur()).capabilities);
return o;
