const D = { 'x-app-key': 'desk' }; const dapi = (m, p, b) => api(m, p, b, D);
const o = {};
const x = await dapi('DELETE', '/desk/tags/843f9546-766a-4fa5-b910-cb1c21ffc607?confirm=true'); o.tagDel = E(x).slice(0, 150);
const y = await dapi('DELETE', '/desk/assignment-rules/4845dc2b-1d14-44f9-b2c6-1b32fe64e1ba'); o.arDel = E(y).slice(0, 150);
const z = await dapi('GET', '/desk/assignment-rules'); o.arList = z.s + ' ' + E(z).slice(0, 120) + ' n=' + arr(z.j?.data?.items || z.j?.data).length;
fs.appendFileSync(RUN + '/out/cleanup-desk.log', new Date().toISOString().slice(0, 19) + ' direct delete tag ' + o.tagDel + ' | assignment rule DK c ' + o.arDel + '\n');
return o;
