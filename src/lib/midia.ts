/**
 * Acesso às mídias com as travas do manifest:
 * - publicavel=false (texto queimado, conflito, rosto sem autorização) → erro de build.
 * - legendaRender=true → só pode ir para <ImagemRender> (que sempre mostra a legenda legal).
 */
import type { ImageMetadata } from 'astro';
import manifest from '../../public/media/media.manifest.json';

export interface ItemMidia {
  arquivo: string;
  local: 'src/assets/media' | 'public/media' | 'referencia/media';
  tipo: 'imagem' | 'vetor' | 'video';
  origem: string;
  qualidade: 'A' | 'B' | 'C';
  legendaRender: boolean;
  pessoasReais: boolean;
  rostoIdentificavel: boolean;
  autorizacao: boolean | null;
  publicavel: boolean;
  nota?: string;
  alt: string;
}

const itens = new Map((manifest.itens as ItemMidia[]).map((i) => [i.arquivo, i]));
const imagens = import.meta.glob<ImageMetadata>('/src/assets/media/**/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
});

export function itemMidia(arquivo: string): ItemMidia {
  const item = itens.get(arquivo);
  if (!item) throw new Error(`[midia] "${arquivo}" não está no media.manifest.json (rode pnpm manifest).`);
  if (!item.publicavel) {
    throw new Error(`[midia] "${arquivo}" não é publicável${item.nota ? `: ${item.nota}` : ''}${item.rostoIdentificavel && item.autorizacao !== true ? ' (rosto sem autorização — regra 7)' : ''}.`);
  }
  return item;
}

export interface Imagem { src: ImageMetadata; item: ItemMidia }

/** Imagem raster otimizável (astro:assets). */
export function imagem(arquivo: string, opts: { render?: boolean } = {}): Imagem {
  const item = itemMidia(arquivo);
  if (item.legendaRender && !opts.render) {
    throw new Error(`[midia] "${arquivo}" é render: use <ImagemRender> (regra 3).`);
  }
  const src = imagens[`/src/assets/media/${arquivo}`];
  if (!src) throw new Error(`[midia] "${arquivo}" não está em src/assets/media/.`);
  return { src, item };
}

/** URL pública (vídeo, pôster, vetor) em public/media. */
export function urlPublica(arquivo: string): { url: string; item: ItemMidia } {
  const item = itemMidia(arquivo);
  if (item.local !== 'public/media') throw new Error(`[midia] "${arquivo}" não está em public/media/.`);
  return { url: `/media/${arquivo}`, item };
}
