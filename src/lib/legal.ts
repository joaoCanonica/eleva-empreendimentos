/**
 * Textos legais obrigatórios. Não reescrever sem revisão jurídica.
 */
import type { Empreendimento, EmpreendimentoInput } from '../content/schema';
import { empresa } from '../config/empresa';

type Emp = Pick<Empreendimento | EmpreendimentoInput, 'incorporacao' | 'cartorio'>;

/** Regra 3 — em toda imagem de render/decorado. */
export const LEGENDA_RENDER =
  'Imagens meramente ilustrativas. Mobiliário, decoração e paisagismo não fazem parte do contrato.';

/** Regra 3 — especificações. */
export const CONFORME_MEMORIAL = 'conforme memorial descritivo';

/** Regra 5 — áreas. */
export const ROTULO_AREA = 'área privativa aproximada';

/** Regra 4 — se preço for exibido. */
export const AVISO_PRECO = 'sujeito a disponibilidade e alteração';

export const MARCA_PENDENTE = '[CARTÓRIO PENDENTE]';

export interface TextoIncorporacao {
  texto: string;
  /** true quando falta dado: só pode acontecer fora de produção (o guard bloqueia o build). */
  pendente: boolean;
}

/** Lei 4.591/64, art. 32 §3º. */
export function textoIncorporacao(emp: Emp): TextoIncorporacao {
  const inc = emp.incorporacao.v;
  const cart = emp.cartorio.s === 'confirmado' ? emp.cartorio.v : null;
  const registro = inc?.registro ?? '[REGISTRO PENDENTE]';
  const matricula = inc?.matricula ?? '[MATRÍCULA PENDENTE]';
  return {
    texto: `Incorporação registrada sob ${registro}, matrícula ${matricula}, no ${cart ?? MARCA_PENDENTE}.`,
    pendente: !inc || emp.incorporacao.s !== 'confirmado' || !cart,
  };
}

export function textoIncorporadora(): string {
  return `Incorporadora: ${empresa.razaoSocial.v} — CNPJ ${empresa.cnpj.v}.`;
}
