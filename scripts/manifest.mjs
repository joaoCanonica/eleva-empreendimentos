#!/usr/bin/env node
// Gera public/media/media.manifest.json a partir das pastas de public/media + scripts/media-meta.mjs.
// Uso: node scripts/manifest.mjs          → (re)escreve o manifest
//      node scripts/manifest.mjs --check  → falha se faltar metadado ou se o manifest estiver desatualizado
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { meta } from './media-meta.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const MEDIA = join(ROOT, 'public', 'media');
const OUT = join(MEDIA, 'media.manifest.json');
const CHECK = process.argv.includes('--check');

const TIPOS = { '.jpg': 'imagem', '.jpeg': 'imagem', '.png': 'imagem', '.webp': 'imagem', '.avif': 'imagem', '.svg': 'vetor', '.mp4': 'video', '.webm': 'video' };

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (TIPOS[extname(e.name).toLowerCase()]) out.push(relative(MEDIA, p).split(sep).join('/'));
  }
  return out.sort();
}

const arquivos = await walk(MEDIA);
const erros = [];
const itens = arquivos.map((arquivo) => {
  const m = meta[arquivo];
  if (!m) { erros.push(`sem metadado em scripts/media-meta.mjs: ${arquivo}`); return null; }
  if (m.rostoIdentificavel && !m.pessoasReais) erros.push(`rostoIdentificavel sem pessoasReais: ${arquivo}`);
  return {
    arquivo,
    tipo: TIPOS[extname(arquivo).toLowerCase()],
    origem: m.origem,
    qualidade: m.qualidade,
    legendaRender: m.legendaRender,
    pessoasReais: m.pessoasReais ?? false,
    rostoIdentificavel: m.rostoIdentificavel ?? false,
    autorizacao: m.pessoasReais ? (m.autorizacao ?? null) : null,
    publicavel: (m.usar ?? true) && !(m.rostoIdentificavel && m.autorizacao !== true),
    ...(m.nota ? { nota: m.nota } : {}),
    alt: m.alt,
  };
}).filter(Boolean);

for (const k of Object.keys(meta)) if (!arquivos.includes(k)) erros.push(`metadado sem arquivo: ${k}`);

if (erros.length) {
  console.error('[manifest] ✖\n  ' + erros.join('\n  '));
  process.exit(1);
}

const json = JSON.stringify({ geradoPor: 'scripts/manifest.mjs', itens }, null, 2) + '\n';

if (CHECK) {
  const atual = await readFile(OUT, 'utf8').catch(() => '');
  if (atual !== json) {
    console.error('[manifest] ✖ media.manifest.json desatualizado. Rode: pnpm manifest');
    process.exit(1);
  }
  console.log(`[manifest] ✓ ${itens.length} arquivos`);
} else {
  await writeFile(OUT, json);
  console.log(`[manifest] ${itens.length} arquivos → public/media/media.manifest.json`);
}
