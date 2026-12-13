eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));
const h=(await O('GET',`/help-centers/${HCW}`)).j.data;const o={keys:Object.keys(h).join(',')};for(const k of Object.keys(h))if(/dep/i.test(k))o[k]=JSON.stringify(h[k]).slice(0,600);
const d=(await O('GET',`/desk/departments/${IDS.DT}`)).j?.data;o.dept={vis:d?.visibility,hcname:d?.help_center_display_name};
const r=await O('GET',`/help-centers/${HCW}/departments`);o.hcDepts=r.s+' '+r.t.slice(0,800);return o;
