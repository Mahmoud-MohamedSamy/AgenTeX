const TK = '88e8ea44-1658-4df3-9930-d0902b91073d'; const r = await api('DELETE', `/modules/${TK}/blueprints/4a1117df-7a69-44cc-b8d8-7e6438fb3f7c`); log('tickets blueprint', E(r).slice(0, 300));
