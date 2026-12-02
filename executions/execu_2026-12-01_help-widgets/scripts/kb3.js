const O=P('owner');const h=(await O('GET',`/help-centers/${HC}`)).j.data;const o={};
const find=(obj,p='')=>{const out=[];if(obj&&typeof obj==='object')for(const [k,v] of Object.entries(obj)){if(/guided|tree/i.test(k))out.push(p+k+': '+JSON.stringify(v).slice(0,150));out.push(...find(v,p+k+'.'))}return out};
o.paths=find(h).slice(0,20);o.draftPending=h.draft_pending;o.rv=h.row_version;return o;
