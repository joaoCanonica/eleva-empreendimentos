import type { Campo } from './tipos';

export interface Empresa {
  razaoSocial: Campo<string>;
  nomeFantasia: Campo<string>;
  cnpj: Campo<string>;
  sede: Campo<string>;
  /** Somente dígitos, com DDI. Usado apenas por src/lib/whatsapp.ts. */
  whatsapp: Campo<string>;
  instagram: Campo<string>;
  email: Campo<string>;
  horario: Campo<string>;
  socios: Campo<string[]>;
  dominio: Campo<string>;
}

export const empresa = {
  razaoSocial: { v: 'Eleva Empreendimentos LTDA', s: 'confirmado' },
  nomeFantasia: { v: 'Eleva Empreendimentos', s: 'confirmado' },
  cnpj: { v: '61.764.942/0001-30', s: 'confirmado' },
  sede: { v: 'Comunidade Nova Itália, 4405 — Bairro Nova Itália, Aurora/SC — CEP 89186-000', s: 'confirmado' },
  whatsapp: { v: '5547988233229', s: 'confirmado' },
  instagram: { v: 'https://www.instagram.com/elevaempreendimentos/', s: 'confirmado' },
  email: { v: null, s: 'aviso' }, // PENDENTE
  horario: { v: null, s: 'aviso' }, // PENDENTE
  socios: { v: null, s: 'opcional' }, // só com autorização
  dominio: { v: null, s: 'aviso' }, // PENDENTE (não usar elevaempreendimentos.com.br — regra 8)
} as const satisfies Empresa;
