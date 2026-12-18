/** Ambiente de publicação. Só `PUBLIC_ENV=production` ativa as travas de produção. */
export const PRODUCAO = import.meta.env.PUBLIC_ENV === 'production';

/** Regra 4: preço desligado por padrão. Se ligar, a tabela do empreendimento precisa de valor, data, condições. */
export const MOSTRAR_PRECOS = false;

export const SITE = {
  nome: 'Eleva Empreendimentos',
  desambiguacao: 'Eleva Empreendimentos · Ituporanga/SC',
  idioma: 'pt-BR',
  /** Regra 8: elevaempreendimentos.com.br pertence a outra empresa. Domínio PENDENTE. */
  url: undefined as string | undefined,
} as const;
