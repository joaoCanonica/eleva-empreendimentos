#!/usr/bin/env node
// Valida o JSON-LD de todas as páginas do dist (schema.org + requisitos de rich results do Google), offline.
// Também falha se aparecer AggregateRating/Review (regra 6). Uso: pnpm build && pnpm seo:check
// O vocabulário schema.org vem do repositório oficial (GitHub) e fica em cache em node_modules/.cache.
import Validator from '@adobe/structured-data-validator';
import WebAutoExtractor from '@marbec/web-auto-extractor';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIST = join(ROOT, process.argv[2] ?? 'dist');
const CACHE = join(ROOT, 'node_modules/.cache/schemaorg-all-https.jsonld');
const FONTE = 'https://raw.githubusercontent.com/schemaorg/schemaorg/main/data/releases/29.4/schemaorg-all-https.jsonld';

if (!existsSync(CACHE)) {
  const r = await fetch(FONTE);
  if (!r.ok) throw new Error(`schema.org: HTTP ${r.status} em ${FONTE}`);
  await mkdir(join(CACHE, '..'), { recursive: true });
  await writeFile(CACHE, await r.text());
}
const v = new Validator(JSON.parse(await readFile(CACHE, 'utf8')));
let erros = 0;
let avisos = 0;
for (const f of (await readdir(DIST, { recursive: true })).filter((f) => f.endsWith('.html')).sort()) {
  const html = await readFile(join(DIST, f), 'utf8');
  if (/AggregateRating|"Review"/.test(html)) {
    console.error(`✖ ${f}: AggregateRating/Review é proibido (regra 6)`);
    erros++;
  }
  const ex = new WebAutoExtractor({ addLocation: true, embedSource: ['rdfa', 'microdata'] }).parse(html);
  const tipos = Object.keys(ex.jsonld ?? {});
  const r = await v.validate(ex);
  for (const x of r) {
    if (x.severity === 'ERROR') erros++;
    else avisos++;
    console.log(`  ${x.severity === 'ERROR' ? '✖' : '!'} ${f}: ${x.issueMessage}`);
  }
  console.log(`${r.length ? '·' : '✓'} ${f} — ${tipos.join(', ') || 'sem JSON-LD'}`);
}
console.log(`[seo] ${erros} erro(s), ${avisos} aviso(s)`);
if (erros || avisos) process.exit(1);
