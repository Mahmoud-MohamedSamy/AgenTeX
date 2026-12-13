const M=made.fx;const r=await api('crm','GET',`/modules/${M}/import/fields?layout_id=${made.fxLayout}`);const f=L(r.j?.data).find(x=>x.field_name==='qa_account');return {s:r.s,qa_account:f};
