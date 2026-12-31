/* Draws the hub's card picture: the west side of 14th Street NW at DC USA, with a bus in a bus lane, a car, a cyclist in a protected lane and someone in the crosswalk. No store names or logos.  node scripts/card.js out.svg */
const fs = require('fs'), V = require('./shapes.js'), N = '#1e2747', C = { tire: '#12182e', rim: '#fff', hub: '#c6cfe5', line: N };
const g = (x, y, z, s) => `<g transform="translate(${x} ${y}) scale(${z})">${s}</g>`, o = [];
// DC USA from across 14th Street: ribbed tan brick, the round glass tower with its open steel crown, window walls, banners, and vendors on the sidewalk
function west() {
  const T = '#dcc193', T2 = '#c4a574', G = '#2f5f93', GL = '#9cc3e6', S = '#8d96ab', a = [], r = (x, y, w, h, f, sw) => a.push(`<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${f}"${sw ? ` stroke="${N}" stroke-width="${sw}"` : ''}/>`);
  const ribs = (x, y, w, y2) => { let d = ''; for (let q = y + 5; q < y2; q += 5) d += `M${x} ${q}h${w}`; a.push(`<path d="${d}" stroke="${T2}" stroke-width="1.1"/>`); };
  const panes = (x, y, w, h, nx, ny) => { r(x, y, w, h, G, 1.4); let d = ''; for (let i = 1; i < nx; i++) d += `M${(x + w * i / nx).toFixed(1)} ${y}v${h}`; for (let i = 1; i < ny; i++) d += `M${x} ${(y + h * i / ny).toFixed(1)}h${w}`; a.push(`<path d="${d}" stroke="${GL}" stroke-width=".9"/>`); };
  // the two wings
  r(-2, 20, 176, 68, T, 1.6); ribs(0, 20, 173, 66); r(222, 26, 182, 62, T, 1.6); ribs(223, 26, 180, 66);
  // windows and banners on the left wing show above the bus
  panes(18, 30, 34, 26, 4, 4); [64, 82, 100, 118].forEach((x, i) => { r(x, 30, 8, 22, i % 2 ? '#c8372d' : '#2b6cb0', 1); });
  // plain sign panels, no names
  [[142, 30], [229, 34]].forEach(p => { r(p[0], p[1], 12, 31, '#6d6656', 1); ['#c8372d', '#2b6cb0', '#fffaf0'].forEach((c, i) => r(p[0] + 2.500, p[1] + 3 + i * 9, 7, 6, c)); });
  // window walls, the long upstairs window and the banners on the right wing
  panes(250, 33, 28, 32, 4, 5); panes(286, 38, 20, 27, 3, 4); panes(314, 52, 88, 12, 12, 2); [318, 334, 350, 366, 382].forEach((x, i) => { r(x, 34, 7, 16, i % 2 ? '#c8372d' : '#2b6cb0', 1); });
  // storefronts at the sidewalk
  r(-2, 66, 176, 22, '#efe3cb', 1.4); r(222, 66, 182, 22, '#efe3cb', 1.4); for (let x = 4; x < 170; x += 24) panes(x, 71, 18, 17, 2, 1); for (let x = 228; x < 398; x += 24) panes(x, 71, 18, 17, 2, 1);
  // the tower: glass drum, a smaller drum above it, and the crown
  r(172, 66, 52, 22, '#efe3cb', 1.4); panes(180, 72, 36, 16, 5, 1);
  a.push(`<path d="M172 26q26 6 52 0V66q-26 6-52 0z" fill="${G}" stroke="${N}" stroke-width="1.600"/>`); let d = ''; [180, 189, 198, 207, 216].forEach(x => { d += `M${x} 28V69`; }); for (let y = 34; y < 66; y += 7) d += `M172 ${y}q26 6 52 0`; a.push(`<path d="${d}" fill="none" stroke="${GL}" stroke-width="1"/>`);
  a.push(`<path d="M172 22q26 6 52 0v5q-26 6-52 0z" fill="#e4e8ef" stroke="${N}" stroke-width="1.300"/><path d="M180 9h36v14q-18 4-36 0z" fill="${G}" stroke="${N}" stroke-width="1.400"/><path d="M187 9v15M194 9v16M202 9v16M209 9v15M180 16h36" stroke="${GL}" stroke-width="1"/>`);
  a.push(`<g fill="none"><path d="M164 12L180 18M232 12L216 18M172 7L183 11M224 7L213 11M186 5V9M198 4V9M210 5V9" stroke="${N}" stroke-width="1.500"/><ellipse cx="198" cy="10" rx="35" ry="7" stroke="${N}" stroke-width="4.200"/><ellipse cx="198" cy="10" rx="35" ry="7" stroke="#e4e8ef" stroke-width="2"/></g>`);
  a.push(`<path d="M166 68q32 9 64 0v4.500q-32 9-64 0z" fill="#fffaf0" stroke="${N}" stroke-width="1.300"/>`);
  o.push(a.join('')); a.length = 0;
  // (drawn after the sidewalk) vendors' canopies, street trees and the twin-globe lamps
  const tent = (x, c) => a.push(`<path d="M${x + 2} 79V93M${x + 24} 79V93" stroke="${N}" stroke-width="1.600"/><path d="M${x} 81L${x + 13} 72L${x + 26} 81z" fill="${c}" stroke="${N}" stroke-width="1.300" stroke-linejoin="round"/><path d="M${x + 5} 93v-6h16v6z" fill="#f0a83a" stroke="${N}" stroke-width="1"/>`);
  const tree = x => a.push(`<path d="M${x} 92V76" stroke="#6b4a2f" stroke-width="2.600"/><circle cx="${x}" cy="69" r="10" fill="#4f9b58" stroke="#24452a" stroke-width="1.400"/>`), lamp = x => a.push(`<path d="M${x} 93V56M${x - 5} 57h10" stroke="${N}" stroke-width="2.200"/><circle cx="${x - 5}" cy="53.500" r="3" fill="#fff3c9" stroke="${N}" stroke-width="1.200"/><circle cx="${x + 5}" cy="53.500" r="3" fill="#fff3c9" stroke="${N}" stroke-width="1.200"/>`);
  tent(240, '#2b6cb0'); tent(272, '#fffaf0'); tree(310); tent(322, '#c8372d'); tree(362); tent(372, '#2b6cb0'); lamp(269); lamp(8);
  return a.join('');
}
let front;
o.push('<path fill="#cfe4f3" d="M0 0h400v240H0z"/>');
front = west();
o.push(`<path fill="#d9d5cd" d="M0 88h400v6H0z"/><path fill="#b8463a" d="M0 94h400v31H0z"/><path fill="#3a4568" d="M0 125h400v36H0z"/><path fill="#1c8c8a" d="M0 161h400v35H0z"/><path fill="#d9d5cd" d="M0 196h400v44H0z"/><path d="M0 94h400M0 196h400" stroke="${N}" stroke-width="2"/><path d="M0 125h400" stroke="#fff" stroke-width="3"/><path d="M0 161h400" stroke="#fff" stroke-width="3"/>`);
o.push(front);
for (let y = 98; y < 192; y += 14) o.push(`<path d="M318 ${y.toFixed(1)}h58v7.500h-58z" fill="#fff"/>`);
o.push(g(22, 121, .95, V.bus({ ...C, body: '#fff', glass: '#4d5a7d', stripe: '#d3202f' })));
o.push(g(196, 155, .92, V.car({ ...C, body: '#f0a83a', glass: '#c9d3e6' })));
for (const x of [14, 62, 150, 198, 246, 294]) o.push(`<path d="M${x} 163v-14" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M${x} 157v-3" stroke="#d2553a" stroke-width="4"/>`);
o.push(g(76, 192, .86, V.bike({ frame: '#12182e', rider: '#922f67', skin: '#8a5a3c', helmet: '#f8c96f' })));
o.push(g(331, 184, .92, V.walk({ body: '#1c4f9c', arms: '#1c4f9c', legs: '#12182e', skin: '#8a5a3c' })));
fs.writeFileSync(process.argv[2], `<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">${o.join('')}</svg>`);
