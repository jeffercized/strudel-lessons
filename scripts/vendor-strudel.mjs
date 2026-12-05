// Copies the pinned Strudel player from node_modules into public/vendor/, so the site serves it
// itself instead of loading it from a CDN. Runs before `dev` and `build` (see package.json).
// It also checks the file against the integrity hash in src/lib/strudel-version.ts, so a
// changed package can never ship silently.
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync, rmSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const pkg = JSON.parse(readFileSync(new URL('node_modules/@strudel/repl/package.json', root), 'utf8'));
const versionFile = readFileSync(new URL('src/lib/strudel-version.ts', root), 'utf8');
const wantVersion = /strudel-repl@([\d.]+)\//.exec(versionFile)?.[1];
const wantHash = /STRUDEL_REPL_INTEGRITY = '([^']+)'/.exec(versionFile)?.[1];

if (pkg.version !== wantVersion) {
  throw new Error(`@strudel/repl is ${pkg.version} but strudel-version.ts expects ${wantVersion}. Update both together.`);
}
const src = new URL('node_modules/@strudel/repl/dist/', root);
const hash = `sha384-${createHash('sha384').update(readFileSync(new URL('index.js', src))).digest('base64')}`;
if (hash !== wantHash) throw new Error(`@strudel/repl ${pkg.version} does not match STRUDEL_REPL_INTEGRITY.`);

const out = new URL(`public/vendor/strudel-repl@${pkg.version}/`, root);
rmSync(new URL('public/vendor/', root), { recursive: true, force: true });
mkdirSync(out, { recursive: true });
// index.js is the whole player; assets/ holds the clock worker it loads next to itself.
cpSync(new URL('index.js', src), new URL('index.js', out));
cpSync(new URL('assets/', src), new URL('assets/', out), { recursive: true });
console.log(`Strudel player ${pkg.version} copied to public/vendor/.`);
