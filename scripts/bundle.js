/* Packs the dashboard into one HTML file you can double-click.  node scripts/bundle.js out.html */
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f = f.split('?')[0])), type = { '.png': 'image/png', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const uri = f => 'data:' + type[path.extname(f.split('?')[0])] + ';base64,' + read(f).toString('base64');
let h = read('index.html').toString();
h = h.replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, f) => '<style>' + read(f).toString().replace(/url\("\.\.\/([^"]+)"\)/g, (_, u) => 'url("' + uri(u) + '")') + '</style>');
h = h.replace(/<script src="([^"]+)"><\/script>/g, (_, f) => '<script>' + read(f).toString().replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--') + '</script>');
h = h.replace(/"(img\/[^"]+)"/g, (_, f) => '"' + uri(f) + '"');
h = h.replace('<script>', () => '<script>window.STREETS=' + read('data/streets.json').toString().replace(/</g, '\\u003c') + '</script><script>');
fs.writeFileSync(process.argv[2] || 'preview.html', h);
