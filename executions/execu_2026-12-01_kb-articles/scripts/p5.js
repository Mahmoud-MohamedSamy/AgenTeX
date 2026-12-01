const S = JSON.parse(fs.readFileSync(RUN + '/out/state.json', 'utf8')); const o = {}; const TECH = '19510fdc-91f3-4a7a-8888-153f1318b765';
const cats = arr((await api.O('GET', '/desk/kb/categories')).j?.data?.categories); const c = cats.find(x => x.id === S.cat2);
const u = await api.O('PUT', `/desk/kb/categories/${S.cat2}`, { name: c.name, description: 'Help with booking documents, confirmation emails and using the customer portal, from the Tech team.', department_id: TECH, hidden_from_help_center: false });
o.category = E(u) + ' dept=' + (u.j?.data?.department_id === TECH ? 'Tech' : u.j?.data?.department_id); ledger('KB category cat2 moved to dept Tech: ' + o.category);
for (const k of ['a4', 'a5', 'a6']) {
  const a = (await api.O('GET', `/desk/kb/articles/${S[k]}`)).j?.data;
  const body = a.body_html.replace(/<strong>Technical Support<\/strong>/g, 'the <strong>Tech</strong> department');
  const p = await api.O('PUT', `/desk/kb/articles/${S[k]}`, { title: a.title, body_html: body, summary: a.summary, category_id: a.category_id, section_id: a.section_id, visibility: a.visibility, tags: a.tags });
  const pub = await api.O('POST', `/desk/kb/articles/${S[k]}/publish`, {});
  const g = (await api.O('GET', `/desk/kb/articles/${S[k]}`)).j?.data;
  o[k] = `put ${E(p)} publish ${E(pub)} → ${g.status}, mentions Tech dept: ${/the <strong>Tech<\/strong> department/.test(g.body_html)}, old text left: ${/Technical Support/.test(g.body_html)}`;
}
return o;
