#!/usr/bin/env node
/**
 * Varredura de compliance sobre o dist (roda no fim do `pnpm build` e no CI).
 * Falha (exit 1) se qualquer regra inegociável for violada no que vai ao ar:
 *  1. página que cita o Essenza sem o texto de incorporação (Lei 4.591/64 art. 32 §3º);
 *     em produção o cartório tem de estar preenchido (fora dela, cartório pendente é aviso);
 *  2. <img> de render (manifest legendaRender) fora de um <figure> com a legenda legal;
 *  3. palavras proibidas: "garantid", "melhor ", "único", "últimas unidades", "imperdível", "valorização";
 *  4. preço publicado com MOSTRAR_PRECOS=false;
 *  5. área em m² sem "≈"/"aproximad" (exceção: área construída do CNO, que não é área privativa);
 *  6. wa.me fora de src/lib/whatsapp.ts (reusa scripts/check-whatsapp.mjs);
 *  7. mídia com rosto identificável sem autorizacao: true publicada.
 *     pessoasReais sem rosto identificável (operários de capacete) só gera aviso — decisão registrada
 *     do cliente para o loop da fundação; a regra 7 do projeto fala em rosto.
 */
import { readdir, readFile } from 'node:fs/promises';
import { join, relative, sep, basename, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIST = join(ROOT, 'dist');
const PRODUCAO = process.env.PUBLIC_ENV === 'production';

const erros = [];
const avisos = [];
const semCartorio = [];
const rel = (f) => relative(DIST, f).split(sep).join('/');

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true }).catch(() => [])) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

const arquivos = await walk(DIST);
if (!arquivos.length) {
  console.error('[compliance] ✖ dist vazio: rode o build antes.');
  process.exit(1);
}
const paginas = arquivos.filter((f) => f.endsWith('.html'));
const textos = arquivos.filter((f) => /\.(md|txt)$/.test(f) && !f.endsWith('robots.txt'));

// ---------- fontes de verdade ----------
const manifest = JSON.parse(await readFile(join(ROOT, 'public/media/media.manifest.json'), 'utf8')).itens;
const site = await readFile(join(ROOT, 'src/config/site.ts'), 'utf8');
const MOSTRAR_PRECOS = /export const MOSTRAR_PRECOS\s*(?::\s*boolean\s*)?=\s*true/.test(site);
const legal = await readFile(join(ROOT, 'src/lib/legal.ts'), 'utf8');
const LEGENDA = legal.match(/LEGENDA_RENDER =\s*'([^']+)'/)[1];
const MARCA_PENDENTE = legal.match(/MARCA_PENDENTE = '([^']+)'/)[1];

const stem = (arquivo) => basename(arquivo, extname(arquivo));
const renders = new Set(manifest.filter((m) => m.legendaRender).map((m) => stem(m.arquivo)));

// ---------- texto ----------
const decodificar = (s) =>
  s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
const semEstilo = (html) => html.replace(/<style[\s\S]*?<\/style>/gi, ' ');
/** Texto visível: sem style/script/svg e sem tags. */
const visivel = (html) =>
  decodificar(semEstilo(html).replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
/** Tudo que um leitor ou buscador lê: texto visível + atributos de texto + JSON-LD. */
const legivel = (html) => {
  const h = semEstilo(html);
  const attrs = [...h.matchAll(/\s(?:alt|title|aria-label|content|placeholder)="([^"]*)"/g)].map((m) => m[1]);
  const ld = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  return [visivel(html), decodificar(attrs.join(' ')), ld.join(' ')].join(' ');
};

const RE_INC = /Incorporação registrada sob (\S+), matrícula (\S+), no (.+?)\.(?=\s|$|<)/;
const PROIBIDAS = ['garantid', 'melhor ', 'único', 'últimas unidades', 'imperdível', 'valorização'];

function checarTexto(nome, legiveis, vis) {
  // 1 · incorporação
  if (/Essenza/i.test(vis)) {
    const m = vis.match(RE_INC);
    if (!m) erros.push(`${nome}: cita o Essenza sem o texto de incorporação.`);
    else if (m[3].includes(MARCA_PENDENTE) || /PENDENTE/.test(m[1] + m[2])) {
      if (PRODUCAO) erros.push(`${nome}: incorporação sem cartório confirmado (${m[3]}).`);
      else semCartorio.push(nome);
    }
  }
  // 3 · palavras proibidas
  const baixo = legiveis.toLowerCase();
  for (const p of PROIBIDAS) {
    const i = baixo.indexOf(p);
    if (i >= 0) erros.push(`${nome}: palavra proibida "${p.trim()}" em "…${legiveis.slice(Math.max(0, i - 40), i + 40).trim()}…"`);
  }
  // 4 · preço
  if (!MOSTRAR_PRECOS) {
    const preco = legiveis.match(/R\$\s?\d|"price"\s*:|"priceCurrency"/);
    if (preco) erros.push(`${nome}: preço publicado com MOSTRAR_PRECOS=false ("${preco[0]}").`);
  }
  // 5 · áreas
  for (const m of vis.matchAll(/(\d[\d.,]*)\s?m²/g)) {
    const antes = vis.slice(Math.max(0, m.index - 160), m.index);
    const depois = vis.slice(m.index, m.index + 160);
    const ok = /≈\s?$/.test(antes) || /aproximad/i.test(antes + depois) || /constru[ií]da/i.test(antes.slice(-60));
    if (!ok) erros.push(`${nome}: área sem "≈"/"aproximada": "…${antes.slice(-50)}${m[0]}…"`);
  }
}

// ---------- páginas ----------
for (const f of paginas) {
  const html = await readFile(f, 'utf8');
  const nome = rel(f);
  checarTexto(nome, legivel(html), visivel(html));

  // 2 · render dentro de <figure> com legenda legal
  const pilha = [];
  for (const t of semEstilo(html).matchAll(/<figure\b[^>]*>|<\/figure>|<img\b[^>]*>/gi)) {
    const tag = t[0];
    if (/^<figure/i.test(tag)) pilha.push(t.index);
    else if (/^<\/figure/i.test(tag)) pilha.pop();
    else {
      const src = (tag.match(/\ssrc="([^"]*)"/) || [])[1] || '';
      const arq = decodeURIComponent(src.split('/').pop() || '').split('?')[0];
      const s = arq.replace(/\.[A-Za-z0-9_-]+\.(avif|webp|jpe?g|png)$/i, '').replace(/\.(avif|webp|jpe?g|png)$/i, '');
      if (!renders.has(s)) continue;
      const ini = pilha.at(-1);
      if (ini === undefined) { erros.push(`${nome}: render "${s}" fora de <figure>.`); continue; }
      const fim = html.indexOf('</figure>', t.index);
      const trecho = html.slice(ini, fim);
      if (!trecho.includes('data-legenda-render') || !decodificar(trecho).includes(LEGENDA)) {
        erros.push(`${nome}: render "${s}" sem a legenda "${LEGENDA}".`);
      }
    }
  }
}
for (const f of textos) {
  const t = await readFile(f, 'utf8');
  checarTexto(rel(f), t, t.replace(/\s+/g, ' '));
}

// ---------- 6 · WhatsApp ----------
const wa = spawnSync(process.execPath, [join(ROOT, 'scripts/check-whatsapp.mjs')], { encoding: 'utf8' });
if (wa.status !== 0) erros.push(`wa.me fora de src/lib/whatsapp.ts:\n    ${(wa.stderr || wa.stdout).trim()}`);

// ---------- 7 · pessoas ----------
const publicados = arquivos.map((f) => basename(f)).join('\n');
for (const m of manifest.filter((x) => x.pessoasReais && x.autorizacao !== true)) {
  const s = stem(m.arquivo);
  const re = new RegExp(`(^|\\n)${s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[._]`, 'm');
  if (!re.test(publicados)) continue;
  if (m.rostoIdentificavel) erros.push(`${m.arquivo}: rosto identificável publicado sem autorizacao: true.`);
  else avisos.push(`${m.arquivo}: pessoas reais sem rosto identificável, publicado (decisão registrada do cliente).`);
}

// ---------- relatório ----------
if (semCartorio.length) avisos.unshift(`cartório pendente em ${semCartorio.length} arquivo(s) — fora de produção é aviso; o build de produção já falha no guard.`);
for (const a of avisos) console.warn(`[compliance] ⚠ ${a}`);
if (erros.length) {
  console.error(`[compliance] ✖ ${erros.length} violação(ões):\n  - ` + erros.join('\n  - '));
  process.exit(1);
}
console.log(`[compliance] ✓ ${paginas.length} páginas e ${textos.length} textos sem violação${PRODUCAO ? ' (produção)' : ''}.`);
