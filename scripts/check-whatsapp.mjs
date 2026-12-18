#!/usr/bin/env node
// Garante que só src/lib/whatsapp.ts gera links de WhatsApp.
import { readdir, readFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const PERMITIDO = 'src/lib/whatsapp.ts';
const PADRAO = /wa\.me|api\.whatsapp\.com|whatsapp:\/\//i;
const EXT = /\.(astro|ts|tsx|js|mjs|cjs|jsx|md|mdx|html|json|css)$/;
const ALVOS = ['src', 'public'];

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true }).catch(() => [])) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (EXT.test(e.name)) out.push(p);
  }
  return out;
}

const violacoes = [];
for (const alvo of ALVOS) {
  for (const f of await walk(join(ROOT, alvo))) {
    const rel = relative(ROOT, f).split(sep).join('/');
    if (rel === PERMITIDO) continue;
    (await readFile(f, 'utf8')).split('\n').forEach((l, i) => {
      if (PADRAO.test(l)) violacoes.push(`${rel}:${i + 1}: ${l.trim()}`);
    });
  }
}
if (violacoes.length) {
  console.error(`[whatsapp] ✖ link de WhatsApp fora de ${PERMITIDO}. Use linkWhatsApp(contexto).\n  ` + violacoes.join('\n  '));
  process.exit(1);
}
console.log('[whatsapp] ✓ wa.me só em ' + PERMITIDO);
