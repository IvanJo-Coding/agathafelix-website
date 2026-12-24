// node render.cjs : menulis 168 frame PNG ke out/.
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const { buildSync } = require(process.env.ESBUILD || 'esbuild');
const js = buildSync({ entryPoints: [path.join(__dirname, 'src/main.jsx')], bundle: true, write: false, jsx: 'transform', define: { 'process.env.NODE_ENV': '"production"' }, nodePaths: (process.env.NODE_PATH || '').split(':') }).outputFiles[0].text;
const page = '<!doctype html><style>body{margin:0}#app{position:relative;width:1080px;height:1080px;overflow:hidden}</style><div id=app></div><script src=/m.js></script>';
const srv = http.createServer((q, r) => {
  if (q.url === '/') return r.end(page);
  if (q.url === '/m.js') return r.end(js);
  r.setHeader('content-type', 'image/png'); r.end(fs.readFileSync(path.join(__dirname, 'public', path.basename(q.url))));
}).listen(8199, async () => {
  fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true });
  const b = await chromium.launch(); const N = 168, T = 4;
  await Promise.all([...Array(T).keys()].map(async (t) => {
    const p = await b.newPage({ viewport: { width: 1080, height: 1080 } });
    await p.goto('http://localhost:8199/');
    for (let f = t; f < N; f += T) { await p.evaluate((n) => window.tampil(n), f); await p.screenshot({ path: path.join(__dirname, 'out/x' + String(f).padStart(3, '0') + '.png') }); }
  }));
  await b.close(); srv.close();
});
