/**
 * Imagem OG/Twitter 1200×630 gerada no build: recorte da abertura do empreendimento (render) +
 * faixa navy com o logo negativo (brand/, sem alterar) e a LEGENDA_RENDER (regra 3: o render nunca sai sem ela).
 * A legenda é um PNG pré-renderizado em Plex Mono (scripts/og-legenda.py): o build não depende de fontes do sistema.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { empreendimentos } from '../../content/empreendimentos';
import { itemMidia } from '../../lib/midia';

export const OG = { largura: 1200, altura: 630 } as const;
const FAIXA = 112;
const MARGEM = 48;

export const getStaticPaths = (() =>
  empreendimentos
    .filter((e) => e.midia?.abertura)
    .map((e) => ({ params: { slug: e.slug }, props: { arquivo: e.midia!.abertura } }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const raiz = process.cwd();
  const arquivo = props.arquivo as string;
  itemMidia(arquivo); // recusa mídia não publicável
  const base = await sharp(join(raiz, 'src/assets/media', arquivo))
    .resize(OG.largura, OG.altura, { fit: 'cover', position: 'attention' })
    .toBuffer();

  const logoSvg = await readFile(join(raiz, 'brand/eleva-horizontal-negativo.svg'));
  const logo = await sharp(logoSvg, { density: 300 }).resize({ height: 44 }).png().toBuffer();
  const legenda = await sharp(join(raiz, 'src/assets/og/legenda-render.png'))
    .resize({ width: Math.round(1289 / 2) })
    .png()
    .toBuffer();
  const metaLeg = await sharp(legenda).metadata();
  const faixa = Buffer.from(
    `<svg width="${OG.largura}" height="${FAIXA}"><rect width="100%" height="100%" fill="#030B27" fill-opacity="0.9"/>` +
      `<rect width="100%" height="2" fill="#C9A46A"/></svg>`,
  );

  const jpg = await sharp(base)
    .composite([
      { input: faixa, top: OG.altura - FAIXA, left: 0 },
      { input: logo, top: OG.altura - FAIXA + (FAIXA - 44) / 2, left: MARGEM },
      {
        input: legenda,
        top: OG.altura - FAIXA + Math.round((FAIXA - (metaLeg.height ?? 46)) / 2),
        left: OG.largura - MARGEM - (metaLeg.width ?? 645),
      },
    ])
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();

  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
};
