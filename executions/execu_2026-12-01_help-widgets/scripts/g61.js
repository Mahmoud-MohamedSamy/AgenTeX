const O=P('owner');const r=(await O('GET',`/help-centers/${HC}`)).j.data;const find=(o,p='')=>{for(const [k,v] of Object.entries(o||{})){if(k==='colleague_tickets')return p+'.'+k;if(v&&typeof v==='object'){const x=find(v,p+'.'+k);if(x)return x}}};
fs.writeFileSync(RUN+'/out/live-hc-baseline-g6.json',JSON.stringify(r));return {path:find(r),access:r.access,topKeys:Object.keys(r),rv:r.row_version};
