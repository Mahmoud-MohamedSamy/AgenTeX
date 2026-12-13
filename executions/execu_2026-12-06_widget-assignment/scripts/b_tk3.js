const o={};for(const n of ['QA Team 1','Dev Team 2']){const a=await S(n)('GET','/desk/tickets?limit=3');o[n]=a.s}return o;
