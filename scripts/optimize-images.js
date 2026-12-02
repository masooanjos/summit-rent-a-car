// Gera variantes responsivas em WebP de alta qualidade (q82) sem nunca ampliar a imagem.
const sharp = require('sharp'); const fs = require('fs'); const path = require('path');
const IMG = process.argv[2];
const Q = 82;

// [nome base, arquivo fonte (original de maior qualidade), lista de larguras | {h:[alturas]}]
const jobs = [
  ['hero-familia', 'hero-familia.jpg', { w: [800], q: 76 }],
  ['economico', 'economico.jpeg', { w: [480, 800, 1200] }],
  ['suv', 'suv.png', { w: [480, 800, 1200] }],
  ['suv_premium', 'suv_premium.png', { w: [480, 800, 1200] }],
  ['premium', 'premium.png', { w: [480, 800, 1200] }],
  ['mini_van', 'mini_van.png', { w: [480, 800, 1200] }],
  ['conversivel', 'conversivel.png', { w: [480, 800, 1200] }],
  ['familia-castelo', 'familia-castelo.jpg', { w: [480] }],
  ['familia-no-aeroporto', 'familia-no-aeroporto.jpg', { w: [480, 900] }],
  ['viagem-em-carro-conv', 'viagem-em-carro-conv.jpg', { w: [480, 900] }],
  ['familia-magic-kingdom', 'familia-magic-kingdom.jpg', { w: [600, 1000] }],
  ['parque-castelo-fogos', 'parque-castelo-fogos.jpg', { w: [1200], h: [300, 600] }],
  ['parque-main-street-noite', 'parque-main-street-noite.jpg', { h: [300, 600] }],
  ['personagens-castelo', 'personagens-castelo.jpg', { h: [300, 600] }],
  ['portal-parque', 'portal-parque.jpg', { h: [300, 600] }],
  ['parque-lanche', 'parque-lanche.jpg', { h: [300, 600] }],
  ['parque-epcot-entardecer', 'parque-epcot-entardecer.jpg', { h: [300, 600] }],
  ['familia-magic-kingdom', 'familia-magic-kingdom.jpg', { h: [300, 600] }],
  ['parque-carrossel', 'parque-carrossel.jpg', { h: [300, 600] }],
  ['parque-castelo-dia', 'parque-castelo-dia.jpg', { h: [300, 600] }],
  ['familia-castelo', 'familia-castelo.jpg', { h: [300] }],
  ['logo-summit', 'logo-summit.png', { w: [180, 360], q: 80, alphaQ: 82 }],
  ['logo-summit-light', 'logo-summit-light.png', { w: [200, 400], q: 80, alphaQ: 82 }],
];

(async () => {
  let total = 0;
  for (const [base, src, opt] of jobs) {
    const input = path.join(IMG, src);
    const meta = await sharp(input).metadata();
    const enc = (s) => opt.lossless
      ? s.webp({ lossless: true, effort: 6 })
      : s.webp({ quality: opt.q || Q, alphaQuality: opt.alphaQ || 92, effort: 6, smartSubsample: true });
    for (const w of opt.w || []) {
      if (w > meta.width) continue;
      const out = path.join(IMG, `${base}-${w}w.webp`);
      await enc(sharp(input).resize({ width: w })).toFile(out);
      const kb = fs.statSync(out).size / 1024; total += kb;
      console.log(path.basename(out).padEnd(40), Math.round(kb) + 'KB');
    }
    for (const h of opt.h || []) {
      if (h > meta.height) continue;
      const out = path.join(IMG, `${base}-${h}h.webp`);
      const r = await enc(sharp(input).resize({ height: h })).toFile(out);
      const kb = fs.statSync(out).size / 1024; total += kb;
      console.log(path.basename(out).padEnd(40), (r.width + 'x' + r.height).padEnd(10), Math.round(kb) + 'KB');
    }
  }
  // premium.webp original tinha 942 KB (lossless); re-encoda em q82 mantendo a resolução total
  const p = path.join(IMG, 'premium.webp');
  await sharp(path.join(IMG, 'premium.png')).webp({ quality: Q, effort: 6, smartSubsample: true }).toFile(p + '.tmp');
  fs.renameSync(p + '.tmp', p);
  console.log('premium.webp (full res, q82)'.padEnd(40), Math.round(fs.statSync(p).size / 1024) + 'KB');

  // hero-familia.webp full-res + recorte mobile 560x654 (100% da altura nativa 654px, centralizado em 42%)
  const hf = path.join(IMG, 'hero-familia.webp');
  await sharp(path.join(IMG, 'hero-familia.jpg')).webp({ quality: 76, effort: 6, smartSubsample: true }).toFile(hf + '.tmp');
  fs.renameSync(hf + '.tmp', hf);
  const hfm = path.join(IMG, 'hero-familia-mobile.webp');
  await sharp(path.join(IMG, 'hero-familia.jpg'))
    .extract({ left: Math.round((1199 - 560) * 0.42), top: 0, width: 560, height: 654 })
    .webp({ quality: 76, effort: 6, smartSubsample: true })
    .toFile(hfm);
  console.log('hero-familia-mobile.webp (560x654)'.padEnd(40), Math.round(fs.statSync(hfm).size / 1024) + 'KB');

  // familia-castelo.webp full-res (736x589) otimizada
  const fc = path.join(IMG, 'familia-castelo.webp');
  await sharp(path.join(IMG, 'familia-castelo.jpg')).webp({ quality: 76, effort: 6, smartSubsample: true }).toFile(fc + '.tmp');
  fs.renameSync(fc + '.tmp', fc);
  console.log('familia-castelo.webp (full res, q76)'.padEnd(40), Math.round(fs.statSync(fc).size / 1024) + 'KB');

  console.log('total variants', Math.round(total) + 'KB');
})();
