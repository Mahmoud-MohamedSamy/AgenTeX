const WT=S('ndc-staging-owner');const u=arr((await WT('GET','/iam/users?app_key=desk&limit=300')).j?.data);
const rows=fs.readFileSync(path.join(RUN,'../../docs/Credentials/TAVI Desk Credentials.csv'),'utf8').split(/\r?\n/).slice(1).filter(Boolean).map(l=>l.split(','));
return rows.map(r=>{const x=u.find(y=>(y.email||'').toLowerCase()===r[1].trim().toLowerCase());return r[0]+' → '+(x?x.profileNames:'not in Wonder Travel Desk')});
