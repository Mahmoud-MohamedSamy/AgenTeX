const WT0=S('ndc-staging-owner');const WT=async(m,p,b,h)=>{let r;for(let i=0;i<5;i++){try{r=await WT0(m,p,b,h);if(r.s<500&&(m!=='GET'||r.j))return r}catch(e){}await sleep(4000)}return r||{s:0,j:null,t:''}};const st=JSON.parse(fs.readFileSync(RUN+'/out/perm-setup.json','utf8'));const HCW='e74f2abb-e28d-400e-908c-f2c54862e389';const B=`/help-centers/${HCW}/widgets`;const WID='8235ca39-3348-4039-9190-134f6f76a0a0';
const KEYS=['desk:help_center:view','desk:help_center:manage','desk:help_center:domains','iam.support_help.use'];const want=(process.env.PERMS||'').split(',').filter(Boolean);const o={step:process.env.STEP,perms:want};
for(const k of KEYS){if(want.includes(k))await WT('POST',`/iam/profiles/${st.PID}/permissions`,{permission_key:k,effect:'GRANT'});else await WT('DELETE',`/iam/profiles/${st.PID}/permissions/${encodeURIComponent(k)}`)}
const eff=JSON.stringify((await WT('GET',`/iam/profiles/${st.PID}/effective`)).j?.data);o.effective=KEYS.filter(k=>eff.includes(k));
// temp widget for write checks
let tmp=fs.existsSync(RUN+'/out/perm-temp.json')?JSON.parse(fs.readFileSync(RUN+'/out/perm-temp.json','utf8')).id:null;if(!tmp){const c=await WT('POST',B,{name:'QA PERM temp widget'});tmp=c.j.data.id;fs.writeFileSync(RUN+'/out/perm-temp.json',JSON.stringify({id:tmp}));ledger('STG PERM: temp widget '+tmp+' — DELETE')}
// fresh login for the user
const tokf=path.join(process.env.TEMP||process.env.TMP,'qa-tavi-tokens','hw-S-Customer_Experience_Specialists_2.json');try{fs.unlinkSync(tokf)}catch{}
const U0=S('Customer Experience Specialists 2');const U=async(m,p,b,h)=>{let r;for(let i=0;i<5;i++){try{r=await U0(m,p,b,h);if(r.s<500)return r}catch(e){if(!/sign-in failed/.test(e.message)&&i===4)throw e}await sleep(5000)}return r||{s:0,j:null,t:''}};const w=(await WT('GET',`${B}/${tmp}`)).j.data;const wbody={name:w.name,department_id:w.department?.id??null,auth_mode:w.auth_mode,show_in_help_center:false,allowed_origins:w.allowed_origins,identity_namespace:w.identity_namespace,config:w.config,row_version:w.row_version};
o.list=(await U('GET',`${B}?state=active`)).s;o.get=(await U('GET',`${B}/${WID}`)).s;
o.saveSame=(await U('PUT',`${B}/${tmp}`,wbody)).s;const w2=(await WT('GET',`${B}/${tmp}`)).j.data;
const sd=await U('PUT',`${B}/${tmp}`,{...wbody,row_version:w2.row_version,allowed_origins:['https://qa-perm.example.com']});o.saveDomains=sd.s+(sd.s>=300?' '+(sd.j?.error?.code||''):'');
o.create=(await U('POST',B,{name:'QA PERM created by user '+process.env.STEP})).s;
const cr=arr((await WT('GET',`${B}?state=active`)).j?.data).filter(x=>/QA PERM created by user/.test(x.name));for(const x of cr){await WT('DELETE',`${B}/${x.id}`);ledger('STG PERM: deleted widget created by user '+x.id)}
o.secret=(await U('POST',`${B}/${tmp}/jwt-secret`)).s;o.disable=(await U('POST',`${B}/${tmp}/disable`)).s;await WT('POST',`${B}/${tmp}/enable`);
o.supportConfig=(await U('GET','/iam/support/config?app=desk&language=en')).j?.data?.enabled??'(no data)';o.supportConfigStatus=(await U('GET','/iam/support/config?app=desk&language=en')).s;
o.widgetToken=(await U('POST','/iam/support/widget-token',{})).s;
const all=JSON.parse(fs.existsSync(RUN+'/out/perm-results.json')?fs.readFileSync(RUN+'/out/perm-results.json','utf8'):'{}');all[process.env.STEP]=o;fs.writeFileSync(RUN+'/out/perm-results.json',JSON.stringify(all,null,1));return o;
