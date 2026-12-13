eval(fs.readFileSync(RUN + '/out/aplib.js', 'utf8'));
const g = (await api('GET', `/modules/${DEALS}/blueprints/${SA.BP27}`)).j?.data;
const r = await api('PUT', `/modules/${DEALS}/blueprints/${SA.BP27}`, { isActive: false, definition: g.definition, revision: g.revision });
return { put: E(r), now: (await api('GET', `/modules/${DEALS}/blueprints/${SA.BP27}`)).j?.data?.isActive };
