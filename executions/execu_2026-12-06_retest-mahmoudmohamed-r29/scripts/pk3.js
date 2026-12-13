const M=made.fx;const fl=L((await api('crm','GET',`/modules/${M}/fields`)).j?.data);const o={};for(const n of ['qa_pk_gs','qa_status','qa_pk_own'])o[n]=fl.find(f=>f.fieldName===n)?.datatypeOptions?.default_value;
const lay=(await api('crm','GET',`/modules/${M}/layouts/${made.fxLayout}`)).j?.data;o.onLayout=JSON.stringify(lay.views).match(/qa_pk_gs|qa_status/g);return o;
