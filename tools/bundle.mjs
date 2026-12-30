// Builds dist/: one page, its style, the app and a worker. Open dist/index.html directly or host the folder anywhere.
import { build } from 'esbuild';
import { cpSync, mkdirSync } from 'node:fs';
process.chdir(new URL('..', import.meta.url).pathname);
mkdirSync('dist', { recursive: true });
const common = { bundle: true, format: 'iife', target: 'es2022', charset: 'utf8', loader: { '.wasm': 'binary' }, legalComments: 'none' };
await build({ ...common, entryPoints: ['web/js/app.js'], outfile: 'dist/app.js' });
await build({ ...common, entryPoints: ['web/js/worker.js'], outfile: 'dist/worker.js' });
for (const f of ['index.html', 'style.css']) cpSync(`web/${f}`, `dist/${f}`);
console.log('built dist/');
