const f=L((await api('desk','GET',`/modules/${made.dmod}/fields`)).j?.data).find(f=>f.fieldName==='qa_pk_gs');return {default:f.datatypeOptions?.default_value};
