/* Draws the Street Safety logo: a bus, a cyclist, a car and someone walking, joined by a graph line.  node scripts/logo.js scripts/letters.json */
const fs = require('fs'), path = require('path'), lockup = require('./lockup.js'), V = require('./shapes.js'), T = JSON.parse(fs.readFileSync(process.argv[2])), dir = path.join(__dirname, '../img');
const SK = { color: { a: '#161d38', b: '#a94b1d', line: '#161d38', paper: '#fff', name: '#161d38', data: '#c4472c', sub: '#a94b1d' }, reversed: { a: '#fff', b: '#f8c96f', line: '#f0a83a', paper: '#161d38', name: '#fff', data: '#f0a83a', sub: '#f8c96f' } };
function mark(s, x0) {
  const flat = c => ({ body: c, glass: s.paper, tire: c, rim: s.paper, hub: s.paper, frame: c, rider: c, w: 3.4 }), H = 45, base = 110,
    // what shows of each figure in shapes.js, line widths included: left, right, top, bottom. Each is scaled to the same height, H, and stands on the same ground line.
    items = [['bus', s.a, 0, 134, -58, -.75], ['bike', s.b, .3, 63.7, -73.55, .7], ['car', s.a, 2, 91, -41.5, -.65], ['walk', s.b, -1, 31.25, -72, 1]]; let x = x0, o = '', p = [];
  items.forEach(([k, c, l, r, t, b]) => { const z = H / (b - t), w = (r - l) * z; o += `<g transform="translate(${(x - l * z).toFixed(2)} ${(base - b * z).toFixed(2)}) scale(${z.toFixed(4)})">${V[k](flat(c))}</g>`; p.push([x + w / 2]); x += w + 9; });
  const ys = [40, 28, 34, 12]; p = p.map((q, i) => [q[0] + (i === 3 ? 1 : 0), ys[i]]);
  return { w: x - 9 - x0, svg: `<path d="M${p.map(q => q.map(v => v.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="${s.line}" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>` + p.map(q => `<circle cx="${q[0].toFixed(1)}" cy="${q[1]}" r="4.8" fill="${s.paper}" stroke="${s.line}" stroke-width="3.2"/>`).join('') + o };
}
for (const k in SK) { const s = SK[k], t = lockup(T, 'Street Safety', s, 50), m = mark(s, t.w + 20); fs.writeFileSync(`${dir}/logo-${k}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${(t.w + 24 + m.w).toFixed(1)} 118" role="img" aria-label="Columbia Heights Data, Street Safety">${t.svg}${m.svg}</svg>`); }
fs.writeFileSync(`${dir}/favicon.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="10" fill="#161d38"/><g transform="translate(19 58) scale(.72)">${V.walk({ body: '#fff' })}</g><path d="M6 24L18 14 30 19 54 7" fill="none" stroke="#f0a83a" stroke-width="0"/><path d="M8 58h9M47 58h9" stroke="#f8c96f" stroke-width="5"/></svg>`);
