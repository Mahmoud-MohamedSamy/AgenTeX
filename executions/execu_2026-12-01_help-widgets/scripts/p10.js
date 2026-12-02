const WT0=S('ndc-staging-owner');const WT=async(m,p,b)=>{let r;for(let i=0;i<4;i++){r=await WT0(m,p,b);if(r.s<500)return r;await sleep(4000)}return r};
const st=JSON.parse(fs.readFileSync(RUN+'/out/perm2-setup.json','utf8'));const B='/help-centers/e74f2abb-e28d-400e-908c-f2c54862e389/widgets';
const c=await WT('POST',B,{name:'QA PERM2 temp widget'});const tmp=c.j.data.id;ledger('STG PERM2: temp widget '+tmp+' — DELETE');
try{fs.unlinkSync(path.join(process.env.TEMP||process.env.TMP,'qa-tavi-tokens','hw-S-Customer_Experience_Specialists_2.json'))}catch{}
const U0=S('Customer Experience Specialists 2');const U=async(m,p,b)=>{let r;for(let i=0;i<5;i++){try{r=await U0(m,p,b);if(r.s<500)return r}catch(e){}await sleep(5000)}return r};
const w=(await WT('GET',`${B}/${tmp}`)).j.data;const lines=[];const L=(m,p,r,extra='')=>lines.push(`${m} ${p.replace(B,'/help-centers/{wonder-travel}/widgets').replace(tmp,'{QA temp widget}')}  →  ${r.s}${extra}`);
let r=await U('GET',`${B}?state=active`);L('GET',`${B}?state=active`,r,'  (list)');
r=await U('GET',`${B}/${tmp}`);L('GET',`${B}/${tmp}`,r,'  (open)');
r=await U('POST',B,{name:'QA PERM2 created by agent'});L('POST',B,r,'  (create) name "QA PERM2 created by agent"');
r=await U('PUT',`${B}/${tmp}`,{name:'QA PERM2 changed by agent',department_id:w.department?.id??null,auth_mode:w.auth_mode,show_in_help_center:false,allowed_origins:['https://qa-perm.example.com'],identity_namespace:null,config:w.config,row_version:w.row_version});L('PUT',`${B}/${tmp}`,r,'  (save) name + allowed_origins ["https://qa-perm.example.com"]');
r=await U('POST',`${B}/${tmp}/jwt-secret`);L('POST',`${B}/${tmp}/jwt-secret`,r,'  (generate secret, value not shown)');
r=await U('POST',`${B}/${tmp}/disable`);L('POST',`${B}/${tmp}/disable`,r,'  (disable)');
const after=(await WT('GET',`${B}/${tmp}`)).j.data;lines.push('',`Owner reads the widget afterwards: name "${after.name}", allowed_origins ${JSON.stringify(after.allowed_origins)}, enabled ${after.enabled}`);
fs.writeFileSync(RUN+'/out/perm2-api.txt',lines.join('\n'));return lines;
