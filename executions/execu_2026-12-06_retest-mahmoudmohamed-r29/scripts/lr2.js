const TK='88e8ea44-1658-4df3-9930-d0902b91073d',LID='913b2c84-f235-404d-b563-c2cfa9566b6a';
const all=L((await api('desk','GET',`/modules/${TK}/layout-rules`)).j?.data);const r=all.filter(x=>(x.layoutId||x.layout_id)===LID||/Test Layout Rules/.test(x.name));
return r.map(x=>({name:x.name,layout:(x.layoutId||x.layout_id),active:x.isActive??x.is_active??x.status,json:JSON.stringify(x).slice(0,1500)}));
