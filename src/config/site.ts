import { empresa as emp, type Empresa } from './empresa';
import { publicavel } from './tipos';

const dominio: Empresa['dominio'] = emp.dominio; // tipo amplo (config 'as const')
if (dominio.v && /elevaempreendimentos\.com\.br/i.test(dominio.v)) {
  throw new Error('[site] elevaempreendimentos.com.br é de outra empresa (regra 8).');
}

/** Ambiente de publicação. Só `PUBLIC_ENV=production` ativa as travas de produção. */
export const PRODUCAO = import.meta.env.PUBLIC_ENV === 'production';

/** Regra 4: preço desligado por padrão. Se ligar, a tabela do empreendimento precisa de valor, data, condições. */
export const MOSTRAR_PRECOS = false;

export const SITE = {
  nome: 'Eleva Empreendimentos',
  desambiguacao: 'Eleva Empreendimentos · Ituporanga/SC',
  idioma: 'pt-BR',
  /**
   * Regra 8: elevaempreendimentos.com.br pertence a outra empresa. Vem de empresa.dominio (PENDENTE).
   * Sem domínio: sem canonical, sem og:image absoluta, sem sitemap (tudo que exige URL absoluta).
   */
  url: publicavel(dominio) ? `https://${dominio.v.replace(/^https?:\/\//, '').replace(/\/$/, '')}` : undefined,
} as const;

/**
 * Analytics: DESLIGADO (null). Com valor, o banner de consentimento aparece e o script só carrega após "Aceitar".
 * "Recusar" tem o mesmo peso visual de "Aceitar" (LGPD).
 */
export const ANALYTICS: { nome: string; script: string } | null = null;

/** Data da última revisão da política de privacidade (AAAA-MM-DD). */
export const PRIVACIDADE_ATUALIZADA_EM = '2026-12-19';
