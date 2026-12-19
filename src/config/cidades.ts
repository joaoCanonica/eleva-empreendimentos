import type { Campo } from './tipos';

/**
 * Contexto das cidades dos empreendimentos (página /localizacao).
 * Fonte de cada número no campo `fonte`; nada estimado.
 */
export interface Cidade {
  nome: string;
  uf: string;
  regiao: Campo<string>;
  populacao: Campo<{ habitantes: number; ano: number }>;
  /** Título pelo qual a cidade é conhecida. */
  conhecidaComo: Campo<string>;
  fonte: { rotulo: string; url: string };
}

export const cidades = {
  ituporanga: {
    nome: 'Ituporanga',
    uf: 'SC',
    regiao: { v: 'Alto Vale do Itajaí', s: 'confirmado' },
    populacao: { v: { habitantes: 26525, ano: 2022 }, s: 'confirmado' }, // IBGE, Censo 2022
    conhecidaComo: { v: 'Capital Nacional da Cebola', s: 'confirmado' }, // pacote de prompts (docs/)
    fonte: {
      rotulo: 'IBGE, Censo Demográfico 2022 · Cidades e Estados: Ituporanga (SC)',
      url: 'https://cidades.ibge.gov.br/brasil/sc/ituporanga/panorama',
    },
  },
} as const satisfies Record<string, Cidade>;

export type ChaveCidade = keyof typeof cidades;
