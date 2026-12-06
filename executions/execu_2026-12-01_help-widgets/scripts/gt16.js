const O=P('owner');const T=fs.readFileSync(RUN+'/out/gt-tree-id.txt','utf8').trim();const TB=`/desk/help-center/guided/trees/${T}`;
let t=(await O('GET',TB)).j.data;const c=JSON.parse(JSON.stringify(t.draft));
c.prompt.ar='QA: بماذا تحتاج المساعدة؟';c.choices[0].label.ar='QA التذاكر';
c.choices[1].label={en:'<img src=x onerror="window.top.__qaXss=1">QA Chat <b>help</b>',ar:''};
let r=await O('PUT',`${TB}/draft`,{revision:t.revision,content:c});t=(await O('GET',TB)).j.data;r=await O('POST',`${TB}/publish`,{revision:t.revision});
return r.s+' '+(r.s>=300?r.t.slice(0,300):'published');
