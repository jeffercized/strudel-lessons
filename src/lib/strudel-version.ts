/**
 * Pinned player build, served by the site itself (scripts/vendor-strudel.mjs copies it from
 * node_modules/@strudel/repl). To upgrade: bump the exact version in package.json and here,
 * recompute the hash below, and re-test. Never use @latest.
 */
export const STRUDEL_REPL_URL = '/vendor/strudel-repl@1.3.0/index.js';
/** Subresource Integrity hash of that exact file. Recompute if the URL changes. */
export const STRUDEL_REPL_INTEGRITY = 'sha384-lCEvnEkKT0yduqm8nTtM4FQxz6oegFdhDdI1nOaIpPHuQ8v1PLH7ATGwV66YH+Ot';
