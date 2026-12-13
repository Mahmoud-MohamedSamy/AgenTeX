const labels=['Dev Team 2','Customer Experience Specialists 2','Customer Experience Specialists 1','Mahmoud TAVIPortal','Test User 1','QA Team 1','Mahmoud TAVI','ndc-staging-owner','mahmoud.mahamed1515','Mahmoud Samy','Mahmoud Mohamed'];
const O=S('ndc-staging-owner');const u=arr((await O('GET','/iam/users?app_key=desk&limit=200')).j?.data);
const rows=fs.readFileSync(path.join(RUN,'../../docs/Credentials/TAVI Desk Credentials.csv'),'utf8').split(/\r?\n/).slice(1).filter(Boolean).map(l=>l.split(','));
return labels.map(l=>{const r=rows.find(x=>x[0]===l);const em=(r?.[1]||'').trim().toLowerCase();const x=u.find(y=>(y.email||'').toLowerCase()===em);return l+' => '+(x?(x.displayName+' | '+JSON.stringify(x.profileNames))+' status='+(x.status||x.is_active):'not in NDC-Staging desk users')});
