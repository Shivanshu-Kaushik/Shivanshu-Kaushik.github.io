// node build.mjs [folder]  ->  dist/ : one small page, one file per world, everything named by its contents so nothing stale is ever served
import { build, transform } from 'esbuild'; import fs from 'fs'; import path from 'path';
const S = 'src', D = process.argv[2] || 'dist'; fs.mkdirSync(D, { recursive: true }); fs.rmSync(path.join(D, 'js'), { recursive: true, force: true });
for (const f of fs.readdirSync(S)) if (!/\.(js|css)$/.test(f) && f !== 'index.html' && f !== 'README.md') fs.cpSync(path.join(S, f), path.join(D, f), { recursive: true });
const r = await build({ entryPoints: { app: S + '/shell.js' }, bundle: true, splitting: true, format: 'esm', minify: true, target: ['es2022', 'safari16'], outdir: D + '/js', entryNames: '[name]-[hash]', chunkNames: '[name]-[hash]', metafile: true, legalComments: 'none' });
const outs = r.metafile.outputs, find = s => Object.keys(outs).find(k => outs[k].entryPoint === s), rel = f => path.relative(D, f);
const app = find(S + '/shell.js'), fold = find(S + '/world-fold.js'), need = new Set([app, fold]); for (const f of [app, fold]) for (const i of outs[f].imports) if (i.kind === 'import-statement') need.add(i.path);
const css = (await transform(fs.readFileSync(S + '/shell.css', 'utf8'), { loader: 'css', minify: true })).code.trim();
// the front page as a picture, one per screen shape
const shots = fs.existsSync(S + '/img/first') ? fs.readdirSync(S + '/img/first').filter(f => f.endsWith('.avif')).map(f => ({ f: f.replace('.avif', ''), k: +f.match(/^(\d+)/)[1] / 100 })).sort((a, b) => a.k - b.k) : [];
const media = i => [i ? `(min-aspect-ratio:${Math.round((shots[i - 1].k + shots[i].k) * 50)}/100)` : '', i < shots.length - 1 ? `(max-aspect-ratio:${Math.round((shots[i].k + shots[i + 1].k) * 50) - .01}/100)` : ''].filter(Boolean).join(' and ');
const poster = shots.length ? `<picture>${shots.map((s, i) => `<source type="image/avif" media="${media(i)}" srcset="img/first/${s.f}.avif"><source type="image/webp" media="${media(i)}" srcset="img/first/${s.f}.webp">`).join('')}<img src="img/first/${shots.at(-1).f}.webp" alt="" fetchpriority="high" decoding="async"></picture>` : '';
const pre = [...need].map(f => `<link rel="modulepreload" href="${rel(f)}">`).join('') + ['young', 'hanken'].map(f => `<link rel="preload" href="fonts/${f}.woff2" as="font" type="font/woff2" crossorigin>`).join('');
let h = fs.readFileSync(S + '/index.html', 'utf8').replace('<!--css-->', () => `<style>${css}</style>`).replace('<!--preload-->', pre).replace('<!--entry-->', `<script type="module" src="${rel(app)}"></script>`).replace('<!--poster-preload-->\n', '').replace('<!--poster-->', () => poster);
fs.writeFileSync(D + '/index.html', h);
console.log(Object.entries(outs).map(([k, v]) => rel(k) + ' ' + (v.bytes / 1024).toFixed(1) + 'K').join('\n'), '\nindex', (h.length / 1024).toFixed(1) + 'K', 'pictures of the front page:', shots.length);
