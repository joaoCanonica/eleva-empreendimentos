import type { Campo } from './tipos';

/**
 * Textos editoriais que dependem de aprovação da Eleva.
 * 'aviso' = rascunho WAXLO: aparece só fora de produção.
 */
export const textos = {
  /**
   * Manifesto — paráfrase do post de 17/06/2026 no Instagram ("Mais do que construir um residencial…").
   * Só a frase de abertura do post está registrada em docs/; o restante é rascunho. Aprovar com a Eleva.
   */
  manifesto: {
    v: [
      'Mais do que um residencial: um endereço na Rua Canadá.',
      'Cada etapa da obra é registrada e mostrada como está.',
      'Especificações e acabamentos conforme memorial descritivo.',
    ],
    s: 'aviso',
  },
} as const satisfies Record<string, Campo<readonly string[]>>;
