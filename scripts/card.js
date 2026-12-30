/* Draws the hub's card picture: a bus in a bus lane, a car, a cyclist in a protected lane, someone in the crosswalk, and a graph line.  node scripts/card.js out.svg */
const fs = require('fs'), V = require('./shapes.js'), { house } = require('./houses.js'), N = '#1e2747', C = { tire: '#12182e', rim: '#fff', hub: '#c6cfe5', line: N };
const g = (x, y, z, s) => `<g transform="translate(${x} ${y}) scale(${z})">${s}</g>`, o = [];
o.push('<path fill="#f6dfb4" d="M0 0h400v240H0z"/>');
[['cornice', 176, 34, 52, '#fffaf0'], ['gable', 211, 36, 60, '#d2553a'], ['flats', 248, 44, 68, '#fffaf0'], ['turret', 293, 36, 62, '#1c8c8a'], ['mansard', 330, 34, 54, '#d2553a'], ['porch', 365, 34, 46, '#fffaf0'], ['gable', 1, 34, 50, '#1c8c8a']].forEach(q => o.push(house(q[0], q[1], q[2], q[3] * .74, 88, { fill: q[4], stroke: N, sw: 1.6, win: q[4] === '#fffaf0' ? '#c9d3e6' : '#f8c96f', winStroke: .8, door: N, roof: N, floor: 14 })));
o.push(`<path fill="#d9d5cd" d="M0 88h400v6H0z"/><path fill="#b8463a" d="M0 94h400v31H0z"/><path fill="#3a4568" d="M0 125h400v36H0z"/><path fill="#1c8c8a" d="M0 161h400v35H0z"/><path fill="#d9d5cd" d="M0 196h400v44H0z"/><path d="M0 94h400M0 196h400" stroke="${N}" stroke-width="2"/><path d="M0 125h400" stroke="#fff" stroke-width="3"/><path d="M0 161h400" stroke="#fff" stroke-width="3"/>`);
for (let y = 98; y < 192; y += 14) o.push(`<path d="M318 ${y.toFixed(1)}h58v7.500h-58z" fill="#fff"/>`);
// the graph line, above the rooftops
const P = [[18, 42], [88, 26], [158, 33], [228, 15], [298, 23], [376, 9]]; o.push(`<path d="M${P.map(p => p.join(' ')).join('L')}" fill="none" stroke="#a94b1d" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>` + P.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="5.500" fill="#fff" stroke="#a94b1d" stroke-width="3.500"/>`).join(''));
o.push(g(22, 121, .95, V.bus({ ...C, body: '#fff', glass: '#4d5a7d', stripe: '#d3202f' })));
o.push(g(196, 155, .92, V.car({ ...C, body: '#f0a83a', glass: '#c9d3e6' })));
for (const x of [14, 62, 150, 198, 246, 294]) o.push(`<path d="M${x} 163v-14" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M${x} 157v-3" stroke="#d2553a" stroke-width="4"/>`);
o.push(g(76, 192, .86, V.bike({ frame: '#12182e', rider: '#922f67', skin: '#8a5a3c', helmet: '#f8c96f' })));
o.push(g(331, 184, .92, V.walk({ body: '#1c4f9c', arms: '#1c4f9c', legs: '#12182e', skin: '#8a5a3c' })));
fs.writeFileSync(process.argv[2], `<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">${o.join('')}</svg>`);
