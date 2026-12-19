#!/usr/bin/env node
// Gera public/media/media.manifest.json a partir das pastas de public/media + scripts/media-meta.mjs.
// Uso: node scripts/manifest.mjs          → (re)escreve o manifest
//      node scripts/manifest.mjs --check  → falha se faltar metadado ou se o manifest estiver desatualizado
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { meta } from './media-meta.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
// Raster otimizado pelo astro:assets mora em src/assets/media; vídeo, pôster e vetor em public/media.
// Mídia NÃO publicável (rosto sem autorização, texto queimado, conflito) fica em referencia/media, fora do build.
const RAIZES = [join(ROOT, 'src', 'assets', 'media'), join(ROOT, 'public', 'media'), join(ROOT, 'referencia', 'media')];
const NOME_LOCAL = (r) => (r.includes(`${sep}src${sep}`) ? 'src/assets/media' : r.includes(`${sep}referencia${sep}`) ? 'referencia/media' : 'public/media');
const OUT = join(ROOT, 'public', 'media', 'media.manifest.json');
const CHECK = process.argv.includes('--check');

const TIPOS = { '.jpg': 'imagem', '.jpeg': 'imagem', '.png': 'imagem', '.webp': 'imagem', '.avif': 'imagem', '.svg': 'vetor', '.mp4': 'video', '.webm': 'video' };

async function walk(raiz, dir = raiz) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true }).catch(() => [])) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(raiz, p)));
    else if (TIPOS[extname(e.name).toLowerCase()]) out.push(relative(raiz, p).split(sep).join('/'));
  }
  return out;
}

const arquivos = (await Promise.all(RAIZES.map((r) => walk(r)))).flat().sort();
const dup = arquivos.filter((a, i) => arquivos.indexOf(a) !== i);
if (dup.length) { console.error('[manifest] ✖ arquivo duplicado entre src/assets/media e public/media: ' + dup.join(', ')); process.exit(1); }
const local = Object.fromEntries((await Promise.all(RAIZES.map(async (r) => (await walk(r)).map((a) => [a, NOME_LOCAL(r)])))).flat());
const erros = [];
const itens = arquivos.map((arquivo) => {
  const m = meta[arquivo];
  if (!m) { erros.push(`sem metadado em scripts/media-meta.mjs: ${arquivo}`); return null; }
  if (m.rostoIdentificavel && !m.pessoasReais) erros.push(`rostoIdentificavel sem pessoasReais: ${arquivo}`);
  const publicavel = (m.usar ?? true) && !(m.rostoIdentificavel && m.autorizacao !== true);
  if (!publicavel && local[arquivo] === 'src/assets/media') erros.push(`não publicável dentro de src/assets/media (mover para referencia/media): ${arquivo}`);
  if (publicavel && local[arquivo] === 'referencia/media') erros.push(`publicável em referencia/media (mover para src/assets/media): ${arquivo}`);
  return {
    arquivo,
    local: local[arquivo],
    tipo: TIPOS[extname(arquivo).toLowerCase()],
    origem: m.origem,
    qualidade: m.qualidade,
    legendaRender: m.legendaRender,
    pessoasReais: m.pessoasReais ?? false,
    rostoIdentificavel: m.rostoIdentificavel ?? false,
    autorizacao: m.pessoasReais ? (m.autorizacao ?? null) : null,
    publicavel,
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
