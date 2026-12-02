// Minifica assets/js/main.js -> assets/js/main.min.js (+ source map) preservando UTF-8.
const esbuild = require('esbuild');
const fs = require('fs');
const path = require('path');

const jsDir = path.resolve(__dirname, '..', 'assets', 'js');
const input = path.join(jsDir, 'main.js');
const output = path.join(jsDir, 'main.min.js');

esbuild.buildSync({
  entryPoints: [input],
  outfile: output,
  minify: true,
  sourcemap: true,
  charset: 'utf8',
  target: ['es2018'],
});

console.log(
  'main.js:', Math.round(fs.statSync(input).size / 1024) + 'KB -> main.min.js:',
  Math.round(fs.statSync(output).size / 1024) + 'KB'
);
