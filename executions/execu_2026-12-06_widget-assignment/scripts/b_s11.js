const A=S('Mahmoud TAVI');const st=JSON.parse(fs.readFileSync(RUN+'/out/laneB-state.json','utf8'));
const t=(await A('GET','/desk/departments/19510fdc-91f3-4a7a-8888-153f1318b765')).j.data;const T=(await A('GET','/desk/departments/8d610071-6145-488b-8235-ebed9a834068')).j?.data;
const S2=fsx=>0;const r={tech:t.visibility,deptT:T?.visibility};
for(const v of ['Public','public_all','everyone']){}
const u=await A('PATCH',`/desk/departments/${st.deskDept}`,{visibility:t.visibility});r.p1=u.s+' '+u.j?.data?.visibility+' '+(u.s>=300?u.t.slice(0,200):'');
return r;
