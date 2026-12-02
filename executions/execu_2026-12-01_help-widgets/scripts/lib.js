const W=fs.readFileSync(RUN+'/out/qa-widget-id.txt','utf8').trim();const WB=`/help-centers/${HC}/widgets/${W}`;
const PUB='974ffbe3-cff4-41b8-b011-4feaeb35edc9',PRIV='de1ffd10-4899-4ec7-9320-187d6a153534',INA='13289b68-9af3-4a7b-ae9b-a32af7ebfaed',AGID='caf1e517-fe36-4df2-94d3-bfcad081f6da',OWNID='0fc744eb-42a2-4382-9546-c84f77b268bc';
const body=w=>({name:w.name,department_id:w.department?.id??null,auth_mode:w.auth_mode,show_in_help_center:w.show_in_help_center,allowed_origins:w.allowed_origins,identity_namespace:w.identity_namespace,config:w.config,row_version:w.row_version});
async function getW(O){return (await O('GET',WB)).j.data}
async function putW(O,patch,cfg){const w=await getW(O);const b=body(w);Object.assign(b,patch||{});if(cfg)b.config={...b.config,...cfg};const r=await O('PUT',WB,b);return {s:r.s,d:r.j?.data,err:r.s>=300?(r.j?.error?JSON.stringify(r.j.error).slice(0,400):r.t.slice(0,300)):null}}
const TMOD='1b2164f6-7e44-4c5e-9643-d66b6e6866df';
const flat=r=>{const v={};for(const d of (r.data||[]))v[d.field]=d.value?.kind==='array'?(d.value.items||[]).map(i=>i.value):d.value?.value;return{id:r.id,source:r.source,created_by:r.created_by_name,...v}};
async function ticketsByNum(O,nums){const out={};for(let pg=1;pg<=10;pg++){const r=await O('GET',`/modules/${TMOD}/records?limit=200&page=${pg}`);const l=arr(r.j?.data);for(const x of l){const f=flat(x);if(nums.includes(String(f.ticket_number)))out[f.ticket_number]=f}if(l.length<200||Object.keys(out).length===nums.length)break}return out}
