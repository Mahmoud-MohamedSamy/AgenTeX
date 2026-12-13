const TK='88e8ea44-1658-4df3-9930-d0902b91073d';const lays=L((await api('desk','GET',`/modules/${TK}/layouts`)).j?.data);return lays.map(l=>l.id+' '+l.name+(l.isDefault?' (default)':''));
