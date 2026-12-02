// Extrai o CSS crítico acima da dobra de assets/css/styles.css e injeta minificado no index.html.
const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

const root = path.resolve(__dirname, '..');
const css = fs.readFileSync(path.join(root, 'assets', 'css', 'styles.css'), 'utf8');
const lines = css.split(/\r?\n/);

const idx = (prefix) => {
  const i = lines.findIndex((l) => l.trim().startsWith(prefix));
  if (i === -1) throw new Error('Missing CSS anchor: ' + prefix);
  return i;
};

const criticalRaw = [
  ...lines.slice(0, idx('.feats{')),
  ...lines.slice(idx('.wa-float{'), idx('.legal{')),
  ...lines.slice(idx('.reveal{'), idx('.car--hl{')),
  lines[idx('@keyframes brilho')],
  lines[idx('@keyframes cintila')],
  '@media (max-width:960px){',
  ...lines.slice(idx('@media (max-width:960px){') + 1, idx('.feats,.fleet,.reviews,.steps,.extras{grid-template-columns:repeat(2')),
  ...lines.slice(idx('@media (max-width:960px){') + 1).slice(
    idx('.about__media{max-width:440px}') - idx('@media (max-width:960px){'),
    idx('@media (max-width:680px){') - idx('@media (max-width:960px){') - 2
  ),
  '}',
  '@media (max-width:680px){',
  ...lines.slice(idx('@media (max-width:680px){') + 1, idx('.section__head p{font-size:1rem}')),
  ...lines.slice(idx('.hero__grid{padding-block:52px 130px}'), idx('.feats,.fleet,.reviews,.steps,.extras{grid-template-columns:1fr}')),
  lines[idx('.field-row{grid-template-columns:1fr}')],
  ...lines.slice(idx('.wa-float .wa-float__txt{display:none}'), idx('.footer{padding:48px 0 24px}')),
  '}',
  ...lines.slice(idx('@media (prefers-reduced-motion:reduce){')),
].join('\n').replace(/\.\.\/fonts\//g, 'assets/fonts/');

const criticalMin = esbuild.transformSync(criticalRaw, { loader: 'css', minify: true }).code.trim();

let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const styleTag = `  <style id="critical-css">${criticalMin}</style>`;

if (html.includes('<style id="critical-css">')) {
  html = html.replace(/  <style id="critical-css">[\s\S]*?<\/style>/, styleTag);
} else {
  html = html.replace(
    /  <link rel="stylesheet" href="assets\/css\/styles\.css\?v=\d+">/,
    `${styleTag}\n  <link rel="stylesheet" href="assets/css/styles.css?v=20261204" media="print" data-async-css>\n  <noscript><link rel="stylesheet" href="assets/css/styles.css?v=20261204"></noscript>`
  );
}

fs.writeFileSync(path.join(root, 'index.html'), html, 'utf8');
console.log('Critical CSS injected:', criticalMin.length, 'bytes');
