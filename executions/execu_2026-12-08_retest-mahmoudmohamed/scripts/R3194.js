eval(fs.readFileSync(path.join(RUN,"scripts/lib3194.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};const S0=st();const e=r=>r.s+' '+(r.j?.error?.code||'')+' '+mask(JSON.stringify(r.j?.error?.details?.[0]?.reason||r.j?.error?.message||'')).slice(0,140);
const tryLogin=async sec=>{const s=await pf('POST',`/widgets/${encodeURIComponent(S0.key)}/session`);const r=await pf('POST',`/widgets/${encodeURIComponent(S0.key)}/sessions/jwt`,{ws:s.j.data.session,body:{token:sign(claims({sub:T1+':qa-rt-same',last_name:'QA RT User A'}),sec)}});return r.s>=300?errOf(r):'OK'};
const sf=JSON.parse(fs.readFileSync(SF,'utf8'));const old=sf.cur;
o.before_old=await tryLogin(old);
const until31=new Date(Date.now()+31*86400e3).toISOString();o.rotate_31d=e(await WT('POST',`${WB}/${S0.wid}/jwt-secret`,{keep_previous_until:until31}));
let nsec=null;
if(/^2/.test(o.rotate_31d)){o.note31='31-day overlap ACCEPTED'}
const until1=new Date(Date.now()+86400e3).toISOString();const g=await WT('POST',`${WB}/${S0.wid}/jwt-secret`,{keep_previous_until:until1});o.rotate_1d=e(g);
nsec=g.j?.data?.secret;if(nsec){fs.writeFileSync(SF,JSON.stringify({cur:nsec,prev:old}));o.newLen=nsec.length}
const w=(await WT('GET',`${WB}/${S0.wid}`)).j.data;o.state=JSON.stringify(w.jwt_secret_state||Object.fromEntries(Object.entries(w).filter(([k])=>/secret|previous/i.test(k)).map(([k,v])=>[k,typeof v==='string'&&v.length>30?'<'+v.length+'>':v])));
o.overlap_old=await tryLogin(old);o.overlap_new=nsec?await tryLogin(nsec):'no new secret';
o.retire=e(await WT('DELETE',`${WB}/${S0.wid}/jwt-secret/previous`));
o.after_old=await tryLogin(old);o.after_new=nsec?await tryLogin(nsec):'-';
ledger(`${HCS===HC?'LIVE':'STG'}: QA RT 3194 widget secret rotated + previous retired (3195-08); widget deleted at cleanup`);
return o;
