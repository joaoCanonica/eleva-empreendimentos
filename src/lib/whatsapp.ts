/**
 * ÚNICA função que gera link de WhatsApp no site. Nenhum outro "wa.me" no código
 * (verificado por scripts/check-whatsapp.mjs no build e no CI).
 */
import { empresa } from '../config/empresa';

export type ContextoWhatsApp =
  | 'home'
  | 'empreendimento'
  | 'plantas'
  | `planta:${string}`
  | 'visita-obra'
  | 'obra'
  | 'localizacao'
  | 'eleva'
  | 'contato';

const EMP = 'Essenza Residence';

function mensagem(ctx: ContextoWhatsApp): string {
  if (ctx.startsWith('planta:')) {
    const id = ctx.slice('planta:'.length);
    const nome = id.replace(/^final-(\d+)$/, 'Final $1');
    return `Olá! Vi a planta do ${nome} do ${EMP} no site e gostaria de mais informações.`;
  }
  switch (ctx) {
    case 'home':
      return `Olá! Vim pelo site e gostaria de consultar a disponibilidade no ${EMP}.`;
    case 'empreendimento':
      return `Olá! Gostaria de mais informações sobre o ${EMP}.`;
    case 'plantas':
      return `Olá! Gostaria de conhecer as plantas do ${EMP}.`;
    case 'visita-obra':
      return `Olá! Gostaria de agendar uma visita à obra do ${EMP}.`;
    case 'obra':
      return `Olá! Acompanhei o diário de obra do ${EMP} no site e gostaria de mais informações.`;
    case 'localizacao':
      return `Olá! Gostaria de saber mais sobre a localização do ${EMP}.`;
    case 'eleva':
      return 'Olá! Gostaria de falar com a Eleva Empreendimentos.';
    case 'contato':
      return 'Olá! Vim pelo site da Eleva Empreendimentos.';
    default:
      return 'Olá! Vim pelo site da Eleva Empreendimentos.';
  }
}

/**
 * @param contexto de onde vem o clique (define a mensagem pré-preenchida)
 * @param texto substitui a mensagem padrão (ex.: formulário de contato)
 */
export function linkWhatsApp(contexto: ContextoWhatsApp, texto?: string): string {
  const numero = empresa.whatsapp.v;
  const msg = texto?.trim() || mensagem(contexto);
  return `https://wa.me/${numero}?text=${encodeURIComponent(msg)}`;
}
